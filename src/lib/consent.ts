/**
 * Cookie consent: the visitor's choices for optional cookies.
 *
 * The popup itself, and the code that reads and saves the choice, live in index.html so the popup can appear
 * before the app loads. That script keeps the current choice in window.aimsConsent and fires
 * "aims:consent-change" when it changes; this file is how the app reads it.
 *
 * null means no choice yet: the popup is showing and nothing optional may load.
 */
export type Consent = { analytics: boolean; ads: boolean };

type ConsentWindow = Window & { aimsConsent?: Consent | null };

const CHANGE_EVENT = "aims:consent-change";
const OPEN_EVENT = "aims:consent-open";

export const getConsent = (): Consent | null =>
  typeof window === "undefined" ? null : ((window as ConsentWindow).aimsConsent ?? null);

export function onConsentChange(listener: () => void) {
  window.addEventListener(CHANGE_EVENT, listener);
  return () => window.removeEventListener(CHANGE_EVENT, listener);
}

/** Re-opens the cookie popup with the visitor's current choices. */
export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}
