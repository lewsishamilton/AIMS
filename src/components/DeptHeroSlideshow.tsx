import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type Mod = { default: string };

// Real photographs of each department's halls and labs, keyed by folder name.
const CLG_PHOTOS = import.meta.glob<Mod>("../assets/clg-imgs/{Anatomy,pysiology}/*.webp", { eager: true });
const CAMPUS_PHOTOS = import.meta.glob<Mod>("../assets/stockImages/aims-campus-{50,51}.webp", { eager: true });

const folder = (name: string) =>
  Object.entries(CLG_PHOTOS)
    .filter(([path]) => path.includes(`/clg-imgs/${name}/`))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, m]) => m.default);

const campus = (n: number) => CAMPUS_PHOTOS[`../assets/stockImages/aims-campus-${n}.webp`]?.default;

/** Extra photos per department id (shown after the department's main image). */
const EXTRA_PHOTOS: Record<string, string[]> = {
  anatomy: [...folder("Anatomy"), campus(51), campus(50)].filter((x): x is string => Boolean(x)),
  physiology: folder("pysiology"),
};

// Each slide drifts in a different direction (Ken Burns), so the motion never repeats exactly.
const DRIFTS = [
  { from: { scale: 1.18, x: "-3%", y: "-2%" }, to: { scale: 1.04, x: "2%", y: "1%" } },
  { from: { scale: 1.04, x: "3%", y: "2%" }, to: { scale: 1.18, x: "-2%", y: "-1%" } },
  { from: { scale: 1.16, x: "2%", y: "-3%" }, to: { scale: 1.03, x: "-2%", y: "2%" } },
  { from: { scale: 1.05, x: "-2%", y: "3%" }, to: { scale: 1.17, x: "3%", y: "-2%" } },
];

const SLIDE_MS = 4500;

interface Props {
  departmentId: string;
  departmentName: string;
  mainImage: string;
}

/**
 * Animated header picture for a department page: crossfading photographs with a slow pan and zoom,
 * progress bars, and a pause while the pointer is over it. A department with a single photo still
 * gets the slow drift.
 */
export default function DeptHeroSlideshow({ departmentId, departmentName, mainImage }: Props) {
  const slides = [mainImage, ...(EXTRA_PHOTOS[departmentId] ?? [])];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (slides.length < 2 || paused || reduce) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [index, paused, reduce, slides.length]);

  const drift = DRIFTS[index % DRIFTS.length];
  const current = slides[index % slides.length];

  return (
    <div className="absolute inset-0" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <AnimatePresence initial={false}>
        <motion.div
          key={current}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          <motion.img
            src={current}
            alt={index === 0 ? `Department of ${departmentName}` : `${departmentName} department, photo ${index + 1}`}
            className="h-full w-full object-cover"
            initial={drift.from}
            animate={drift.to}
            transition={{
              duration: slides.length > 1 ? SLIDE_MS / 1000 + 1.5 : 12,
              ease: "linear",
              ...(slides.length > 1 ? {} : { repeat: Infinity, repeatType: "reverse" as const }),
            }}
          />
        </motion.div>
      </AnimatePresence>

      {slides.length > 1 && (
        <div className="absolute right-4 top-4 z-10 flex gap-1.5">
          {slides.map((_, n) => (
            <button
              key={n}
              type="button"
              onClick={() => setIndex(n)}
              aria-label={`Show photo ${n + 1} of ${slides.length}`}
              className="relative h-1.5 w-7 overflow-hidden rounded-full bg-white/45 shadow-sm"
            >
              {n === index && (
                <motion.span
                  key={`${index}-${paused}`}
                  className="absolute inset-y-0 left-0 bg-white"
                  initial={{ width: paused || reduce ? "100%" : "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: paused || reduce ? 0 : SLIDE_MS / 1000, ease: "linear" }}
                />
              )}
              {n < index && <span className="absolute inset-0 bg-white/85" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
