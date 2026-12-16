/**
 * Cookie consent for optional (analytics) cookies.
 *
 * - "granted": the visitor chose "Accept all"; Google Analytics may load.
 * - "denied": the visitor chose "Essential only"; no analytics script or cookies.
 * - null: no choice yet; the banner is shown and nothing optional loads.
 *
 * The choice itself is kept in this browser's localStorage (not a cookie) and never sent anywhere.
 */
export type ConsentChoice = "granted" | "denied";

const STORAGE_KEY = "aims-cookie-consent-v1";
const CHANGE_EVENT = "aims:consent-change";
const OPEN_EVENT = "aims:consent-open";

export function getConsent(): ConsentChoice | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function setConsent(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Storage blocked (private mode): the choice still applies for this visit.
  }
  window.dispatchEvent(new CustomEvent<ConsentChoice>(CHANGE_EVENT, { detail: choice }));
}

export function onConsentChange(listener: (choice: ConsentChoice) => void) {
  const handler = (e: Event) => listener((e as CustomEvent<ConsentChoice>).detail);
  window.addEventListener(CHANGE_EVENT, handler);
  return () => window.removeEventListener(CHANGE_EVENT, handler);
}

/** Re-opens the cookie banner, e.g. from a "Cookie settings" button. */
export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onConsentOpen(listener: () => void) {
  window.addEventListener(OPEN_EVENT, listener);
  return () => window.removeEventListener(OPEN_EVENT, listener);
}
