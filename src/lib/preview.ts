/* Private preview for the gift-giver. Not linked from anywhere on the site. */
export const PREVIEW_KEY = "peek";
export const PREVIEW_TOKEN = "moonlit-green-claw-0412";
const STORE = "chronicles:peek";

/** Remember a valid ?peek= link in this browser; returns true if this browser may preview. */
export function rememberPreview(): boolean {
  try {
    const p = new URL(window.location.href).searchParams.get(PREVIEW_KEY);
    if (p === PREVIEW_TOKEN) localStorage.setItem(STORE, PREVIEW_TOKEN);
    if (p === "off") localStorage.removeItem(STORE);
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
  } catch {}
}
