import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import { ArrowRight, X, Activity, Maximize2, Cpu, Layers } from "lucide-react";
import { MACHINES_DATA, type Machine } from "../../data/machines";
import { PremiumKeyframes } from "../../components/MbbsShowcase";

export interface MachinesSectionProps {
  className?: string;
  machines?: Machine[];
  isStandalonePage?: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 40, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.8, delay, ease: EASE },
});

// Each card cycles through its own colour pair, so the grid shimmers in blue, orange, emerald and violet.
const TONES = [
  { ring: "from-[#2563EB] via-[#93C5FD] to-[#F97316]", pill: "from-[#1E3A8A] to-[#3B82F6]", glow: "rgba(37,99,235,0.20)" },
  { ring: "from-[#F97316] via-[#FDBA74] to-[#2563EB]", pill: "from-[#C2410C] to-[#F97316]", glow: "rgba(249,115,22,0.20)" },
  { ring: "from-[#059669] via-[#6EE7B7] to-[#2563EB]", pill: "from-[#047857] to-[#10B981]", glow: "rgba(5,150,105,0.20)" },
  { ring: "from-[#7C3AED] via-[#C4B5FD] to-[#F59E0B]", pill: "from-[#5B21B6] to-[#8B5CF6]", glow: "rgba(124,58,237,0.20)" },
];

