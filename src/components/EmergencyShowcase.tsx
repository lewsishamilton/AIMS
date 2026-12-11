import { motion } from "motion/react";
import {
  Activity,
  AlertTriangle,
  Ambulance,
  BedDouble,
  Check,
  Clock,
  FileText,
  HeartPulse,
  MapPin,
  Phone,
  ShieldAlert,
  Siren,
} from "lucide-react";
import type { ContentBlock } from "../data/types";
import { IMG } from "../data/pageImages";
import { Heading, KenBurns, PremiumKeyframes } from "./MbbsShowcase";

/*
 * Premium layouts for the Emergency Care page (/services/emergency-trauma). Each replaces a section of the
 * standard static page; the words still come from data/pages/services.ts.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 40, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.8, delay, ease: EASE },
});

const paragraphs = (c: ContentBlock["content"]) => (Array.isArray(c) ? c : c ? [c] : []);

/** A heartbeat trace that draws itself across, over and over. */
function EcgLine({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 60" className={className} aria-hidden="true" preserveAspectRatio="none">
      <motion.path
        d="M0 30 H120 L135 30 L145 8 L158 52 L170 18 L180 30 H260 L272 30 L282 14 L292 46 L302 30 H400"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: [0, 1, 1], opacity: [0.4, 1, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", times: [0, 0.7, 1] }}
      />
    </svg>
  );
}

// Key facts stated in the page text.
const FACTS = [
  { icon: BedDouble, value: "25", label: "Casualty beds" },
  { icon: Clock, value: "24×7", label: "Open every day" },
  { icon: Activity, value: "24×7", label: "Imaging, lab & blood bank" },
  { icon: HeartPulse, value: "Cath lab", label: "For cardiac emergencies" },
];

/* ───────────────────────── 1. Round-the-Clock Casualty ───────────────────────── */

export function EmergencyIntro({ blocks }: { blocks: ContentBlock[] }) {
  const block = blocks[0];
  return (
    <section className="relative">
      <PremiumKeyframes />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#EF4444]/12 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
        <span className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#2563EB]/12 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
      </div>

      <div className="relative grid items-stretch gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
        <motion.div {...rise()} className="flex flex-col justify-center">
          <Heading pill="24×7 Emergency" title={block.title ?? "Round-the-Clock Casualty"} align="left" />
          <div className="mt-6 space-y-4 text-justify text-lg font-medium leading-[1.8] text-black [hyphens:auto] sm:text-xl dark:text-slate-100">
            {paragraphs(block.content).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <EcgLine className="mt-6 h-12 w-full text-[#EF4444]" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60, rotate: 3 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: EASE }}
          className="relative min-h-[340px] sm:min-h-[460px]"
        >
          <motion.span
            aria-hidden="true"
            className="absolute -inset-2 rounded-[34px] bg-linear-to-br from-[#EF4444] via-[#F97316] to-[#2563EB]"
            animate={{ rotate: [2, 3.5, 2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute inset-0 overflow-hidden rounded-[30px] border-4 border-white shadow-[0_28px_70px_rgba(19,42,82,0.25)] dark:border-white/10">
            <KenBurns
              images={[IMG.hospitalPorch, IMG.icuVentilator, IMG.otTeam, IMG.cathLabRoom, IMG.mri]}
              alt="Emergency and critical care at Arundathi Hospital"
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/60 via-transparent to-transparent" />
          </div>
          {/* Live "open now" badge */}
          <motion.div
            className="absolute -top-4 right-4 flex items-center gap-2.5 rounded-full bg-white/95 px-4 py-2 shadow-[0_14px_32px_rgba(19,42,82,0.22)] ring-1 ring-black/5 backdrop-blur dark:bg-[#0b1626]/95"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-[#22C55E]" />
            </span>
            <span className="font-['Manrope',sans-serif] text-sm font-extrabold text-black dark:text-white">Casualty open 24×7</span>
          </motion.div>
          <motion.div
            className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_16px_40px_rgba(19,42,82,0.25)] ring-1 ring-black/5 backdrop-blur sm:left-8 dark:bg-[#0b1626]/95"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-[#DC2626] to-[#F97316] text-white shadow-md">
              <Ambulance className="h-6 w-6" />
            </span>
            <span>
              <span className="block font-['Manrope',sans-serif] text-base font-extrabold text-black dark:text-white">Triage to specialist</span>
              <span className="block text-sm font-semibold text-black/80 dark:text-slate-200">Without leaving the building</span>
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Key facts */}
      <div className="relative mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {FACTS.map((f, i) => (
          <motion.div
            key={f.label}
            {...rise(i * 0.1)}
            className="group relative overflow-hidden rounded-3xl border border-black/[0.06] bg-white p-5 text-center shadow-[0_14px_36px_rgba(19,42,82,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(19,42,82,0.16)] sm:p-6 dark:border-white/10 dark:bg-white/[0.04]"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#EF4444] via-[#F97316] to-[#2563EB]" />
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-[#DC2626] to-[#F97316] text-white shadow-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
              <f.icon className="h-6 w-6" />
            </span>
            <p className="mt-3 font-['Manrope',sans-serif] text-2xl font-extrabold text-black sm:text-3xl dark:text-white">{f.value}</p>
            <p className="mt-1 text-sm font-bold uppercase tracking-[0.06em] text-black sm:text-base dark:text-slate-200">{f.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── 2. Infrastructure + Support services ───────────────────────── */

const CAPABILITY_LOOKS = [
  { icon: BedDouble, photos: [IMG.icuVentilator, IMG.otEmpty, IMG.lobbyCorridor], tone: "from-[#DC2626] to-[#F97316]", ring: "from-[#EF4444] via-[#FDBA74] to-[#2563EB]", glow: "rgba(239,68,68,0.22)" },
  { icon: Activity, photos: [IMG.mri, IMG.centralLabBench, IMG.bloodBankStorage, IMG.cathLabRoom], tone: "from-[#1E3A8A] to-[#3B82F6]", ring: "from-[#2563EB] via-[#93C5FD] to-[#EF4444]", glow: "rgba(37,99,235,0.22)" },
];

export function EmergencyCapabilities({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <section>
      <motion.div {...rise()}>
        <Heading pill="Ready for Every Emergency" title="Equipped to Act Fast">
          The casualty floor and the hospital services behind it, available at any hour.
        </Heading>
      </motion.div>
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {blocks.map((b, i) => {
          const look = CAPABILITY_LOOKS[i % CAPABILITY_LOOKS.length];
          return (
            <motion.article key={b.title} {...rise(i * 0.15)} className="group h-full">
              <div
                className={`h-full rounded-[32px] bg-linear-to-r bg-size-[220%_220%] p-[2px] motion-safe:animate-[mbbs-flow_7s_ease-in-out_infinite] ${look.ring}`}
                style={{ animationDelay: `${i * -1.5}s`, boxShadow: `0 20px 50px ${look.glow}` }}
              >
                <div className="flex h-full flex-col overflow-hidden rounded-[30px] bg-white transition-transform duration-500 group-hover:-translate-y-1 dark:bg-[#0b1626]">
                  <div className="relative h-60 shrink-0 overflow-hidden sm:h-72">
                    <KenBurns images={look.photos} alt={b.title ?? "Emergency care"} offset={i * 1500} />
                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/60 via-transparent to-transparent" />
                  </div>
                  <div className="relative flex grow flex-col px-7 pb-8 pt-11 sm:px-9">
                    <span className={`absolute -top-8 left-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg ring-4 ring-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 sm:left-9 dark:ring-[#0b1626] ${look.tone}`}>
                      <look.icon className="h-7 w-7" />
                    </span>
                    <h3 className="font-['Manrope',sans-serif] text-[26px] font-extrabold leading-tight tracking-tight sm:text-[30px]">
                      <span className="bg-linear-to-r from-[#0d2346] via-[#1D4ED8] to-[#DC2626] bg-clip-text text-transparent dark:from-white dark:via-[#93C5FD] dark:to-[#FCA5A5]">{b.title}</span>
                    </h3>
                    <span aria-hidden="true" className={`mt-3 block h-1 w-14 rounded-full bg-linear-to-r transition-all duration-500 group-hover:w-28 ${look.tone}`} />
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

/* ───────────────────────── 3. Emergency Contact ───────────────────────── */

export function EmergencyContact({ blocks }: { blocks: ContentBlock[] }) {
  const block = blocks[0];
  const items = block.bullets ?? [];
  // "Hospital reception: +91 80556 67888" → label + number; anything without a number is the address.
  const phones = items
    .filter((x) => /\+\d/.test(x))
    .map((x) => {
      const cut = x.indexOf(":");
      return cut === -1 ? { label: "Call", number: x.trim() } : { label: x.slice(0, cut).trim(), number: x.slice(cut + 1).trim() };
    });
  const address = items.find((x) => !/\+\d/.test(x));

  return (
    <motion.section
      {...rise()}
      className="relative overflow-hidden rounded-[32px] bg-linear-to-br from-[#7F1D1D] via-[#B91C1C] to-[#EA580C] p-7 text-white shadow-[0_28px_70px_rgba(185,28,28,0.35)] sm:p-12"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[28px_28px]" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/15 blur-3xl motion-safe:animate-[mbbs-blob_14s_ease-in-out_infinite]" />
      <EcgLine className="pointer-events-none absolute inset-x-0 bottom-6 h-14 w-full text-white/25" />

      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-5">
          <span className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-white text-[#DC2626] shadow-[0_14px_32px_rgba(0,0,0,0.25)]">
            <span aria-hidden="true" className="absolute inset-0 rounded-3xl bg-white opacity-40 motion-safe:animate-ping" />
            <Siren className="relative h-10 w-10" />
          </span>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-white sm:text-sm">{block.subtitle ?? "In an emergency"}</p>
            <h2 className="mt-1.5 font-['Manrope',sans-serif] text-3xl font-extrabold leading-tight sm:text-5xl">{block.title}</h2>
            {address && (
              <p className="mt-3 flex max-w-xl items-start gap-2 text-base font-semibold text-white sm:text-lg">
                <MapPin className="mt-1 h-5 w-5 shrink-0" />
                {address}
              </p>
            )}
          </div>
        </div>

        <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto lg:flex-col">
          {phones.map((p) => (
            <a
              key={p.number}
              href={`tel:${p.number.replace(/\s+/g, "")}`}
              className="group/call flex items-center gap-4 rounded-2xl bg-white px-5 py-4 text-[#7F1D1D] shadow-[0_14px_32px_rgba(0,0,0,0.2)] transition-transform duration-300 hover:-translate-y-0.5 sm:min-w-[300px]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#DC2626] to-[#F97316] text-white shadow-md transition-transform duration-300 group-hover/call:rotate-12">
                <Phone className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-xs font-extrabold uppercase tracking-[0.12em] text-[#B91C1C] sm:text-sm">{p.label}</span>
                <span className="block font-['Manrope',sans-serif] text-xl font-extrabold text-black sm:text-2xl">{p.number}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

/* ───────────────────────── 4. What to Bring + For Attendants ───────────────────────── */

const GUIDE_LOOKS = [
  { icon: FileText, tone: "from-[#1E3A8A] to-[#3B82F6]", item: "from-[#1E3A8A] to-[#3B82F6]", numbered: true },
  { icon: ShieldAlert, tone: "from-[#B45309] to-[#F59E0B]", item: "from-[#B45309] to-[#F59E0B]", numbered: false },
];

export function EmergencyGuide({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <section>
      <motion.div {...rise()}>
        <Heading pill="Before You Arrive" title="A Quick Guide for Families" />
      </motion.div>
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {blocks.map((b, i) => {
          const look = GUIDE_LOOKS[i % GUIDE_LOOKS.length];
          return (
            <motion.article
              key={b.title}
              {...rise(i * 0.15)}
              className="group relative overflow-hidden rounded-[30px] border border-black/[0.06] bg-white p-7 shadow-[0_18px_48px_rgba(19,42,82,0.10)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_64px_rgba(19,42,82,0.18)] sm:p-9 dark:border-white/10 dark:bg-white/[0.04]"
            >
              <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1.5 bg-linear-to-r ${look.tone}`} />
              <look.icon aria-hidden="true" strokeWidth={1.2} className="pointer-events-none absolute -right-6 -top-6 h-36 w-36 text-black/[0.04] dark:text-white/[0.05]" />
              <div className="relative flex items-center gap-4">
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${look.tone}`}>
                  <look.icon className="h-7 w-7" />
                </span>
                <h3 className="font-['Manrope',sans-serif] text-2xl font-extrabold tracking-tight text-[#0b1f45] sm:text-[28px] dark:text-white">{b.title}</h3>
              </div>
              <ul className="relative mt-6 space-y-3.5">
                {(b.bullets ?? []).map((x, n) => (
                  <motion.li
                    key={x}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.15 + n * 0.08, ease: EASE }}
                    className="flex items-start gap-3.5 rounded-2xl bg-[#FAF9F5] p-4 dark:bg-white/[0.04]"
                  >
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br font-['Manrope',sans-serif] text-sm font-extrabold text-white shadow-md ${look.item}`}>
                      {look.numbered ? String(n + 1).padStart(2, "0") : <AlertTriangle className="h-4 w-4" />}
                    </span>
                    <span className="text-lg font-semibold leading-relaxed text-black sm:text-xl dark:text-slate-100">{x}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
