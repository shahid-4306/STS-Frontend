import { Injectable, NgZone, effect, untracked } from '@angular/core';
import { AuthService } from './auth.service';
import {
  CHECK_INTERVAL_MS,
  IDLE_TIMEOUT_MS,
  OFFLINE_GRACE_MS,
  REFRESH_INTERVAL_MS,
} from '../config/session.config';

const ACTIVITY_EVENTS = [
  'mousemove',
  'mousedown',
  'keydown',
  'scroll',
  'wheel',
  'touchstart',
  'click',
];

/**
 * Watches the user and ends the session when it should end:
 *  - 30 minutes with no mouse / keyboard / touch / scroll activity;
 *  - the internet connection stays down longer than OFFLINE_GRACE_MS;
 *  - the page is restored from the browser's back/forward cache after logout.
 * Time is measured with timestamps, not just timers, so a sleeping laptop or a
 * throttled background tab is still caught the moment it wakes up.
 */
@Injectable({ providedIn: 'root' })
export class SessionTimeoutService {
  private running = false;
  private timerId: ReturnType<typeof setInterval> | null = null;
  private lastTouch = 0;
  private lastRefresh = Date.now();
  private offlineSince: number | null = null;

  private onActivity = () => this.handleActivity();
  private onOffline = () => {
    if (this.offlineSince === null) this.offlineSince = Date.now();
  };
  private onOnline = () => {
    this.checkSession();
    this.offlineSince = null;
  };
  private onWake = () => this.checkSession();

  constructor(
    private auth: AuthService,
    private zone: NgZone,
  ) {
    // Start / stop watching whenever someone logs in or out.
    effect(() => {
      const admin = this.auth.currentAdmin();
      untracked(() => (admin ? this.start() : this.stop()));
    });

    // Back / forward button: a page restored from the browser cache must not
    // reveal protected content after the session has ended.
    window.addEventListener('pageshow', (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      const onLogin = window.location.pathname.startsWith('/login');
      if (!this.auth.isLoggedIn() && !onLogin) {
        this.auth.clearSession();
        window.location.replace('/login');
      } else {
        this.checkSession();
      }
    });
  }

  private start(): void {
    if (this.running) return;
    this.running = true;
    this.lastRefresh = Date.now();
    this.offlineSince = navigator.onLine ? null : Date.now();

    this.zone.runOutsideAngular(() => {
      for (const ev of ACTIVITY_EVENTS) {
        window.addEventListener(ev, this.onActivity, {
          passive: true,
          capture: true,
        });
      }
      window.addEventListener('offline', this.onOffline);
      window.addEventListener('online', this.onOnline);
      window.addEventListener('focus', this.onWake);
      document.addEventListener('visibilitychange', this.onWake);
      this.timerId = setInterval(() => this.checkSession(), CHECK_INTERVAL_MS);
    });
  }

  private stop(): void {
    if (!this.running) return;
    this.running = false;
    for (const ev of ACTIVITY_EVENTS) {
      window.removeEventListener(ev, this.onActivity, { capture: true } as any);
    }
    window.removeEventListener('offline', this.onOffline);
    window.removeEventListener('online', this.onOnline);
    window.removeEventListener('focus', this.onWake);
    document.removeEventListener('visibilitychange', this.onWake);
    if (this.timerId) clearInterval(this.timerId);
    this.timerId = null;
    this.offlineSince = null;
  }

  private handleActivity(): void {
    const now = Date.now();
    if (now - this.lastTouch < 1000) return; // cheap throttle
    // Activity cannot resurrect a session that has already timed out.
    if (this.auth.idleMs() >= IDLE_TIMEOUT_MS) {
      this.checkSession();
      return;
    }
    this.lastTouch = now;
    this.auth.touch();

    if (now - this.lastRefresh >= REFRESH_INTERVAL_MS) {
      this.lastRefresh = now;
      this.zone.run(() =>
        this.auth.refreshToken().subscribe({ error: () => {} }),
      );
    }
  }

  /** Ends the session if it has gone idle, expired, or been offline too long. */
  private checkSession(): void {
    if (!this.running) return;

    if (
      this.offlineSince !== null &&
      Date.now() - this.offlineSince > OFFLINE_GRACE_MS
    ) {
      this.zone.run(() =>
        this.auth.expire('Connection lost. Please log in again.'),
      );
      return;
    }
    if (this.auth.idleMs() >= IDLE_TIMEOUT_MS) {
      this.zone.run(() =>
        this.auth.expire('You were logged out after 30 minutes of inactivity.'),
      );
      return;
    }
    if (!this.auth.isLoggedIn()) {
      this.zone.run(() =>
        this.auth.expire('Session expired. Please log in again.'),
      );
    }
  }
}
