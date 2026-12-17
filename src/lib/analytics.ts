import { getConsent, onConsentChange } from "./consent";

type AnalyticsWindow = Window & { dataLayer?: unknown[] };
type PublicPage = { title: string; url: string };

// Google Analytics (GA4) web stream. Page views are sent by trackPage below, which leaves out form pages.
// Keep "Enhanced measurement" off for this stream in Google Analytics: it counts every page a second time,
// form pages included.
const GA_ID = "G-B2K8YKZFTM";
const ADS_ID = "AW-18622248823";
// Google Ads conversion "Website phone tap": a tap on an admissions phone link, on any page.
const PHONE_CONVERSION = `${ADS_ID}/VWA4COrrqc4dEPfu469F`;
const ADMISSIONS_PHONE_LINKS = 'a[href$="9000994842"], a[href$="8055778999"]';
// Google Tag Manager container for aims.ac.in. It holds a Google Ads tag and receives page views,
// so it only loads for visitors who allow both analytics and advertising cookies.
const GTM_ID = "GTM-KC3P6SPC";

const loaded = { analytics: false, ads: false, gtm: false };
let consentSent = false;
let lastPage: { page: PublicPage | undefined; pathname: string } | undefined;
let countedPath: string | undefined;
let previousPage: string | undefined;

const dataLayer = () => ((window as AnalyticsWindow).dataLayer ??= []);

const gtag: (...args: unknown[]) => void = function () {
  // The Google tag expects each queued command as an arguments object.
  // eslint-disable-next-line prefer-rest-params
  dataLayer().push(arguments);
};

/** Tracking only ever runs on the live site, never in development or on localhost. */
const trackingAvailable = () =>
  import.meta.env.PROD && typeof window !== "undefined" && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);

/** Form and confirmation pages can involve personal or health information. */
const isPrivatePath = (pathname: string) => /(?:^|\/)(apply|feedback|thank-you)(?:\/|$)/i.test(pathname);

/** Removes Google's first-party cookies and storage for every category the visitor has not allowed. */
function clearDisallowed() {
  const consent = getConsent();
  const host = location.hostname.replace(/^www\./, "");
  const disallowed = (name: string) =>
    (!consent?.analytics && /^_ga(_|$)/.test(name)) || (!consent?.ads && /^_(gcl|gac)_/.test(name));

  for (const raw of document.cookie.split(";")) {
    const name = raw.split("=")[0].trim();
    if (!disallowed(name)) continue;
    for (const domain of ["", `; domain=${host}`, `; domain=.${host}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
  }
  try {
    Object.keys(localStorage).filter(disallowed).forEach((key) => localStorage.removeItem(key));
  } catch {
    // Storage blocked: nothing was saved there.
  }
}

function loadScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

/** Loads the Google tags the visitor has allowed, once each. Nothing from Google tracking loads before that. */
function startAllowedTags() {
  const consent = getConsent();
  if (!trackingAvailable() || !consent || (!consent.analytics && !consent.ads)) return;
  const on = (allowed: boolean) => (allowed ? "granted" : "denied");

  gtag("consent", consentSent ? "update" : "default", {
    analytics_storage: on(consent.analytics),
    ad_storage: on(consent.ads),
    ad_user_data: on(consent.ads),
    // Adverts are measured, never personalised: visitors may be reading about health conditions.
    ad_personalization: "denied",
  });
  if (!consentSent) {
    consentSent = true;
    // Stops the Google tag picking up email addresses and phone numbers typed into forms.
    gtag("set", { allow_enhanced_conversions: false });
    gtag("js", new Date());
  }

  if (consent.ads && !loaded.ads) {
    loaded.ads = true;
    gtag("config", ADS_ID, { allow_enhanced_conversions: false });
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`);
  }
  if (consent.analytics && !loaded.analytics) {
    loaded.analytics = true;
    gtag("config", GA_ID, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
  }
  if (consent.analytics && consent.ads && !loaded.gtm) {
    loaded.gtm = true;
    dataLayer().push({ "gtm.start": Date.now(), event: "gtm.js" });
    loadScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`);
  }
}

/** Counts a page view, if analytics is allowed. Called on every route change. */
export function trackPage(page: PublicPage | undefined, pathname: string) {
  lastPage = { page, pathname }; // so it can be counted if the visitor accepts while on it
  if (!trackingAvailable() || !getConsent()?.analytics || pathname === countedPath) return;
  countedPath = pathname;

  if (!page || isPrivatePath(pathname)) {
    previousPage = undefined;
    return;
  }
  const view = { page_title: page.title, page_location: page.url, page_referrer: previousPage ?? "" };
  gtag("event", "page_view", { ...view, send_to: GA_ID });
  if (loaded.gtm) dataLayer().push({ event: "page_view", page_path: pathname, ...view });
  previousPage = page.url;
}

/** Phone and WhatsApp taps: the two ways visitors contact admissions without a form. */
function trackContactTap(e: MouseEvent) {
  const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href^="tel:"], a[href*="wa.me/"]') : null;
  const consent = getConsent();
  if (!link || !consent) return;
  if (consent.ads && link.matches(ADMISSIONS_PHONE_LINKS)) {
    gtag("event", "conversion", { send_to: PHONE_CONVERSION });
  }
  if (consent.analytics && previousPage) {
    gtag("event", "contact_tap", {
      send_to: GA_ID,
      method: link.protocol === "tel:" ? "phone" : "whatsapp",
      page_location: previousPage,
    });
  }
}

if (typeof window !== "undefined") {
  clearDisallowed();
  if (trackingAvailable()) {
    startAllowedTags();
    document.addEventListener("click", trackContactTap, true);
    onConsentChange(() => {
      const consent = getConsent();
      clearDisallowed();
      // A Google tag cannot be unloaded, so withdrawing consent restarts the page without it.
      if ((loaded.ads && !consent?.ads) || (loaded.analytics && !consent?.analytics) || (loaded.gtm && !(consent?.ads && consent.analytics))) {
        location.reload();
        return;
      }
      startAllowedTags();
      if (lastPage) trackPage(lastPage.page, lastPage.pathname);
    });
  }
}
