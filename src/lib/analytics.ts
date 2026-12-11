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

export function trackPage(page: PublicPage | undefined, pathname: string) {
  if (!import.meta.env.PROD || !id || !/^G-[A-Z0-9]+$/.test(id)) return;
  if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) return;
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
