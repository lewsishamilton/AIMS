import { motion, MotionConfig } from "motion/react";
import { ArrowRight, Award, FileText, GraduationCap, Landmark, Mail, Phone, ShieldCheck } from "lucide-react";
import { PremiumKeyframes } from "../components/MbbsShowcase";
import nabhLogo from "../assets/Accreditations/nabh_logo.webp";
import nmcLogo from "../assets/Accreditations/nmc_logo.webp";
import knruhsLogo from "../assets/Accreditations/knruhs_logo.webp";
import viceChancellorImg from "../assets/Accreditations/vice-chancellor.webp";
import registrarImg from "../assets/Accreditations/registrar.webp";

interface Accreditation {
  logo: string;
  name: string;
  description: string;
  certificate?: { file: string; note: string };
}

interface Official {
  image: string;
  designation: string;
  name: string;
  affiliation: string;
  phone: string;
  email: string;
}

const ACCREDITATIONS: Accreditation[] = [
  {
    logo: nabhLogo,
    name: "NABH Accreditation",
    description:
      "Arundathi Hospital, attached to Arundathi Institute of Medical Sciences, is accredited by the National Accreditation Board for Hospitals & Healthcare Providers (NABH). The accreditation reflects standards for quality healthcare, patient safety, continuous clinical improvement, and healthcare protocols.",
    certificate: {
      file: "/documents/nabh-certificate.pdf",
      note: "Pre-Entry Level · Certificate No. PEH-2023-2208 · Valid 30 May 2023 – 29 May 2025",
    },
  },
  {
    logo: nmcLogo,
    name: "National Medical Commission (NMC)",
    description:
      "The MBBS undergraduate program at Arundathi Institute of Medical Sciences is recognized by the National Medical Commission (NMC). This recognition reflects compliance with national medical education standards, infrastructure requirements, laboratory facilities, and clinical training requirements.",
  },
  {
    logo: knruhsLogo,
    name: "Kaloji Narayana Rao University of Health Sciences (KNRUHS)",
    description:
      "Arundathi Institute of Medical Sciences is academically affiliated with Kaloji Narayana Rao University of Health Sciences (KNRUHS), Warangal. The university oversees academic curriculum, examinations, and degree-related academic processes for medical programs.",
  },
];

const OFFICIALS: Official[] = [
  {
    image: viceChancellorImg,
    designation: "Vice – Chancellor",
    name: "Dr. B. Karunakar Reddy M.D.",
    affiliation: "Kaloji Narayana Rao University of Health Sciences, Warangal, Telangana.",
    phone: "0870 2454555",
    email: "knruhsgwl15@gmail.com",
  },
  {
    image: registrarImg,
    designation: "Registrar",
    name: "Dr. S. Sandhya",
    affiliation: "Kaloji Narayana Rao University of Health Sciences, Warangal, Telangana.",
    phone: "0870 2454555",
    email: "knruhsgwl15@gmail.com",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 36, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.8, delay, ease: EASE },
});

// One look per accreditation card, in list order.
const CARD_LOOKS = [
  { kind: "Hospital Accreditation", icon: ShieldCheck, ring: "from-[#059669] via-[#6EE7B7] to-[#2563EB]", tone: "from-[#047857] to-[#10B981]", glow: "rgba(5,150,105,0.20)" },
  { kind: "Regulatory Recognition", icon: Landmark, ring: "from-[#F97316] via-[#FDBA74] to-[#2563EB]", tone: "from-[#C2410C] to-[#F97316]", glow: "rgba(249,115,22,0.20)" },
  { kind: "University Affiliation", icon: GraduationCap, ring: "from-[#2563EB] via-[#93C5FD] to-[#7C3AED]", tone: "from-[#1E3A8A] to-[#3B82F6]", glow: "rgba(37,99,235,0.20)" },
];

