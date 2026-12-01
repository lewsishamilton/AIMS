import React from "react";
import type { ContentBlock } from "../data/types";

/**
 * Shared renderer for `ContentBlock[]` content.
 * Used by DepartmentFacultyPage and every static page in `data/pages`.
 */

type SectionGroup =
  | { type: "full"; section: ContentBlock }
  | { type: "grid"; sections: ContentBlock[] };

export function groupSections(sections: ContentBlock[]): SectionGroup[] {
  const groups: SectionGroup[] = [];
  let currentHalfGroup: ContentBlock[] = [];

  for (const s of sections) {
    if (s.layout === "half" || s.layout === "third") {
      // A switch between half and third starts a new row group.
      if (currentHalfGroup.length > 0 && currentHalfGroup[0].layout !== s.layout) {
        groups.push({ type: "grid", sections: currentHalfGroup });
        currentHalfGroup = [];
      }
      currentHalfGroup.push(s);
    } else {
      if (currentHalfGroup.length > 0) {
        groups.push({ type: "grid", sections: [...currentHalfGroup] });
        currentHalfGroup = [];
      }
      groups.push({ type: "full", section: s });
    }
  }

  if (currentHalfGroup.length > 0) {
    groups.push({ type: "grid", sections: currentHalfGroup });
  }

  return groups;
}

export const CARD_CLASS =
  "rounded-[26px] border border-[#dce8ee] dark:border-white/10 bg-white dark:bg-white/[0.04] dark:backdrop-blur-xl p-6 sm:p-8 shadow-xs dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)]";

/** Premium card used on department pages: orange-to-blue top edge, soft glow, lift on hover. */
const PREMIUM_CARD_CLASS =
  "group relative h-full overflow-hidden rounded-[28px] border border-[#e6edf3] bg-linear-to-br from-white via-white to-[#FFF7ED]/60 p-6 sm:p-9 shadow-[0_14px_40px_rgba(19,42,82,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_56px_rgba(19,42,82,0.14)] dark:border-white/10 dark:from-white/[0.05] dark:via-white/[0.04] dark:to-white/[0.02] dark:backdrop-blur-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)]";

export function renderContentBlock(block: ContentBlock, key: string | number) {
  return (
    <div key={key} className={`${PREMIUM_CARD_CLASS} flex flex-col justify-between`}>
      {/* Accent edge and corner glow */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#F47B20] via-[#F59E0B] to-[#1D4ED8]" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#F47B20]/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100 dark:bg-[#F47B20]/15" />
      {/* Light sweep across the card on hover */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/60 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[130%] group-hover:opacity-100 dark:via-white/10" />
      <div className="relative">
        {block.badges && block.badges.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {block.badges.map((badge, bIdx) => (
              <span
                key={bIdx}
                className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-[0.08em] text-white bg-linear-to-r from-[#132a52] to-[#1D4ED8] shadow-[0_6px_16px_rgba(29,78,216,0.25)]"
              >
                {badge}
              </span>
            ))}
          </div>
        )}

        {block.title && (
          <div className="mb-4">
            <h3 className="font-['Manrope',sans-serif] text-2xl sm:text-[30px] lg:text-[34px] font-extrabold leading-tight tracking-tight">
              <span className="bg-linear-to-r from-[#0d2346] via-[#1D4ED8] to-[#D9581A] bg-clip-text text-transparent dark:from-white dark:via-[#93C5FD] dark:to-[#FDBA74]">
                {block.title}
              </span>
            </h3>
            <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-linear-to-r from-[#F47B20] to-[#FDBA74] transition-all duration-500 group-hover:w-28" />
          </div>
        )}

        {block.subtitle && (
          <p className="text-sm sm:text-base font-bold uppercase tracking-[0.06em] text-[#C2410C] dark:text-[#FDBA74] mb-4">
            {block.subtitle}
          </p>
        )}

        {block.content && (
          <div className="space-y-4 text-base sm:text-lg font-medium text-black text-justify [hyphens:auto] dark:text-slate-100 leading-[1.8] mb-4">
            {Array.isArray(block.content) ? (
              block.content.map((p, pIdx) => <p key={pIdx}>{p}</p>)
            ) : (
              <p>{block.content}</p>
            )}
          </div>
        )}

        {block.bullets && block.bullets.length > 0 && (
          <ul className="space-y-3.5 mt-4">
            {block.bullets.map((bullet, bulletIdx) => (
              <li
                key={bulletIdx}
                className="flex items-start gap-3 text-base sm:text-[17px] font-medium text-black dark:text-slate-100 leading-relaxed"
              >
                <span className="w-6 h-6 rounded-full bg-linear-to-br from-[#F47B20] to-[#D9581A] text-white flex items-center justify-center text-xs flex-shrink-0 mt-0.5 font-bold shadow-[0_4px_10px_rgba(244,123,32,0.35)]">
                  ✓
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export const ContentSections: React.FC<{ sections: ContentBlock[] }> = ({
  sections,
}) => (
  <div className="space-y-8">
    {groupSections(sections).map((group, gIdx) => {
      if (group.type === "full") {
        return renderContentBlock(group.section, `full-${gIdx}`);
      }
      return (
        <div
          key={`grid-${gIdx}`}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
        >
          {group.sections.map((sec, sIdx) =>
            renderContentBlock(sec, `half-${gIdx}-${sIdx}`)
          )}
        </div>
      );
    })}
  </div>
);
