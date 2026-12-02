import { motion, MotionConfig } from "motion/react";
import { Activity, BadgeCheck, Eye, HandHeart, HeartPulse, Microscope, ShieldCheck, Stethoscope, Target } from "lucide-react";
import hospitalImg from "../assets/aims-hospital.webp";
import { IMG } from "../data/pageImages";
import { Heading, KenBurns, PremiumKeyframes } from "../components/MbbsShowcase";

const EASE = [0.22, 1, 0.36, 1] as const;

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 40, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.8, delay, ease: EASE },
});

// What the hospital offers, taken from the About text.
const HIGHLIGHTS = [
  {
    icon: HandHeart,
    title: "Free Treatment",
    text: "Care for every patient, regardless of their ability to pay or financial status.",
    photos: [IMG.opdWaiting, IMG.lobbyCorridor],
    tone: "from-[#C2410C] to-[#F97316]",
    ring: "from-[#F97316] via-[#FDBA74] to-[#2563EB]",
    glow: "rgba(249,115,22,0.22)",
  },
  {
    icon: Microscope,
    title: "Free Diagnostics",
    text: "Diagnostic services at no cost, made possible by the Marri Rajasekhar Reddy Foundation.",
    photos: [IMG.mri, IMG.centralLabBench, IMG.ctScan],
    tone: "from-[#1E3A8A] to-[#3B82F6]",
    ring: "from-[#2563EB] via-[#93C5FD] to-[#F97316]",
    glow: "rgba(37,99,235,0.22)",
  },
  {
    icon: Stethoscope,
    title: "Super-Speciality Care",
    text: "Medical, surgical and super-speciality services with the latest medical technology.",
    photos: [IMG.otTeam, IMG.cathLabRoom, IMG.microsurgery],
    tone: "from-[#5B21B6] to-[#8B5CF6]",
    ring: "from-[#7C3AED] via-[#C4B5FD] to-[#F59E0B]",
    glow: "rgba(124,58,237,0.22)",
  },
  {
    icon: Activity,
    title: "Critical Care",
    text: "Round-the-clock critical care led by highly qualified healthcare professionals.",
    photos: [IMG.icuVentilator, IMG.balloonPump],
    tone: "from-[#047857] to-[#10B981]",
    ring: "from-[#059669] via-[#6EE7B7] to-[#2563EB]",
    glow: "rgba(5,150,105,0.22)",
  },
];

const PURPOSE = [
  {
    title: "Vision",
    kicker: "Where we are headed",
    Icon: Eye,
    text: "We envision a future where every individual, regardless of their ability to pay, receives access to high-quality healthcare. By embracing innovation, patient-centered care, and a commitment to excellence, we strive to improve the health and well-being of our community.",
    photos: [IMG.hospitalPorch, IMG.atrium],
    tone: "from-[#1E3A8A] to-[#3B82F6]",
    ring: "from-[#2563EB] via-[#93C5FD] to-[#F97316]",
    glow: "rgba(37,99,235,0.22)",
    label: "text-[#1D4ED8]",
  },
  {
    title: "Mission",
    kicker: "What we do every day",
    Icon: Target,
    text: "Our objective is to erase the widespread belief that healthcare is expensive. We are constantly researching, collaborating, and implementing best practices in order to create a healthy society for a better tomorrow.",
    photos: [IMG.healthCamp, IMG.houseVisit],
    tone: "from-[#C2410C] to-[#F97316]",
    ring: "from-[#F97316] via-[#FDBA74] to-[#2563EB]",
    glow: "rgba(249,115,22,0.22)",
    label: "text-[#C2410C]",
  },
];

