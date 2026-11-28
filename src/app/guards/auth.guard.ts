import { inject } from '@angular/core';
import { CanActivateChildFn, CanActivateFn, Router } from '@angular/router';
import { map } from 'rxjs';
import { AuthService } from '../services/auth.service';

/**
 * Protects every internal page. Runs on every navigation, including a typed-in
 * URL, a browser refresh and the back button:
 *  1. no valid / unexpired token or too long idle  -> login page;
 *  2. first visit of this page load                -> the server must confirm
 *     the token before the page is shown.
 */
export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (!auth.isLoggedIn()) {
    auth.clearSession();
    return router.createUrlTree(['/login']);
  }
  return auth.verifySession().pipe(
    map((ok) => {
      if (ok) return true;
      auth.clearSession();
      return router.createUrlTree(['/login']);
    }),
  );
};

export const authChildGuard: CanActivateChildFn = (route, state) =>
  authGuard(route, state);

/** The login page is only for people who are not logged in. */
export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isLoggedIn() ? router.createUrlTree(['/dashboard']) : true;
};
