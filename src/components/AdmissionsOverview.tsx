import { motion } from "motion/react";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardList,
  FileCheck2,
  GraduationCap,
  HeartPulse,
  Mail,
  MapPin,
  MousePointerClick,
  Phone,
  Stethoscope,
  UserCheck,
} from "lucide-react";
import type { ContentBlock } from "../data/types";
import { IMG } from "../data/pageImages";
import { Heading, KenBurns, PremiumKeyframes } from "./MbbsShowcase";

/*
 * Premium layouts for the Admissions overview page (/admissions). Each replaces a section of the
 * standard static page; the words still come from data/pages/admissions.ts.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 40, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.8, delay, ease: EASE },
});

const paragraphs = (c: ContentBlock["content"]) => (Array.isArray(c) ? c : c ? [c] : []);

// The three admission routes described in "How Admission Works".
const ROUTES = [
  { icon: Stethoscope, title: "MBBS", text: "NEET-UG · KNRUHS counselling", tone: "from-[#1E3A8A] to-[#3B82F6]" },
  { icon: GraduationCap, title: "MD / MS", text: "NEET-PG · KNRUHS counselling", tone: "from-[#C2410C] to-[#F97316]" },
  { icon: HeartPulse, title: "Nursing & Allied", text: "Direct · Admissions office", tone: "from-[#047857] to-[#10B981]" },
];

/* ───────────────────────── 1. How Admission Works ───────────────────────── */

