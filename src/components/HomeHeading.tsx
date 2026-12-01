import type { ReactNode } from "react";

/**
 * Home-page section heading pieces, styled after the "Get in touch / Contact Us" header:
 * a glowing orange pill, an extra-bold navy title whose last word carries an orange → blue
 * gradient, a matching accent bar, and dark intro text.
 */

/** Glowing orange label with a pulsing dot. */
export function HeadingPill({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#F97316]/10 px-4 py-1.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.24em] text-[#EA580C] shadow-[0_0_24px_rgba(249,115,22,0.18)] dark:text-[#FDBA74] ${className}`}
    >
      <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-[#F97316]" />
      {children}
    </span>
  );
}

/** Section title; the last word is drawn in the orange → blue gradient. */
export function HeadingTitle({ text, className = "" }: { text: string; className?: string }) {
  const cut = text.lastIndexOf(" ");
  const lead = cut === -1 ? "" : text.slice(0, cut + 1);
  const accent = cut === -1 ? text : text.slice(cut + 1);
  return (
    <h2
      className={`mt-5 font-['Manrope',sans-serif] text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#0b1f45] dark:text-white leading-[1.08] tracking-tight ${className}`}
    >
      {lead}
      <span className="bg-linear-to-r from-[#F97316] via-[#FB923C] to-[#2563EB] bg-clip-text text-transparent">{accent}</span>
    </h2>
  );
}

/** Orange → blue accent bar under the title. Centred unless `left`. */
export function HeadingBar({ left = false }: { left?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`mt-5 block h-1.5 w-28 rounded-full bg-linear-to-r from-[#F97316] via-[#FB923C] to-[#2563EB] ${left ? "" : "mx-auto"}`}
    />
  );
}

/** Intro paragraph style under a heading. */
export const HEADING_TEXT = "mt-5 text-[#1f2937] dark:text-slate-200 text-base sm:text-lg leading-relaxed font-medium";
