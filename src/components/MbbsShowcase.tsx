import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  BadgeCheck,
  BookOpenCheck,
  CalendarRange,
  Check,
  Download,
  ExternalLink,
  FileText,
  Globe2,
  GraduationCap,
  Info,
  Mail,
  MapPin,
  Phone,
  ScrollText,
  ClipboardCheck,
  Stethoscope,
  UserCheck,
  Users,
} from "lucide-react";
import type { ContentBlock } from "../data/types";
import { IMG } from "../data/pageImages";

/*
 * Premium layouts for the MBBS page (/academics/mbbs) and the MBBS Admission Criteria page
 * (/admissions/criteria). Each one replaces a section of the standard
 * static page; the words still come from data/pages/academics.ts.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

const KEYFRAMES = `
@keyframes mbbs-flow { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
@keyframes mbbs-blob { 0%,100% { transform: translate(0,0) scale(1); } 33% { transform: translate(36px,-26px) scale(1.08); } 66% { transform: translate(-28px,22px) scale(0.95); } }
`;

/* ───────────────────────── Shared pieces ───────────────────────── */

/** Keyframes used by the gradient and glow animations; render once per page. */
export function PremiumKeyframes() {
  return <style>{KEYFRAMES}</style>;
}

const paragraphs = (c: ContentBlock["content"]) => (Array.isArray(c) ? c : c ? [c] : []);

