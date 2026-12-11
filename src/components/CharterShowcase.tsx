import { motion } from "motion/react";
import {
  Accessibility,
  AlarmClock,
  BadgeCheck,
  Building2,
  Check,
  Clock,
  Coffee,
  FileText,
  FlaskConical,
  GraduationCap,
  HeartHandshake,
  MapPin,
  MessageSquareWarning,
  Microscope,
  Shirt,
  ShieldAlert,
  Siren,
  Stethoscope,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ContentBlock } from "../data/types";
import { IMG } from "../data/pageImages";
import { Heading, KenBurns, PremiumKeyframes } from "./MbbsShowcase";

/*
 * Premium layouts for the Citizen Charter page (/patient-care/citizen-charter). Each replaces a group of sections
 * of the standard static page; the words still come from data/pages/patientCare.ts.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 40, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.8, delay, ease: EASE },
});

const paragraphs = (c: ContentBlock["content"]) => (Array.isArray(c) ? c : c ? [c] : []);

const ICONS: Record<string, LucideIcon> = {
  "Working Hours": Clock,
  "Staff Uniform": Shirt,
  "OPD Services": Stethoscope,
  "OPD Timings": AlarmClock,
  "Diagnostic Services": Microscope,
  Cafeteria: Coffee,
  "Investigation Process": FlaskConical,
  "Medical Certificates": FileText,
  "Patient Assistance": Accessibility,
  "Visiting Hours": Users,
};

const TONES = [
  { ring: "from-[#2563EB] via-[#93C5FD] to-[#F97316]", tile: "from-[#1E3A8A] to-[#3B82F6]", glow: "rgba(37,99,235,0.18)" },
  { ring: "from-[#F97316] via-[#FDBA74] to-[#2563EB]", tile: "from-[#C2410C] to-[#F97316]", glow: "rgba(249,115,22,0.18)" },
  { ring: "from-[#059669] via-[#6EE7B7] to-[#2563EB]", tile: "from-[#047857] to-[#10B981]", glow: "rgba(5,150,105,0.18)" },
  { ring: "from-[#7C3AED] via-[#C4B5FD] to-[#F59E0B]", tile: "from-[#5B21B6] to-[#8B5CF6]", glow: "rgba(124,58,237,0.18)" },
];

/* ───────────────────────── General Information ───────────────────────── */

const QUICK_FACTS = [
  { icon: MapPin, value: "Dundigal", label: "Hyderabad" },
  { icon: Building2, value: "9 AM – 4 PM", label: "College working days" },
  { icon: Siren, value: "24×7", label: "Hospital & emergency" },
];

