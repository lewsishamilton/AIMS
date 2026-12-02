import { motion, MotionConfig } from "motion/react";
import { BadgeCheck, Building2, Check, Eye, GraduationCap, HeartHandshake, Landmark, Library, Target, Users } from "lucide-react";
import aboutImg from "../assets/about.webp";
import { IMG } from "../data/pageImages";
import { Heading, KenBurns, PremiumKeyframes } from "../components/MbbsShowcase";

const EASE = [0.22, 1, 0.36, 1] as const;

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 40, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.8, delay, ease: EASE },
});

// Strengths named in the About text.
const HIGHLIGHTS = [
  {
    icon: GraduationCap,
    title: "Excellence in Education",
    text: "A medical college committed to excellence in healthcare education.",
    photos: [IMG.meuLectureHall, IMG.examHall],
    tone: "from-[#1E3A8A] to-[#3B82F6]",
    ring: "from-[#2563EB] via-[#93C5FD] to-[#F97316]",
    glow: "rgba(37,99,235,0.22)",
  },
  {
    icon: Landmark,
    title: "Modern Infrastructure",
    text: "State-of-the-art buildings, laboratories and teaching spaces on one campus.",
    photos: [IMG.collegeBuildingFront, IMG.dissectionHall, IMG.auditorium],
    tone: "from-[#C2410C] to-[#F97316]",
    ring: "from-[#F97316] via-[#FDBA74] to-[#2563EB]",
    glow: "rgba(249,115,22,0.22)",
  },
  {
    icon: Users,
    title: "Experienced Faculty",
    text: "Highly experienced teachers guiding students from the classroom to the bedside.",
    photos: [IMG.skillsLabMannequin, IMG.physiologyLab],
    tone: "from-[#047857] to-[#10B981]",
    ring: "from-[#059669] via-[#6EE7B7] to-[#2563EB]",
    glow: "rgba(5,150,105,0.22)",
  },
  {
    icon: Library,
    title: "Wide Range of Programmes",
    text: "Undergraduate and postgraduate programmes in the best possible learning environment.",
    photos: [IMG.libraryShelves, IMG.computerLab],
    tone: "from-[#5B21B6] to-[#8B5CF6]",
    ring: "from-[#7C3AED] via-[#C4B5FD] to-[#F59E0B]",
    glow: "rgba(124,58,237,0.22)",
  },
];

const PURPOSE = [
  {
    title: "Vision",
    kicker: "Where we are headed",
    Icon: Eye,
    text: [
      "Promote academic excellence and research to produce trained health manpower capable of shouldering the onus and responsibility ensuring an effective health care delivery system.",
    ],
    photos: [IMG.collegeBuildingFront, IMG.atrium],
    tone: "from-[#1E3A8A] to-[#3B82F6]",
    ring: "from-[#2563EB] via-[#93C5FD] to-[#F97316]",
    glow: "rgba(37,99,235,0.22)",
    label: "text-[#1D4ED8]",
  },
  {
    title: "Mission",
    kicker: "What we do every day",
    Icon: Target,
    text: [
      "Provide competency based education and opportunities for immersive learning to shape the student’s commitment to care, empathy, altruism and service.",
      "Integrate teaching between traditional subject areas using a problem-based learning approach starting with clinical or community cases and exploring the relevance of various preclinical disciplines in both the understanding and resolution of the problem.",
    ],
    photos: [IMG.skillsLabMannequin, IMG.healthCamp],
    tone: "from-[#C2410C] to-[#F97316]",
    ring: "from-[#F97316] via-[#FDBA74] to-[#2563EB]",
    glow: "rgba(249,115,22,0.22)",
    label: "text-[#C2410C]",
  },
];

