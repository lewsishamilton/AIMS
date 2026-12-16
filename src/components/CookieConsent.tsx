import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { BarChart3, Cookie, ShieldCheck, X } from "lucide-react";
import { getConsent, onConsentChange, onConsentOpen, setConsent, type ConsentChoice } from "../lib/consent";

/**
 * Cookie settings banner, opened with openConsentSettings() (Cookie Settings on the Privacy Policy page).
 * "Accept all" allows Google Tag Manager / Analytics, "Essential only" keeps them off.
 */
export default function CookieConsent() {
  // The first-visit banner is plain HTML in index.html (so it shows instantly); this one only opens from Cookie Settings.
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<ConsentChoice | null>(() => (typeof window !== "undefined" ? getConsent() : null));

  useEffect(() => onConsentOpen(() => setOpen(true)), []);
  // Keep the shown status in step with a choice made in the instant (HTML) banner.
  useEffect(() => onConsentChange(setCurrent), []);

  const choose = (choice: ConsentChoice) => {
    setConsent(choice);
    setCurrent(choice);
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-title"
          aria-describedby="cookie-text"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-3xl sm:bottom-5"
        >
          <div className="rounded-[26px] bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB] p-[2px] shadow-[0_24px_60px_rgba(11,31,69,0.35)]">
            <div className="relative overflow-hidden rounded-[24px] bg-white p-5 sm:p-6 dark:bg-[#0b1626]">
              {current !== null && (
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close cookie settings"
                  className="absolute right-3 top-3 rounded-full p-1.5 text-black/60 transition-colors hover:bg-black/5 hover:text-black dark:text-white/70 dark:hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[#F59E0B] to-[#EA580C] text-white shadow-[0_10px_24px_rgba(249,115,22,0.35)]">
                  <Cookie className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <h2 id="cookie-title" className="font-['Manrope',sans-serif] text-lg font-extrabold text-[#0b1f45] sm:text-xl dark:text-white">
                    Cookies on the AIMS website
                  </h2>
                  <p id="cookie-text" className="mt-1.5 text-sm font-medium leading-relaxed text-black sm:text-[15px] dark:text-slate-200">
                    We use essential storage so the site works, and, only if you agree, Google Analytics cookies to count visits to
                    public pages. Form entries are never sent to analytics.{" "}
                    <Link to="/privacy-policy" onClick={() => setOpen(false)} className="font-bold text-[#C2410C] underline underline-offset-2 dark:text-[#FDBA74]">
                      Privacy Policy
                    </Link>
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2 text-xs font-bold sm:text-[13px]">
                    <li className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-[#047857] dark:bg-white/10 dark:text-[#6EE7B7]">
                      <ShieldCheck className="h-3.5 w-3.5" /> Essential: always on
                    </li>
                    <li className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-[#1D4ED8] dark:bg-white/10 dark:text-[#93C5FD]">
                      <BarChart3 className="h-3.5 w-3.5" /> Analytics: {current === "granted" ? "on" : "off unless you accept"}
                    </li>
                  </ul>
                  <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => choose("granted")}
                      className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-[#F97316] to-[#EA580C] px-6 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(249,115,22,0.35)] transition-transform hover:-translate-y-0.5 sm:text-base"
                    >
                      Accept all
                    </button>
                    <button
                      type="button"
                      onClick={() => choose("denied")}
                      className="inline-flex items-center justify-center rounded-full border border-[#0b1f45]/20 bg-white px-6 py-2.5 text-sm font-bold text-[#0b1f45] transition-colors hover:bg-[#F8FAFC] sm:text-base dark:border-white/20 dark:bg-white/5 dark:text-white"
                    >
                      Essential only
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
