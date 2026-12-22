import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Check,
  ClipboardList,
  GraduationCap,
  Landmark,
  Mail,
  MapPin,
  Phone,
  Pill,
  ShieldAlert,
  ShieldCheck,
  Siren,
  Stethoscope,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ContentBlock } from "../data/types";
import { Heading, PremiumKeyframes } from "./MbbsShowcase";

/*
 * Premium layouts for the Complaints & Feedback page (/patient-care/feedback). Each replaces a section of the
 * standard static page; the words still come from data/pages/patientCare.ts.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 36, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.8, delay, ease: EASE },
});

const paragraphs = (c: ContentBlock["content"]) => (Array.isArray(c) ? c : c ? [c] : []);

/* ───────────────────────── Who to Approach: escalation ladder ───────────────────────── */

const LEVEL_LOOKS: { icon: LucideIcon; tone: string }[] = [
  { icon: Building2, tone: "from-[#0F766E] to-[#14B8A6]" },
  { icon: Siren, tone: "from-[#DC2626] to-[#F97316]" },
  { icon: Stethoscope, tone: "from-[#1E3A8A] to-[#3B82F6]" },
  { icon: ShieldCheck, tone: "from-[#5B21B6] to-[#8B5CF6]" },
  { icon: GraduationCap, tone: "from-[#B45309] to-[#F59E0B]" },
];

