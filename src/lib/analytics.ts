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

function loadScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.src = src;
  document.head.appendChild(script);
}

export function trackPage(page: PublicPage | undefined, pathname: string) {
  if (!import.meta.env.PROD) return;
  if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) return;
  if (pathname === previousPath) return;
  previousPath = pathname;

  // Form and confirmation pages can involve personal or health information.
  if (!page || /(?:^|\/)(apply|feedback|thank-you)(?:\/|$)/i.test(pathname)) {
    previousPage = undefined;
    return;
  }

  if (!gtmLoaded) {
    gtmLoaded = true;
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
