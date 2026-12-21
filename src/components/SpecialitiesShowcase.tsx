import { motion } from "motion/react";
import { Link } from "react-router-dom";
import type { ContentBlock } from "../data/types";
import { IMG } from "../data/pageImages";
import {
  Activity,
  ArrowRight,
  Bus,
  Dumbbell,
  House,
  Medal,
  Trophy,
  UtensilsCrossed,
  Ambulance,
  BedDouble,
  ClipboardList,
  Baby,
  Bone,
  Brain,
  CalendarClock,
  Check,
  Droplets,
  Ear,
  Eye,
  FileCheck2,
  FlaskConical,
  Heart,
  HeartPulse,
  Microscope,
  Phone,
  Pill,
  ScanLine,
  Scissors,
  Siren,
  Smile,
  Sparkles,
  Stethoscope,
  Waves,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { SERVICE_PAGES } from "../data/pages/services";
import { FACILITY_PAGES } from "../data/pages/facilities";
import { DISCOVER_PAGES } from "../data/pages/discover";
import type { StaticPageDef } from "./StaticPage";
import { PAGE_MEDIA } from "../data/pageImages";
import { Heading, KenBurns, PremiumKeyframes } from "./MbbsShowcase";

/*
 * Premium card grid for the Specialities (/services/specialities) and Super Specialities
 * (/services/super-specialities) pages, the Diagnostics page (/services/diagnostics) and the Hospital Facilities
 * page (/facilities/hospital). The cards, photos and words come from data/pages/services.ts and
 * data/pageImages.ts.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 40, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.8, delay, ease: EASE },
});

const ICONS: Record<string, LucideIcon> = {
  Cardiology: HeartPulse,
  "Cardio Thoracic & Vascular Surgery": Heart,
  "Nephrology & Dialysis": Droplets,
  Urology: Zap,
  Neurology: Brain,
  Neurosurgery: ScanLine,
  "Medical Gastroenterology": Activity,
  "Plastic & Cosmetic Surgery": Sparkles,
  "Radiology & Imaging": ScanLine,
  "Central Laboratory": FlaskConical,
  "Blood Bank": Droplets,
  "Cardiac Cath Lab": HeartPulse,
  "Endoscopy & ERCP": Microscope,
  "Cardiac & Neuro Testing": Waves,
  Hostels: House,
  "Food Court & Mess": UtensilsCrossed,
  "Gymnasium & Fitness Centre": Dumbbell,
  "Indoor Stadium": Trophy,
  "Sports & Games": Medal,
  Transportation: Bus,
  "Cardiac Sciences": HeartPulse,
  Neurosciences: Brain,
  "Renal Sciences": Droplets,
  "Gastrointestinal Sciences": Activity,
  "Trauma & Critical Care": Siren,
  "Mother & Child": Baby,
  "Outpatient Department": ClipboardList,
  "Inpatient Department": BedDouble,
  "Critical Care": Activity,
  Radiology: ScanLine,
  Pharmacy: Pill,
  "Cath Lab, Endoscopy & Dialysis": HeartPulse,
  "Ambulance Service": Ambulance,
  "General Medicine": Stethoscope,
  "Pulmonology / Respiratory Medicine": Wind,
  "Dermatology, Venereology & Leprosy": Sparkles,
  "Obstetrics & Gynaecology": Baby,
  "General Surgery": Scissors,
  Orthopaedics: Bone,
  Ophthalmology: Eye,
  "ENT (Otorhinolaryngology)": Ear,
  Dentistry: Smile,
};

// Each card cycles through its own colour pair, so the grid shimmers in blue, orange, emerald and violet.
const TONES = [
  { ring: "from-[#2563EB] via-[#93C5FD] to-[#F97316]", tile: "from-[#1E3A8A] to-[#3B82F6]", glow: "rgba(37,99,235,0.20)" },
  { ring: "from-[#F97316] via-[#FDBA74] to-[#2563EB]", tile: "from-[#C2410C] to-[#F97316]", glow: "rgba(249,115,22,0.20)" },
  { ring: "from-[#059669] via-[#6EE7B7] to-[#2563EB]", tile: "from-[#047857] to-[#10B981]", glow: "rgba(5,150,105,0.20)" },
  { ring: "from-[#7C3AED] via-[#C4B5FD] to-[#F59E0B]", tile: "from-[#5B21B6] to-[#8B5CF6]", glow: "rgba(124,58,237,0.20)" },
];

interface Fact {
  icon: LucideIcon;
  value: string;
  label: string;
}

function HospitalCardsGrid({
  path,
  pill,
  title,
  intro,
  facts,
  source = SERVICE_PAGES,
}: {
  path: string;
  pill: string;
  title: string;
  intro: string;
  facts: (count: number) => Fact[];
  source?: Record<string, StaticPageDef>;
}) {
  const cards = source[path]?.cards ?? [];
  const images = PAGE_MEDIA[path]?.cardImages ?? {};

  return (
    <section aria-labelledby="specialities-title" className="relative">
      <PremiumKeyframes />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#F97316]/15 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
        <span className="absolute -right-20 top-1/3 h-96 w-96 rounded-full bg-[#2563EB]/12 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
        <span className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-[#14B8A6]/12 blur-3xl motion-safe:animate-[mbbs-blob_18s_ease-in-out_infinite]" />
      </div>

      <motion.div {...rise()} className="relative" id="specialities-title">
        <Heading pill={pill} title={title}>
          {intro}
        </Heading>
      </motion.div>

      <div className="relative mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
        {facts(cards.length).map((f, i) => (
          <motion.div
            key={f.label}
            {...rise(i * 0.1)}
            className="group relative overflow-hidden rounded-3xl border border-black/[0.06] bg-white p-5 text-center shadow-[0_14px_36px_rgba(19,42,82,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(19,42,82,0.16)] dark:border-white/10 dark:bg-white/[0.04]"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB]" />
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-[#0b1f45] to-[#2563EB] text-white shadow-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
              <f.icon className="h-6 w-6" />
            </span>
            <p className="mt-3 font-['Manrope',sans-serif] text-2xl font-extrabold text-black sm:text-3xl dark:text-white">{f.value}</p>
            <p className="mt-1 text-sm font-bold uppercase tracking-[0.06em] text-black sm:text-base dark:text-slate-200">{f.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="relative mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, i) => {
          const tone = TONES[i % TONES.length];
          const Icon = ICONS[card.name] ?? Stethoscope;
          const image = card.image ?? images[card.name];
          return (
            <motion.article key={card.name} {...rise((i % 3) * 0.12)} className="group relative h-full">
              <div
                className={`h-full rounded-[30px] bg-linear-to-r bg-size-[220%_220%] p-[2px] motion-safe:animate-[mbbs-flow_7s_ease-in-out_infinite] ${tone.ring}`}
                style={{ animationDelay: `${i * -0.8}s`, boxShadow: `0 16px 40px ${tone.glow}` }}
              >
                <div className="flex h-full flex-col overflow-hidden rounded-[28px] bg-white transition-transform duration-500 group-hover:-translate-y-1 dark:bg-[#0b1626]">
                  {/* Photo: identical height on every card, slowly drifting */}
                  <div className="relative h-56 shrink-0 overflow-hidden sm:h-60">
                    {image ? (
                      <KenBurns images={[image]} alt={card.name} />
                    ) : (
                      <div className={`absolute inset-0 flex items-center justify-center bg-linear-to-br ${tone.tile}`}>
                        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_60%)]" />
                        <Icon aria-hidden="true" strokeWidth={1.3} className="relative h-28 w-28 text-white/85 motion-safe:animate-[mbbs-blob_10s_ease-in-out_infinite]" />
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/75 via-[#0b172a]/10 to-transparent" />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/40 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[130%] group-hover:opacity-100"
                    />
                    <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 font-['Manrope',sans-serif] text-sm font-extrabold text-[#0b1f45] shadow-md backdrop-blur">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {card.meta && (
                      <span className="pointer-events-none absolute bottom-4 left-4 right-4 truncate text-xs font-bold uppercase tracking-[0.1em] text-white drop-shadow sm:text-[13px]">
                        {card.meta}
                      </span>
                    )}
                  </div>

                  <div className="relative flex grow flex-col px-6 pb-7 pt-10">
                    <span
                      className={`absolute -top-7 left-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br text-white ring-4 ring-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 dark:ring-[#0b1626] ${tone.tile}`}
                      style={{ boxShadow: `0 10px 24px ${tone.glow.replace("0.20", "0.4")}` }}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="font-['Manrope',sans-serif] text-2xl font-extrabold leading-tight tracking-tight text-[#0b1f45] sm:text-[26px] dark:text-white">
                      {card.name}
                    </h3>
                    <span aria-hidden="true" className={`mt-2.5 block h-1 w-12 rounded-full bg-linear-to-r transition-all duration-500 group-hover:w-24 ${tone.tile}`} />
                    {card.description && (
                      <p className="mt-3 text-justify text-base font-medium leading-[1.75] text-black [hyphens:auto] sm:text-[17px] dark:text-slate-100">
                        {card.description}
                      </p>
                    )}
                    {card.bullets && card.bullets.length > 0 && (
                      <ul className="mt-5 space-y-2.5 border-t border-black/[0.06] pt-5 dark:border-white/10">
                        {card.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5 text-base font-semibold leading-snug text-black sm:text-[17px] dark:text-slate-100">
                            <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-linear-to-br text-white shadow-sm ${tone.tile}`}>
                              <Check className="h-3.5 w-3.5" strokeWidth={3} />
                            </span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {card.link && (
                      <div className="mt-auto pt-6">
                        <Link
                          to={card.link.path}
                          className="group/btn inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#F97316] to-[#EA580C] py-2 pl-5 pr-2 text-sm font-bold text-white shadow-[0_8px_20px_rgba(249,115,22,0.35)] transition-transform duration-300 hover:-translate-y-0.5 sm:text-base"
                        >
                          {card.link.label}
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#EA580C] transition-transform duration-300 group-hover/btn:translate-x-0.5">
                            <ArrowRight className="h-4 w-4" />
                          </span>
                        </Link>
                      </div>
                    )}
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

/** Specialities page. Facts: the number of departments and the timings in the page's call to action. */
export default function SpecialitiesShowcase() {
  return (
    <HospitalCardsGrid
      path="/services/specialities"
      pill="Arundathi Hospital"
      title="Our Clinical Specialities"
      intro="Full-fledged departments with consultants, senior residents and round-the-clock resident doctors, supported by shared theatres, intensive care and diagnostics."
      facts={(n) => [
        { icon: HeartPulse, value: String(n), label: "Clinical specialities" },
        { icon: CalendarClock, value: "Mon–Sat", label: "OPD 9:00 AM – 4:00 PM" },
        { icon: Siren, value: "24×7", label: "Emergency & casualty" },
      ]}
    />
  );
}

/** Super Specialities page. Facts: the number of units, the equipment named in the page subtitle, and its phone line. */
export function SuperSpecialitiesShowcase() {
  return (
    <HospitalCardsGrid
      path="/services/super-specialities"
      pill="Tertiary Care"
      title="Our Super Specialities"
      intro="Tertiary-level units backed by a Philips cardiac catheterisation lab, a Siemens 1.5 Tesla MRI, a 50-slice CT scanner and dedicated super-speciality operation theatres."
      facts={(n) => [
        { icon: HeartPulse, value: String(n), label: "Super-speciality units" },
        { icon: ScanLine, value: "1.5T MRI", label: "With 50-slice CT" },
        { icon: Phone, value: "+91 80556 67888", label: "Appointments & second opinions" },
      ]}
    />
  );
}

/** Diagnostics page cards. Facts: the number of services, the 24×7 cover and the walk-in rule in its call to action. */
export function DiagnosticsShowcase() {
  return (
    <HospitalCardsGrid
      path="/services/diagnostics"
      pill="Diagnostic Services"
      title="Every Test Under One Roof"
      intro="Imaging, laboratory, transfusion, cardiac and neurophysiology services supporting every unit of the hospital."
      facts={(n) => [
        { icon: FlaskConical, value: String(n), label: "Diagnostic services" },
        { icon: Siren, value: "24×7", label: "Lab, imaging & blood bank" },
        { icon: FileCheck2, value: "Walk-in", label: "With a valid prescription" },
      ]}
    />
  );
}

// The path a test takes, as described in "One Diagnostic Campus".
const DIAGNOSTIC_FLOW = [
  { icon: ScanLine, label: "Imaging & samples", tone: "from-[#1E3A8A] to-[#3B82F6]" },
  { icon: FlaskConical, label: "Lab & transfusion", tone: "from-[#C2410C] to-[#F97316]" },
  { icon: FileCheck2, label: "Validated report", tone: "from-[#047857] to-[#10B981]" },
  { icon: Stethoscope, label: "Treating unit", tone: "from-[#5B21B6] to-[#8B5CF6]" },
];

/** "One Diagnostic Campus" intro on the Diagnostics page. */
export function DiagnosticsIntro({ blocks }: { blocks: ContentBlock[] }) {
  const block = blocks[0];
  const text = Array.isArray(block.content) ? block.content : block.content ? [block.content] : [];
  return (
    <section className="relative">
      <PremiumKeyframes />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#14B8A6]/12 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
        <span className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#2563EB]/12 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
      </div>
      <div className="relative grid items-stretch gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
        <motion.div {...rise()} className="flex flex-col justify-center">
          <Heading pill="Diagnostics & Imaging" title={block.title ?? "One Diagnostic Campus"} align="left" />
          <div className="mt-6 space-y-4 text-justify text-lg font-medium leading-[1.8] text-black [hyphens:auto] sm:text-xl dark:text-slate-100">
            {text.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {/* How a test moves through the campus, drawn in as it scrolls into view */}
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
              {DIAGNOSTIC_FLOW.map((c, i) => (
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
          className="relative min-h-[340px] sm:min-h-[460px]"
        >
          <motion.span
            aria-hidden="true"
            className="absolute -inset-2 rounded-[34px] bg-linear-to-br from-[#14B8A6] via-[#2563EB] to-[#F97316]"
            animate={{ rotate: [2, 3.5, 2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute inset-0 overflow-hidden rounded-[30px] border-4 border-white shadow-[0_28px_70px_rgba(19,42,82,0.25)] dark:border-white/10">
            <KenBurns
              images={[IMG.mri, IMG.centralLabBench, IMG.ctScan, IMG.labMicroscopist, IMG.bloodBags, IMG.cathLab]}
              alt="Diagnostic services at Arundathi Hospital"
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/60 via-transparent to-transparent" />
          </div>
          <motion.div
            className="absolute -top-4 right-4 flex items-center gap-2.5 rounded-full bg-white/95 px-4 py-2 shadow-[0_14px_32px_rgba(19,42,82,0.22)] ring-1 ring-black/5 backdrop-blur dark:bg-[#0b1626]/95"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-[#22C55E]" />
            </span>
            <span className="font-['Manrope',sans-serif] text-sm font-extrabold text-black dark:text-white">Open round the clock</span>
          </motion.div>
          <motion.div
            className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_16px_40px_rgba(19,42,82,0.25)] ring-1 ring-black/5 backdrop-blur sm:left-8 dark:bg-[#0b1626]/95"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-[#0F766E] to-[#14B8A6] text-white shadow-md">
              <ScanLine className="h-6 w-6" />
            </span>
            <span>
              <span className="block font-['Manrope',sans-serif] text-base font-extrabold text-black dark:text-white">Siemens 1.5T MRI</span>
              <span className="block text-sm font-semibold text-black/80 dark:text-slate-200">50-slice CT · Digital X-ray</span>
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/** Hospital Facilities page. Facts: the number of facilities, the OPD timings and the 24×7 services it lists. */
export function HospitalFacilitiesShowcase() {
  return (
    <HospitalCardsGrid
      path="/facilities/hospital"
      source={FACILITY_PAGES}
      pill="Arundathi Hospital"
      title="Care Under One Roof"
      intro="Outpatient, inpatient, critical care, diagnostics and pharmacy in a single block, serving patients and undergraduate teaching alike."
      facts={(n) => [
        { icon: HeartPulse, value: String(n), label: "Hospital facilities" },
        { icon: CalendarClock, value: "Mon–Sat", label: "OPD 9:00 AM – 4:00 PM" },
        { icon: Ambulance, value: "24×7", label: "Casualty, blood bank & ambulance" },
      ]}
    />
  );
}

/** Centres of Excellence page cards. Facts: the number of centres and the two standards its intro names. */
export function CentresShowcase() {
  return (
    <HospitalCardsGrid
      path="/about/centres-of-excellence"
      source={DISCOVER_PAGES}
      pill="Approvals & Excellence"
      title="Our Centres of Excellence"
      intro="The units where AIMS has invested beyond the baseline: dedicated equipment, round-the-clock consultant cover and the case volume to stay sharp."
      facts={(n) => [
        { icon: HeartPulse, value: String(n), label: "Centres of excellence" },
        { icon: Siren, value: "24×7", label: "Consultant cover" },
        { icon: ScanLine, value: "Dedicated", label: "Equipment per centre" },
      ]}
    />
  );
}

// The three tests named in "What Makes a Centre of Excellence Here".
const PILLARS = [
  { icon: ScanLine, title: "Dedicated equipment", text: "Not shared out of a general pool.", tone: "from-[#1E3A8A] to-[#3B82F6]" },
  { icon: Siren, title: "Round-the-clock team", text: "Consultants at night and at weekends, not just on a Tuesday morning.", tone: "from-[#C2410C] to-[#F97316]" },
  { icon: Activity, title: "Enough case volume", text: "So the team stays good at what it does.", tone: "from-[#047857] to-[#10B981]" },
];

/** "What Makes a Centre of Excellence Here" intro on the Centres of Excellence page. */
export function CentresIntro({ blocks }: { blocks: ContentBlock[] }) {
  const block = blocks[0];
  const text = Array.isArray(block.content) ? block.content : block.content ? [block.content] : [];
  return (
    <section className="relative">
      <PremiumKeyframes />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#F59E0B]/15 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
        <span className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#2563EB]/12 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
      </div>
      <div className="relative grid items-stretch gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
        <motion.div {...rise()} className="flex flex-col justify-center">
          <Heading pill="The AIMS Standard" title={block.title ?? "What Makes a Centre of Excellence Here"} align="left" />
          <div className="mt-6 space-y-4 text-justify text-lg font-medium leading-[1.8] text-black [hyphens:auto] sm:text-xl dark:text-slate-100">
            {text.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60, rotate: 3 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: EASE }}
          className="relative min-h-[340px] sm:min-h-[440px]"
        >
          <motion.span
            aria-hidden="true"
            className="absolute -inset-2 rounded-[34px] bg-linear-to-br from-[#F59E0B] via-[#F97316] to-[#2563EB]"
            animate={{ rotate: [2, 3.5, 2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute inset-0 overflow-hidden rounded-[30px] border-4 border-white shadow-[0_28px_70px_rgba(19,42,82,0.25)] dark:border-white/10">
            <KenBurns
              images={[IMG.microsurgery, IMG.cathLab, IMG.neuroMicroscope, IMG.dialysis, IMG.icuVentilator, IMG.maternity]}
              alt="Centres of excellence at Arundathi Hospital"
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/60 via-transparent to-transparent" />
          </div>
        </motion.div>
      </div>

      {/* The three tests, as pillars */}
      <div className="relative mt-14 grid gap-5 md:grid-cols-3">
        {PILLARS.map((p, i) => (
          <motion.div
            key={p.title}
            {...rise(i * 0.12)}
            className="group relative overflow-hidden rounded-3xl border border-black/[0.06] bg-white p-6 shadow-[0_14px_36px_rgba(19,42,82,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(19,42,82,0.16)] dark:border-white/10 dark:bg-white/[0.04]"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB]" />
            <span className="absolute right-5 top-4 font-['Manrope',sans-serif] text-5xl font-extrabold text-black/[0.06] dark:text-white/10">0{i + 1}</span>
            <span className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${p.tone}`}>
              <p.icon className="h-7 w-7" />
            </span>
            <h3 className="mt-4 font-['Manrope',sans-serif] text-xl font-extrabold text-[#0b1f45] sm:text-2xl dark:text-white">{p.title}</h3>
            <p className="mt-1.5 text-base font-medium leading-relaxed text-black sm:text-lg dark:text-slate-100">{p.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/** Campus Life page cards. Facts: the number of facilities and two details its cards state. */
export function CampusLifeShowcase() {
  return (
    <HospitalCardsGrid
      path="/facilities/campus-life"
      source={FACILITY_PAGES}
      pill="Life at AIMS"
      title="More Than a Campus"
      intro="Hostels, food, fitness, sport and transport: the everyday comforts that keep a residential medical campus running alongside a working hospital."
      facts={(n) => [
        { icon: House, value: String(n), label: "Campus facilities" },
        { icon: BedDouble, value: "Separate", label: "Boys' & girls' hostels" },
        { icon: Bus, value: "College", label: "Bus service across Hyderabad" },
      ]}
    />
  );
}
