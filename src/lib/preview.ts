/* Private preview for the gift-giver. Not linked from anywhere on the site. */
export const PREVIEW_KEY = "peek";
export const PREVIEW_TOKEN = "moonlit-green-claw-0412";
const STORE = "chronicles:peek";

/** Remember a valid ?peek= link in this browser; returns true if this browser may preview. */
export function rememberPreview(): boolean {
  try {
    const p = new URL(window.location.href).searchParams.get(PREVIEW_KEY);
    if (p === PREVIEW_TOKEN) localStorage.setItem(STORE, PREVIEW_TOKEN);
    if (p === "off") {
      // relock this browser completely: forget the preview and any early-unlock password
      localStorage.removeItem(STORE);
      localStorage.removeItem("chronicles:early");
    }
    return localStorage.getItem(STORE) === PREVIEW_TOKEN;
  } catch {
    return false;
  }
}

/** Christmas Eve (24 Dec), midnight, in the visitor's own time zone. */
export function unlockTime() {
  return new Date(2026, 11, 24, 0, 0, 0, 0).getTime();
}

/** Forget the preview in this browser, so it sees the lock exactly as Ian will. */
export function exitPreview() {
  try {
    localStorage.removeItem(STORE);
    localStorage.removeItem("chronicles:early");
  } catch {}
}

/**
 * Early-unlock password, for Ian, if Arty decides to let him in before Christmas Eve.
 * Not case sensitive; spaces at the ends are ignored. Change it here.
 */
export const EARLY_PASSWORD = "fleefer";
const EARLY_STORE = "chronicles:early";

export function hasEarlyUnlock(): boolean {
  try {
    return localStorage.getItem(EARLY_STORE) === "1";
  } catch {
    return false;
  }
}

/** Returns true (and remembers it in this browser) when the password is right. */
export function tryEarlyUnlock(guess: string): boolean {
  if (guess.trim().toLowerCase() !== EARLY_PASSWORD.toLowerCase()) return false;
  try {
    localStorage.setItem(EARLY_STORE, "1");
  } catch {}
  return true;
}
