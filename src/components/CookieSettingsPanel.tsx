import { useEffect, useState } from "react";
import { Cookie, Settings2 } from "lucide-react";
import { getConsent, onConsentChange, openConsentSettings, type ConsentChoice } from "../lib/consent";

/** "Cookie settings" panel at the foot of the Privacy Policy page: shows the current choice and reopens the banner. */
export default function CookieSettingsPanel() {
  const [choice, setChoice] = useState<ConsentChoice | null>(() => (typeof window !== "undefined" ? getConsent() : null));
  useEffect(() => onConsentChange(setChoice), []);

  const status =
    choice === "granted" ? "Analytics cookies are on." : choice === "denied" ? "Analytics cookies are off." : "You have not chosen yet.";

  return (
    <section className="flex flex-col gap-5 rounded-[28px] border border-black/[0.06] bg-white p-6 shadow-[0_16px_40px_rgba(19,42,82,0.10)] sm:flex-row sm:items-center sm:justify-between sm:p-8 dark:border-white/10 dark:bg-white/[0.04]">
      <div className="flex items-start gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[#F59E0B] to-[#EA580C] text-white shadow-[0_10px_24px_rgba(249,115,22,0.35)]">
          <Cookie className="h-7 w-7" />
        </span>
        <div>
          <h2 className="font-['Manrope',sans-serif] text-2xl font-extrabold text-[#0b1f45] dark:text-white">Cookie Settings</h2>
          <p className="mt-1 text-base font-medium text-black sm:text-lg dark:text-slate-200">
            {status} You can change your choice at any time.
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={openConsentSettings}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#F97316] to-[#EA580C] px-6 py-3 text-base font-bold text-white shadow-[0_8px_20px_rgba(249,115,22,0.35)] transition-transform hover:-translate-y-0.5"
      >
        <Settings2 className="h-5 w-5" /> Change cookie settings
      </button>
    </section>
  );
}
