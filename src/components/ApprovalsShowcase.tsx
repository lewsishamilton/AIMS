import { motion } from "motion/react";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Download,
  Droplets,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  HeartPulse,
  Landmark,
  Radiation,
  Recycle,
  ShieldCheck,
  Stamp,
} from "lucide-react";
import type { ContentBlock } from "../data/types";
import { IMG } from "../data/pageImages";
import { Heading, KenBurns, PremiumKeyframes } from "./MbbsShowcase";

/*
 * Premium layouts for the Government Approvals page (/approvals/government). Each replaces a section of
 * the standard static page; the words still come from data/pages/discover.ts.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 40, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.8, delay, ease: EASE },
});

const paragraphs = (c: ContentBlock["content"]) => (Array.isArray(c) ? c : c ? [c] : []);

const CHAIN = [
  { icon: Landmark, label: "Essentiality", tone: "from-[#1E3A8A] to-[#3B82F6]" },
  { icon: BadgeCheck, label: "NMC Permission", tone: "from-[#C2410C] to-[#F97316]" },
  { icon: GraduationCap, label: "KNRUHS Affiliation", tone: "from-[#047857] to-[#10B981]" },
  { icon: HeartPulse, label: "Nursing Approval", tone: "from-[#5B21B6] to-[#8B5CF6]" },
];

/* ───────────────────────── 1. Approvals on Record ───────────────────────── */