const BADGES = [
  { icon: Building2, text: "Medical College", tone: "from-[#1E3A8A] via-[#2563EB] to-[#3B82F6] shadow-[0_8px_20px_rgba(37,99,235,0.35)]" },
  { icon: BadgeCheck, text: "NMC Recognised", tone: "from-[#047857] via-[#059669] to-[#10B981] shadow-[0_8px_20px_rgba(5,150,105,0.35)]" },
  { icon: HeartHandshake, text: "KNRUHS Affiliated", tone: "from-[#B45309] via-[#D97706] to-[#F59E0B] shadow-[0_8px_20px_rgba(217,119,6,0.35)]" },
];

export default function AboutInstitutionPage() {
  return (
    <MotionConfig reducedMotion="user">
      <PremiumKeyframes />
      <div className="atmos-page relative min-h-screen overflow-hidden bg-[#FAF9F5] pb-24 pt-28 tracking-[0.015em] text-black transition-colors duration-300 lg:pt-36 dark:bg-transparent dark:text-white">
        {/* Drifting colour glows */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <span className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-[#2563EB]/12 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
          <span className="absolute -right-32 top-[40%] h-[28rem] w-[28rem] rounded-full bg-[#F97316]/15 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
          <span className="absolute bottom-20 left-1/4 h-80 w-80 rounded-full bg-[#7C3AED]/10 blur-3xl motion-safe:animate-[mbbs-blob_18s_ease-in-out_infinite]" />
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
                  About AIMS Institution
                </span>,
                <h1 key="h" className="mt-5 font-['Manrope',sans-serif] text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0b1f45] sm:text-5xl lg:text-[60px] dark:text-white">
                  About{" "}
                  <span className="bg-linear-to-r from-[#F97316] via-[#FB923C] to-[#2563EB] bg-size-[200%_auto] bg-clip-text text-transparent motion-safe:animate-[mbbs-flow_6s_ease-in-out_infinite]">
                    Institution
                  </span>
                </h1>,
                <span key="bar" aria-hidden="true" className="mt-5 block h-1.5 w-28 rounded-full bg-linear-to-r from-[#F97316] via-[#FB923C] to-[#2563EB]" />,
                <div key="badges" className="mt-6 flex flex-wrap gap-2.5">
                  {BADGES.map((b) => (
                    <span key={b.text} className={`relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-linear-to-r px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.1em] text-white ring-1 ring-white/30 sm:text-sm ${b.tone}`}>
                      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-white/20" />
                      <b.icon className="relative h-4 w-4" /> <span className="relative">{b.text}</span>
                    </span>
                  ))}
                </div>,
                <div key="text" className="mt-7 space-y-5 text-justify text-lg font-medium leading-[1.85] text-black [hyphens:auto] sm:text-xl dark:text-slate-100">
                  <p className="overflow-hidden">
                    <span className="float-left bg-linear-to-br from-[#F97316] to-[#2563EB] bg-clip-text pr-3 pt-1 font-['Manrope',sans-serif] text-6xl font-extrabold leading-none text-transparent sm:text-[68px]">
                      A
                    </span>
                    rundathi Institute of Medical Sciences is a premier medical college committed to excellence in healthcare education. Our institution is dedicated to producing highly skilled and compassionate medical professionals who can meet the ever-evolving healthcare needs of our society.
                  </p>
                  <p>
                    With state-of-the-art infrastructure, a highly experienced faculty, and a wide range of academic programs, we provide our students with the best possible learning environment.
                  </p>
                  <p>
                    At Arundathi Institute of Medical Sciences, we believe that education is the key to unlocking the potential of every individual, and we strive to provide our students with the knowledge, skills, and values they need to make a meaningful impact in their Medical field.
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

            {/* Animated campus photographs */}
            <motion.div
              initial={{ opacity: 0, x: 60, rotate: 3 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: EASE }}
              className="relative min-h-[340px] sm:min-h-[460px]"
            >
              <motion.span
                aria-hidden="true"
                className="absolute -inset-2 rounded-[34px] bg-linear-to-br from-[#2563EB] via-[#F59E0B] to-[#F97316]"
                animate={{ rotate: [2, 3.5, 2] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="absolute inset-0 overflow-hidden rounded-[30px] border-4 border-white shadow-[0_28px_70px_rgba(19,42,82,0.25)] dark:border-white/10">
                <KenBurns
                  images={[aboutImg, IMG.collegeBuildingFront, IMG.meuLectureHall, IMG.libraryShelves, IMG.skillsLabMannequin, IMG.auditorium]}
                  alt="Arundathi Institute of Medical Sciences campus"
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/60 via-transparent to-transparent" />
              </div>
              <motion.div
                className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_16px_40px_rgba(19,42,82,0.25)] ring-1 ring-black/5 backdrop-blur sm:left-8 dark:bg-[#0b1626]/95"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-[#1E3A8A] to-[#3B82F6] text-white shadow-md">
                  <Building2 className="h-6 w-6" />
                </span>
                <span>
                  <span className="block font-['Manrope',sans-serif] text-base font-extrabold text-black dark:text-white">Arundathi Institute</span>
                  <span className="block text-sm font-semibold text-black/80 dark:text-slate-200">of Medical Sciences</span>
                </span>
              </motion.div>
              <motion.div
                className="absolute -top-4 right-4 hidden items-center gap-2.5 rounded-2xl bg-white/95 px-4 py-2.5 shadow-[0_16px_40px_rgba(19,42,82,0.22)] ring-1 ring-black/5 backdrop-blur sm:flex dark:bg-[#0b1626]/95"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-[#F97316] to-[#EA580C] text-white">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <span className="font-['Manrope',sans-serif] text-sm font-extrabold text-black dark:text-white">Excellence in medical education</span>
              </motion.div>
            </motion.div>
          </section>

          {/* ─── Strengths ─── */}
          <section className="mt-24 sm:mt-28">
            <motion.div {...rise()}>
              <Heading pill="Why AIMS" title="Built for Future Doctors">
                Infrastructure, faculty and programmes brought together to give students the best possible learning environment.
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
                        <KenBurns images={photos} alt={`${title} of Arundathi Institute of Medical Sciences`} offset={i * 1500} />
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
                        {text.length === 1 ? (
                          <p className="mt-4 text-justify text-lg font-medium leading-[1.85] text-black [hyphens:auto] sm:text-xl dark:text-slate-100">{text[0]}</p>
                        ) : (
                          <ul className="mt-4 space-y-4">
                            {text.map((t, n) => (
                              <motion.li
                                key={t.slice(0, 20)}
                                initial={{ opacity: 0, x: -16 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 + n * 0.12, ease: EASE }}
                                className="flex items-start gap-3"
                              >
                                <span className={`mt-1.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-linear-to-br text-white shadow-md ${tone}`}>
                                  <Check className="h-4 w-4" strokeWidth={3} />
                                </span>
                                <span className="text-justify text-lg font-medium leading-[1.85] text-black [hyphens:auto] sm:text-xl dark:text-slate-100">{t}</span>
                              </motion.li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          {/* ─── Closing band ─── */}
          <motion.section
            {...rise()}
            className="relative mt-20 overflow-hidden rounded-[32px] bg-linear-to-br from-[#0b1f45] via-[#132a52] to-[#1E3A8A] p-8 text-white shadow-[0_28px_70px_rgba(11,31,69,0.35)] sm:p-12"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[28px_28px]" />
            <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#F97316]/30 blur-3xl motion-safe:animate-[mbbs-blob_14s_ease-in-out_infinite]" />
            <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <motion.span
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-linear-to-br from-[#F97316] to-[#EA580C] shadow-[0_14px_32px_rgba(249,115,22,0.45)]"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <GraduationCap className="h-10 w-10" />
              </motion.span>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#FDBA74] sm:text-sm">Our belief</p>
                <h2 className="mt-1.5 font-['Manrope',sans-serif] text-2xl font-extrabold leading-tight sm:text-4xl">Education unlocks every individual's potential</h2>
                <p className="mt-2 max-w-3xl text-lg font-medium text-white sm:text-xl">
                  We give students the knowledge, skills and values to make a meaningful impact in their medical field.
                </p>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </MotionConfig>
  );
}