export function FeedbackLadder({ blocks }: { blocks: ContentBlock[] }) {
  const block = blocks[0];
  const levels = (block.bullets ?? []).map((x) => {
    const [who, ...rest] = x.split(" — ");
    return { who, scope: rest.join(" — ") };
  });
  return (
    <section className="relative">
      <PremiumKeyframes />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#F97316]/15 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
        <span className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#2563EB]/12 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
      </div>
      <motion.div {...rise()} className="relative">
        <Heading pill="We're Listening" title={block.title ?? "Who to Approach"}>
          {paragraphs(block.content).join(" ")}
        </Heading>
      </motion.div>

      <ol className="relative mx-auto mt-12 max-w-4xl space-y-4">
        {/* Line joining the levels */}
        <span aria-hidden="true" className="absolute bottom-8 left-[27px] top-8 w-1 rounded-full bg-black/[0.06] sm:left-[31px] dark:bg-white/10" />
        <motion.span
          aria-hidden="true"
          className="absolute bottom-8 left-[27px] top-8 w-1 origin-top rounded-full bg-linear-to-b from-[#14B8A6] via-[#3B82F6] to-[#F59E0B] sm:left-[31px]"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.6, ease: EASE }}
        />
        {levels.map((l, i) => {
          const look = LEVEL_LOOKS[i % LEVEL_LOOKS.length];
          return (
            <motion.li key={l.who} {...rise(0.1 + i * 0.1)} className="group relative flex items-center gap-4 sm:gap-6">
              <span className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg ring-4 ring-[#FAF9F5] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 sm:h-16 sm:w-16 dark:ring-[#0b1626] ${look.tone}`}>
                <look.icon className="h-6 w-6 sm:h-7 sm:w-7" />
              </span>
              <div className="flex-1 rounded-3xl border border-black/[0.06] bg-white p-5 shadow-[0_12px_32px_rgba(19,42,82,0.08)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[#F97316]/35 group-hover:shadow-[0_18px_42px_rgba(19,42,82,0.14)] sm:p-6 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#C2410C] sm:text-sm dark:text-[#FDBA74]">Level {i + 1}</span>
                  <h3 className="font-['Manrope',sans-serif] text-xl font-extrabold text-[#0b1f45] sm:text-2xl dark:text-white">{l.who}</h3>
                </div>
                {l.scope && <p className="mt-1.5 text-base font-medium leading-relaxed text-black sm:text-lg dark:text-slate-100">{l.scope.charAt(0).toUpperCase() + l.scope.slice(1)}</p>}
              </div>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}

/* ───────────────────────── What Happens Next + Helps Us Act Faster ───────────────────────── */

const PAIR_LOOKS = [
  { icon: ClipboardList, tone: "from-[#1E3A8A] to-[#3B82F6]", ring: "from-[#2563EB] via-[#93C5FD] to-[#F97316]", numbered: true },
  { icon: Check, tone: "from-[#047857] to-[#10B981]", ring: "from-[#059669] via-[#6EE7B7] to-[#2563EB]", numbered: false },
];

export function FeedbackPair({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <section className="grid gap-8 lg:grid-cols-2">
      {blocks.map((b, i) => {
        const look = PAIR_LOOKS[i % PAIR_LOOKS.length];
        return (
          <motion.article key={b.title} {...rise(i * 0.12)} className="group h-full">
            <div className={`h-full rounded-[30px] bg-linear-to-r bg-size-[220%_220%] p-[2px] motion-safe:animate-[mbbs-flow_7s_ease-in-out_infinite] ${look.ring}`}>
              <div className="flex h-full flex-col rounded-[28px] bg-white p-7 transition-transform duration-500 group-hover:-translate-y-1 sm:p-8 dark:bg-[#0b1626]">
                <div className="flex items-center gap-4">
                  <span className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${look.tone}`}>
                    <look.icon className="h-7 w-7" />
                  </span>
                  <h3 className="font-['Manrope',sans-serif] text-2xl font-extrabold tracking-tight sm:text-[26px]">
                    <span className="bg-linear-to-r from-[#0d2346] via-[#1D4ED8] to-[#D9581A] bg-clip-text text-transparent dark:from-white dark:via-[#93C5FD] dark:to-[#FDBA74]">{b.title}</span>
                  </h3>
                </div>
                <ul className="mt-6 space-y-3">
                  {(b.bullets ?? []).map((x, n) => (
                    <motion.li
                      key={x}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.15 + n * 0.08, ease: EASE }}
                      className="flex items-start gap-3.5 rounded-2xl bg-[#FAF9F5] p-4 dark:bg-white/[0.04]"
                    >
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br font-['Manrope',sans-serif] text-sm font-extrabold text-white shadow-md ${look.tone}`}>
                        {look.numbered ? String(n + 1).padStart(2, "0") : <Check className="h-4 w-4" strokeWidth={3} />}
                      </span>
                      <span className="text-lg font-semibold leading-relaxed text-black sm:text-xl dark:text-slate-100">{x}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>
        );
      })}
    </section>
  );
}

/* ───────────────────────── Specialised Committees ───────────────────────── */

// The committees named in the section, each linking to its page.
const COMMITTEE_LINKS = [
  { name: "POSH Internal Committee", handles: "Complaints of sexual harassment", path: "/committess/posh-internal", icon: ShieldAlert, tone: "from-[#BE123C] to-[#F43F5E]" },
  { name: "Anti Ragging Committee", handles: "Ragging complaints", path: "/committess/anti-ragging", icon: Users, tone: "from-[#B45309] to-[#F59E0B]" },
  { name: "Disciplinary Committee", handles: "Matters of student discipline", path: "/committess/disciplinary", icon: Landmark, tone: "from-[#1E3A8A] to-[#3B82F6]" },
  { name: "Pharmacovigilance Committee", handles: "Adverse drug reactions", path: "/committess/pharmacovigilance", icon: Pill, tone: "from-[#047857] to-[#10B981]" },
];

export function FeedbackCommittees({ blocks }: { blocks: ContentBlock[] }) {
  const block = blocks[0];
  return (
    <section>
      <motion.div {...rise()}>
        <Heading pill="Handled by a Committee" title={block.title ?? "Specialised Committees"}>
          {paragraphs(block.content).join(" ").split(". ")[0]}.
        </Heading>
      </motion.div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {COMMITTEE_LINKS.map((c, i) => (
          <motion.div key={c.path} {...rise(i * 0.1)}>
            <Link
              to={c.path}
              className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-black/[0.06] bg-white p-6 shadow-[0_14px_36px_rgba(19,42,82,0.08)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#F97316]/35 hover:shadow-[0_24px_52px_rgba(19,42,82,0.16)] dark:border-white/10 dark:bg-white/[0.04]"
            >
              <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1.5 bg-linear-to-r ${c.tone}`} />
              <span className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${c.tone}`}>
                <c.icon className="h-7 w-7" />
              </span>
              <h3 className="mt-4 font-['Manrope',sans-serif] text-xl font-extrabold leading-tight text-[#0b1f45] dark:text-white">{c.name}</h3>
              <p className="mt-1.5 text-base font-semibold text-black sm:text-lg dark:text-slate-200">{c.handles}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-base font-bold text-[#C2410C] dark:text-[#FDBA74]">
                View committee <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── Reach Us ───────────────────────── */

export function FeedbackContact({ blocks }: { blocks: ContentBlock[] }) {
  const block = blocks[0];
  const items = block.bullets ?? [];
  const phones = items.filter((x) => /\+\d/.test(x)).map((x) => {
    const cut = x.indexOf(":");
    return cut === -1 ? { label: "Call", value: x.trim() } : { label: x.slice(0, cut).trim(), value: x.slice(cut + 1).trim() };
  });
  const email = items.find((x) => /@/.test(x))?.replace(/^email:\s*/i, "").trim();
  const address = items.find((x) => !/\+\d/.test(x) && !/@/.test(x));

  return (
    <motion.section
      {...rise()}
      className="relative overflow-hidden rounded-[32px] bg-linear-to-br from-[#0b1f45] via-[#132a52] to-[#1E3A8A] p-7 text-white shadow-[0_28px_70px_rgba(11,31,69,0.35)] sm:p-12"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[28px_28px]" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#F97316]/30 blur-3xl motion-safe:animate-[mbbs-blob_14s_ease-in-out_infinite]" />
      <div className="relative">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#FDBA74]/50 bg-[#F97316]/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#FDBA74] sm:text-[13px]">
          <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-[#F97316]" />
          Talk to us
        </span>
        <h2 className="mt-4 font-['Manrope',sans-serif] text-3xl font-extrabold leading-tight sm:text-5xl">{block.title}</h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          <div className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur sm:p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-[#F97316] to-[#EA580C] shadow-[0_10px_24px_rgba(249,115,22,0.4)]">
              <Phone className="h-6 w-6" />
            </span>
            <div className="mt-4 space-y-3">
              {phones.map((p) => (
                <a key={p.value} href={`tel:${p.value.replace(/\s+/g, "")}`} className="block hover:text-[#FDBA74]">
                  <span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#FDBA74]">{p.label}</span>
                  <span className="block font-['Manrope',sans-serif] text-xl font-extrabold sm:text-2xl">{p.value}</span>
                </a>
              ))}
            </div>
          </div>
          {email && (
            <div className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur sm:p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-[#2563EB] to-[#3B82F6] shadow-[0_10px_24px_rgba(37,99,235,0.4)]">
                <Mail className="h-6 w-6" />
              </span>
              <p className="mt-4 text-xs font-extrabold uppercase tracking-[0.14em] text-[#93C5FD]">Email</p>
              <a href={`mailto:${email}`} className="mt-1 block break-all font-['Manrope',sans-serif] text-xl font-extrabold hover:text-[#93C5FD] sm:text-2xl">
                {email}
              </a>
            </div>
          )}
          {address && (
            <div className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/20 backdrop-blur sm:p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-[#047857] to-[#10B981] shadow-[0_10px_24px_rgba(16,185,129,0.4)]">
                <MapPin className="h-6 w-6" />
              </span>
              <p className="mt-4 text-xs font-extrabold uppercase tracking-[0.14em] text-[#6EE7B7]">Visit</p>
              <p className="mt-1 text-lg font-semibold leading-snug">{address}</p>
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
