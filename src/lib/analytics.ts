import { getConsent, onConsentChange } from "./consent";

type AnalyticsWindow = Window & { dataLayer?: unknown[] };
type PublicPage = { title: string; url: string };

const id = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
let initialized = false;
let previousPage: string | undefined;
let previousPath: string | undefined;

const gtag: (...args: unknown[]) => void = function () {
  const analyticsWindow = window as AnalyticsWindow;
  // The Google tag expects each queued command as an arguments object.
  // eslint-disable-next-line prefer-rest-params
  (analyticsWindow.dataLayer ??= []).push(arguments);
};

/** Analytics can only ever run on the live site with a valid measurement ID. */
const analyticsAvailable = () =>
  import.meta.env.PROD && !!id && /^G-[A-Z0-9]+$/.test(id) && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);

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

if (typeof window !== "undefined") onConsentChange((choice) => {
  if (!analyticsAvailable()) return;
  const flag = `ga-disable-${id}`;
  if (choice === "granted") {
    (window as unknown as Record<string, boolean>)[flag] = false;
    if (pending) {
      const { page, pathname } = pending;
      pending = null;
      previousPath = undefined;
      trackPage(page, pathname);
    }
  } else {
    // Stop any further hits and remove the cookies Google Analytics already set.
    (window as unknown as Record<string, boolean>)[flag] = true;
    clearAnalyticsCookies();
  }
});

export function trackPage(page: PublicPage | undefined, pathname: string) {
  if (!analyticsAvailable()) return;
  // Nothing optional loads until the visitor accepts analytics cookies.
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
    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    document.head.appendChild(script);
  }

  gtag("event", "page_view", {
    page_title: page.title,
    page_location: page.url,
    page_referrer: previousPage ?? "",
  });
  previousPage = page.url;
}