export function CharterIntro({ blocks }: { blocks: ContentBlock[] }) {
  const block = blocks[0];
  return (
    <section className="relative">
      <PremiumKeyframes />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#F97316]/15 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
        <span className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#2563EB]/12 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
      </div>
      <div className="relative grid items-stretch gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
        <motion.div {...rise()} className="flex flex-col justify-center">
          <Heading pill="Our Promise to You" title={block.title ?? "General Information"} align="left" />
          <div className="mt-6 space-y-4 text-justify text-lg font-medium leading-[1.8] text-black [hyphens:auto] sm:text-xl dark:text-slate-100">
            {paragraphs(block.content).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {QUICK_FACTS.map((f, i) => (
              <motion.div
                key={f.label}
                {...rise(0.1 + i * 0.1)}
                className="group flex items-center gap-3 rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_10px_28px_rgba(19,42,82,0.07)] transition-all duration-300 hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br text-white shadow-md transition-transform duration-300 group-hover:scale-110 ${TONES[i].tile}`}>
                  <f.icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-['Manrope',sans-serif] text-lg font-extrabold leading-tight text-black dark:text-white">{f.value}</span>
                  <span className="block text-sm font-semibold text-black dark:text-slate-200">{f.label}</span>
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60, rotate: 3 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: EASE }}
          className="relative min-h-[320px] sm:min-h-[420px]"
        >
          <motion.span
            aria-hidden="true"
            className="absolute -inset-2 rounded-[34px] bg-linear-to-br from-[#F97316] via-[#F59E0B] to-[#2563EB]"
            animate={{ rotate: [2, 3.5, 2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute inset-0 overflow-hidden rounded-[30px] border-4 border-white shadow-[0_28px_70px_rgba(19,42,82,0.25)] dark:border-white/10">
            <KenBurns
              images={[IMG.collegeBuildingFront, IMG.hospitalPorch, IMG.atrium, IMG.opdWaiting, IMG.lobbyCorridor]}
              alt="Arundathi Institute of Medical Sciences"
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/60 via-transparent to-transparent" />
          </div>
          <motion.div
            className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_16px_40px_rgba(19,42,82,0.25)] ring-1 ring-black/5 backdrop-blur sm:left-8 dark:bg-[#0b1626]/95"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-[#047857] to-[#10B981] text-white shadow-md">
              <HeartHandshake className="h-6 w-6" />
            </span>
            <span>
              <span className="block font-['Manrope',sans-serif] text-base font-extrabold text-black dark:text-white">Citizen Charter</span>
              <span className="block text-sm font-semibold text-black/80 dark:text-slate-200">Services, timings & standards</span>
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────────────── Card grid for groups of short sections ───────────────────────── */

const TIME_LIKE = /\d{1,2}:\d{2}\s*(AM|PM)/i;

export function CharterTiles({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <section className={`grid gap-7 ${blocks.length > 2 ? "md:grid-cols-2" : "lg:grid-cols-2"}`}>
      {blocks.map((b, i) => {
        const tone = TONES[i % TONES.length];
        const Icon = ICONS[b.title ?? ""] ?? BadgeCheck;
        const bullets = b.bullets ?? [];
        // Bullets that are just times (Visiting Hours) are shown as time chips.
        const timesOnly = bullets.length > 0 && bullets.every((x) => TIME_LIKE.test(x) && x.length < 30);
        return (
          <motion.article key={b.title} {...rise((i % 2) * 0.12)} className="group h-full">
            <div
              className={`h-full rounded-[30px] bg-linear-to-r bg-size-[220%_220%] p-[2px] motion-safe:animate-[mbbs-flow_7s_ease-in-out_infinite] ${tone.ring}`}
              style={{ animationDelay: `${i * -0.9}s`, boxShadow: `0 18px 44px ${tone.glow}` }}
            >
              <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] bg-white p-7 transition-transform duration-500 group-hover:-translate-y-1 sm:p-8 dark:bg-[#0b1626]">
                <Icon aria-hidden="true" strokeWidth={1.2} className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 text-black/[0.04] transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110 dark:text-white/[0.05]" />
                <div className="relative flex items-center gap-4">
                  <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${tone.tile}`}>
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="font-['Manrope',sans-serif] text-2xl font-extrabold leading-tight tracking-tight sm:text-[26px]">
                    <span className="bg-linear-to-r from-[#0d2346] via-[#1D4ED8] to-[#D9581A] bg-clip-text text-transparent dark:from-white dark:via-[#93C5FD] dark:to-[#FDBA74]">{b.title}</span>
                  </h3>
                </div>
                <span aria-hidden="true" className={`relative mt-4 block h-1 w-12 rounded-full bg-linear-to-r transition-all duration-500 group-hover:w-24 ${tone.tile}`} />
                {paragraphs(b.content).map((p) => (
                  <p key={p} className="relative mt-4 text-justify text-lg font-medium leading-[1.8] text-black [hyphens:auto] sm:text-xl dark:text-slate-100">
                    {p}
                  </p>
                ))}
                {timesOnly ? (
                  <div className="relative mt-5 flex flex-wrap gap-3">
                    {bullets.map((x) => (
                      <span key={x} className={`inline-flex items-center gap-2 rounded-2xl bg-linear-to-r px-4 py-3 font-['Manrope',sans-serif] text-lg font-extrabold text-white shadow-md sm:text-xl ${tone.tile}`}>
                        <Clock className="h-5 w-5" />
                        {x}
                      </span>
                    ))}
                  </div>
                ) : (
                  bullets.length > 0 && (
                    <ul className="relative mt-5 space-y-3">
                      {bullets.map((x) => (
                        <li key={x} className="flex items-start gap-3 text-lg font-medium leading-relaxed text-black sm:text-xl dark:text-slate-100">
                          <span className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-linear-to-br text-white shadow-md ${tone.tile}`}>
                            <Check className="h-4 w-4" strokeWidth={3} />
                          </span>
                          <span>{x}</span>
                        </li>
                      ))}
                    </ul>
                  )
                )}
              </div>
            </div>
          </motion.article>
        );
      })}
    </section>
  );
}

/* ───────────────────────── Long checklists with a photo panel ───────────────────────── */

const LIST_LOOKS: Record<string, { pill: string; icon: LucideIcon; photos: string[]; tone: string }> = {
  "Casualty and Emergency Services": { pill: "24×7 Emergency", icon: Siren, photos: [IMG.hospitalPorch, IMG.icuVentilator, IMG.otTeam], tone: "from-[#DC2626] to-[#F97316]" },
  "Support Services and Facilities": { pill: "Patient Comfort", icon: HeartHandshake, photos: [IMG.atrium, IMG.lobbyCorridor, IMG.opdWaiting], tone: "from-[#047857] to-[#10B981]" },
  "Eligibility for MBBS Admissions": { pill: "Admissions", icon: GraduationCap, photos: [IMG.collegeBuildingFront, IMG.meuLectureHall, IMG.examHall], tone: "from-[#1E3A8A] to-[#3B82F6]" },
};