export function ApprovalsIntro({ blocks }: { blocks: ContentBlock[] }) {
  const block = blocks[0];
  return (
    <section className="relative">
      <PremiumKeyframes />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#F97316]/15 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
        <span className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#2563EB]/15 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
      </div>

      <div className="relative grid items-stretch gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
        <motion.div {...rise()} className="flex flex-col justify-center">
          <Heading pill="Statutory Clearances" title={block.title ?? "Approvals on Record"} align="left" />
          <div className="mt-6 space-y-4 text-justify text-lg font-medium leading-[1.8] text-black [hyphens:auto] sm:text-xl dark:text-slate-100">
            {paragraphs(block.content).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {/* The chain of clearances, drawn in as it scrolls into view */}
          <div className="relative mt-9">
            <div aria-hidden="true" className="absolute left-7 right-7 top-7 hidden h-1 rounded-full bg-black/[0.06] sm:block dark:bg-white/10" />
            <motion.div
              aria-hidden="true"
              className="absolute left-7 right-7 top-7 hidden h-1 origin-left rounded-full bg-linear-to-r from-[#2563EB] via-[#F97316] to-[#8B5CF6] sm:block"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.6, ease: EASE }}
            />
            <ol className="relative grid grid-cols-2 gap-5 sm:grid-cols-4">
              {CHAIN.map((c, i) => (
                <motion.li
                  key={c.label}
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.3, type: "spring" }}
                  className="flex flex-col items-center text-center"
                >
                  <span className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg ring-4 ring-[#FAF9F5] dark:ring-[#0b1626] ${c.tone}`}>
                    <c.icon className="h-6 w-6" />
                  </span>
                  <span className="mt-2.5 text-sm font-extrabold uppercase tracking-[0.06em] text-black sm:text-[15px] dark:text-white">{c.label}</span>
                </motion.li>
              ))}
            </ol>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60, rotate: 3 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: EASE }}
          className="relative min-h-[320px] sm:min-h-[440px]"
        >
          <motion.span
            aria-hidden="true"
            className="absolute -inset-2 rounded-[34px] bg-linear-to-br from-[#F97316] via-[#F59E0B] to-[#2563EB]"
            animate={{ rotate: [2, 3.5, 2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute inset-0 overflow-hidden rounded-[30px] border-4 border-white shadow-[0_28px_70px_rgba(19,42,82,0.25)] dark:border-white/10">
            <KenBurns
              images={[IMG.collegeBuildingFront, IMG.hospitalPorch, IMG.atrium, IMG.meuEntrance]}
              alt="Arundathi Institute of Medical Sciences campus"
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/60 via-transparent to-transparent" />
          </div>
          {/* Rotating seal */}
          <motion.div
            aria-hidden="true"
            className="absolute -right-3 -top-5 flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-[0_16px_40px_rgba(19,42,82,0.25)] dark:bg-[#0b1626]"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.span
              className="absolute inset-1.5 rounded-full border-2 border-dashed border-[#F97316]/70"
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            />
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-linear-to-br from-[#047857] to-[#10B981] text-white shadow-md">
              <Stamp className="h-7 w-7" />
            </span>
          </motion.div>
          <motion.div
            className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_16px_40px_rgba(19,42,82,0.25)] ring-1 ring-black/5 backdrop-blur sm:left-8 dark:bg-[#0b1626]/95"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-[#C2410C] to-[#F97316] text-white shadow-md">
              <FileCheck2 className="h-6 w-6" />
            </span>
            <span>
              <span className="block font-['Manrope',sans-serif] text-base font-extrabold text-black dark:text-white">Orders on record</span>
              <span className="block text-sm font-semibold text-black/80 dark:text-slate-200">Open for inspection</span>
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────────────── 2. The four approvals ───────────────────────── */

const APPROVAL_LOOKS = [
  { icon: Landmark, authority: "State Government", tone: "from-[#1E3A8A] to-[#3B82F6]", ring: "from-[#2563EB] via-[#93C5FD] to-[#F97316]", glow: "rgba(37,99,235,0.22)" },
  { icon: BadgeCheck, authority: "National Medical Commission", tone: "from-[#C2410C] to-[#F97316]", ring: "from-[#F97316] via-[#FDBA74] to-[#2563EB]", glow: "rgba(249,115,22,0.22)" },
  { icon: GraduationCap, authority: "KNRUHS, Warangal", tone: "from-[#047857] to-[#10B981]", ring: "from-[#059669] via-[#6EE7B7] to-[#2563EB]", glow: "rgba(5,150,105,0.22)" },
  { icon: HeartPulse, authority: "Competent Authority", tone: "from-[#5B21B6] to-[#8B5CF6]", ring: "from-[#7C3AED] via-[#C4B5FD] to-[#F59E0B]", glow: "rgba(124,58,237,0.22)" },
];

export function ApprovalsCards({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <section>
      <motion.div {...rise()}>
        <Heading pill="The Clearances" title="Four Statutory Approvals">
          Each order below was issued by the authority named on its card.
        </Heading>
      </motion.div>
      <div className="mt-12 grid gap-7 md:grid-cols-2">
        {blocks.map((b, i) => {
          const look = APPROVAL_LOOKS[i % APPROVAL_LOOKS.length];
          return (
            <motion.article key={b.title} {...rise((i % 2) * 0.15)} className="group h-full">
              <div
                className={`h-full rounded-[30px] bg-linear-to-r bg-size-[220%_220%] p-[2px] motion-safe:animate-[mbbs-flow_7s_ease-in-out_infinite] ${look.ring}`}
                style={{ animationDelay: `${i * -0.9}s`, boxShadow: `0 18px 44px ${look.glow}` }}
              >
                <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] bg-white p-7 transition-transform duration-500 group-hover:-translate-y-1 sm:p-8 dark:bg-[#0b1626]">
                  <look.icon aria-hidden="true" strokeWidth={1.2} className="pointer-events-none absolute -right-6 -top-6 h-36 w-36 text-black/[0.04] transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110 dark:text-white/[0.05]" />
                  <div className="relative flex items-start justify-between gap-4">
                    <span className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${look.tone}`}>
                      <look.icon className="h-7 w-7" />
                    </span>
                    <span className="font-['Manrope',sans-serif] text-5xl font-extrabold leading-none text-black/[0.08] dark:text-white/10">0{i + 1}</span>
                  </div>
                  <span className={`relative mt-5 inline-flex w-fit overflow-hidden rounded-full bg-linear-to-r px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.1em] text-white shadow-md sm:text-[13px] ${look.tone}`}>
                    <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-white/20" />
                    <span className="relative">{look.authority}</span>
                  </span>
                  <h3 className="relative mt-3 font-['Manrope',sans-serif] text-2xl font-extrabold leading-tight tracking-tight sm:text-[28px]">
                    <span className="bg-linear-to-r from-[#0d2346] via-[#1D4ED8] to-[#D9581A] bg-clip-text text-transparent dark:from-white dark:via-[#93C5FD] dark:to-[#FDBA74]">{b.title}</span>
                  </h3>
                  <span aria-hidden="true" className={`relative mt-2.5 block h-1 w-12 rounded-full bg-linear-to-r transition-all duration-500 group-hover:w-24 ${look.tone}`} />
                  <p className="relative mt-4 text-justify text-lg font-medium leading-[1.8] text-black [hyphens:auto] sm:text-xl dark:text-slate-100">
                    {paragraphs(b.content).join(" ")}
                  </p>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

/* ───────────────────────── 3. Consent to Operate ───────────────────────── */

const CONSENT_LOOKS = [
  { icon: Building2, photo: IMG.hospitalPorch, tone: "from-[#1E3A8A] to-[#3B82F6]" },
  { icon: Droplets, photo: IMG.bloodBankStorage, tone: "from-[#BE123C] to-[#F43F5E]" },
  { icon: Radiation, photo: IMG.mri, tone: "from-[#B45309] to-[#F59E0B]" },
  { icon: Recycle, photo: IMG.lobbyCorridor, tone: "from-[#047857] to-[#10B981]" },
];

export function ApprovalsConsent({ blocks }: { blocks: ContentBlock[] }) {
  const block = blocks[0];
  return (
    <section>
      <motion.div {...rise()}>
        <Heading pill="Hospital Licences" title={block.title ?? "Consent to Operate"}>
          The licences the attached hospital holds to treat patients safely.
        </Heading>
      </motion.div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {(block.bullets ?? []).map((x, i) => {
          const look = CONSENT_LOOKS[i % CONSENT_LOOKS.length];
          return (
            <motion.article
              key={x}
              {...rise((i % 4) * 0.1)}
              className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-black/[0.06] bg-white shadow-[0_16px_40px_rgba(19,42,82,0.10)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_26px_56px_rgba(19,42,82,0.18)] dark:border-white/10 dark:bg-white/[0.04]"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-1.5 bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB]" />
              <div className="relative h-40 shrink-0 overflow-hidden">
                <KenBurns images={[look.photo]} alt="" />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/60 via-transparent to-transparent" />
              </div>
              <div className="relative flex grow flex-col px-6 pb-7 pt-10">
                <span className={`absolute -top-7 left-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg ring-4 ring-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 dark:ring-[#0b1626] ${look.tone}`}>
                  <look.icon className="h-6 w-6" />
                </span>
                <p className="text-lg font-semibold leading-relaxed text-black sm:text-xl dark:text-slate-100">{x}</p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

/* ───────────────────────── 4. Verifying an Approval ───────────────────────── */

export function ApprovalsVerify({ blocks }: { blocks: ContentBlock[] }) {
  const block = blocks[0];
  return (
    <motion.section
      {...rise()}
      className="relative overflow-hidden rounded-[32px] bg-linear-to-br from-[#0b1f45] via-[#132a52] to-[#1E3A8A] p-8 text-white shadow-[0_28px_70px_rgba(11,31,69,0.35)] sm:p-12"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[28px_28px]" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#F97316]/30 blur-3xl motion-safe:animate-[mbbs-blob_14s_ease-in-out_infinite]" />
      <div className="relative flex flex-col gap-7 md:flex-row md:items-start">
        <span className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-linear-to-br from-[#10B981] to-[#047857] shadow-[0_14px_32px_rgba(16,185,129,0.4)]">
          <span aria-hidden="true" className="absolute inset-0 rounded-3xl bg-[#10B981] opacity-30 motion-safe:animate-ping" />
          <ShieldCheck className="relative h-10 w-10" />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#FDBA74] sm:text-sm">Check it yourself</p>
          <h2 className="mt-1.5 font-['Manrope',sans-serif] text-3xl font-extrabold leading-tight sm:text-4xl">{block.title}</h2>
          <p className="mt-3 max-w-4xl text-justify text-lg font-medium leading-[1.8] text-white [hyphens:auto] sm:text-xl">
            {paragraphs(block.content).join(" ")}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {["National Medical Commission · MBBS recognition", "KNRUHS · University affiliation"].map((t) => (
              <span key={t} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white ring-1 ring-white/25 backdrop-blur sm:text-base">
                <BadgeCheck className="h-4 w-4 text-[#6EE7B7]" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

/* ───────────────────────── 5. Approval documents ───────────────────────── */

const DOCS = [
  { title: "Essentiality Certificate", name: "essentiality-certificate", meta: "Mar 2024 · 4 pages · PDF · 1.8 MB", tone: "from-[#1E3A8A] to-[#3B82F6]" },
  { title: "NMC Letter of Permission", name: "nmc-letter-of-permission", meta: "Mar 2024 · 2 pages · PDF · 958 KB", tone: "from-[#C2410C] to-[#F97316]" },
  { title: "KNRUHS Affiliation Order", name: "knruhs-affiliation-order", meta: "Mar 2024 · 2 pages · PDF · 1.3 MB", tone: "from-[#047857] to-[#10B981]" },
  { title: "Nursing Inspection Approval", name: "nursing-inspection-approval", meta: "Oct 2024 · 2 pages · PDF · 805 KB", tone: "from-[#5B21B6] to-[#8B5CF6]" },
];

export function ApprovalsDocs() {
  return (
    <section>
      <motion.div {...rise()}>
        <Heading pill="Official Copies" title="Approval Documents">
          Copies of the statutory orders, available to view or download.
        </Heading>
      </motion.div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {DOCS.map((d, i) => {
          const file = `/documents/approvals/${d.name}.pdf`;
          return (
            <motion.article
              key={d.name}
              {...rise((i % 2) * 0.12)}
              className="group relative flex flex-col gap-5 overflow-hidden rounded-[28px] border border-black/[0.06] bg-white p-6 shadow-[0_16px_40px_rgba(19,42,82,0.10)] transition-all duration-500 hover:-translate-y-1 hover:border-[#F97316]/35 hover:shadow-[0_26px_56px_rgba(19,42,82,0.18)] sm:flex-row sm:items-center sm:p-7 dark:border-white/10 dark:bg-white/[0.04]"
            >
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-linear-to-b from-[#F97316] via-[#F59E0B] to-[#2563EB]" />
              <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${d.tone}`}>
                <FileCheck2 className="h-8 w-8" />
              </span>
              <div className="min-w-0 grow">
                <h3 className="font-['Manrope',sans-serif] text-xl font-extrabold leading-tight text-[#0b1f45] sm:text-2xl dark:text-white">{d.title}</h3>
                <p className="mt-1.5 text-base font-semibold text-black sm:text-lg dark:text-slate-200">{d.meta}</p>
              </div>
              <div className="flex shrink-0 gap-2.5">
                <a
                  href={file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center gap-1.5 rounded-full bg-linear-to-r from-[#F97316] to-[#EA580C] px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(249,115,22,0.35)] transition-transform duration-300 hover:-translate-y-0.5 sm:text-base"
                >
                  <ExternalLink className="h-4 w-4" /> View
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
                </a>
                <a
                  href={file}
                  download
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0b1f45]/15 bg-white px-5 py-2.5 text-sm font-bold text-[#0b1f45] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFF7ED] sm:text-base dark:border-white/15 dark:bg-white/5 dark:text-white"
                >
                  <Download className="h-4 w-4" /> Download
                </a>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