export default function AccreditationsPage() {
  return (
    <MotionConfig reducedMotion="user">
      <PremiumKeyframes />
      <div className="atmos-page relative min-h-screen overflow-hidden bg-[#FAF9F5] pb-24 pt-28 tracking-[0.015em] text-black transition-colors duration-300 lg:pt-36 dark:bg-transparent dark:text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <span className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-[#10B981]/12 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
          <span className="absolute -right-32 top-[35%] h-[28rem] w-[28rem] rounded-full bg-[#F97316]/12 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
          <span className="absolute bottom-20 left-1/3 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-3xl motion-safe:animate-[mbbs-blob_18s_ease-in-out_infinite]" />
        </div>

        <div className="relative mx-auto w-full max-w-[1240px] px-4 sm:px-10 lg:px-16">
          {/* ─── Header ─── */}
          <motion.header
            className="mx-auto mb-14 max-w-4xl text-center sm:mb-16"
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          >
            {[
              <motion.span
                key="icon"
                className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-linear-to-br from-[#047857] via-[#10B981] to-[#2563EB] text-white shadow-[0_18px_40px_rgba(16,185,129,0.4)]"
                animate={{ y: [0, -8, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Award className="h-10 w-10" />
              </motion.span>,
              <span key="pill" className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#F97316]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#EA580C] shadow-[0_0_24px_rgba(249,115,22,0.18)] sm:text-[13px] dark:text-[#FDBA74]">
                <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-[#F97316]" />
                Recognitions &amp; Affiliations
              </span>,
              <h1 key="h" className="mt-5 font-['Manrope',sans-serif] text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0b1f45] sm:text-5xl lg:text-[60px] dark:text-white">
                Accreditations &amp;{" "}
                <span className="bg-linear-to-r from-[#10B981] via-[#F59E0B] to-[#2563EB] bg-size-[200%_auto] bg-clip-text text-transparent motion-safe:animate-[mbbs-flow_6s_ease-in-out_infinite]">
                  Affiliations
                </span>
              </h1>,
              <span key="bar" aria-hidden="true" className="mx-auto mt-5 block h-1.5 w-28 rounded-full bg-linear-to-r from-[#10B981] via-[#F59E0B] to-[#2563EB]" />,
              <p key="p" className="mx-auto mt-6 max-w-3xl text-lg font-medium leading-relaxed text-black sm:text-xl lg:text-[22px] dark:text-slate-100">
                Recognitions and academic affiliations that support excellence in medical education and healthcare.
              </p>,
              <div key="logos" className="mt-8 flex flex-wrap items-center justify-center gap-4">
                {ACCREDITATIONS.map((a) => (
                  <span key={a.name} className="flex h-16 w-28 items-center justify-center rounded-2xl bg-white p-2.5 shadow-[0_10px_28px_rgba(19,42,82,0.10)] ring-1 ring-black/5 dark:bg-white">
                    <img src={a.logo} alt="" className="max-h-full max-w-full object-contain" />
                  </span>
                ))}
              </div>,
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
          </motion.header>

          {/* ─── Accreditation cards ─── */}
          <div className="mb-20 flex flex-col gap-8">
            {ACCREDITATIONS.map((item, index) => {
              const look = CARD_LOOKS[index % CARD_LOOKS.length];
              return (
                <motion.article key={item.name} {...rise(0.05)} className="group">
                  <div
                    className={`rounded-[32px] bg-linear-to-r bg-size-[220%_220%] p-[2px] motion-safe:animate-[mbbs-flow_7s_ease-in-out_infinite] ${look.ring}`}
                    style={{ animationDelay: `${index * -1.5}s`, boxShadow: `0 20px 50px ${look.glow}` }}
                  >
                    <div className={`flex flex-col items-center gap-8 rounded-[30px] bg-white p-7 transition-transform duration-500 group-hover:-translate-y-1 sm:p-10 md:flex-row dark:bg-[#0b1626] ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                      {/* Logo in a slowly turning gradient ring */}
                      <div className="relative h-48 w-48 shrink-0 sm:h-52 sm:w-52">
                        <motion.span
                          aria-hidden="true"
                          className={`absolute inset-0 rounded-full bg-linear-to-br ${look.ring}`}
                          animate={{ rotate: 360 }}
                          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                        />
                        <span className="absolute inset-[5px] flex items-center justify-center rounded-full bg-white p-7 shadow-inner">
                          <img loading="lazy" decoding="async" src={item.logo} alt={`${item.name} logo`} className="max-h-full max-w-full object-contain transition-transform duration-700 group-hover:scale-105" />
                        </span>
                      </div>

                      <div className="flex-1 text-center md:text-left">
                        <span className={`relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-linear-to-r px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-white shadow-md ring-1 ring-white/30 sm:text-[13px] ${look.tone}`}>
                          <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-white/20" />
                          <look.icon className="relative h-4 w-4" />
                          <span className="relative">{look.kind}</span>
                        </span>
                        <h2 className="mt-4 font-['Manrope',sans-serif] text-2xl font-extrabold leading-tight tracking-tight sm:text-[30px]">
                          <span className="bg-linear-to-r from-[#0d2346] via-[#1D4ED8] to-[#D9581A] bg-clip-text text-transparent dark:from-white dark:via-[#93C5FD] dark:to-[#FDBA74]">{item.name}</span>
                        </h2>
                        <span aria-hidden="true" className={`mx-auto mt-3 block h-1 w-14 rounded-full bg-linear-to-r transition-all duration-500 group-hover:w-28 md:mx-0 ${look.tone}`} />
                        <p className="mt-4 text-justify text-lg font-medium leading-[1.8] text-black [hyphens:auto] sm:text-xl dark:text-slate-100">{item.description}</p>
                        {item.certificate && (
                          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row md:items-center">
                            <a
                              href={item.certificate.file}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/btn inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#F97316] to-[#EA580C] py-2 pl-5 pr-2 text-base font-bold text-white shadow-[0_8px_20px_rgba(249,115,22,0.35)] transition-transform hover:-translate-y-0.5"
                            >
                              <FileText className="h-4 w-4" /> View Certificate
                              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#EA580C] transition-transform group-hover/btn:translate-x-0.5">
                                <ArrowRight className="h-4 w-4" />
                              </span>
                            </a>
                            <span className="rounded-2xl bg-[#FAF9F5] px-3.5 py-2 text-sm font-semibold text-black dark:bg-white/5 dark:text-slate-200">{item.certificate.note}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* ─── University officials ─── */}
          <section>
            <motion.div {...rise()} className="mb-10 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#F97316]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#EA580C] sm:text-[13px] dark:text-[#FDBA74]">
                <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-[#F97316]" />
                KNRUHS, Warangal
              </span>
              <h2 className="mt-4 font-['Manrope',sans-serif] text-4xl font-extrabold tracking-tight text-[#0b1f45] sm:text-5xl dark:text-white">
                University{" "}
                <span className="bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB] bg-clip-text text-transparent">Officials</span>
              </h2>
              <span aria-hidden="true" className="mx-auto mt-4 block h-1.5 w-24 rounded-full bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB]" />
            </motion.div>

            <div className="grid gap-8 md:grid-cols-2">
              {OFFICIALS.map((official, i) => (
                <motion.article
                  key={official.name}
                  {...rise(i * 0.12)}
                  className="group relative overflow-hidden rounded-[30px] border border-black/[0.06] bg-white p-7 text-center shadow-[0_18px_48px_rgba(19,42,82,0.10)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_64px_rgba(19,42,82,0.18)] sm:p-9 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB]" />
                  <div className="relative mx-auto h-40 w-40 sm:h-44 sm:w-44">
                    <motion.span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-linear-to-br from-[#F5D78E] via-[#F97316] to-[#2563EB]"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    />
                    <img
                      loading="lazy"
                      decoding="async"
                      src={official.image}
                      alt={`${official.name}, ${official.designation}`}
                      className="absolute inset-[5px] h-[calc(100%-10px)] w-[calc(100%-10px)] rounded-full border-4 border-white object-cover dark:border-[#0b1626]"
                    />
                  </div>
                  <span className="relative mt-5 inline-flex overflow-hidden rounded-full bg-linear-to-r from-[#B45309] via-[#D97706] to-[#F59E0B] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-white shadow-md sm:text-[13px]">
                    <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-white/20" />
                    <span className="relative">{official.designation}</span>
                  </span>
                  <h3 className="mt-3 font-['Manrope',sans-serif] text-2xl font-extrabold tracking-tight text-[#0b1f45] sm:text-[28px] dark:text-white">{official.name}</h3>
                  <p className="mx-auto mt-2 max-w-md text-base font-semibold leading-relaxed text-black sm:text-lg dark:text-slate-200">{official.affiliation}</p>
                  <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                    <a
                      href={`tel:${official.phone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#0b1f45] to-[#1E3A8A] px-5 py-2.5 text-base font-bold text-white shadow-md transition-transform hover:-translate-y-0.5"
                    >
                      <Phone className="h-4 w-4" /> {official.phone}
                    </a>
                    <a
                      href={`mailto:${official.email}`}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0b1f45]/15 bg-white px-5 py-2.5 text-base font-bold text-[#0b1f45] transition-colors hover:bg-[#FFF7ED] dark:border-white/15 dark:bg-white/5 dark:text-white"
                    >
                      <Mail className="h-4 w-4" /> {official.email}
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </MotionConfig>
  );
}