export default function AboutHospitalPage() {
  return (
    <MotionConfig reducedMotion="user">
      <PremiumKeyframes />
      <div className="atmos-page relative min-h-screen overflow-hidden bg-[#FAF9F5] pb-24 pt-28 tracking-[0.015em] text-black transition-colors duration-300 lg:pt-36 dark:bg-transparent dark:text-white">
        {/* Drifting colour glows */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <span className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-[#F97316]/15 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
          <span className="absolute -right-32 top-[40%] h-[28rem] w-[28rem] rounded-full bg-[#2563EB]/12 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
          <span className="absolute bottom-20 left-1/4 h-80 w-80 rounded-full bg-[#14B8A6]/12 blur-3xl motion-safe:animate-[mbbs-blob_18s_ease-in-out_infinite]" />
        </div>

        <div className="relative mx-auto w-full max-w-[1280px] px-4 sm:px-10 lg:px-16">
          {/* ─── Intro ─── */}
          <section className="grid items-stretch gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
            <motion.div
              className="flex flex-col justify-center"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
            >
              {[
                <span key="pill" className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#F97316]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#EA580C] shadow-[0_0_24px_rgba(249,115,22,0.18)] sm:text-[13px] dark:text-[#FDBA74]">
                  <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-[#F97316]" />
                  About AIMS Hospital
                </span>,
                <h1 key="h" className="mt-5 font-['Manrope',sans-serif] text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0b1f45] sm:text-5xl lg:text-[60px] dark:text-white">
                  About Arundathi{" "}
                  <span className="bg-linear-to-r from-[#F97316] via-[#FB923C] to-[#2563EB] bg-size-[200%_auto] bg-clip-text text-transparent motion-safe:animate-[mbbs-flow_6s_ease-in-out_infinite]">
                    Hospital
                  </span>
                </h1>,
                <span key="bar" aria-hidden="true" className="mt-5 block h-1.5 w-28 rounded-full bg-linear-to-r from-[#F97316] via-[#FB923C] to-[#2563EB]" />,
                <div key="badges" className="mt-6 flex flex-wrap gap-2.5">
                  <span className="relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-[#047857] via-[#059669] to-[#10B981] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.1em] text-white shadow-[0_8px_20px_rgba(5,150,105,0.35)] ring-1 ring-white/30 sm:text-sm">
                    <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-white/20" />
                    <ShieldCheck className="relative h-4 w-4" /> <span className="relative">NABH Accredited</span>
                  </span>
                  <span className="relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-[#B45309] via-[#D97706] to-[#F59E0B] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.1em] text-white shadow-[0_8px_20px_rgba(217,119,6,0.35)] ring-1 ring-white/30 sm:text-sm">
                    <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-white/20" />
                    <HeartPulse className="relative h-4 w-4" /> <span className="relative">Free Treatment</span>
                  </span>
                  <span className="relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-[#1E3A8A] via-[#2563EB] to-[#3B82F6] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.1em] text-white shadow-[0_8px_20px_rgba(37,99,235,0.35)] ring-1 ring-white/30 sm:text-sm">
                    <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-white/20" />
                    <Microscope className="relative h-4 w-4" /> <span className="relative">Free Diagnostics</span>
                  </span>
                </div>,
                <div key="text" className="mt-7 space-y-5 text-justify text-lg font-medium leading-[1.85] text-black [hyphens:auto] sm:text-xl dark:text-slate-100">
                  <p className="overflow-hidden">
                    <span className="float-left bg-linear-to-br from-[#F97316] to-[#2563EB] bg-clip-text pr-3 pt-1 font-['Manrope',sans-serif] text-6xl font-extrabold leading-none text-transparent sm:text-[68px]">
                      A
                    </span>
                    rundathi Hospital is a state-of-the-art medical facility with NABH Accreditation that is committed to providing high-quality healthcare services to all patients, regardless of their ability to pay. Equipped with the latest medical technology and staffed by highly qualified healthcare professionals, the hospital offers a wide range of medical and super-speciality services, including diagnostics, surgery, and critical care.
                  </p>
                  <p>
                    What sets Arundhati Hospital apart is its commitment to provide free treatment and free diagnostic services to all patients, regardless of their financial status. This is made possible by the generous support of Marri Rajasekhar Reddy Foundation.
                  </p>
                </div>,
              ].map((node, i) => (
                <motion.div
                  key={i}
                  variants={{
                    hidden: { opacity: 0, x: -36, filter: "blur(6px)" },
                    show: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: EASE } },
                  }}
                >
                  {node}
                </motion.div>
              ))}
            </motion.div>

            {/* Animated hospital photographs */}
            <motion.div
              initial={{ opacity: 0, x: 60, rotate: 3 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: EASE }}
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
                  images={[hospitalImg, IMG.hospitalPorch, IMG.atrium, IMG.opdWaiting, IMG.otTeam, IMG.icuVentilator]}
                  alt="Arundathi Hospital building and facilities"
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
                  <span className="block font-['Manrope',sans-serif] text-base font-extrabold text-black dark:text-white">NABH Accredited</span>
                  <span className="block text-sm font-semibold text-black/80 dark:text-slate-200">Quality-assured care</span>
                </span>
              </motion.div>
              <motion.div
                className="absolute -top-4 right-4 hidden items-center gap-2.5 rounded-2xl bg-white/95 px-4 py-2.5 shadow-[0_16px_40px_rgba(19,42,82,0.22)] ring-1 ring-black/5 backdrop-blur sm:flex dark:bg-[#0b1626]/95"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-[#F97316] to-[#EA580C] text-white">
                  <HandHeart className="h-5 w-5" />
                </span>
                <span className="font-['Manrope',sans-serif] text-sm font-extrabold text-black dark:text-white">Free for every patient</span>
              </motion.div>
            </motion.div>
          </section>

          {/* ─── What we offer ─── */}
          <section className="mt-24 sm:mt-28">
            <motion.div {...rise()}>
              <Heading pill="Care at AIMS" title="What Sets Us Apart">
                Free treatment and diagnostics, with super-speciality and critical care under one roof.
              </Heading>
            </motion.div>
            <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {HIGHLIGHTS.map((h, i) => (
                <motion.article key={h.title} {...rise((i % 4) * 0.1)} className="group h-full">
                  <div
                    className={`h-full rounded-[30px] bg-linear-to-r bg-size-[220%_220%] p-[2px] motion-safe:animate-[mbbs-flow_7s_ease-in-out_infinite] ${h.ring}`}
                    style={{ animationDelay: `${i * -0.9}s`, boxShadow: `0 18px 44px ${h.glow}` }}
                  >
                    <div className="flex h-full flex-col overflow-hidden rounded-[28px] bg-white transition-transform duration-500 group-hover:-translate-y-1 dark:bg-[#0b1626]">
                      <div className="relative h-44 shrink-0 overflow-hidden">
                        <KenBurns images={h.photos} alt={h.title} interval={4600} offset={i * 900} />
                        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/55 via-transparent to-transparent" />
                      </div>
                      <div className="relative flex grow flex-col px-6 pb-7 pt-10">
                        <span className={`absolute -top-7 left-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg ring-4 ring-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 dark:ring-[#0b1626] ${h.tone}`}>
                          <h.icon className="h-6 w-6" />
                        </span>
                        <h3 className="font-['Manrope',sans-serif] text-xl font-extrabold leading-tight tracking-tight text-[#0b1f45] sm:text-2xl dark:text-white">{h.title}</h3>
                        <span aria-hidden="true" className={`mt-2.5 block h-1 w-10 rounded-full bg-linear-to-r transition-all duration-500 group-hover:w-20 ${h.tone}`} />
                        <p className="mt-3 text-base font-medium leading-relaxed text-black sm:text-lg dark:text-slate-100">{h.text}</p>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          {/* ─── Vision & Mission ─── */}
          <section className="mt-24 sm:mt-28">
            <motion.div {...rise()}>
              <Heading pill="Our Purpose" title="Vision & Mission" />
            </motion.div>
            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {PURPOSE.map(({ title, kicker, Icon, text, photos, tone, ring, glow, label }, i) => (
                <motion.article key={title} {...rise(i * 0.15)} className="group h-full">
                  <div
                    className={`h-full rounded-[32px] bg-linear-to-r bg-size-[220%_220%] p-[2px] motion-safe:animate-[mbbs-flow_7s_ease-in-out_infinite] ${ring}`}
                    style={{ animationDelay: `${i * -1.5}s`, boxShadow: `0 20px 50px ${glow}` }}
                  >
                    <div className="relative flex h-full flex-col overflow-hidden rounded-[30px] bg-white transition-transform duration-500 group-hover:-translate-y-1 dark:bg-[#0b1626]">
                      <div className="relative h-56 shrink-0 overflow-hidden sm:h-64">
                        <KenBurns images={photos} alt={`${title} of Arundathi Hospital`} offset={i * 1500} />
                        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/60 via-transparent to-transparent" />
                        <Icon aria-hidden="true" strokeWidth={1.2} className="pointer-events-none absolute -bottom-6 -right-6 h-40 w-40 text-white/15 transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110" />
                      </div>
                      <div className="relative flex grow flex-col px-7 pb-9 pt-11 sm:px-9">
                        <span className={`absolute -top-8 left-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-lg ring-4 ring-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 sm:left-9 dark:ring-[#0b1626] ${tone}`}>
                          <Icon className="h-7 w-7" />
                        </span>
                        <p className={`text-sm font-extrabold uppercase tracking-[0.18em] ${label} dark:text-[#FDBA74]`}>{kicker}</p>
                        <h2 className="mt-1 font-['Manrope',sans-serif] text-3xl font-extrabold tracking-tight sm:text-[36px]">
                          <span className="bg-linear-to-r from-[#0d2346] via-[#1D4ED8] to-[#D9581A] bg-clip-text text-transparent dark:from-white dark:via-[#93C5FD] dark:to-[#FDBA74]">{title}</span>
                        </h2>
                        <span aria-hidden="true" className={`mt-3 block h-1 w-14 rounded-full bg-linear-to-r transition-all duration-500 group-hover:w-28 ${tone}`} />
                        <p className="mt-4 text-justify text-lg font-medium leading-[1.85] text-black [hyphens:auto] sm:text-xl dark:text-slate-100">{text}</p>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          {/* ─── Foundation band ─── */}
          <motion.section
            {...rise()}
            className="relative mt-20 overflow-hidden rounded-[32px] bg-linear-to-br from-[#0b1f45] via-[#132a52] to-[#1E3A8A] p-8 text-white shadow-[0_28px_70px_rgba(11,31,69,0.35)] sm:p-12"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[28px_28px]" />
            <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#F97316]/30 blur-3xl motion-safe:animate-[mbbs-blob_14s_ease-in-out_infinite]" />
            <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <motion.span
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-linear-to-br from-[#F97316] to-[#EA580C] shadow-[0_14px_32px_rgba(249,115,22,0.45)]"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <HeartPulse className="h-10 w-10" />
              </motion.span>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#FDBA74] sm:text-sm">Made possible by</p>
                <h2 className="mt-1.5 font-['Manrope',sans-serif] text-2xl font-extrabold leading-tight sm:text-4xl">Marri Rajasekhar Reddy Foundation</h2>
                <p className="mt-2 max-w-3xl text-lg font-medium text-white sm:text-xl">
                  Its generous support lets Arundathi Hospital provide free treatment and free diagnostic services to all patients.
                </p>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </MotionConfig>
  );
}
