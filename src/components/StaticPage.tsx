import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { ContentBlock } from "../data/types";
import type { LucideIcon } from "lucide-react";
import type { PageMedia } from "../data/pageImages";
import { DEFAULT_MEDIA } from "../data/pageImages";
import OpdSchedule from "./OpdSchedule";
import AdmittedStudentsList from "./AdmittedStudentsList";
import SeatMatrix from "./SeatMatrix";
import ApplicationForms from "./ApplicationForms";
import ComplaintsFeedbackForm from "./ComplaintsFeedbackForm";
import CampusVirtualTour from "./CampusVirtualTour";
import { UniversityAffiliationDocs } from "./DocumentList";
import PageHero from "./PageHero";
import RecruitmentShowcase from "./RecruitmentShowcase";
import AdmissionsShowcase from "./AdmissionsShowcase";
import { groupSections } from "./ContentBlocks";
import PgProgrammesShowcase from "./PgProgrammesShowcase";
import AcademicFacilitiesShowcase from "./AcademicFacilitiesShowcase";
import { InsuranceIntro, InsuranceRoutes } from "./InsuranceShowcase";
import { FeedbackCommittees, FeedbackContact, FeedbackLadder, FeedbackPair } from "./FeedbackShowcase";
import CookieSettingsPanel from "./CookieSettingsPanel";
import { CharterIntro, CharterList, CharterNotice, CharterTiles, StayDischarge, StayIntro } from "./CharterShowcase";
import SpecialitiesShowcase, {
  CampusLifeShowcase,
  CentresIntro,
  CentresShowcase,
  DiagnosticsIntro,
  DiagnosticsShowcase,
  HospitalFacilitiesShowcase,
  SuperSpecialitiesShowcase,
} from "./SpecialitiesShowcase";
import { EmergencyCapabilities, EmergencyContact, EmergencyGuide, EmergencyIntro } from "./EmergencyShowcase";
import { AdmissionsDesk, AdmissionsIntro, AdmissionsSteps } from "./AdmissionsOverview";
import { ApprovalsCards, ApprovalsConsent, ApprovalsDocs, ApprovalsIntro, ApprovalsVerify } from "./ApprovalsShowcase";
import {
  CriteriaCategories,
  CriteriaDocuments,
  CriteriaNote,
  CriteriaRequirements,
  MbbsCurriculum,
  MbbsEligibility,
  MbbsLearning,
  MbbsOverview,
  MbbsPhases,
} from "./MbbsShowcase";
import ResidencyYears from "./ResidencyYears";
import { ClinicalResearch, PgAdmissionsOffice, PgEligibility } from "./PgOverviewSections";

export interface PageCard {
  name: string;
  description?: string;
  bullets?: string[];
  badges?: string[];
  image?: string;
  meta?: string;
  /** Optional call to action at the foot of the card. */
  link?: { label: string; path: string };
}

export interface StaticPageDef {
  /** Small label above the page title. */
  eyebrow?: string;
  title: string;
  subtitle?: string;
  /** Prose / list content. A block gets a photo only where the manifest maps one. */
  sections?: ContentBlock[];
  /** Card grid, for list-shaped pages (specialities, facilities, programs). */
  cardsTitle?: string;
  cardsSubtitle?: string;
  cards?: PageCard[];
  cardColumns?: 2 | 3;
  /** Title of the section the card grid follows. Omit to place the cards after all sections. */
  cardsAfter?: string;
  /** Related pages shown at the bottom. */
  quickLinks?: { name: string; path: string }[];
  /** Closing call-to-action strip. */
  cta?: { text: string; label: string; path: string };
  /** Hero and supporting photography, supplied from the media manifest. */
  media?: PageMedia;
  /** Larger, black, justified body text (for reading-heavy pages). */
  readable?: boolean;
}

/** Body-text style for the page: the default muted grey, or the larger, black, justified "readable" one. */
const ReadableContext = React.createContext(false);
const useBodyText = (fallback: string) =>
  React.useContext(ReadableContext)
    ? "text-base leading-[1.8] text-[#111] text-left sm:text-justify [hyphens:auto] sm:text-[17px] lg:text-lg dark:text-slate-200"
    : fallback;

