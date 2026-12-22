import { motion } from "motion/react";
import { BadgeIndianRupee, CalendarCheck, Clock, ShieldCheck, Siren, Wallet, type LucideIcon } from "lucide-react";
import type { ContentBlock } from "../data/types";
import { IMG } from "../data/pageImages";
import { Heading, KenBurns, PremiumKeyframes } from "./MbbsShowcase";

/*
 * Premium layouts for the Insurance & TPA page (/patient-care/insurance). Each replaces a section of the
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

const CLAIM_TYPES = [
  { icon: Wallet, title: "Cashless", text: "Insurer pays the hospital directly", tone: "from-[#047857] to-[#10B981]" },
  { icon: BadgeIndianRupee, title: "Reimbursement", text: "You pay, then claim it back", tone: "from-[#1E3A8A] to-[#3B82F6]" },
];

/** "The Insurance Desk": text, the key tip, the two claim types and a photo slideshow. */
export function InsuranceIntro({ blocks }: { blocks: ContentBlock[] }) {
  const block = blocks[0];
  return (
    <section className="relative">
      <PremiumKeyframes />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#10B981]/12 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
        <span className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#2563EB]/12 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
      </div>
      <div className="relative grid items-stretch gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
        <motion.div {...rise()} className="flex flex-col justify-center">
          <Heading pill="Insurance & TPA" title={block.title ?? "The Insurance Desk"} align="left" />
          <div className="mt-6 space-y-4 text-justify text-lg font-medium leading-[1.8] text-black [hyphens:auto] sm:text-xl dark:text-slate-100">
            {paragraphs(block.content).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {/* The single most useful tip on the page */}
          <div className="mt-7 flex items-start gap-4 rounded-3xl border border-[#F59E0B]/40 bg-linear-to-r from-[#FFFBEB] to-white p-5 shadow-[0_10px_28px_rgba(217,119,6,0.12)] dark:border-white/10 dark:from-white/[0.05] dark:to-transparent">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[#B45309] to-[#F59E0B] text-white shadow-md">
              <Clock className="h-6 w-6" />
            </span>
            <div>
              <p className="font-['Manrope',sans-serif] text-lg font-extrabold text-[#0b1f45] sm:text-xl dark:text-white">Declare your policy at admission</p>
              <p className="mt-0.5 text-base font-semibold text-black sm:text-lg dark:text-slate-200">
                Claims started at admission move much faster, and cashless approval can't be processed once the bill is settled.
              </p>
            </div>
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
            className="absolute -inset-2 rounded-[34px] bg-linear-to-br from-[#10B981] via-[#F59E0B] to-[#2563EB]"
            animate={{ rotate: [2, 3.5, 2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute inset-0 overflow-hidden rounded-[30px] border-4 border-white shadow-[0_28px_70px_rgba(19,42,82,0.25)] dark:border-white/10">
            <KenBurns images={[IMG.atrium, IMG.hospitalPorch, IMG.lobbyCorridor, IMG.opdWaiting]} alt="Arundathi Hospital" />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/60 via-transparent to-transparent" />
          </div>
          <motion.div
            className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_16px_40px_rgba(19,42,82,0.25)] ring-1 ring-black/5 backdrop-blur sm:left-8 dark:bg-[#0b1626]/95"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-[#047857] to-[#10B981] text-white shadow-md">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <span>
              <span className="block font-['Manrope',sans-serif] text-base font-extrabold text-black dark:text-white">Insurance desk</span>
              <span className="block text-sm font-semibold text-black/80 dark:text-slate-200">Coordinates with your insurer</span>
            </span>
          </motion.div>
        </motion.div>
      </div>

      <div className="relative mt-14 grid gap-5 sm:grid-cols-2">
        {CLAIM_TYPES.map((c, i) => (
          <motion.div
            key={c.title}
            {...rise(i * 0.1)}
            className="group relative flex items-center gap-4 overflow-hidden rounded-3xl border border-black/[0.06] bg-white p-5 shadow-[0_14px_36px_rgba(19,42,82,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(19,42,82,0.16)] sm:p-6 dark:border-white/10 dark:bg-white/[0.04]"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#10B981] via-[#F59E0B] to-[#2563EB]" />
            <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${c.tone}`}>
              <c.icon className="h-7 w-7" />
            </span>
            <span>
              <span className="block font-['Manrope',sans-serif] text-xl font-extrabold text-black sm:text-2xl dark:text-white">{c.title} claims</span>
              <span className="mt-0.5 block text-base font-semibold text-black sm:text-lg dark:text-slate-200">{c.text}</span>
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const ROUTE_LOOKS: { icon: LucideIcon; tone: string; ring: string; badge: string }[] = [
  { icon: CalendarCheck, tone: "from-[#1E3A8A] to-[#3B82F6]", ring: "from-[#2563EB] via-[#93C5FD] to-[#10B981]", badge: "Plan 48 hours ahead" },
  { icon: Siren, tone: "from-[#DC2626] to-[#F97316]", ring: "from-[#EF4444] via-[#FDBA74] to-[#2563EB]", badge: "Treatment never delayed" },
];

/** "Planned Admission" and "Emergency Admission" side by side, each as numbered steps. */
export function InsuranceRoutes({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <section>
      <motion.div {...rise()}>
        <Heading pill="Two Routes" title="How Your Claim Starts">
          The steps depend on whether the admission is planned or an emergency.
        </Heading>
      </motion.div>
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {blocks.map((b, i) => {
          const look = ROUTE_LOOKS[i % ROUTE_LOOKS.length];
          return (
            <motion.article key={b.title} {...rise(i * 0.12)} className="group h-full">
              <div className={`h-full rounded-[30px] bg-linear-to-r bg-size-[220%_220%] p-[2px] motion-safe:animate-[mbbs-flow_7s_ease-in-out_infinite] ${look.ring}`}>
                <div className="flex h-full flex-col rounded-[28px] bg-white p-7 transition-transform duration-500 group-hover:-translate-y-1 sm:p-8 dark:bg-[#0b1626]">
                  <div className="flex items-center gap-4">
                    <span className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${look.tone}`}>
                      <look.icon className="h-7 w-7" />
                    </span>
                    <div>
                      <h3 className="font-['Manrope',sans-serif] text-2xl font-extrabold tracking-tight sm:text-[26px]">
                        <span className="bg-linear-to-r from-[#0d2346] via-[#1D4ED8] to-[#D9581A] bg-clip-text text-transparent dark:from-white dark:via-[#93C5FD] dark:to-[#FDBA74]">{b.title}</span>
                      </h3>
                      <span className={`mt-1 inline-flex rounded-full bg-linear-to-r px-3 py-0.5 text-xs font-extrabold uppercase tracking-[0.08em] text-white ${look.tone}`}>{look.badge}</span>
                    </div>
                  </div>
                  <ol className="mt-6 space-y-3">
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
                          {String(n + 1).padStart(2, "0")}
                        </span>
                        <span className="text-lg font-semibold leading-relaxed text-black sm:text-xl dark:text-slate-100">{x}</span>
                      </motion.li>
                    ))}
                  </ol>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
