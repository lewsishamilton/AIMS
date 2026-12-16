import { getConsent, onConsentChange } from "./consent";

type AnalyticsWindow = Window & { dataLayer?: unknown[] };
type PublicPage = { title: string; url: string };

const id = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
const gaEnabled = !!id && /^G-[A-Z0-9]+$/.test(id);
// Google Tag Manager container for aims.ac.in. Tags (GA4 etc.) are managed at tagmanager.google.com;
// they should fire on the "page_view" event pushed below, since this is a single-page app.
const GTM_ID = "GTM-KC3P6SPC";
let initialized = false;
let gtmLoaded = false;
let previousPage: string | undefined;
let previousPath: string | undefined;

const dataLayer = () => ((window as AnalyticsWindow).dataLayer ??= []);

const gtag: (...args: unknown[]) => void = function () {
  // The Google tag expects each queued command as an arguments object.
  // eslint-disable-next-line prefer-rest-params
  dataLayer().push(arguments);
};

/** Tracking only ever runs on the live site, never in development or on localhost. */
const trackingAvailable = () =>
  import.meta.env.PROD && typeof window !== "undefined" && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);

// The page being viewed while consent is still undecided, so it can be counted if the visitor accepts.
let pending: { page: PublicPage | undefined; pathname: string } | null = null;

/** Removes Google Analytics cookies (_ga, _ga_<id>) for this site. */
function clearAnalyticsCookies() {
  const host = location.hostname.replace(/^www\./, "");
  for (const raw of document.cookie.split(";")) {
    const name = raw.split("=")[0].trim();
    if (!/^_ga(_|$)/.test(name)) continue;
    for (const domain of ["", `; domain=${host}`, `; domain=.${host}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
  }
}

if (typeof window !== "undefined") {
  onConsentChange((choice) => {
    if (!trackingAvailable()) return;
    const gaFlag = gaEnabled ? `ga-disable-${id}` : null;
    if (choice === "granted") {
      if (gaFlag) (window as unknown as Record<string, boolean>)[gaFlag] = false;
      // Tags already loaded this visit (GTM) may resume.
      if (gtmLoaded) gtag("consent", "update", { analytics_storage: "granted" });
      if (pending) {
        const { page, pathname } = pending;
        pending = null;
        previousPath = undefined;
        trackPage(page, pathname);
      }
    } else {
      // Stop further hits from GTM and GA, and remove the cookies Google Analytics already set.
      if (gtmLoaded) gtag("consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
      if (gaFlag) (window as unknown as Record<string, boolean>)[gaFlag] = true;
      clearAnalyticsCookies();
    }
  });
}

function loadScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.src = src;
  document.head.appendChild(script);
}

export function trackPage(page: PublicPage | undefined, pathname: string) {
  if (!trackingAvailable()) return;
  // Nothing optional (GTM or GA) loads until the visitor accepts cookies in the banner.
  if (getConsent() !== "granted") {
    pending = { page, pathname };
    return;
  }
  if (pathname === previousPath) return;
  previousPath = pathname;

  // Form and confirmation pages can involve personal or health information.
  if (!page || /(?:^|\/)(apply|feedback|thank-you)(?:\/|$)/i.test(pathname)) {
    previousPage = undefined;
    return;
  }

  if (!gtmLoaded) {
    gtmLoaded = true;
    // Google Consent Mode: analytics allowed (the visitor accepted), advertising storage never.
    gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    dataLayer().push({ "gtm.start": Date.now(), event: "gtm.js" });
    loadScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`);
  }
  dataLayer().push({
    event: "page_view",
    page_title: page.title,
    page_location: page.url,
    page_path: pathname,
    page_referrer: previousPage ?? "",
  });

  if (gaEnabled) sendToGa(page);
  previousPage = page.url;
}

/** Optional direct GA4 (VITE_GA_MEASUREMENT_ID), for when GA4 is not set up inside the GTM container. */
function sendToGa(page: PublicPage) {
  if (!initialized) {
    initialized = true;
    gtag("js", new Date());
    gtag("config", id, {
      send_page_view: false,
      page_location: page.url,
      page_referrer: "",
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${id}`);
  }

  gtag("event", "page_view", {
    page_title: page.title,
    page_location: page.url,
    page_referrer: previousPage ?? "",
  });
}
