import React, { useEffect, useRef, useState } from "react";
import { motion, MotionConfig, useInView, useReducedMotion } from "motion/react";
import { Building2, CheckCircle2, Globe2, GraduationCap, Landmark, ShieldCheck, Users } from "lucide-react";
import { SEAT_MATRIX } from "../data/siteInfo";
import { Heading, PremiumKeyframes } from "./MbbsShowcase";

const EASE = [0.22, 1, 0.36, 1] as const;

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 40, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.8, delay, ease: EASE },
});

// How each category is filled, as described on the Admission Criteria page.
const LOOKS = [
  { route: "Convener quota", via: "KNRUHS counselling", icon: Landmark, color: "#2563EB", tone: "from-[#1E3A8A] to-[#3B82F6]", ring: "from-[#2563EB] via-[#93C5FD] to-[#F97316]" },
  { route: "Management quota", via: "Filled by the institute", icon: Building2, color: "#F97316", tone: "from-[#C2410C] to-[#F97316]", ring: "from-[#F97316] via-[#FDBA74] to-[#2563EB]" },
  { route: "NRI quota", via: "NRI declarations", icon: Globe2, color: "#10B981", tone: "from-[#047857] to-[#10B981]", ring: "from-[#059669] via-[#6EE7B7] to-[#7C3AED]" },
];

/** Counts up from 0 to `to` the first time it scrolls into view. */
function CountUp({ to, className = "" }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1400);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, to]);

  return (
    <span ref={ref} className={className}>
      {reduce ? to : n}
    </span>
  );
}