export function AdmissionsIntro({ blocks }: { blocks: ContentBlock[] }) {
  const block = blocks[0];
  return (
    <section className="relative">
      <PremiumKeyframes />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#F97316]/15 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
        <span className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#2563EB]/15 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
      </div>

      <div className="relative grid items-stretch gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
        <motion.div {...rise()} className="flex flex-col justify-center">
          <Heading pill="Admissions at AIMS" title={block.title ?? "How Admission Works"} align="left" />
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
          className="relative min-h-[340px] sm:min-h-[460px]"
        >
          <motion.span
            aria-hidden="true"
            className="absolute -inset-2 rounded-[34px] bg-linear-to-br from-[#F97316] via-[#F59E0B] to-[#2563EB]"
            animate={{ rotate: [2, 3.5, 2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute inset-0 overflow-hidden rounded-[30px] border-4 border-white shadow-[0_28px_70px_rgba(19,42,82,0.25)] dark:border-white/10">
            <KenBurns
              images={[IMG.collegeBuildingFront, IMG.meuLectureHall, IMG.examHall, IMG.skillsLabMannequin, IMG.libraryShelves]}
              alt="Arundathi Institute of Medical Sciences campus"
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/60 via-transparent to-transparent" />
          </div>
          <motion.div
            className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_16px_40px_rgba(19,42,82,0.25)] ring-1 ring-black/5 backdrop-blur sm:left-8 dark:bg-[#0b1626]/95"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-[#047857] to-[#10B981] text-white shadow-md">
              <BadgeCheck className="h-6 w-6" />
            </span>
            <span>
              <span className="block font-['Manrope',sans-serif] text-base font-extrabold text-black dark:text-white">100% NEET-based</span>
              <span className="block text-sm font-semibold text-black/80 dark:text-slate-200">MBBS admission</span>
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Admission routes */}
      <div className="relative mt-14 grid gap-5 sm:grid-cols-3">
        {ROUTES.map((r, i) => (
          <motion.div
            key={r.title}
            {...rise(i * 0.1)}
            className="group relative flex items-center gap-4 overflow-hidden rounded-3xl border border-black/[0.06] bg-white p-5 shadow-[0_14px_36px_rgba(19,42,82,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(19,42,82,0.16)] sm:p-6 dark:border-white/10 dark:bg-white/[0.04]"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB]" />
            <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${r.tone}`}>
              <r.icon className="h-7 w-7" />
            </span>
            <span>
              <span className="block font-['Manrope',sans-serif] text-xl font-extrabold text-black sm:text-2xl dark:text-white">{r.title}</span>
              <span className="mt-0.5 block text-base font-semibold text-black sm:text-lg dark:text-slate-200">{r.text}</span>
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── 2. The four steps ───────────────────────── */

const STEP_LOOKS = [
  { icon: ClipboardList, photos: [IMG.examHall, IMG.computerLab], tone: "from-[#1E3A8A] to-[#3B82F6]", ring: "from-[#2563EB] via-[#93C5FD] to-[#F97316]", glow: "rgba(37,99,235,0.22)" },
  { icon: UserCheck, photos: [IMG.meuEntrance, IMG.lobbyCorridor], tone: "from-[#C2410C] to-[#F97316]", ring: "from-[#F97316] via-[#FDBA74] to-[#2563EB]", glow: "rgba(249,115,22,0.22)" },
  { icon: MousePointerClick, photos: [IMG.computerLab, IMG.libraryShelves], tone: "from-[#5B21B6] to-[#8B5CF6]", ring: "from-[#7C3AED] via-[#C4B5FD] to-[#F59E0B]", glow: "rgba(124,58,237,0.22)" },
  { icon: FileCheck2, photos: [IMG.collegeBuildingFront, IMG.atrium], tone: "from-[#047857] to-[#10B981]", ring: "from-[#059669] via-[#6EE7B7] to-[#2563EB]", glow: "rgba(5,150,105,0.22)" },
];

/** "Step 1 — Qualify NEET-UG" → { step: "Step 1", name: "Qualify NEET-UG" } */
const splitStep = (title = "") => {
  const [step, ...rest] = title.split(" — ");
  return rest.length ? { step, name: rest.join(" — ") } : { step: "", name: title };
};

export function AdmissionsSteps({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <section>
      <motion.div {...rise()}>
        <Heading pill="Your Journey" title="Four Steps to MBBS Admission">
          From the NEET-UG result to the day your admission is confirmed.
        </Heading>
      </motion.div>

      {/* Progress line joining the steps */}
      <div className="relative mx-auto mt-12 hidden max-w-6xl lg:block" aria-hidden="true">
        <div className="h-1.5 rounded-full bg-black/[0.06] dark:bg-white/10" />
        <motion.div
          className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-linear-to-r from-[#2563EB] via-[#F97316] via-60% to-[#10B981]"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.8, ease: EASE }}
        />
        {[12.5, 37.5, 62.5, 87.5].map((left, i) => (
          <motion.span
            key={left}
            className={`absolute top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-linear-to-br font-['Manrope',sans-serif] text-base font-extrabold text-white ring-4 ring-[#FAF9F5] dark:ring-[#0b1626] ${STEP_LOOKS[i].tone}`}
            style={{ left: `${left}%` }}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 + i * 0.35, type: "spring" }}
          >
            {i + 1}
          </motion.span>
        ))}
      </div>

      <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {blocks.map((b, i) => {
          const look = STEP_LOOKS[i % STEP_LOOKS.length];
          const { step, name } = splitStep(b.title);
          return (
            <motion.article key={b.title} {...rise((i % 4) * 0.12)} className="group h-full">
              <div
                className={`h-full rounded-[30px] bg-linear-to-r bg-size-[220%_220%] p-[2px] motion-safe:animate-[mbbs-flow_7s_ease-in-out_infinite] ${look.ring}`}
                style={{ animationDelay: `${i * -0.9}s`, boxShadow: `0 18px 44px ${look.glow}` }}
              >
                <div className="flex h-full flex-col overflow-hidden rounded-[28px] bg-white transition-transform duration-500 group-hover:-translate-y-1 dark:bg-[#0b1626]">
                  <div className="relative h-44 shrink-0 overflow-hidden">
                    <KenBurns images={look.photos} alt={name} interval={4800} offset={i * 900} />
                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/70 via-transparent to-transparent" />
                    <span className="pointer-events-none absolute bottom-3 left-5 font-['Manrope',sans-serif] text-5xl font-extrabold leading-none text-white/90 drop-shadow-lg">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="relative flex grow flex-col px-6 pb-7 pt-10">
                    <span className={`absolute -top-7 right-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg ring-4 ring-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 dark:ring-[#0b1626] ${look.tone}`}>
                      <look.icon className="h-6 w-6" />
                    </span>
                    {step && <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#C2410C] dark:text-[#FDBA74]">{step}</p>}
                    <h3 className="mt-1 font-['Manrope',sans-serif] text-xl font-extrabold leading-tight tracking-tight text-[#0b1f45] sm:text-2xl dark:text-white">{name}</h3>
                    <span aria-hidden="true" className={`mt-2.5 block h-1 w-10 rounded-full bg-linear-to-r transition-all duration-500 group-hover:w-20 ${look.tone}`} />
                    <p className="mt-3 text-base font-medium leading-relaxed text-black sm:text-lg dark:text-slate-100">{paragraphs(b.content).join(" ")}</p>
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

/* ───────────────────────── 3. Talk to the Admissions Office ───────────────────────── */

export function AdmissionsDesk({ blocks }: { blocks: ContentBlock[] }) {
  const block = blocks[0];
  const text = paragraphs(block.content).join(" ");
  // "Admissions office (Name): +91 … / +91 … · email · address."
  const [office = "", email = "", address = ""] = text.split(" · ");
  const colon = office.indexOf(": ");
  const who = colon === -1 ? office : office.slice(0, colon);
  const phones = colon === -1 ? [] : office.slice(colon + 2).split(" / ").map((p) => p.trim()).filter(Boolean);

  return (
    <motion.section
      {...rise()}
      className="relative overflow-hidden rounded-[32px] bg-linear-to-br from-[#0b1f45] via-[#132a52] to-[#1E3A8A] p-7 text-white shadow-[0_28px_70px_rgba(11,31,69,0.35)] sm:p-12"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[28px_28px]" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#F97316]/30 blur-3xl motion-safe:animate-[mbbs-blob_14s_ease-in-out_infinite]" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-16 h-72 w-72 rounded-full bg-[#2563EB]/30 blur-3xl motion-safe:animate-[mbbs-blob_18s_ease-in-out_infinite_reverse]" />

      <div className="relative">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#FDBA74]/50 bg-[#F97316]/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#FDBA74] sm:text-[13px]">
          <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-[#F97316]" />
          We're here to help
        </span>
        <h2 className="mt-4 font-['Manrope',sans-serif] text-3xl font-extrabold leading-tight sm:text-5xl">{block.title}</h2>
        {who && <p className="mt-2 text-lg font-semibold text-white sm:text-xl">{who}</p>}

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {phones.length > 0 && (
            <div className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur sm:p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-[#F97316] to-[#EA580C] shadow-[0_10px_24px_rgba(249,115,22,0.4)]">
                <Phone className="h-6 w-6" />
              </span>
              <p className="mt-4 text-sm font-extrabold uppercase tracking-[0.14em] text-[#FDBA74]">Call</p>
              <div className="mt-2 flex flex-col gap-2">
                {phones.map((p) => (
                  <a
                    key={p}
                    href={`tel:${p.replace(/\s+/g, "")}`}
                    className="group/link inline-flex items-center gap-2 font-['Manrope',sans-serif] text-xl font-extrabold text-white hover:text-[#FDBA74] sm:text-2xl"
                  >
                    {p}
                    <ArrowRight className="h-4 w-4 opacity-0 transition-all group-hover/link:translate-x-0.5 group-hover/link:opacity-100" />
                  </a>
                ))}
              </div>
            </div>
          )}
          {email && (
            <div className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur sm:p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-[#2563EB] to-[#3B82F6] shadow-[0_10px_24px_rgba(37,99,235,0.4)]">
                <Mail className="h-6 w-6" />
              </span>
              <p className="mt-4 text-sm font-extrabold uppercase tracking-[0.14em] text-[#93C5FD]">Email</p>
              <a href={`mailto:${email.trim()}`} className="mt-2 block break-all font-['Manrope',sans-serif] text-xl font-extrabold text-white hover:text-[#93C5FD] sm:text-2xl">
                {email.trim()}
              </a>
            </div>
          )}
          {address && (
            <div className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur sm:p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-[#047857] to-[#10B981] shadow-[0_10px_24px_rgba(16,185,129,0.4)]">
                <MapPin className="h-6 w-6" />
              </span>
              <p className="mt-4 text-sm font-extrabold uppercase tracking-[0.14em] text-[#6EE7B7]">Visit</p>
              <p className="mt-2 text-lg font-semibold leading-snug text-white">{address.trim().replace(/\.$/, "")}</p>
            </div>
          )}
        </div>

      </div>
    </motion.section>
  );
}
