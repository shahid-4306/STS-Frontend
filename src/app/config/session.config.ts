/**
 * Session rules. Change a value here and the whole app follows.
 */

/** Log the user out after this much time without any activity. */
export const IDLE_TIMEOUT_MS = 30 * 60 * 1000;

/**
 * While the user is active, ask the server for a fresh token at most this
 * often. (The server token itself only lives 30 minutes, so an idle browser
 * can never keep a session alive.)
 */
export const REFRESH_INTERVAL_MS = 4 * 60 * 1000;

/**
 * If the internet connection stays down longer than this, the session ends and
 * the user must log in again. A very short blip does not throw away unsaved
 * work. Set to 0 to log out the moment the connection drops.
 */
export const OFFLINE_GRACE_MS = 60 * 1000;

/** How often the idle / offline clocks are checked. */
export const CHECK_INTERVAL_MS = 15 * 1000;