/** Donut chart of the three categories; each arc draws itself in. */
function SeatDonut() {
  const r = 80;
  const c = 2 * Math.PI * r;
  // Where each arc starts: the running total of the shares before it.
  const starts = SEAT_MATRIX.categories.map((_, i) =>
    SEAT_MATRIX.categories.slice(0, i).reduce((sum, x) => sum + (x.share / 100) * c, 0)
  );
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[320px]">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-linear-to-br from-[#F97316]/15 via-transparent to-[#2563EB]/15 blur-2xl"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <svg viewBox="0 0 200 200" className="relative h-full w-full -rotate-90" role="img" aria-label={`Seat split: ${SEAT_MATRIX.categories.map((x) => `${x.name} ${x.seats}`).join(", ")}`}>
        <circle cx="100" cy="100" r={r} fill="none" stroke="currentColor" strokeWidth="22" className="text-black/[0.06] dark:text-white/10" />
        {SEAT_MATRIX.categories.map((cat, i) => {
          const len = (cat.share / 100) * c;
          const dash = `${len - 3} ${c - len + 3}`;
          return (
            <motion.circle
              key={cat.name}
              cx="100"
              cy="100"
              r={r}
              fill="none"
              stroke={LOOKS[i].color}
              strokeWidth="22"
              strokeLinecap="butt"
              strokeDasharray={dash}
              strokeDashoffset={-starts[i]}
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.3 + i * 0.35, ease: EASE }}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <CountUp to={SEAT_MATRIX.total} className="font-['Manrope',sans-serif] text-6xl font-extrabold leading-none text-[#0b1f45] dark:text-white" />
        <span className="mt-1.5 text-sm font-extrabold uppercase tracking-[0.14em] text-black dark:text-slate-200">MBBS seats / year</span>
      </div>
    </div>
  );
}

export const SeatMatrix: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <PremiumKeyframes />
      <div className="relative mx-auto w-full max-w-6xl space-y-20">
        {/* Drifting colour glows */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#F97316]/15 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
          <span className="absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-[#2563EB]/12 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
        </div>

        {/* ─── Overview: chart + category cards ─── */}
        <section className="relative">
          <motion.div {...rise()}>
            <Heading pill="MBBS Intake" title="Seat Matrix at a Glance">
              {SEAT_MATRIX.total} sanctioned MBBS seats every year, divided across three admission categories.
            </Heading>
          </motion.div>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
            <motion.div {...rise(0.1)} className="rounded-[32px] border border-black/[0.06] bg-white p-8 shadow-[0_24px_60px_rgba(19,42,82,0.10)] dark:border-white/10 dark:bg-white/[0.04]">
              <SeatDonut />
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {SEAT_MATRIX.categories.map((cat, i) => (
                  <span key={cat.name} className="inline-flex items-center gap-2 text-sm font-bold text-black sm:text-base dark:text-slate-200">
                    <span className="h-3 w-3 rounded-full" style={{ background: LOOKS[i].color }} />
                    {cat.name}
                  </span>
                ))}
              </div>
            </motion.div>

            <div className="grid gap-5">
              {SEAT_MATRIX.categories.map((cat, i) => {
                const look = LOOKS[i];
                return (
                  <motion.article key={cat.name} {...rise(0.1 + i * 0.12)} className="group">
                    <div
                      className={`rounded-[26px] bg-linear-to-r bg-size-[220%_220%] p-[2px] motion-safe:animate-[mbbs-flow_7s_ease-in-out_infinite] ${look.ring}`}
                      style={{ animationDelay: `${i * -1.2}s` }}
                    >
                      <div className="flex flex-col gap-5 rounded-[24px] bg-white p-5 transition-transform duration-500 group-hover:-translate-y-0.5 sm:flex-row sm:items-center sm:p-6 dark:bg-[#0b1626]">
                        <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${look.tone}`}>
                          <look.icon className="h-8 w-8" />
                        </span>
                        <div className="min-w-0 grow">
                          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                            <h3 className="font-['Manrope',sans-serif] text-2xl font-extrabold text-[#0b1f45] sm:text-[26px] dark:text-white">{cat.name}</h3>
                            <span className="text-base font-bold text-[#C2410C] sm:text-lg dark:text-[#FDBA74]">
                              {look.route}
                              {"note" in cat ? ` · ${cat.note}` : ""}
                            </span>
                          </div>
                          <p className="mt-0.5 text-base font-semibold text-black sm:text-lg dark:text-slate-200">{look.via}</p>
                          <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-black/[0.06] dark:bg-white/10">
                            <motion.div
                              className={`h-full rounded-full bg-linear-to-r ${look.tone}`}
                              initial={{ width: 0 }}
                              whileInView={{ width: `${cat.share}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1.4, delay: 0.3 + i * 0.15, ease: EASE }}
                            />
                          </div>
                        </div>
                        <div className="flex shrink-0 items-end gap-4 sm:flex-col sm:items-end sm:gap-0 sm:text-right">
                          <p className="font-['Manrope',sans-serif] text-5xl font-extrabold leading-none text-black dark:text-white">
                            <CountUp to={cat.seats} />
                          </p>
                          <p className="text-sm font-extrabold uppercase tracking-[0.1em] text-black sm:mt-1 dark:text-slate-200">
                            seats · {cat.share}%
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ─── General Information table ─── */}
        <motion.section {...rise()} className="relative">
          <div className="mb-8">
            <Heading pill="Official Figures" title="General Information" />
          </div>
          <div className="overflow-hidden rounded-[28px] border border-black/[0.06] bg-white shadow-[0_20px_50px_rgba(19,42,82,0.10)] dark:border-white/10 dark:bg-white/[0.04]">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-linear-to-r from-[#0b1f45] via-[#132a52] to-[#1E3A8A] text-sm font-extrabold uppercase tracking-[0.1em] text-white sm:text-base">
                  <th scope="col" className="w-1/3 px-6 py-5 sm:px-8">Category</th>
                  <th scope="col" className="px-6 py-5 sm:px-8">No of Intake Seats</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06] dark:divide-white/10">
                {SEAT_MATRIX.categories.map((c, i) => (
                  <tr key={c.name} className="transition-colors hover:bg-[#FFF7ED] dark:hover:bg-white/[0.03]">
                    <td className="px-6 py-5 sm:px-8">
                      <span className="inline-flex items-center gap-3 font-['Manrope',sans-serif] text-lg font-extrabold text-[#0b1f45] sm:text-xl dark:text-white">
                        <span className="h-3.5 w-3.5 rounded-full" style={{ background: LOOKS[i].color }} />
                        {c.name}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-lg font-semibold text-black sm:px-8 sm:text-xl dark:text-slate-100">
                      {c.share}% of sanctioned intake ({c.seats} seats)
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-linear-to-r from-[#FFF7ED] to-[#EFF6FF] dark:from-white/[0.05] dark:to-white/[0.03]">
                  <td className="px-6 py-5 text-base font-extrabold uppercase tracking-[0.1em] text-black sm:px-8 dark:text-slate-200">Total</td>
                  <td className="px-6 py-5 font-['Manrope',sans-serif] text-lg font-extrabold text-[#0b1f45] sm:px-8 sm:text-xl dark:text-white">
                    100% of sanctioned intake ({SEAT_MATRIX.total} seats)
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </motion.section>

        {/* ─── Admission Criteria ─── */}
        <motion.section
          {...rise()}
          className="relative overflow-hidden rounded-[32px] bg-linear-to-br from-[#0b1f45] via-[#132a52] to-[#1E3A8A] p-8 text-white shadow-[0_28px_70px_rgba(11,31,69,0.35)] sm:p-12"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[28px_28px]" />
          <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#F97316]/30 blur-3xl motion-safe:animate-[mbbs-blob_14s_ease-in-out_infinite]" />
          <div className="relative flex flex-col gap-7 md:flex-row md:items-start">
            <span className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-linear-to-br from-[#10B981] to-[#047857] shadow-[0_14px_32px_rgba(16,185,129,0.4)]">
              <span aria-hidden="true" className="absolute inset-0 rounded-3xl bg-[#10B981] opacity-30 motion-safe:animate-ping" />
              <CheckCircle2 className="relative h-10 w-10" />
            </span>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#FDBA74] sm:text-sm">How seats are filled</p>
              <h2 className="mt-1.5 font-['Manrope',sans-serif] text-3xl font-extrabold leading-tight sm:text-4xl">Admission Criteria</h2>
              <p className="mt-3 text-xl font-semibold leading-relaxed text-white sm:text-2xl">
                As per regulations of NMC &amp; KNR University of Health Sciences, T.S., Warangal.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white ring-1 ring-white/25 backdrop-blur sm:text-base">
                  <ShieldCheck className="h-4 w-4 text-[#6EE7B7]" />
                  National Medical Commission (NMC)
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white ring-1 ring-white/25 backdrop-blur sm:text-base">
                  <GraduationCap className="h-4 w-4 text-[#FDBA74]" />
                  KNR University of Health Sciences, T.S., Warangal
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-white ring-1 ring-white/25 backdrop-blur sm:text-base">
                  <Users className="h-4 w-4 text-[#93C5FD]" />
                  {SEAT_MATRIX.total} seats per year
                </span>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </MotionConfig>
  );
};

export default SeatMatrix;