export function CharterList({ blocks }: { blocks: ContentBlock[] }) {
  const block = blocks[0];
  const look = LIST_LOOKS[block.title ?? ""] ?? { pill: "Citizen Charter", icon: BadgeCheck, photos: [IMG.hospitalPorch], tone: "from-[#C2410C] to-[#F97316]" };
  return (
    <section>
      <motion.div {...rise()} className="mb-10">
        <Heading pill={look.pill} title={block.title ?? ""} />
      </motion.div>
      <div className="grid items-stretch gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative min-h-[280px] overflow-hidden rounded-[30px] border-4 border-white shadow-[0_24px_60px_rgba(19,42,82,0.2)] dark:border-white/10"
        >
          <KenBurns images={look.photos} alt={block.title ?? ""} />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/70 via-transparent to-transparent" />
          <span className={`pointer-events-none absolute bottom-5 left-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg ${look.tone}`}>
            <look.icon className="h-7 w-7" />
          </span>
        </motion.div>
        <ul className="grid content-start gap-3.5 sm:grid-cols-2">
          {(block.bullets ?? []).map((x, n) => (
            <motion.li
              key={x}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.05 + n * 0.06, ease: EASE }}
              className="group flex items-start gap-3 rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_8px_24px_rgba(19,42,82,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F97316]/40 hover:shadow-[0_14px_32px_rgba(19,42,82,0.12)] dark:border-white/10 dark:bg-white/[0.04]"
            >
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-linear-to-br text-white shadow-md transition-transform duration-300 group-hover:scale-110 ${look.tone}`}>
                <Check className="h-4 w-4" strokeWidth={3} />
              </span>
              <span className="text-base font-semibold leading-relaxed text-black sm:text-lg dark:text-slate-100">{x}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────────────────── Notices (Safety, Complaints) ───────────────────────── */

const NOTICE_LOOKS: Record<string, { icon: LucideIcon; panel: string; tile: string; label: string }> = {
  "Safety Measures": {
    icon: ShieldAlert,
    panel: "from-[#FFFBEB] via-white to-[#FFF7ED] border-[#F59E0B]/40",
    tile: "from-[#B45309] to-[#F59E0B]",
    label: "Please note",
  },
  "Complaints and Grievances": {
    icon: MessageSquareWarning,
    panel: "from-[#EFF6FF] via-white to-[#F5F3FF] border-[#3B82F6]/35",
    tile: "from-[#1E3A8A] to-[#3B82F6]",
    label: "We are listening",
  },
};

export function CharterNotice({ blocks }: { blocks: ContentBlock[] }) {
  const block = blocks[0];
  const look = NOTICE_LOOKS[block.title ?? ""] ?? NOTICE_LOOKS["Complaints and Grievances"];
  return (
    <motion.section
      {...rise()}
      className={`relative overflow-hidden rounded-[32px] border bg-linear-to-br p-7 shadow-[0_22px_56px_rgba(19,42,82,0.10)] sm:p-10 dark:border-white/10 dark:from-white/[0.05] dark:via-white/[0.03] dark:to-white/[0.02] ${look.panel}`}
    >
      <look.icon aria-hidden="true" strokeWidth={1.1} className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 text-black/[0.04] dark:text-white/[0.05]" />
      <div className="relative flex flex-col gap-6 md:flex-row md:items-start">
        <span className={`relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg ${look.tile}`}>
          <span aria-hidden="true" className={`absolute inset-0 rounded-2xl bg-linear-to-br opacity-30 motion-safe:animate-ping ${look.tile}`} />
          <look.icon className="relative h-8 w-8" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-[#C2410C] dark:text-[#FDBA74]">{look.label}</p>
          <h3 className="mt-1 font-['Manrope',sans-serif] text-2xl font-extrabold tracking-tight sm:text-[32px]">
            <span className="bg-linear-to-r from-[#0d2346] via-[#1D4ED8] to-[#D9581A] bg-clip-text text-transparent dark:from-white dark:to-[#FDBA74]">{block.title}</span>
          </h3>
          {paragraphs(block.content).map((p) => (
            <p key={p} className="mt-4 text-justify text-lg font-medium leading-[1.8] text-black [hyphens:auto] sm:text-xl dark:text-slate-100">
              {p}
            </p>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
