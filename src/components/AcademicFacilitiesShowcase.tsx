import { motion, MotionConfig } from "motion/react";
import {
  BookOpen,
  FlaskConical,
  HeartPulse,
  Landmark,
  Mic,
  Microscope,
  Monitor,
  Presentation,
  TestTubes,
  type LucideIcon,
} from "lucide-react";
import { FACILITY_PAGES } from "../data/pages/facilities";
import { PAGE_MEDIA } from "../data/pageImages";
import { HeadingBar, HeadingPill } from "./HomeHeading";

const PATH = "/facilities/academic";
const EASE = [0.22, 1, 0.36, 1] as const;

const ICONS: Record<string, LucideIcon> = {
  "Central Library": BookOpen,
  "Digital Library": Monitor,
  "Skill Laboratory": HeartPulse,
  "Lecture Halls": Presentation,
  "Pre-Clinical Laboratories": Microscope,
  "Para-Clinical & Clinical Laboratories": FlaskConical,
  "Central Research Laboratory": TestTubes,
  Museums: Landmark,
  Auditorium: Mic,
};

// Each card cycles through its own colour pair, so the grid shimmers in orange, blue, gold and teal.
const TONES = [
  { ring: "from-[#F97316] via-[#FDBA74] to-[#2563EB]", tile: "from-[#F97316] to-[#EA580C]", glow: "rgba(249,115,22,0.35)" },
  { ring: "from-[#2563EB] via-[#93C5FD] to-[#F97316]", tile: "from-[#1D4ED8] to-[#3B82F6]", glow: "rgba(37,99,235,0.35)" },
  { ring: "from-[#D97706] via-[#FCD34D] to-[#0D9488]", tile: "from-[#D97706] to-[#F59E0B]", glow: "rgba(217,119,6,0.35)" },
  { ring: "from-[#0D9488] via-[#5EEAD4] to-[#2563EB]", tile: "from-[#0F766E] to-[#14B8A6]", glow: "rgba(13,148,136,0.35)" },
];

const KEYFRAMES = `
@keyframes acf-flow { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
@keyframes acf-blob { 0%,100% { transform: translate(0,0) scale(1); } 33% { transform: translate(40px,-30px) scale(1.1); } 66% { transform: translate(-30px,25px) scale(0.95); } }
`;

/**
 * "Academic Facilities" card grid: animated colour-flowing borders, equal-size photographs with a
 * slow zoom and light sweep, numbered icon tiles and black body text, over drifting colour glows.
 */
export default function AcademicFacilitiesShowcase() {
  const cards = FACILITY_PAGES[PATH]?.cards ?? [];
  const images = PAGE_MEDIA[PATH]?.cardImages ?? {};

  return (
    <MotionConfig reducedMotion="user">
      <style>{KEYFRAMES}</style>
      <section aria-labelledby="acf-title" className="relative">
        {/* Drifting colour glows behind the grid */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
          <span className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#F97316]/20 blur-3xl motion-safe:animate-[acf-blob_16s_ease-in-out_infinite]" />
          <span className="absolute -right-20 top-1/3 h-96 w-96 rounded-full bg-[#2563EB]/15 blur-3xl motion-safe:animate-[acf-blob_20s_ease-in-out_infinite_reverse]" />
          <span className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-[#14B8A6]/15 blur-3xl motion-safe:animate-[acf-blob_18s_ease-in-out_infinite]" />
        </div>

        <motion.div
          className="relative mx-auto max-w-4xl text-center"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
        >
          {[
            <HeadingPill key="p">Academic Infrastructure</HeadingPill>,
            <h2
              key="t"
              id="acf-title"
              className="mt-5 font-['Manrope',sans-serif] text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0b1f45] sm:text-5xl lg:text-[56px] dark:text-white"
            >
              Spaces Built for{" "}
              <span className="bg-linear-to-r from-[#F97316] via-[#FB923C] to-[#2563EB] bg-size-[200%_auto] bg-clip-text text-transparent motion-safe:animate-[acf-flow_6s_ease-in-out_infinite]">
                Learning
              </span>
            </h2>,
            <HeadingBar key="b" />,
            <p key="d" className="mt-5 text-lg font-medium leading-relaxed text-black sm:text-xl dark:text-slate-100">
              Nine teaching spaces, from the library and skill lab to museums and the auditorium, laid out to the
              infrastructure standards of the National Medical Commission.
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

        <div className="relative mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, i) => {
            const tone = TONES[i % TONES.length];
            const Icon = ICONS[card.name] ?? BookOpen;
            const image = card.image ?? images[card.name];
            return (
              <motion.article
                key={card.name}
                initial={{ opacity: 0, y: 44, scale: 0.96, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, delay: (i % 3) * 0.12, ease: EASE }}
                className="group relative h-full"
              >
                {/* Animated colour-flowing border */}
                <div
                  className={`h-full rounded-[30px] bg-linear-to-r p-[2px] bg-size-[220%_220%] transition-shadow duration-500 motion-safe:animate-[acf-flow_7s_ease-in-out_infinite] ${tone.ring}`}
                  style={{ animationDelay: `${i * -0.8}s`, boxShadow: `0 16px 40px ${tone.glow.replace("0.35", "0.18")}` }}
                >
                  <div className="flex h-full flex-col overflow-hidden rounded-[28px] bg-white transition-transform duration-500 group-hover:-translate-y-1 dark:bg-[#0b1626]">
                    {/* Photo: identical height on every card */}
                    <div className="relative h-56 shrink-0 overflow-hidden sm:h-60">
                      {image && (
                        <img
                          src={image}
                          alt={card.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                        />
                      )}
                      <div className="absolute inset-0 bg-linear-to-t from-[#0b172a]/70 via-[#0b172a]/10 to-transparent" />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/40 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[130%] group-hover:opacity-100"
                      />
                      <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 font-['Manrope',sans-serif] text-sm font-extrabold text-[#0b1f45] shadow-md backdrop-blur">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {card.meta && (
                        <span className="absolute bottom-4 left-4 right-4 truncate text-xs font-bold uppercase tracking-[0.1em] text-white drop-shadow sm:text-[13px]">
                          {card.meta}
                        </span>
                      )}
                    </div>

                    <div className="relative flex grow flex-col px-6 pb-7 pt-9">
                      {/* Icon tile overlapping the photo */}
                      <span
                        className={`absolute -top-7 left-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br text-white ring-4 ring-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 dark:ring-[#0b1626] ${tone.tile}`}
                        style={{ boxShadow: `0 10px 24px ${tone.glow}` }}
                      >
                        <Icon className="h-6 w-6" />
                      </span>
                      <h3 className="font-['Manrope',sans-serif] text-2xl font-extrabold leading-tight tracking-tight text-[#0b1f45] sm:text-[26px] dark:text-white">
                        {card.name}
                      </h3>
                      <span
                        aria-hidden="true"
                        className={`mt-2.5 block h-1 w-12 rounded-full bg-linear-to-r transition-all duration-500 group-hover:w-24 ${tone.tile}`}
                      />
                      <p className="mt-3 text-justify text-base font-medium leading-[1.75] text-black [hyphens:auto] sm:text-[17px] dark:text-slate-100">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </MotionConfig>
  );
}