export const MachinesSection: React.FC<MachinesSectionProps> = ({
  className = "",
  machines = MACHINES_DATA,
  isStandalonePage = false,
}) => {
  const [selected, setSelected] = useState<{ machine: Machine; index: number } | null>(null);

  // Close the detail view on Escape and stop the page behind it from scrolling.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    if (selected) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selected]);

  const categoryCount = new Set(machines.map((m) => m.category).filter(Boolean)).size;
  const tone = selected ? TONES[selected.index % TONES.length] : TONES[0];

  return (
    <MotionConfig reducedMotion="user">
      <PremiumKeyframes />
      <section
        id="machines-equipment"
        className={`relative ${isStandalonePage ? "py-2 sm:py-4" : "pb-20 pt-6 sm:pt-10"} overflow-hidden bg-[#FAF9F5] tracking-[0.015em] transition-colors duration-300 dark:bg-transparent ${className}`}
      >
        {/* Drifting colour glows */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <span className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#2563EB]/12 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
          <span className="absolute -right-32 top-[30%] h-[28rem] w-[28rem] rounded-full bg-[#F97316]/12 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
          <span className="absolute bottom-20 left-1/3 h-80 w-80 rounded-full bg-[#14B8A6]/10 blur-3xl motion-safe:animate-[mbbs-blob_18s_ease-in-out_infinite]" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-8 lg:px-12">
          {/* ─── Header ─── */}
          <motion.div
            className="mx-auto mb-10 max-w-4xl text-center sm:mb-12"
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          >
            {[
              <motion.span
                key="icon"
                className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-linear-to-br from-[#0F766E] via-[#2563EB] to-[#7C3AED] text-white shadow-[0_18px_40px_rgba(37,99,235,0.4)]"
                animate={{ y: [0, -8, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Cpu className="h-10 w-10" />
              </motion.span>,
              <span key="pill" className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#F97316]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#EA580C] shadow-[0_0_24px_rgba(249,115,22,0.18)] sm:text-[13px] dark:text-[#FDBA74]">
                <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-[#F97316]" />
                Advanced Medical Technology
              </span>,
              <h2 key="h" className="mt-5 font-['Manrope',sans-serif] text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0b1f45] sm:text-5xl lg:text-[62px] dark:text-white">
                Machines &amp;{" "}
                <span className="bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB] bg-size-[200%_auto] bg-clip-text text-transparent motion-safe:animate-[mbbs-flow_6s_ease-in-out_infinite]">
                  Equipment
                </span>
              </h2>,
              <span key="bar" aria-hidden="true" className="mx-auto mt-5 block h-1.5 w-28 rounded-full bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB]" />,
              <p key="p" className="mx-auto mt-6 max-w-3xl text-lg font-medium leading-relaxed text-black sm:text-xl lg:text-[22px] dark:text-slate-100">
                Advanced medical equipment supporting accurate diagnosis, treatment and patient care.
              </p>,
            ].map((node, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
                  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: EASE } },
                }}
              >
                {node}
              </motion.div>
            ))}
          </motion.div>

          {/* Counts taken from the equipment list itself */}
          <div className="mx-auto mb-14 grid max-w-2xl grid-cols-2 gap-4 sm:gap-5">
            {[
              { icon: Cpu, value: machines.length, label: "Advanced machines" },
              { icon: Layers, value: categoryCount, label: "Clinical areas" },
            ].map((st, i) => (
              <motion.div
                key={st.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 + i * 0.1, ease: EASE }}
                className="group relative overflow-hidden rounded-3xl border border-black/[0.06] bg-white p-5 text-center shadow-[0_14px_36px_rgba(19,42,82,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(19,42,82,0.16)] dark:border-white/10 dark:bg-white/[0.04]"
              >
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB]" />
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-[#0b1f45] to-[#2563EB] text-white shadow-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                  <st.icon className="h-6 w-6" />
                </span>
                <p className="mt-3 font-['Manrope',sans-serif] text-3xl font-extrabold text-black sm:text-4xl dark:text-white">{st.value}</p>
                <p className="mt-1 text-sm font-bold uppercase tracking-[0.08em] text-black sm:text-base dark:text-slate-200">{st.label}</p>
              </motion.div>
            ))}
          </div>

          {/* ─── Equipment cards ─── */}
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {machines.map((machine, index) => {
              const t = TONES[index % TONES.length];
              return (
                <motion.article key={machine.id || index} {...rise((index % 3) * 0.1)} className="group h-full">
                  <div
                    className={`h-full rounded-[28px] bg-linear-to-r bg-size-[220%_220%] p-[2px] motion-safe:animate-[mbbs-flow_7s_ease-in-out_infinite] ${t.ring}`}
                    style={{ animationDelay: `${index * -0.7}s`, boxShadow: `0 16px 40px ${t.glow}` }}
                  >
                    <div className="flex h-full flex-col overflow-hidden rounded-[26px] bg-white transition-transform duration-500 group-hover:-translate-y-1 dark:bg-[#0b1626]">
                      {/* Photo */}
                      <button
                        type="button"
                        onClick={() => setSelected({ machine, index })}
                        aria-label={`View details for ${machine.name}`}
                        className="relative block aspect-[4/3] w-full shrink-0 cursor-pointer overflow-hidden bg-slate-100 dark:bg-slate-800/60"
                      >
                        <img
                          src={machine.image}
                          alt={machine.name}
                          loading="lazy"
                          className="h-full w-full object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/70 via-transparent to-black/10" />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/40 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[130%] group-hover:opacity-100"
                        />
                        {machine.category && (
                          <span className={`absolute left-4 top-4 inline-flex max-w-[75%] items-center gap-1.5 overflow-hidden rounded-full bg-linear-to-r px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-white shadow-md ring-1 ring-white/30 sm:text-xs ${t.pill}`}>
                            <Activity className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">{machine.category}</span>
                          </span>
                        )}
                        <span className="absolute right-4 top-4 rounded-full bg-white/90 px-2.5 py-1 font-['Manrope',sans-serif] text-xs font-extrabold text-[#0b1f45] shadow-md backdrop-blur sm:text-sm">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#0b1f45] opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100">
                          <Maximize2 className="h-4 w-4" />
                        </span>
                      </button>

                      {/* Words */}
                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="font-['Manrope',sans-serif] text-xl font-extrabold leading-snug tracking-tight text-[#0b1f45] sm:text-[22px] dark:text-white">
                          <span className="line-clamp-2">{machine.name}</span>
                        </h3>
                        <span aria-hidden="true" className={`mt-2.5 block h-1 w-12 rounded-full bg-linear-to-r transition-all duration-500 group-hover:w-24 ${t.pill}`} />
                        <p className="mt-3 line-clamp-3 text-base font-medium leading-relaxed text-black sm:text-[17px] dark:text-slate-100">
                          {machine.description}
                        </p>
                        <div className="mt-auto pt-5">
                          <button
                            type="button"
                            onClick={() => setSelected({ machine, index })}
                            className="group/btn inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#F97316] to-[#EA580C] py-2 pl-5 pr-2 text-sm font-bold text-white shadow-[0_8px_20px_rgba(249,115,22,0.35)] transition-all duration-300 hover:-translate-y-0.5 sm:text-base"
                          >
                            View Details
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#EA580C] transition-transform duration-300 group-hover/btn:translate-x-0.5">
                              <ArrowRight className="h-4 w-4" />
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* ─── Detail view ─── */}
        <AnimatePresence>
          {selected && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelected(null)}
                className="fixed inset-0 bg-[#0b172a]/75 backdrop-blur-md"
                aria-hidden="true"
              />
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-machine-title"
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 16 }}
                transition={{ duration: 0.3, ease: EASE }}
                className={`relative z-10 w-full max-w-3xl rounded-[30px] bg-linear-to-r p-[2px] shadow-[0_30px_80px_rgba(0,0,0,0.45)] ${tone.ring}`}
              >
                <div className="flex max-h-[90vh] flex-col overflow-hidden rounded-[28px] bg-white dark:bg-[#0c1626]">
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close details"
                    className="absolute right-4 top-4 z-20 cursor-pointer rounded-full bg-black/50 p-2.5 text-white backdrop-blur-md transition-all duration-200 hover:rotate-90 hover:bg-[#EA580C]"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-slate-900 sm:aspect-[16/9]">
                    <motion.img
                      src={selected.machine.image}
                      alt={selected.machine.name}
                      className="h-full w-full object-cover object-center"
                      initial={{ scale: 1.12 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 1.4, ease: EASE }}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-transparent" />
                    <div className="absolute bottom-5 left-6 right-6 z-10 sm:left-8">
                      {selected.machine.category && (
                        <span className={`mb-3 inline-flex items-center gap-1.5 rounded-full bg-linear-to-r px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.08em] text-white shadow-md ring-1 ring-white/30 ${tone.pill}`}>
                          <Activity className="h-3.5 w-3.5" />
                          {selected.machine.category}
                        </span>
                      )}
                      <h3 id="modal-machine-title" className="font-['Manrope',sans-serif] text-2xl font-extrabold leading-tight tracking-tight text-white drop-shadow sm:text-4xl">
                        {selected.machine.name}
                      </h3>
                    </div>
                  </div>

                  <div className="overflow-y-auto p-6 sm:p-9">
                    <div className="mb-4 inline-flex items-center gap-2.5">
                      <span className={`h-1.5 w-8 rounded-full bg-linear-to-r ${tone.pill}`} />
                      <span className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#C2410C] dark:text-[#FDBA74]">
                        Clinical Overview &amp; Specifications
                      </span>
                    </div>
                    <p className="text-justify text-lg font-medium leading-[1.8] text-black [hyphens:auto] sm:text-xl dark:text-slate-100">
                      {selected.machine.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </section>
    </MotionConfig>
  );
};

export default MachinesSection;