/** Crossfading photographs with a slow pan and zoom; pauses while hovered. */
export function KenBurns({ images, alt, interval = 5000, offset = 0 }: { images: string[]; alt: string; interval?: number; offset?: number }) {
  const list = images.filter(Boolean);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (list.length < 2 || paused || reduce) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % list.length), i === 0 ? interval + offset : interval);
    return () => window.clearTimeout(t);
  }, [i, paused, reduce, list.length, interval, offset]);

  const drift = i % 2 === 0;
  return (
    <div className="absolute inset-0" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <AnimatePresence initial={false}>
        <motion.div
          key={list[i]}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          <motion.img
            src={list[i]}
            alt={alt}
            loading="lazy"
            className="h-full w-full object-cover"
            initial={drift ? { scale: 1.16, x: "-2%" } : { scale: 1.04, x: "2%" }}
            animate={drift ? { scale: 1.04, x: "2%" } : { scale: 1.16, x: "-2%" }}
            transition={{ duration: list.length > 1 ? interval / 1000 + 1.5 : 14, ease: "linear", ...(list.length > 1 ? {} : { repeat: Infinity, repeatType: "reverse" as const }) }}
          />
        </motion.div>
      </AnimatePresence>
      {list.length > 1 && (
        <div className="absolute right-4 top-4 z-10 flex gap-1.5">
          {list.map((_, n) => (
            <button
              key={n}
              type="button"
              onClick={() => setI(n)}
              aria-label={`Show photo ${n + 1} of ${list.length}`}
              className={`h-1.5 rounded-full shadow-sm transition-all duration-500 ${n === i ? "w-6 bg-white" : "w-1.5 bg-white/55"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/** Orange pill + extra-bold title whose last word carries a flowing gradient. */
export function Heading({ pill, title, align = "center", children }: { pill: string; title: string; align?: "center" | "left"; children?: ReactNode }) {
  const cut = title.lastIndexOf(" ");
  const lead = cut === -1 ? "" : title.slice(0, cut + 1);
  const accent = cut === -1 ? title : title.slice(cut + 1);
  const centre = align === "center";
  return (
    <div className={centre ? "mx-auto max-w-4xl text-center" : ""}>
      <span className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#F97316]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#EA580C] shadow-[0_0_24px_rgba(249,115,22,0.18)] sm:text-[13px] dark:text-[#FDBA74]">
        <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-[#F97316]" />
        {pill}
      </span>
      <h2 className="mt-5 font-['Manrope',sans-serif] text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0b1f45] sm:text-5xl lg:text-[56px] dark:text-white">
        {lead}
        <span className="bg-linear-to-r from-[#F97316] via-[#FB923C] to-[#2563EB] bg-size-[200%_auto] bg-clip-text text-transparent motion-safe:animate-[mbbs-flow_6s_ease-in-out_infinite]">
          {accent}
        </span>
      </h2>
      <span aria-hidden="true" className={`mt-5 block h-1.5 w-28 rounded-full bg-linear-to-r from-[#F97316] via-[#FB923C] to-[#2563EB] ${centre ? "mx-auto" : ""}`} />
      {children && <div className="mt-5 text-lg font-medium leading-relaxed text-black sm:text-xl dark:text-slate-100">{children}</div>}
    </div>
  );
}

const PREMIUM_PILLS = [
  "from-[#1E3A8A] via-[#2563EB] to-[#3B82F6] shadow-[0_8px_20px_rgba(37,99,235,0.35)]",
  "from-[#B45309] via-[#D97706] to-[#F59E0B] shadow-[0_8px_20px_rgba(217,119,6,0.35)]",
  "from-[#047857] via-[#059669] to-[#10B981] shadow-[0_8px_20px_rgba(5,150,105,0.35)]",
  "from-[#5B21B6] via-[#7C3AED] to-[#A78BFA] shadow-[0_8px_20px_rgba(124,58,237,0.35)]",
];

function Pill({ text, i }: { text: string; i: number }) {
  return (
    <span className={`relative overflow-hidden rounded-full bg-linear-to-r px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.08em] text-white ring-1 ring-white/30 sm:text-sm ${PREMIUM_PILLS[i % PREMIUM_PILLS.length]}`}>
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-white/20" />
      <span className="relative">{text}</span>
    </span>
  );
}

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 40, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.8, delay, ease: EASE },
});

/* ───────────────────────── 1. Programme Overview ───────────────────────── */

const STATS = [
  { icon: CalendarRange, value: "4½", label: "Years of study" },
  { icon: BookOpenCheck, value: "9", label: "Semesters" },
  { icon: Users, value: "150", label: "Seats a year" },
  { icon: Stethoscope, value: "1 yr", label: "Rotating internship" },
];

export function MbbsOverview({ blocks }: { blocks: ContentBlock[] }) {
  const block = blocks[0];
  return (
    <section className="relative">
      <style>{KEYFRAMES}</style>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#F97316]/15 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
        <span className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#2563EB]/15 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
      </div>

      <div className="relative grid items-stretch gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
        <motion.div {...rise()} className="flex flex-col justify-center">
          <Heading pill="MBBS at AIMS" title={block.title ?? "Programme Overview"} align="left" />
          {block.badges && (
            <div className="mt-6 flex flex-wrap gap-2.5">
              {block.badges.map((b, i) => (
                <Pill key={b} text={b} i={i} />
              ))}
            </div>
          )}
          <div className="mt-6 space-y-4 text-justify text-lg font-medium leading-[1.8] text-black [hyphens:auto] sm:text-xl dark:text-slate-100">
            {paragraphs(block.content).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60, rotate: 3 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: EASE }}
          className="group relative min-h-[320px] sm:min-h-[420px]"
        >
          <motion.span
            aria-hidden="true"
            className="absolute -inset-2 rounded-[34px] bg-linear-to-br from-[#F97316] via-[#F59E0B] to-[#2563EB]"
            animate={{ rotate: [2, 3.5, 2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute inset-0 overflow-hidden rounded-[30px] border-4 border-white shadow-[0_28px_70px_rgba(19,42,82,0.25)] dark:border-white/10">
            <KenBurns
              images={[IMG.collegeBuildingFront, IMG.meuLectureHall, IMG.libraryShelves, IMG.skillsLabMannequin, IMG.auditorium]}
              alt="Arundathi Institute of Medical Sciences campus and teaching spaces"
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/60 via-transparent to-transparent" />
          </div>
          {/* Floating recognition badge */}
          <motion.div
            className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_16px_40px_rgba(19,42,82,0.25)] ring-1 ring-black/5 backdrop-blur sm:left-8 dark:bg-[#0b1626]/95"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-[#047857] to-[#10B981] text-white shadow-md">
              <BadgeCheck className="h-6 w-6" />
            </span>
            <span>
              <span className="block font-['Manrope',sans-serif] text-base font-extrabold text-black dark:text-white">NMC Recognised</span>
              <span className="block text-sm font-semibold text-black/80 dark:text-slate-200">KNRUHS, Warangal</span>
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Key numbers */}
      <div className="relative mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            {...rise(i * 0.1)}
            className="group relative overflow-hidden rounded-3xl border border-black/[0.06] bg-white p-5 text-center shadow-[0_14px_36px_rgba(19,42,82,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(19,42,82,0.16)] sm:p-6 dark:border-white/10 dark:bg-white/[0.04]"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB]" />
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-[#0b1f45] to-[#2563EB] text-white shadow-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
              <s.icon className="h-6 w-6" />
            </span>
            <p className="mt-3 font-['Manrope',sans-serif] text-3xl font-extrabold text-black sm:text-4xl dark:text-white">{s.value}</p>
            <p className="mt-1 text-sm font-bold uppercase tracking-[0.08em] text-black sm:text-base dark:text-slate-200">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── 2. Curriculum phases ───────────────────────── */

const PHASE_PHOTOS = [
  [IMG.anatomyMuseum, IMG.dissectionHall, IMG.physiologyLab],
  [IMG.microscopyLab2, IMG.practicalLab, IMG.specimenMuseum],
  [IMG.opdWaiting, IMG.otTeam, IMG.examHall],
];
const PHASE_TONES = [
  { ring: "from-[#2563EB] via-[#93C5FD] to-[#F97316]", tile: "from-[#1E3A8A] to-[#3B82F6]", glow: "rgba(37,99,235,0.22)" },
  { ring: "from-[#7C3AED] via-[#C4B5FD] to-[#F59E0B]", tile: "from-[#5B21B6] to-[#8B5CF6]", glow: "rgba(124,58,237,0.22)" },
  { ring: "from-[#059669] via-[#6EE7B7] to-[#2563EB]", tile: "from-[#047857] to-[#10B981]", glow: "rgba(5,150,105,0.22)" },
];

export function MbbsPhases({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <section>
      <Heading pill="Curriculum Phases" title="Your MBBS Journey">
        Three professional phases over nine semesters, taught to the NMC competency-based curriculum.
      </Heading>

      {/* Animated progress line joining the phases */}
      <div className="relative mx-auto mt-12 hidden max-w-5xl lg:block" aria-hidden="true">
        <div className="h-1.5 rounded-full bg-black/[0.06] dark:bg-white/10" />
        <motion.div
          className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-linear-to-r from-[#2563EB] via-[#7C3AED] to-[#059669]"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.6, ease: EASE }}
        />
        {[16.5, 50, 83.5].map((left, i) => (
          <motion.span
            key={left}
            className={`absolute top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-linear-to-br font-['Manrope',sans-serif] text-sm font-extrabold text-white ring-4 ring-[#FAF9F5] dark:ring-[#0b1626] ${PHASE_TONES[i].tile}`}
            style={{ left: `${left}%` }}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 + i * 0.4, type: "spring" }}
          >
            {i + 1}
          </motion.span>
        ))}
      </div>

      <div className="mt-10 grid gap-7 md:grid-cols-3">
        {blocks.map((b, i) => {
          const tone = PHASE_TONES[i % PHASE_TONES.length];
          return (
            <motion.article key={b.title} {...rise(i * 0.15)} className="group h-full">
              <div
                className={`h-full rounded-[30px] bg-linear-to-r bg-size-[220%_220%] p-[2px] motion-safe:animate-[mbbs-flow_7s_ease-in-out_infinite] ${tone.ring}`}
                style={{ animationDelay: `${i * -1.2}s`, boxShadow: `0 18px 44px ${tone.glow}` }}
              >
                <div className="flex h-full flex-col overflow-hidden rounded-[28px] bg-white transition-transform duration-500 group-hover:-translate-y-1 dark:bg-[#0b1626]">
                  <div className="relative h-56 shrink-0 overflow-hidden sm:h-60">
                    <KenBurns images={PHASE_PHOTOS[i] ?? []} alt={b.title ?? "MBBS phase"} interval={4800} offset={i * 1200} />
                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/75 via-transparent to-transparent" />
                    <span className="pointer-events-none absolute bottom-4 left-5 font-['Manrope',sans-serif] text-6xl font-extrabold leading-none text-white/90 drop-shadow-lg">
                      0{i + 1}
                    </span>
                    {b.subtitle && (
                      <span className="pointer-events-none absolute bottom-5 right-5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.08em] text-black shadow-md sm:text-sm">
                        {b.subtitle}
                      </span>
                    )}
                  </div>
                  <div className="flex grow flex-col p-6 sm:p-7">
                    <h3 className="font-['Manrope',sans-serif] text-2xl font-extrabold leading-tight tracking-tight text-[#0b1f45] sm:text-[26px] dark:text-white">
                      {b.title}
                    </h3>
                    <span aria-hidden="true" className={`mt-2.5 block h-1 w-12 rounded-full bg-linear-to-r transition-all duration-500 group-hover:w-24 ${tone.tile}`} />
                    <p className="mt-3 text-justify text-base font-medium leading-[1.75] text-black [hyphens:auto] sm:text-lg dark:text-slate-100">
                      {paragraphs(b.content).join(" ")}
                    </p>
                    {b.badges && (
                      <div className="mt-auto flex flex-wrap gap-2 pt-5">
                        {b.badges.map((x) => (
                          <span key={x} className={`rounded-full bg-linear-to-r px-3 py-1 text-xs font-bold text-white shadow-sm sm:text-sm ${tone.tile}`}>
                            {x}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

/* ───────────────────────── 3. Internship + Teaching ───────────────────────── */

const LEARNING_PHOTOS = [
  [IMG.otTeam, IMG.opdWaiting, IMG.healthCamp],
  [IMG.skillsLabMannequin, IMG.libraryShelves, IMG.meuLectureHall, IMG.skillsLabCharts],
];
const LEARNING_ICONS = [GraduationCap, BookOpenCheck];

export function MbbsLearning({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <section className="grid gap-8 lg:grid-cols-2">
      {blocks.map((b, i) => {
        const Icon = LEARNING_ICONS[i % LEARNING_ICONS.length];
        return (
          <motion.article
            key={b.title}
            {...rise(i * 0.15)}
            className="group relative flex h-full flex-col overflow-hidden rounded-[30px] border border-black/[0.06] bg-white shadow-[0_18px_48px_rgba(19,42,82,0.10)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_64px_rgba(19,42,82,0.18)] dark:border-white/10 dark:bg-white/[0.04]"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-1.5 bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB]" />
            <div className="relative h-64 shrink-0 overflow-hidden sm:h-72">
              <KenBurns images={LEARNING_PHOTOS[i] ?? []} alt={b.title ?? "MBBS learning"} offset={i * 1500} />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/55 via-transparent to-transparent" />
            </div>
            <div className="relative flex grow flex-col px-7 pb-8 pt-10 sm:px-9">
              <span className="absolute -top-8 left-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-[#F97316] to-[#EA580C] text-white shadow-[0_12px_28px_rgba(249,115,22,0.4)] ring-4 ring-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 sm:left-9 dark:ring-[#0b1626]">
                <Icon className="h-7 w-7" />
              </span>
              <h3 className="font-['Manrope',sans-serif] text-[28px] font-extrabold leading-tight tracking-tight sm:text-[32px]">
                <span className="bg-linear-to-r from-[#0d2346] via-[#1D4ED8] to-[#D9581A] bg-clip-text text-transparent dark:from-white dark:via-[#93C5FD] dark:to-[#FDBA74]">
                  {b.title}
                </span>
              </h3>
              <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-linear-to-r from-[#F97316] to-[#FDBA74] transition-all duration-500 group-hover:w-28" />
              {paragraphs(b.content).map((p) => (
                <p key={p} className="mt-4 text-justify text-lg font-medium leading-[1.8] text-black [hyphens:auto] sm:text-xl dark:text-slate-100">
                  {p}
                </p>
              ))}
              {b.bullets && (
                <ul className="mt-5 space-y-3.5">
                  {b.bullets.map((x, n) => (
                    <motion.li
                      key={x}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 + n * 0.1, ease: EASE }}
                      className="flex items-start gap-3 text-lg font-medium leading-relaxed text-black sm:text-xl dark:text-slate-100"
                    >
                      <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#047857] to-[#10B981] text-white shadow-[0_4px_12px_rgba(5,150,105,0.35)]">
                        <Check className="h-4 w-4" strokeWidth={3} />
                      </span>
                      <span>{x}</span>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>
          </motion.article>
        );
      })}
    </section>
  );
}

/* ───────────────────────── 4. Eligibility ───────────────────────── */

const ELIGIBILITY_TONES = [
  "from-[#1E3A8A] to-[#3B82F6]",
  "from-[#B45309] to-[#F59E0B]",
  "from-[#047857] to-[#10B981]",
  "from-[#5B21B6] to-[#8B5CF6]",
];

export function MbbsEligibility({ blocks }: { blocks: ContentBlock[] }) {
  const block = blocks[0];
  return (
    <section className="relative overflow-hidden rounded-[36px] border border-[#FDBA74]/50 bg-linear-to-br from-[#FFF7ED] via-white to-[#EFF6FF] p-6 shadow-[0_24px_60px_rgba(19,42,82,0.10)] sm:p-10 lg:p-14 dark:border-white/10 dark:from-white/[0.05] dark:via-white/[0.03] dark:to-white/[0.02]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#F97316]/15 blur-3xl motion-safe:animate-[mbbs-blob_14s_ease-in-out_infinite]" />
        <span className="absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-[#2563EB]/12 blur-3xl motion-safe:animate-[mbbs-blob_18s_ease-in-out_infinite_reverse]" />
      </div>
      <div className="relative">
        <Heading pill="Who can apply" title={block.title ?? "Eligibility at a Glance"} />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {(block.bullets ?? []).map((x, i) => (
            <motion.div
              key={x}
              {...rise(i * 0.1)}
              className="group relative flex items-start gap-4 rounded-3xl border border-black/[0.06] bg-white/90 p-5 shadow-[0_12px_32px_rgba(19,42,82,0.08)] backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(19,42,82,0.16)] sm:p-6 dark:border-white/10 dark:bg-white/[0.05]"
            >
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br font-['Manrope',sans-serif] text-lg font-extrabold text-white shadow-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${ELIGIBILITY_TONES[i % ELIGIBILITY_TONES.length]}`}>
                0{i + 1}
              </span>
              <p className="text-lg font-semibold leading-relaxed text-black sm:text-xl dark:text-slate-100">{x}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 5. Curriculum document ───────────────────────── */

const CURRICULUM = {
  title: "Competency Based MBBS Curriculum",
  file: "/documents/mbbs-competency-based-curriculum.pdf",
  meta: "Phase-wise subjects and competencies · PDF · 5.3 MB",
};

export function MbbsCurriculum() {
  return (
    <motion.section
      {...rise()}
      className="group relative overflow-hidden rounded-[32px] bg-linear-to-br from-[#0b1f45] via-[#132a52] to-[#1E3A8A] p-7 text-white shadow-[0_28px_70px_rgba(11,31,69,0.35)] sm:p-10"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[28px_28px]" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#F97316]/30 blur-3xl motion-safe:animate-[mbbs-blob_14s_ease-in-out_infinite]" />
      <div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-5">
          <motion.span
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[#F97316] to-[#EA580C] shadow-[0_12px_28px_rgba(249,115,22,0.45)]"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <FileText className="h-8 w-8" />
          </motion.span>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#FDBA74] sm:text-sm">Curriculum Document</p>
            <h3 className="mt-1.5 font-['Manrope',sans-serif] text-2xl font-extrabold leading-tight sm:text-3xl">{CURRICULUM.title}</h3>
            <p className="mt-2 text-base font-medium text-white sm:text-lg">{CURRICULUM.meta}</p>
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <a
            href={CURRICULUM.file}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#F97316] to-[#EA580C] px-6 py-3 text-base font-bold text-white shadow-[0_10px_24px_rgba(249,115,22,0.4)] transition-all duration-300 hover:-translate-y-0.5"
          >
            <ExternalLink className="h-4 w-4" /> View
            <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
          </a>
          <a
            href={CURRICULUM.file}
            download
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-base font-bold text-[#0b1f45] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFF7ED]"
          >
            <Download className="h-4 w-4" /> Download
          </a>
        </div>
      </div>
    </motion.section>
  );
}

/* ═════════════════════════ Admission Criteria page ═════════════════════════ */

/* 1. Admission Categories */

const CATEGORY_CARDS = [
  { letter: "A", photo: IMG.collegeBuildingFront, tone: "from-[#1E3A8A] via-[#2563EB] to-[#3B82F6]", ring: "from-[#2563EB] via-[#93C5FD] to-[#F97316]", glow: "rgba(37,99,235,0.25)" },
  { letter: "B", photo: IMG.meuLectureHall, tone: "from-[#B45309] via-[#D97706] to-[#F59E0B]", ring: "from-[#D97706] via-[#FCD34D] to-[#2563EB]", glow: "rgba(217,119,6,0.25)" },
  { letter: "C", photo: IMG.atrium, tone: "from-[#047857] via-[#059669] to-[#10B981]", ring: "from-[#059669] via-[#6EE7B7] to-[#7C3AED]", glow: "rgba(5,150,105,0.25)" },
];

/** "Convener Quota (A-Category) — merit-based …" → name, category label, detail and any percentage. */
const splitCategory = (text: string) => {
  const [head, ...rest] = text.split(" — ");
  const detail = rest.join(" — ");
  const m = head.match(/^(.*?)\s*\((.*?)\)\s*$/);
  const share = detail.match(/(\d+)%/)?.[1];
  return { name: m ? m[1] : head, label: m ? m[2] : "", detail, share };
};

export function CriteriaCategories({ blocks }: { blocks: ContentBlock[] }) {
  const block = blocks[0];
  return (
    <section className="relative">
      <style>{KEYFRAMES}</style>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#F97316]/15 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
        <span className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#2563EB]/15 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
      </div>
      <motion.div {...rise()} className="relative">
        <Heading pill="Admission Routes" title={block.title ?? "Admission Categories"}>
          {paragraphs(block.content).join(" ")}
        </Heading>
      </motion.div>

      <div className="relative mt-12 grid gap-7 md:grid-cols-3">
        {(block.bullets ?? []).map((text, i) => {
          const c = splitCategory(text);
          const look = CATEGORY_CARDS[i % CATEGORY_CARDS.length];
          return (
            <motion.article key={text} {...rise(i * 0.15)} className="group h-full">
              <div
                className={`h-full rounded-[30px] bg-linear-to-r bg-size-[220%_220%] p-[2px] motion-safe:animate-[mbbs-flow_7s_ease-in-out_infinite] ${look.ring}`}
                style={{ animationDelay: `${i * -1.2}s`, boxShadow: `0 18px 44px ${look.glow}` }}
              >
                <div className="flex h-full flex-col overflow-hidden rounded-[28px] bg-white transition-transform duration-500 group-hover:-translate-y-1 dark:bg-[#0b1626]">
                  <div className="relative h-52 shrink-0 overflow-hidden">
                    <KenBurns images={[look.photo]} alt={c.name} />
                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/80 via-[#0b172a]/20 to-transparent" />
                    <span className={`pointer-events-none absolute left-5 top-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br font-['Manrope',sans-serif] text-3xl font-extrabold text-white shadow-lg ring-2 ring-white/70 ${look.tone}`}>
                      {look.letter}
                    </span>
                    <span className="pointer-events-none absolute right-5 top-5 rounded-full bg-white/95 px-3.5 py-1.5 font-['Manrope',sans-serif] text-sm font-extrabold text-black shadow-md">
                      {c.share ? `${c.share}% of seats` : "Merit based"}
                    </span>
                    {c.label && (
                      <span className="pointer-events-none absolute bottom-4 left-5 text-sm font-extrabold uppercase tracking-[0.12em] text-white drop-shadow">
                        {c.label}
                      </span>
                    )}
                  </div>
                  <div className="flex grow flex-col p-6 sm:p-7">
                    <h3 className="font-['Manrope',sans-serif] text-2xl font-extrabold leading-tight tracking-tight text-[#0b1f45] sm:text-[28px] dark:text-white">{c.name}</h3>
                    <span aria-hidden="true" className={`mt-2.5 block h-1 w-12 rounded-full bg-linear-to-r transition-all duration-500 group-hover:w-24 ${look.tone}`} />
                    <p className="mt-3 text-justify text-lg font-medium leading-[1.7] text-black [hyphens:auto] sm:text-xl dark:text-slate-100">
                      {c.detail.charAt(0).toUpperCase() + c.detail.slice(1)}.
                    </p>
                    {c.share && (
                      <div className="mt-auto pt-5">
                        <div className="h-2.5 overflow-hidden rounded-full bg-black/[0.06] dark:bg-white/10">
                          <motion.div
                            className={`h-full rounded-full bg-linear-to-r ${look.tone}`}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${c.share}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
                          />
                        </div>
                        <p className="mt-2 text-sm font-bold text-black dark:text-slate-200">{c.share}% of sanctioned seats</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

/* 2. Eligibility requirements (four cards) */

const REQUIREMENT_LOOKS = [
  { icon: GraduationCap, photos: [IMG.libraryShelves, IMG.meuLectureHall], tone: "from-[#1E3A8A] to-[#3B82F6]", ring: "from-[#2563EB] via-[#93C5FD] to-[#F97316]", glow: "rgba(37,99,235,0.22)" },
  { icon: ClipboardCheck, photos: [IMG.examHall, IMG.computerLab], tone: "from-[#C2410C] to-[#F97316]", ring: "from-[#F97316] via-[#FDBA74] to-[#2563EB]", glow: "rgba(249,115,22,0.22)" },
  { icon: UserCheck, photos: [IMG.lobbyCorridor, IMG.meuEntrance], tone: "from-[#047857] to-[#10B981]", ring: "from-[#059669] via-[#6EE7B7] to-[#2563EB]", glow: "rgba(5,150,105,0.22)" },
  { icon: Globe2, photos: [IMG.atrium, IMG.collegeBuildingFront], tone: "from-[#5B21B6] to-[#8B5CF6]", ring: "from-[#7C3AED] via-[#C4B5FD] to-[#F59E0B]", glow: "rgba(124,58,237,0.22)" },
];

export function CriteriaRequirements({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <section>
      <motion.div {...rise()}>
        <Heading pill="Eligibility" title="Requirements at a Glance">
          Qualification, NEET-UG, age and nationality, and the extra papers needed for NRI seats.
        </Heading>
      </motion.div>
      <div className="mt-12 grid gap-7 md:grid-cols-2">
        {blocks.map((b, i) => {
          const look = REQUIREMENT_LOOKS[i % REQUIREMENT_LOOKS.length];
          return (
            <motion.article key={b.title} {...rise((i % 2) * 0.15)} className="group h-full">
              <div
                className={`h-full rounded-[30px] bg-linear-to-r bg-size-[220%_220%] p-[2px] motion-safe:animate-[mbbs-flow_7s_ease-in-out_infinite] ${look.ring}`}
                style={{ animationDelay: `${i * -0.9}s`, boxShadow: `0 18px 44px ${look.glow}` }}
              >
                <div className="flex h-full flex-col overflow-hidden rounded-[28px] bg-white transition-transform duration-500 group-hover:-translate-y-1 dark:bg-[#0b1626]">
                  <div className="relative h-48 shrink-0 overflow-hidden sm:h-52">
                    <KenBurns images={look.photos} alt={b.title ?? "Admission requirement"} interval={5200} offset={i * 900} />
                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/55 via-transparent to-transparent" />
                  </div>
                  <div className="relative flex grow flex-col px-6 pb-7 pt-10 sm:px-8">
                    <span className={`absolute -top-8 left-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg ring-4 ring-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 sm:left-8 dark:ring-[#0b1626] ${look.tone}`}>
                      <look.icon className="h-7 w-7" />
                    </span>
                    <h3 className="font-['Manrope',sans-serif] text-2xl font-extrabold leading-tight tracking-tight sm:text-[28px]">
                      <span className="bg-linear-to-r from-[#0d2346] via-[#1D4ED8] to-[#D9581A] bg-clip-text text-transparent dark:from-white dark:via-[#93C5FD] dark:to-[#FDBA74]">{b.title}</span>
                    </h3>
                    <span aria-hidden="true" className={`mt-2.5 block h-1 w-12 rounded-full bg-linear-to-r transition-all duration-500 group-hover:w-24 ${look.tone}`} />
                    <ul className="mt-5 space-y-3.5">
                      {(b.bullets ?? []).map((x, n) => (
                        <motion.li
                          key={x}
                          initial={{ opacity: 0, x: -16 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: 0.15 + n * 0.08, ease: EASE }}
                          className="flex items-start gap-3 text-lg font-medium leading-relaxed text-black sm:text-xl dark:text-slate-100"
                        >
                          <span className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-linear-to-br text-white shadow-md ${look.tone}`}>
                            <Check className="h-4 w-4" strokeWidth={3} />
                          </span>
                          <span>{x}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

/* 3. Documents to carry */

export function CriteriaDocuments({ blocks }: { blocks: ContentBlock[] }) {
  const block = blocks[0];
  return (
    <section className="grid items-stretch gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
      <motion.div
        initial={{ opacity: 0, x: -60, rotate: -3 }}
        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: EASE }}
        className="relative min-h-[320px] sm:min-h-[420px]"
      >
        <motion.span
          aria-hidden="true"
          className="absolute -inset-2 rounded-[34px] bg-linear-to-br from-[#2563EB] via-[#F59E0B] to-[#F97316]"
          animate={{ rotate: [-2, -3.5, -2] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 overflow-hidden rounded-[30px] border-4 border-white shadow-[0_28px_70px_rgba(19,42,82,0.25)] dark:border-white/10">
          <KenBurns images={[IMG.meuEntrance, IMG.examHall, IMG.lobbyCorridor, IMG.atrium]} alt="Admissions and verification at AIMS" />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/60 via-transparent to-transparent" />
        </div>
        <motion.div
          className="absolute -bottom-5 right-5 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_16px_40px_rgba(19,42,82,0.25)] ring-1 ring-black/5 backdrop-blur sm:right-8 dark:bg-[#0b1626]/95"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-[#F97316] to-[#EA580C] text-white shadow-md">
            <ScrollText className="h-6 w-6" />
          </span>
          <span>
            <span className="block font-['Manrope',sans-serif] text-base font-extrabold text-black dark:text-white">{(block.bullets ?? []).length} documents</span>
            <span className="block text-sm font-semibold text-black/80 dark:text-slate-200">Originals + copies</span>
          </span>
        </motion.div>
      </motion.div>

      <motion.div {...rise(0.1)} className="flex flex-col justify-center">
        <Heading pill="Verification Day" title={block.title ?? "Documents to Carry at Verification"} align="left" />
        <ul className="mt-8 grid gap-3.5 sm:grid-cols-2">
          {(block.bullets ?? []).map((x, n) => (
            <motion.li
              key={x}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + n * 0.07, ease: EASE }}
              className="group flex items-start gap-3 rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_8px_24px_rgba(19,42,82,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F97316]/40 hover:shadow-[0_14px_32px_rgba(19,42,82,0.12)] dark:border-white/10 dark:bg-white/[0.04]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#0b1f45] to-[#2563EB] font-['Manrope',sans-serif] text-sm font-extrabold text-white shadow-md transition-transform duration-300 group-hover:scale-110">
                {String(n + 1).padStart(2, "0")}
              </span>
              <span className="text-base font-semibold leading-snug text-black sm:text-lg dark:text-slate-100">{x}</span>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}

/* 4. Please note + admissions desk */

export function CriteriaNote({ blocks }: { blocks: ContentBlock[] }) {
  const block = blocks[0];
  const text = paragraphs(block.content).join(" ");
  const cut = text.indexOf("Admissions office");
  const note = (cut === -1 ? text : text.slice(0, cut)).trim();
  const [office, email, address] = cut === -1 ? [] : text.slice(cut).split(" · ");
  const contacts = [
    office ? { icon: Phone, text: office } : null,
    email ? { icon: Mail, text: email } : null,
    address ? { icon: MapPin, text: address.replace(/\.$/, "") } : null,
  ].filter((x): x is { icon: typeof Phone; text: string } => x !== null);

  return (
    <motion.section
      {...rise()}
      className="relative overflow-hidden rounded-[32px] bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB] bg-size-[220%_220%] p-[2px] shadow-[0_24px_60px_rgba(19,42,82,0.14)] motion-safe:animate-[mbbs-flow_8s_ease-in-out_infinite]"
    >
      <div className="relative overflow-hidden rounded-[30px] bg-linear-to-br from-[#FFF7ED] via-white to-[#EFF6FF] p-7 sm:p-10 dark:from-[#0b1626] dark:via-[#0b1626] dark:to-[#0b1626]">
        <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#F97316]/15 blur-3xl motion-safe:animate-[mbbs-blob_14s_ease-in-out_infinite]" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-start">
          <span className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[#F97316] to-[#EA580C] text-white shadow-[0_12px_28px_rgba(249,115,22,0.4)]">
            <span aria-hidden="true" className="absolute inset-0 rounded-2xl bg-[#F97316] opacity-25 motion-safe:animate-ping" />
            <Info className="relative h-8 w-8" />
          </span>
          <div className="min-w-0">
            <h3 className="font-['Manrope',sans-serif] text-2xl font-extrabold tracking-tight sm:text-[30px]">
              <span className="bg-linear-to-r from-[#0d2346] via-[#1D4ED8] to-[#D9581A] bg-clip-text text-transparent dark:from-white dark:to-[#FDBA74]">{block.title}</span>
            </h3>
            <p className="mt-3 text-justify text-lg font-medium leading-[1.8] text-black [hyphens:auto] sm:text-xl dark:text-slate-100">{note}</p>
            {contacts.length > 0 && (
              <div className="mt-6 grid gap-3 lg:grid-cols-3">
                {contacts.map((c) => (
                  <div key={c.text} className="flex items-start gap-3 rounded-2xl border border-black/[0.06] bg-white/90 p-4 shadow-sm dark:border-white/10 dark:bg-white/[0.05]">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#0b1f45] to-[#2563EB] text-white">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <span className="text-base font-semibold leading-snug text-black dark:text-slate-100">{c.text}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
