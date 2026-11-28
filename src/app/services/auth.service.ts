// import { Injectable, signal } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Router } from '@angular/router';
// import { Observable, tap } from 'rxjs';
// import { environment } from '../../environments/environment';
// import { Admin, ApiResponse } from '../models';

// const TOKEN_KEY = 'millstone_token';
// const ADMIN_KEY = 'millstone_admin';

// @Injectable({ providedIn: 'root' })
// export class AuthService {
//   private baseUrl = `${environment.apiUrl}/auth`;
//   currentAdmin = signal<Admin | null>(this.readAdmin());

//   constructor(private http: HttpClient, private router: Router) {}

//   login(email: string, password: string): Observable<ApiResponse<{ token: string; admin: Admin }>> {
//     return this.http.post<ApiResponse<{ token: string; admin: Admin }>>(`${this.baseUrl}/login`, {
//       email,
//       password,
//     }).pipe(
//       tap((res) => {
//         if (res.success) {
//           localStorage.setItem(TOKEN_KEY, res.data.token);
//           localStorage.setItem(ADMIN_KEY, JSON.stringify(res.data.admin));
//           this.currentAdmin.set(res.data.admin);
//         }
//       })
//     );
//   }

//   logout(): void {
//     localStorage.removeItem(TOKEN_KEY);
//     localStorage.removeItem(ADMIN_KEY);
//     this.currentAdmin.set(null);
//     this.router.navigate(['/login']);
//   }

//   getToken(): string | null {
//     return localStorage.getItem(TOKEN_KEY);
//   }

//   isLoggedIn(): boolean {
//     return !!this.getToken();
//   }

//   private readAdmin(): Admin | null {
//     const raw = localStorage.getItem(ADMIN_KEY);
//     return raw ? JSON.parse(raw) : null;
//   }
// }

import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, catchError, map, of, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { Admin, ApiResponse } from '../models';
import { IDLE_TIMEOUT_MS } from '../config/session.config';
import { ToastService } from './toast.service';

const TOKEN_KEY = 'millstone_token';
const ADMIN_KEY = 'millstone_admin';
const ACTIVITY_KEY = 'millstone_last_activity';

/**
 * Credentials live in sessionStorage, NOT localStorage: the browser wipes it
 * when the tab or browser is closed, so a closed / shut-down / crashed browser
 * can never come back already logged in.
 */
const store = window.sessionStorage;

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = `${environment.apiUrl}/auth`;

  /** True once the server has confirmed the stored token during this page load. */
  private verified = false;

  currentAdmin = signal<Admin | null>(null);

  constructor(
    private http: HttpClient,
    private router: Router,
    private toast: ToastService,
  ) {
    // Sessions saved by the old version lived in localStorage and survived a
    // browser restart. Remove them so nobody stays logged in from before.
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(ADMIN_KEY);
    } catch {
      /* storage unavailable */
    }
    if (this.isLoggedIn()) {
      this.currentAdmin.set(this.readAdmin());
    } else {
      this.clearSession();
    }
  }

  login(
    email: string,
    password: string,
  ): Observable<ApiResponse<{ token: string; admin: Admin }>> {
    return this.http
      .post<
        ApiResponse<{ token: string; admin: Admin }>
      >(`${this.baseUrl}/login`, { email, password })
      .pipe(
        tap((res) => {
          if (res.success) {
            store.setItem(TOKEN_KEY, res.data.token);
            store.setItem(ADMIN_KEY, JSON.stringify(res.data.admin));
            this.touch();
            this.verified = true; // the server has just vouched for this token
            this.currentAdmin.set(res.data.admin);
          }
        }),
      );
  }

  /** User pressed Log out. */
  logout(): void {
    this.clearSession();
    this.router.navigate(['/login'], { replaceUrl: true });
  }

  /**
   * The session ended by itself (idle, offline, expired or rejected token).
   * Clears every credential and sends the user to the login page. Safe to call
   * repeatedly: only the first call shows the message.
   */
  expire(message = 'Session expired. Please log in again.'): void {
    const hadSession = !!store.getItem(TOKEN_KEY) || !!this.currentAdmin();
    this.clearSession();
    if (hadSession) this.toast.error(message);
    if (!this.router.url.startsWith('/login')) {
      this.router.navigate(['/login'], { replaceUrl: true });
    }
  }

  /** Removes every stored credential and resets in-memory state. */
  clearSession(): void {
    store.removeItem(TOKEN_KEY);
    store.removeItem(ADMIN_KEY);
    store.removeItem(ACTIVITY_KEY);
    this.verified = false;
    if (this.currentAdmin()) this.currentAdmin.set(null);
  }

  /** The token, or null if there is none or it has already expired. */
  getToken(): string | null {
    const token = store.getItem(TOKEN_KEY);
    if (!token) return null;
    const exp = this.tokenExpiryMs(token);
    if (exp === null || exp <= Date.now()) return null;
    return token;
  }

  /** A valid, unexpired token AND recent activity. Checked on every navigation. */
  isLoggedIn(): boolean {
    if (!this.getToken()) return false;
    const last = Number(store.getItem(ACTIVITY_KEY));
    if (!last) return false;
    return Date.now() - last < IDLE_TIMEOUT_MS;
  }

  /** Remembers that the user did something just now. */
  touch(): void {
    store.setItem(ACTIVITY_KEY, String(Date.now()));
  }

  /** Milliseconds since the user last did anything. */
  idleMs(): number {
    const last = Number(store.getItem(ACTIVITY_KEY));
    return last ? Date.now() - last : Number.MAX_SAFE_INTEGER;
  }

  /**
   * Asks the server whether the stored token is still good (once per page
   * load: on first visit, refresh, or a typed-in URL). Any failure, including
   * no connection, counts as "not logged in".
   */
  verifySession(): Observable<boolean> {
    if (this.verified) return of(true);
    if (!this.getToken()) return of(false);
    return this.http.get<ApiResponse<Admin>>(`${this.baseUrl}/me`).pipe(
      map((res) => {
        this.verified = !!res.success;
        return this.verified;
      }),
      catchError(() => of(false)),
    );
  }

  /** Swaps the stored token for a fresh one from the server. */
  refreshToken(): Observable<boolean> {
    return this.http
      .post<ApiResponse<{ token: string }>>(`${this.baseUrl}/refresh`, {})
      .pipe(
        tap((res) => {
          if (res.success && res.data?.token)
            store.setItem(TOKEN_KEY, res.data.token);
        }),
        map((res) => !!res.success),
      );
  }

  private tokenExpiryMs(token: string): number | null {
    try {
      const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      const exp = JSON.parse(atob(payload)).exp;
      return typeof exp === 'number' ? exp * 1000 : null;
    } catch {
      return null;
    }
  }

  private readAdmin(): Admin | null {
    try {
      const raw = store.getItem(ADMIN_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }
}