const EASE = [0.22, 1, 0.36, 1] as const;

/** Scroll-triggered fade-and-rise, used for every block on the page. */
const Reveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className, delay = 0 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 34 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-70px" }}
    transition={{ duration: 0.7, ease: EASE, delay }}
  >
    {children}
  </motion.div>
);

/** Photograph in a rounded frame that lifts and zooms on hover. */
const Frame: React.FC<{
  src: string;
  alt: string;
  className?: string;
  ratio?: string;
}> = ({ src, alt, className = "", ratio = "aspect-[4/3]" }) => (
  <div
    className={`group relative ${ratio} w-full overflow-hidden rounded-[28px] border border-white/60 dark:border-white/10 shadow-[0_18px_44px_rgba(15,23,42,0.16)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.5)] ${className}`}
  >
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.07]"
    />
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b172a]/45 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-40" />
  </div>
);

/** The site-wide kicker: a rule either side of small, wide-tracked caps. */
const Eyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="inline-flex items-center gap-3">
    <span className="h-[1.5px] w-8 flex-shrink-0 bg-[#cbd5e1] sm:w-10 dark:bg-white/20" />
    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#4b6382] sm:text-[13px] dark:text-teal-400">
      {children}
    </span>
    <span className="h-[1.5px] w-8 flex-shrink-0 bg-[#cbd5e1] sm:w-10 dark:bg-white/20" />
  </div>
);

/** `columns` splits long checklists into two, so they do not run down the page. */
const Bullets: React.FC<{ items: string[]; columns?: boolean }> = ({
  items,
  columns = false,
}) => {
  const text = useBodyText("text-sm sm:text-[15px] leading-relaxed text-[#596d86] dark:text-slate-300");
  return (
  <ul
    className={`mt-5 space-y-3 ${
      columns ? "sm:grid sm:grid-cols-2 sm:gap-x-7 sm:space-y-0 sm:gap-y-3" : ""
    }`}
  >
    {items.map((b, i) => (
      <li
        key={i}
        className={`flex items-start gap-3 ${text}`}
      >
        <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#1f3351]/10 text-[11px] font-bold text-[#1f3351] dark:bg-teal-500/20 dark:text-teal-300">
          ✓
        </span>
        <span className="min-w-0 flex-1">{b}</span>
      </li>
    ))}
  </ul>
  );
};

/** Premium gradients for large badges, in order: royal blue, gold, emerald. */
const PREMIUM_BADGES = [
  "from-[#1E3A8A] via-[#2563EB] to-[#3B82F6] shadow-[0_10px_24px_rgba(37,99,235,0.35)]",
  "from-[#B45309] via-[#D97706] to-[#F59E0B] shadow-[0_10px_24px_rgba(217,119,6,0.35)]",
  "from-[#047857] via-[#059669] to-[#10B981] shadow-[0_10px_24px_rgba(5,150,105,0.35)]",
];

const Badges: React.FC<{ items: string[]; large?: boolean }> = ({ items, large = false }) =>
  large ? (
    // One row, one equal column per badge; a long label wraps inside its own pill rather than dropping a line.
    <div className="mb-5 grid gap-2 sm:gap-2.5" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
      {items.map((b, i) => (
        <span
          key={i}
          className={`relative flex items-center justify-center overflow-hidden rounded-2xl bg-linear-to-r px-2 py-2.5 text-center text-[11px] font-extrabold uppercase leading-tight tracking-[0.06em] text-white ring-1 ring-white/30 sm:px-3 sm:text-[13px] xl:text-sm ${PREMIUM_BADGES[i % PREMIUM_BADGES.length]}`}
        >
          {/* Soft top sheen for a polished look. */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-white/15" />
          <span className="relative">{b}</span>
        </span>
      ))}
    </div>
  ) : (
  <div className="mb-4 flex flex-wrap gap-2">
    {items.map((b, i) => (
      <span
        key={i}
        className="rounded-full bg-[#1f3351] px-3.5 py-1 text-[11px] font-semibold text-white dark:bg-teal-600"
      >
        {b}
      </span>
    ))}
  </div>
);

/* ──────────────────────── Sections ──────────────────────── */

/**
 * A section the manifest has a photograph for: picture one side, words the
 * other, sides alternating down the page.
 */
const SplitSection: React.FC<{
  block: ContentBlock;
  image: string;
  ratio?: string;
  flip: boolean;
}> = ({ block, image, ratio, flip }) => (
  // largeText sections grow the photograph vertically: on desktop it stretches to the full height of the text.
  <Reveal
    className={`grid gap-8 lg:grid-cols-2 lg:gap-14 ${block.largeText ? "lg:items-stretch" : "items-center"}`}
  >
    <div className={`${flip ? "lg:order-2" : ""} ${block.largeText ? "lg:h-full" : ""}`}>
      <Frame
        src={image}
        alt={block.title ?? "AIMS"}
        ratio={block.largeText ? `${ratio ?? "aspect-[4/3]"} lg:aspect-auto lg:h-full lg:min-h-[520px]` : ratio}
      />
    </div>
    <div className={flip ? "lg:order-1" : ""}>
      <SectionBody block={block} />
    </div>
  </Reveal>
);

/**
 * A section with no photograph. Rather than pad it with a stock picture, the
 * heading sits in its own column against the text — an editorial two-column
 * measure that carries the width on its own.
 */
const ProseSection: React.FC<{ block: ContentBlock }> = ({ block }) => {
  const text = useBodyText("text-sm leading-relaxed text-[#596d86] dark:text-slate-300 sm:text-[15px]");
  return (
  <Reveal className="grid gap-5 border-t border-[#e4ecf2] pt-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 dark:border-white/10">
    <div className="lg:sticky lg:top-28 lg:self-start">
      {block.badges && block.badges.length > 0 && <Badges items={block.badges} />}
      {block.title && (
        <h2 className="font-['Manrope',sans-serif] text-2xl font-bold leading-tight tracking-tight text-[#162740] dark:text-white sm:text-3xl lg:text-[32px]">
          {block.title}
        </h2>
      )}
      {block.subtitle && (
        <p className="mt-2.5 text-xs font-semibold uppercase tracking-wider text-[#4b6382] dark:text-teal-400 sm:text-[13px]">
          {block.subtitle}
        </p>
      )}
    </div>
    <div>
      {block.content && (
        <div className={`space-y-3.5 ${text}`}>
          {Array.isArray(block.content) ? (
            block.content.map((para, i) => <p key={i}>{para}</p>)
          ) : (
            <p>{block.content}</p>
          )}
        </div>
      )}
      {block.bullets && block.bullets.length > 0 && (
        <Bullets items={block.bullets} columns={block.bullets.length > 4} />
      )}
    </div>
  </Reveal>
  );
};

/** Title, prose and bullets — shared by the photo and no-photo layouts. */
const SectionBody: React.FC<{ block: ContentBlock }> = ({ block }) => {
  const defaultText = useBodyText("text-sm leading-relaxed text-[#596d86] dark:text-slate-300 sm:text-base");
  // largeText: a size step up for both heading and body, with near-black body text.
  const text = block.largeText
    ? "text-base leading-[1.8] font-medium text-[#0b0b0b] text-justify [hyphens:auto] dark:text-slate-100 sm:text-lg lg:text-xl"
    : defaultText;
  const headingSize = block.largeText
    ? "text-3xl sm:text-4xl lg:text-[44px]"
    : "text-2xl sm:text-3xl lg:text-[32px]";
  return (
  <>
    {block.badges && block.badges.length > 0 && <Badges items={block.badges} large={block.largeText} />}
    {block.title && (
      <h2 className={`font-['Manrope',sans-serif] font-bold leading-tight tracking-tight text-[#162740] dark:text-white ${headingSize}`}>
        {block.title}
      </h2>
    )}
    {block.subtitle && (
      <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#4b6382] dark:text-teal-400 sm:text-[13px]">
        {block.subtitle}
      </p>
    )}
    {block.content && (
      <div className={`mt-4 space-y-3.5 ${text}`}>
        {Array.isArray(block.content) ? (
          block.content.map((para, i) => <p key={i}>{para}</p>)
        ) : (
          <p>{block.content}</p>
        )}
      </div>
    )}
    {block.bullets && block.bullets.length > 0 && <Bullets items={block.bullets} />}
  </>
  );
};

/**
 * Half-width blocks sit side by side as numbered tiles. They take a photograph
 * only where the manifest names one, so a set of procedural steps stays clean.
 */
const TileGrid: React.FC<{
  blocks: ContentBlock[];
  imageFor: (block: ContentBlock) => string | undefined;
  startIndex: number;
}> = ({ blocks, imageFor, startIndex }) => {
  const cols = blocks[0]?.layout === "third" ? 3 : 2;
  const text = useBodyText("text-sm leading-relaxed text-[#596d86] dark:text-slate-300");
  return (
  <div className={`grid gap-6 sm:gap-7 ${cols === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
    {blocks.map((block, i) => {
      const image = imageFor(block);
      return (
        <Reveal key={i} delay={(i % cols) * 0.1}>
          <article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-[#e4ecf2] bg-white shadow-[0_10px_30px_rgba(15,23,42,0.07)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_22px_50px_rgba(15,23,42,0.15)] dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] dark:backdrop-blur-xl">
            {image ? (
              <div className="relative h-40 w-full overflow-hidden sm:h-44">
                <img
                  src={image}
                  alt={block.title ?? "AIMS"}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b172a]/85 via-[#0b172a]/25 to-transparent" />
                {block.title && (
                  <h3 className="absolute inset-x-5 bottom-4 font-['Manrope',sans-serif] text-lg font-bold leading-snug text-white drop-shadow-sm sm:text-xl">
                    {block.title}
                  </h3>
                )}
              </div>
            ) : null}

            <div className="flex grow flex-col p-6 sm:p-7">
              <span className="mb-3 block font-['Manrope',sans-serif] text-[28px] font-extrabold leading-none text-[#1f3351]/15 dark:text-teal-400/25">
                {String(startIndex + i + 1).padStart(2, "0")}
              </span>

              {!image && block.title && (
                <h3 className="font-['Manrope',sans-serif] text-lg font-bold leading-snug text-[#162740] dark:text-white sm:text-xl">
                  {block.title}
                </h3>
              )}
              {block.badges && block.badges.length > 0 && (
                <div className="mt-3">
                  <Badges items={block.badges} />
                </div>
              )}
              {block.subtitle && (
                <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#4b6382] dark:text-teal-400">
                  {block.subtitle}
                </p>
              )}
              {block.content && (
                <div className={`mt-3 space-y-3 ${text}`}>
                  {Array.isArray(block.content) ? (
                    block.content.map((para, pi) => <p key={pi}>{para}</p>)
                  ) : (
                    <p>{block.content}</p>
                  )}
                </div>
              )}
              {block.bullets && block.bullets.length > 0 && <Bullets items={block.bullets} />}
            </div>
          </article>
        </Reveal>
      );
    })}
  </div>
  );
};

/* ─────────────────────────── Cards ─────────────────────────── */

const ImageCard: React.FC<{
  card: PageCard;
  image?: string;
  icon?: LucideIcon;
  index: number;
}> = ({ card, image, icon: Icon, index }) => (
  <Reveal delay={(index % 3) * 0.09}>
    <article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-[#e4ecf2] bg-white shadow-[0_10px_30px_rgba(15,23,42,0.07)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_26px_56px_rgba(15,23,42,0.17)] dark:border-white/10 dark:bg-white/[0.04] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] dark:backdrop-blur-xl">
      {image ? (
        <div className="relative h-52 w-full overflow-hidden sm:h-56">
          <img
            src={image}
            alt={card.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b172a] via-[#0b172a]/45 to-transparent" />
          {card.badges && card.badges.length > 0 && (
            <div className="absolute left-5 top-4 flex flex-wrap gap-2">
              {card.badges.map((b, i) => (
                <span
                  key={i}
                  className="rounded-full border border-white/25 bg-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md"
                >
                  {b}
                </span>
              ))}
            </div>
          )}
          <div className="absolute inset-x-5 bottom-4">
            <h3 className="font-['Manrope',sans-serif] text-xl font-bold leading-snug text-white drop-shadow-sm sm:text-[22px]">
              {card.name}
            </h3>
            {card.meta && (
              <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-white/75">
                {card.meta}
              </p>
            )}
          </div>
        </div>
      ) : (
        /* No photograph exists for this one — a glyph panel stands in for it. */
        <div className="relative overflow-hidden border-b border-[#e4ecf2] bg-gradient-to-br from-[#eef3f8] to-[#dce7f0] px-6 pb-5 pt-6 sm:px-7 dark:border-white/10 dark:from-white/[0.07] dark:to-white/[0.02]">
          {Icon && (
            <Icon
              aria-hidden="true"
              strokeWidth={1.25}
              className="pointer-events-none absolute -right-4 -top-4 h-32 w-32 text-[#1f3351]/10 transition-transform duration-700 group-hover:scale-110 dark:text-teal-300/15"
            />
          )}
          <span className="relative mb-3 block h-1 w-10 rounded-full bg-[#1f3351] dark:bg-teal-400" />
          <div className="relative">
            {card.badges && card.badges.length > 0 && <Badges items={card.badges} />}
            <h3 className="font-['Manrope',sans-serif] text-xl font-bold leading-snug text-[#162740] dark:text-white sm:text-[22px]">
              {card.name}
            </h3>
            {card.meta && (
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#4b6382] dark:text-teal-400">
                {card.meta}
              </p>
            )}
          </div>
        </div>
      )}

      {(card.description || card.bullets) && (
        <div className="flex grow flex-col p-6 sm:p-7">
          {card.description && (
            <p className="text-sm leading-relaxed text-[#596d86] dark:text-slate-300">
              {card.description}
            </p>
          )}
          {card.bullets && card.bullets.length > 0 && <Bullets items={card.bullets} />}
          {card.link && (
            <Link
              to={card.link.path}
              className="group/link mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#1f3351] hover:text-[#0d2346] dark:text-teal-300 dark:hover:text-teal-200"
            >
              {card.link.label}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
            </Link>
          )}
        </div>
      )}
    </article>
  </Reveal>
);

/* ─────────────────────────── Page ─────────────────────────── */

const SectionHeading: React.FC<{
  eyebrow: string;
  title: string;
  subtitle?: string;
}> = ({ eyebrow, title, subtitle }) => (
  <Reveal className="mb-9 max-w-3xl">
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2 className="mt-3 font-['Manrope',sans-serif] text-2xl font-bold leading-tight tracking-tight text-[#162740] dark:text-white sm:text-3xl lg:text-[38px]">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-3 text-sm leading-relaxed text-[#596d86] dark:text-slate-300 sm:text-base">
        {subtitle}
      </p>
    )}
  </Reveal>
);

/** Purpose-built blocks that replace prose on pages whose subject is structured. */
const PAGE_WIDGETS: Record<string, React.FC | undefined> = {
  "/patient-care/opd-timings": OpdSchedule,
  "/admissions/admitted-list": AdmittedStudentsList,
  "/admissions/seat-matrix": SeatMatrix,
  "/admissions/forms": ApplicationForms,
  "/patient-care/feedback": ComplaintsFeedbackForm,
  "/careers": RecruitmentShowcase,
  "/admissions/apply": AdmissionsShowcase,
};

/** Purpose-built layouts that replace the standard card grid (placed where the cards would go). */
const PAGE_CARD_GRIDS: Record<string, React.FC | undefined> = {
  "/academics/postgraduate": PgProgrammesShowcase,
  "/facilities/academic": AcademicFacilitiesShowcase,
  "/services/specialities": SpecialitiesShowcase,
  "/services/super-specialities": SuperSpecialitiesShowcase,
  "/services/diagnostics": DiagnosticsShowcase,
  "/facilities/hospital": HospitalFacilitiesShowcase,
  "/about/centres-of-excellence": CentresShowcase,
  "/facilities/campus-life": CampusLifeShowcase,
};

/** Purpose-built layouts for chosen sections of one page; `titles` names the section(s) each replaces. */
type SectionLayout = { titles: string[]; Layout: React.FC<{ blocks: ContentBlock[] }> };
const PAGE_SECTION_LAYOUTS: Record<string, SectionLayout[] | undefined> = {
  "/patient-care/insurance": [
    { titles: ["The Insurance Desk"], Layout: InsuranceIntro },
    { titles: ["Planned Admission", "Emergency Admission"], Layout: InsuranceRoutes },
    { titles: ["Documents Required"], Layout: CharterList },
    { titles: ["Non-Admissible Items", "Schemes & Panels"], Layout: CharterTiles },
  ],
  "/patient-care/feedback": [
    { titles: ["Who to Approach"], Layout: FeedbackLadder },
    { titles: ["What Happens Next", "Helps Us Act Faster"], Layout: FeedbackPair },
    { titles: ["Specialised Committees"], Layout: FeedbackCommittees },
    { titles: ["Reach Us"], Layout: FeedbackContact },
  ],
  "/patient-care/admission-discharge": [
    { titles: ["Getting Admitted"], Layout: StayIntro },
    { titles: ["Bring With You", "During the Stay"], Layout: CharterTiles },
    { titles: ["Discharge"], Layout: StayDischarge },
    { titles: ["Before You Leave", "Medical Records"], Layout: CharterTiles },
  ],
  "/about/centres-of-excellence": [{ titles: ["What Makes a Centre of Excellence Here"], Layout: CentresIntro }],
  "/patient-care/citizen-charter": [
    { titles: ["General Information"], Layout: CharterIntro },
    { titles: ["Working Hours", "Staff Uniform"], Layout: CharterTiles },
    { titles: ["Casualty and Emergency Services"], Layout: CharterList },
    { titles: ["OPD Services", "OPD Timings", "Diagnostic Services", "Cafeteria"], Layout: CharterTiles },
    { titles: ["Support Services and Facilities"], Layout: CharterList },
    { titles: ["Investigation Process", "Medical Certificates", "Patient Assistance", "Visiting Hours"], Layout: CharterTiles },
    { titles: ["Safety Measures"], Layout: CharterNotice },
    { titles: ["Complaints and Grievances"], Layout: CharterNotice },
    { titles: ["Eligibility for MBBS Admissions"], Layout: CharterList },
  ],
  "/services/diagnostics": [{ titles: ["One Diagnostic Campus"], Layout: DiagnosticsIntro }],
  "/services/emergency-trauma": [
    { titles: ["Round-the-Clock Casualty"], Layout: EmergencyIntro },
    { titles: ["Casualty Infrastructure", "Emergency Support Services"], Layout: EmergencyCapabilities },
    { titles: ["Emergency Contact"], Layout: EmergencyContact },
    { titles: ["What to Bring", "For Attendants"], Layout: EmergencyGuide },
  ],
  "/admissions": [
    { titles: ["How Admission Works"], Layout: AdmissionsIntro },
    {
      titles: ["Step 1 — Qualify NEET-UG", "Step 2 — Register for Counselling", "Step 3 — Web Options & Allotment", "Step 4 — Report & Verify"],
      Layout: AdmissionsSteps,
    },
    { titles: ["Talk to the Admissions Office"], Layout: AdmissionsDesk },
  ],
  "/approvals/government": [
    { titles: ["Approvals on Record"], Layout: ApprovalsIntro },
    {
      titles: ["Essentiality Certificate", "NMC Letter of Permission", "KNRUHS Affiliation Order", "Nursing Programme Approval"],
      Layout: ApprovalsCards,
    },
    { titles: ["Consent to Operate"], Layout: ApprovalsConsent },
    { titles: ["Verifying an Approval"], Layout: ApprovalsVerify },
  ],
  "/academics/mbbs": [
    { titles: ["Programme Overview"], Layout: MbbsOverview },
    { titles: ["Phase I — Pre-Clinical", "Phase II — Para-Clinical", "Phase III — Clinical"], Layout: MbbsPhases },
    { titles: ["Compulsory Rotating Internship", "Teaching & Clinical Learning"], Layout: MbbsLearning },
    { titles: ["Eligibility at a Glance"], Layout: MbbsEligibility },
  ],
  "/admissions/criteria": [
    { titles: ["Admission Categories"], Layout: CriteriaCategories },
    {
      titles: ["Educational Qualification", "NEET-UG Requirement", "Age & Nationality", "Additional Requirement for NRI Seats"],
      Layout: CriteriaRequirements,
    },
    { titles: ["Documents to Carry at Verification"], Layout: CriteriaDocuments },
    { titles: ["Please Note"], Layout: CriteriaNote },
  ],
  "/academics/postgraduate": [
    { titles: ["Year 1 — Foundations", "Year 2 — Clinical Responsibility", "Year 3 — Senior Residency"], Layout: ResidencyYears },
    { titles: ["Clinical Learning", "Research & Dissertation"], Layout: ClinicalResearch },
    { titles: ["Eligibility & Admission"], Layout: PgEligibility },
    { titles: ["Talk to the Postgraduate Admissions Office"], Layout: PgAdmissionsOffice },
  ],
};

/** Purpose-built blocks rendered below main content or cards. */
const PAGE_BOTTOM_WIDGETS: Record<string, React.FC | undefined> = {
  "/facilities/campus-life": CampusVirtualTour,
  "/approvals/government": ApprovalsDocs,
  "/approvals/university-affiliation": UniversityAffiliationDocs,
  "/academics/mbbs": MbbsCurriculum,
  "/privacy-policy": CookieSettingsPanel,
};

const StaticPage: React.FC<StaticPageDef> = ({
  eyebrow,
  title,
  subtitle,
  sections,
  cardsTitle,
  cardsSubtitle,
  cards,
  cardColumns = 3,
  cardsAfter,
  cta,
  media = DEFAULT_MEDIA,
  readable = false,
}) => {
  const { pathname } = useLocation();
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const Widget = PAGE_WIDGETS[normalizedPath] || PAGE_WIDGETS[pathname];
  const BottomWidget = PAGE_BOTTOM_WIDGETS[normalizedPath] || PAGE_BOTTOM_WIDGETS[pathname];

  const groups = sections && sections.length > 0 ? groupSections(sections) : [];
  const sectionImage = (block: ContentBlock) =>
    block.title ? media.sectionImages?.[block.title] : undefined;

  const hasCards = !!cards && cards.length > 0;

  // Work out the layout before rendering: which rows get a photograph, which
  // side it sits on, and where each tile falls in the running numbering.
  type Row =
    | { kind: "split"; block: ContentBlock; image: string; flip: boolean }
    | { kind: "prose"; block: ContentBlock }
    | { kind: "tiles"; blocks: ContentBlock[]; startIndex: number };

  const rows: Row[] = [];
  let photoRow = 0;
  let tileIndex = 0;
  for (const group of groups) {
    if (group.type === "full") {
      const image = sectionImage(group.section);
      if (image) {
        rows.push({ kind: "split", block: group.section, image, flip: photoRow % 2 === 1 });
        photoRow += 1;
      } else {
        rows.push({ kind: "prose", block: group.section });
      }
    } else {
      rows.push({ kind: "tiles", blocks: group.sections, startIndex: tileIndex });
      tileIndex += group.sections.length;
    }
  }

  // Row the card grid follows; -1 places it after every section.
  const cardsRowIndex =
    hasCards && cardsAfter
      ? rows.findIndex((r) =>
          r.kind === "tiles" ? r.blocks.some((b) => b.title === cardsAfter) : r.block.title === cardsAfter
        )
      : -1;

  const CustomCards = PAGE_CARD_GRIDS[normalizedPath];
  const sectionLayouts = PAGE_SECTION_LAYOUTS[normalizedPath] ?? [];
  const layoutFor = (blocks: ContentBlock[]) =>
    sectionLayouts.find((l) => l.titles.length === blocks.length && blocks.every((b, k) => b.title === l.titles[k]));
  const cardsGrid = !hasCards ? null : CustomCards ? (
    <CustomCards />
  ) : (
    <div>
      {cardsTitle && (
        <SectionHeading eyebrow={eyebrow ?? "AIMS"} title={cardsTitle} subtitle={cardsSubtitle} />
      )}
      <div className={`grid gap-6 sm:grid-cols-2 sm:gap-7 ${cardColumns === 3 ? "lg:grid-cols-3" : ""}`}>
        {cards!.map((card, i) => (
          <ImageCard
            key={card.name}
            card={card}
            index={i}
            image={card.image ?? media.cardImages?.[card.name]}
            icon={media.cardIcons?.[card.name]}
          />
        ))}
      </div>
    </div>
  );

  return (
    <ReadableContext.Provider value={readable}>
    <div className="atmos-page min-h-screen bg-[#FAF9F5] tracking-[0.015em] transition-colors duration-300 dark:bg-transparent">
      <PageHero
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
        pathname={pathname}
        image={media.heroImage}
        strongSubtitle={media.heroSubtitleStrong}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pb-20 sm:px-8 lg:px-12">
        {Widget && (
          <div className="pt-10 sm:pt-12">
            <Widget />
          </div>
        )}

        {rows.length > 0 && (
          <div className="space-y-14 pt-12 sm:space-y-16 lg:space-y-20">
            {rows.map((row, i) => {
              let node: React.ReactNode;
              const rowBlocks = row.kind === "tiles" ? row.blocks : [row.block];
              const custom = layoutFor(rowBlocks);
              if (custom) {
                node = (
                  <Reveal>
                    <custom.Layout blocks={rowBlocks} />
                  </Reveal>
                );
              } else if (row.kind === "split") {
                node = (
                  <SplitSection
                    block={row.block}
                    image={row.image}
                    ratio={row.block.title ? media.sectionImageRatios?.[row.block.title] : undefined}
                    flip={row.flip}
                  />
                );
              } else if (row.kind === "prose") {
                node = <ProseSection block={row.block} />;
              } else {
                node = (
                  <TileGrid
                    blocks={row.blocks}
                    imageFor={sectionImage}
                    startIndex={row.startIndex}
                  />
                );
              }
              return (
                <React.Fragment key={i}>
                  {node}
                  {i === cardsRowIndex && cardsGrid}
                </React.Fragment>
              );
            })}
          </div>
        )}

        {hasCards && cardsRowIndex === -1 && (
          <div className={rows.length > 0 || Widget ? "mt-16 sm:mt-20" : "pt-12"}>{cardsGrid}</div>
        )}

        {BottomWidget && (
          <div className="mt-16 sm:mt-20">
            <BottomWidget />
          </div>
        )}

        {cta && (
          <Reveal className="mt-14 sm:mt-16">
            <div className="flex flex-col gap-6 rounded-[28px] bg-gradient-to-br from-[#1f3351] to-[#0b172a] p-8 sm:flex-row sm:items-center sm:justify-between sm:p-11 dark:from-teal-900/40 dark:to-[#0b172a] dark:border dark:border-white/10">
              <p className="max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
                {cta.text}
              </p>
              <Link
                to={cta.path}
                className="group inline-flex flex-shrink-0 items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-bold text-[#0b172a] transition-all duration-300 hover:bg-[#0d2346] hover:text-white dark:hover:bg-teal-400 sm:text-sm"
              >
                {cta.label}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </div>
    </ReadableContext.Provider>
  );
};

export default StaticPage;
