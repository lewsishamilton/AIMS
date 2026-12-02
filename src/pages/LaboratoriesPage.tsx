import React, { useState, useEffect, useMemo } from "react";
import { MotionConfig, motion } from "motion/react";
import { Heading, PremiumKeyframes } from "../components/MbbsShowcase";
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  Building2,
  Stethoscope,
  Activity,
} from "lucide-react";

// ─── Direct Imports from src/assets/clg-imgs (strictly authentic folder structures) ───
// Administration Block (5 images)
import admin1 from "../assets/clg-imgs/administration block/1.webp";
import admin2 from "../assets/clg-imgs/administration block/2.webp";
import admin3 from "../assets/clg-imgs/administration block/3.webp";
import admin4 from "../assets/clg-imgs/administration block/4.webp";
import admin5 from "../assets/clg-imgs/administration block/5.webp";

// Skill Lab (4 images)
import skill1 from "../assets/clg-imgs/skills/1.webp";
import skill2 from "../assets/clg-imgs/skills/2.webp";
import skill3 from "../assets/clg-imgs/skills/3.webp";
import skill4 from "../assets/clg-imgs/skills/4.webp";

// Physiology (3 images)
import phys1 from "../assets/clg-imgs/pysiology/1.webp";
import phys2 from "../assets/clg-imgs/pysiology/2.webp";
import phys3 from "../assets/clg-imgs/pysiology/3.webp";

// MEU (3 images)
import meu1 from "../assets/clg-imgs/MEU/1.webp";
import meu2 from "../assets/clg-imgs/MEU/2.webp";
import meu3 from "../assets/clg-imgs/MEU/3.webp";

// Central Library (4 images)
import lib1 from "../assets/clg-imgs/central library/1.webp";
import lib2 from "../assets/clg-imgs/central library/2.webp";
import lib3 from "../assets/clg-imgs/central library/3.webp";
import lib4 from "../assets/clg-imgs/central library/4.webp";

// Anatomy (5 images)
import anat1 from "../assets/clg-imgs/Anatomy/1.webp";
import anat2 from "../assets/clg-imgs/Anatomy/2.webp";
import anat3 from "../assets/clg-imgs/Anatomy/3.webp";
import anat5 from "../assets/clg-imgs/Anatomy/5.webp";
import anat6 from "../assets/clg-imgs/Anatomy/6.webp";

// Operation Room (7 images)
import or1 from "../assets/clg-imgs/Operation Room/1.webp";
import or2 from "../assets/clg-imgs/Operation Room/2.webp";
import or3 from "../assets/clg-imgs/Operation Room/3.webp";
import or4 from "../assets/clg-imgs/Operation Room/4.webp";
import or5 from "../assets/clg-imgs/Operation Room/5.webp";
import or6 from "../assets/clg-imgs/Operation Room/6.webp";
import or7 from "../assets/clg-imgs/Operation Room/7.webp";

// Blood Bank (4 images)
import bb1 from "../assets/clg-imgs/Blood Bank/1.webp";
import bb2 from "../assets/clg-imgs/Blood Bank/2.webp";
import bb3 from "../assets/clg-imgs/Blood Bank/3.webp";
import bbOt from "../assets/clg-imgs/Blood Bank/ot-picture-SLS05934.webp";

// Central Lab (3 images)
import cl1 from "../assets/clg-imgs/Central Lab/1.webp";
import cl2 from "../assets/clg-imgs/Central Lab/2.webp";
import cl3 from "../assets/clg-imgs/Central Lab/3.webp";

// Teaching labs photographed on campus (assets/stockImages)
import practicalMicroscopy1 from "../assets/stockImages/aims-campus-45.webp";
import practicalMicroscopy2 from "../assets/stockImages/aims-campus-46.webp";
import practicalMicroscopy3 from "../assets/stockImages/aims-campus-47.webp";
import practicalBenches from "../assets/stockImages/aims-campus-49.webp";
import anatomySpecimenCabinets from "../assets/stockImages/aims-campus-50.webp";
import anatomyMuseumSkeleton from "../assets/stockImages/aims-campus-51.webp";
import digitalLibrary from "../assets/stockImages/aims-campus-52.webp";

// Lobby (9 images)
import lobby1 from "../assets/clg-imgs/Lobby/1.webp";
import lobby2 from "../assets/clg-imgs/Lobby/2.webp";
import lobby3 from "../assets/clg-imgs/Lobby/3.webp";
import lobby4 from "../assets/clg-imgs/Lobby/4.webp";
import lobby5 from "../assets/clg-imgs/Lobby/5.webp";
import lobby6 from "../assets/clg-imgs/Lobby/6.webp";
import lobby7 from "../assets/clg-imgs/Lobby/7.webp";
import lobby8 from "../assets/clg-imgs/Lobby/8.webp";
import lobby9 from "../assets/clg-imgs/Lobby/9.webp";

export interface ArenaSectionData {
  id: string;
  title: string;
  category: string;
  group: "academic" | "hospital";
  description: string;
  direction: "ltr" | "rtl";
  images: string[];
}

export interface ModalPhotoItem {
  id: string;
  title: string;
  category: string;
  src: string;
  description: string;
  index: number;
  total: number;
}

const arenaSections: ArenaSectionData[] = [
  {
    id: "admin-block",
    title: "Administration Block",
    category: "Campus Infrastructure",
    group: "academic",
    description:
      "Administrative offices, deanery, student affairs, and executive governance suites facilitating institutional leadership.",
    direction: "ltr",
    images: [admin1, admin2, admin3, admin4, admin5],
  },
  {
    id: "skill-lab",
    title: "Skill Lab",
    category: "Clinical Simulation",
    group: "academic",
    description:
      "Hands-on medical simulation lab equipped with high-fidelity task trainers, life-support manikins, and clinical practice models.",
    direction: "rtl",
    images: [skill1, skill2, skill3, skill4],
  },
  {
    id: "physiology",
    title: "Physiology Laboratory",
    category: "Pre-Clinical Department",
    group: "academic",
    description:
      "Physiology teaching laboratories for clinical examinations, hematology experiments, human performance assays, and practical learning.",
    direction: "ltr",
    images: [phys1, phys2, phys3],
  },
  {
    id: "meu",
    title: "M E U (Medical Education Unit)",
    category: "Medical Education Unit",
    group: "academic",
    description:
      "Medical Education Unit dedicated to continuous faculty development, curriculum design, clinical simulation pedagogy, and medical education research.",
    direction: "rtl",
    images: [meu1, meu2, meu3],
  },
  {
    id: "central-library",
    title: "Central Library",
    category: "Academic Resource",
    group: "academic",
    description:
      "Multi-tiered knowledge repository with digital medical databases, international research journals, reference treatises, and quiet study areas.",
    direction: "ltr",
    images: [lib1, lib2, lib3, lib4, digitalLibrary],
  },
  {
    id: "anatomy",
    title: "Anatomy Dissection Hall & Museum",
    category: "Pre-Clinical Department",
    group: "academic",
    description:
      "Comprehensive anatomy museum with rare specimens, histology practical lab, and modern cadaveric dissection arena conforming to NMC standards.",
    direction: "rtl",
    images: [anat1, anat2, anat3, anat5, anat6, anatomyMuseumSkeleton, anatomySpecimenCabinets],
  },
  {
    id: "practical-labs",
    title: "Practical Laboratories",
    category: "Pre & Para-Clinical Labs",
    group: "academic",
    description:
      "Microscopy and bench practicals for MBBS students, with individual microscopes, reagent benches and wall charts for each batch.",
    direction: "ltr",
    images: [practicalMicroscopy1, practicalMicroscopy2, practicalMicroscopy3, practicalBenches],
  },
  {
    id: "operation-room",
    title: "Operation Room Complex",
    category: "Surgical Complex",
    group: "hospital",
    description:
      "State-of-the-art modular surgical suites with laminar airflow, advanced endoscopy, intraoperative monitoring, and surgical infrastructure.",
    direction: "ltr",
    images: [or1, or2, or3, or4, or5, or6, or7],
  },
  {
    id: "blood-bank",
    title: "Blood Bank & Transfusion Services",
    category: "Transfusion Services",
    group: "hospital",
    description:
      "24/7 licensed blood transfusion centre with advanced component separation, platelet apheresis, and ultra-cold cryopreservation units.",
    direction: "rtl",
    images: [bb1, bb2, bb3, bbOt],
  },
  {
    id: "central-lab",
    title: "Central Diagnostic Laboratory",
    category: "Diagnostic Services",
    group: "hospital",
    description:
      "Fully automated central diagnostic laboratory operating 24/7 for inpatient, emergency, biochemistry, pathology, and microbiology investigations.",
    direction: "ltr",
    images: [cl1, cl2, cl3],
  },
  {
    id: "lobby",
    title: "Hospital Reception & Atrium",
    category: "Patient Atrium",
    group: "hospital",
    description:
      "Welcoming, spacious patient reception, registration atrium, enquiry desks, and comfortable visitor lounges at Arundathi Hospital.",
    direction: "rtl",
    images: [lobby1, lobby2, lobby3, lobby4, lobby5, lobby6, lobby7, lobby8, lobby9],
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 36, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.8, delay, ease: EASE },
});

const HERO_TILES = [
  { icon: FlaskConical, title: "Laboratories", text: "Advanced physiology, histology & pre-clinical practical suites.", tone: "from-[#0F766E] to-[#14B8A6]" },
  { icon: Stethoscope, title: "Simulation Lab", text: "High-fidelity task trainers & clinical practice manikins.", tone: "from-[#1E3A8A] to-[#3B82F6]" },
  { icon: Building2, title: "Operation Complex", text: "Modular laminar airflow suites with endoscopic units.", tone: "from-[#047857] to-[#10B981]" },
  { icon: Activity, title: "Central Diagnostics", text: "24/7 automated pathology, biochemistry & blood bank.", tone: "from-[#BE123C] to-[#F43F5E]" },
];

const FILTERS = [
  { id: "all", label: (n: number) => `All Arenas (${n})` },
  { id: "academic", label: () => "Academic & Pre-Clinical Labs" },
  { id: "hospital", label: () => "Arundathi Hospital & Clinical Care" },
] as const;

const createMarqueeItems = (images: string[]) => {
  if (!images || images.length === 0) return [];
  let base = [...images];
  while (base.length < 8) {
    base = [...base, ...images];
  }
  return [...base, ...base];
};

export const LaboratoriesPage: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<ModalPhotoItem | null>(null);
  const [activePhotoList, setActivePhotoList] = useState<ModalPhotoItem[]>([]);
  const [activeFilter, setActiveFilter] = useState<"all" | "academic" | "hospital">("all");

  const handlePrevPhoto = () => {
    if (!selectedPhoto || activePhotoList.length === 0) return;
    const currentIndex = activePhotoList.findIndex((p) => p.id === selectedPhoto.id);
    const prevIndex = (currentIndex - 1 + activePhotoList.length) % activePhotoList.length;
    setSelectedPhoto(activePhotoList[prevIndex]);
  };

  const handleNextPhoto = () => {
    if (!selectedPhoto || activePhotoList.length === 0) return;
    const currentIndex = activePhotoList.findIndex((p) => p.id === selectedPhoto.id);
    const nextIndex = (currentIndex + 1) % activePhotoList.length;
    setSelectedPhoto(activePhotoList[nextIndex]);
  };

  useEffect(() => {
    if (!selectedPhoto) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedPhoto(null);
      if (e.key === "ArrowLeft") handlePrevPhoto();
      if (e.key === "ArrowRight") handleNextPhoto();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhoto, activePhotoList]);

  const filteredSections = useMemo(() => {
    if (activeFilter === "all") return arenaSections;
    return arenaSections.filter((s) => s.group === activeFilter);
  }, [activeFilter]);

  const renderArenaRow = (section: ArenaSectionData) => {
    const marqueeCards = createMarqueeItems(section.images);
    const isLtr = section.direction === "ltr";

    return (
      <div key={section.id} id={`arena-${section.id}`} className="w-full overflow-hidden">
        {/* Row Header */}
        <motion.div {...rise()} className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-7 text-center">
          <span className={`relative inline-flex overflow-hidden rounded-full bg-linear-to-r px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white ring-1 ring-white/30 sm:text-[13px] ${section.group === "hospital" ? "from-[#047857] via-[#059669] to-[#10B981] shadow-[0_8px_20px_rgba(5,150,105,0.3)]" : "from-[#1E3A8A] via-[#2563EB] to-[#3B82F6] shadow-[0_8px_20px_rgba(37,99,235,0.3)]"}`}>
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-white/20" />
            <span className="relative">{section.category}</span>
          </span>
          <h3 className="mt-4 font-['Manrope',sans-serif] text-[28px] font-extrabold leading-tight tracking-tight sm:text-4xl md:text-[42px]">
            <span className="bg-linear-to-r from-[#0d2346] via-[#1D4ED8] to-[#D9581A] bg-clip-text text-transparent dark:from-white dark:via-[#93C5FD] dark:to-[#FDBA74]">
              {section.title}
            </span>
          </h3>
          <span aria-hidden="true" className="mx-auto mt-3 block h-1 w-16 rounded-full bg-linear-to-r from-[#F97316] to-[#2563EB]" />
          <p className="mx-auto mt-3 max-w-3xl text-base font-medium leading-relaxed text-black sm:text-lg lg:text-xl dark:text-slate-100">
            {section.description}
          </p>
        </motion.div>

        {/* Infinite Scrolling Track */}
        <div className="w-full overflow-hidden">
          <div
            className="flex w-max gap-3.5 sm:gap-4 lg:gap-5 py-2 hover:[animation-play-state:paused]"
            style={{
              animation: `${isLtr ? "labMarqueeLtr" : "labMarqueeRtl"} ${
                section.images.length * 6 > 30 ? section.images.length * 6 : 32
              }s linear infinite`,
            }}
          >
            {marqueeCards.map((imgSrc, idx) => {
              const originalIndex = idx % section.images.length;
              return (
                <div
                  key={`${section.id}-${idx}`}
                  onClick={() => {
                    const sectionPhotoItems: ModalPhotoItem[] = section.images.map((src, i) => ({
                      id: `${section.id}-${i}`,
                      title: `${section.title} (Photo ${i + 1} of ${section.images.length})`,
                      category: section.category,
                      src,
                      description: section.description,
                      index: i + 1,
                      total: section.images.length,
                    }));
                    setActivePhotoList(sectionPhotoItems);
                    setSelectedPhoto(sectionPhotoItems[originalIndex]);
                  }}
                  className="relative shrink-0 w-[270px] sm:w-[340px] md:w-[390px] h-[185px] sm:h-[225px] md:h-[255px] rounded-[22px] sm:rounded-[26px] overflow-hidden border-2 border-white dark:border-white/15 bg-white dark:bg-slate-900/60 shadow-[0_12px_30px_rgba(19,42,82,0.12)] ring-1 ring-black/5 dark:shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:shadow-[0_24px_50px_rgba(19,42,82,0.25),0_0_0_3px_rgba(249,115,22,0.55)] transition-all duration-500 cursor-pointer group hover:-translate-y-1.5 select-none"
                >
                  <img
                    src={imgSrc}
                    alt={`${section.title} - ${originalIndex + 1}`}
                    loading="lazy"
                    draggable={false}
                    className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />

                  {/* Hover Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b172a]/85 via-[#0b172a]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Light sweep on hover */}
                  <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/40 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[130%] group-hover:opacity-100" />

                  {/* Hover Details & Expand Icon */}
                  <div className="absolute bottom-0 inset-x-0 p-3 sm:p-4 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 flex items-center justify-between z-10">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-linear-to-r from-[#F97316] to-[#EA580C] text-white mb-1 shadow-md">
                        {section.category}
                      </span>
                      <h4 className="font-['Manrope',sans-serif] text-sm sm:text-base font-extrabold text-white leading-snug drop-shadow-sm">
                        {section.title} #{originalIndex + 1}
                      </h4>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#EA580C] shadow-md group-hover:scale-110 transition-transform">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <MotionConfig reducedMotion="user">
    <PremiumKeyframes />
    <div className="relative w-full overflow-hidden bg-[#FAF9F5] dark:bg-transparent min-h-screen pt-20 sm:pt-24 transition-colors duration-300">
      {/* Drifting colour glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-[#14B8A6]/12 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
        <span className="absolute -right-32 top-[30%] h-[28rem] w-[28rem] rounded-full bg-[#F97316]/12 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
        <span className="absolute bottom-40 left-1/4 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-3xl motion-safe:animate-[mbbs-blob_18s_ease-in-out_infinite]" />
      </div>
      {/* ─── Hero Masthead ─── */}
      <section className="relative w-full pt-8 sm:pt-12 pb-12 sm:pb-16 overflow-hidden">
        {/* Subtle background radial pattern */}
        <div
          className="atmos-dots-fade absolute inset-0 pointer-events-none opacity-25 dark:opacity-15"
          style={{
            backgroundImage: `radial-gradient(#64748b 1px, transparent 1px)`,
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}>
            {[
              <motion.span
                key="icon"
                className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-linear-to-br from-[#0F766E] via-[#14B8A6] to-[#2563EB] text-white shadow-[0_18px_40px_rgba(20,184,166,0.4)]"
                animate={{ y: [0, -8, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <FlaskConical className="h-10 w-10" />
              </motion.span>,
              <span key="pill" className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#F97316]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#EA580C] shadow-[0_0_24px_rgba(249,115,22,0.18)] sm:text-[13px] dark:text-[#FDBA74]">
                <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-[#F97316]" />
                Labs &amp; Facilities
              </span>,
              <h1 key="h" className="mt-5 font-['Manrope',sans-serif] text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0b1f45] sm:text-5xl lg:text-[64px] dark:text-white">
                Welcome to Gallery Arena of{" "}
                <span className="bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB] bg-size-[200%_auto] bg-clip-text text-transparent motion-safe:animate-[mbbs-flow_6s_ease-in-out_infinite]">
                  AIMS
                </span>
              </h1>,
              <span key="bar" aria-hidden="true" className="mx-auto mt-5 block h-1.5 w-28 rounded-full bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB]" />,
              <p key="p" className="mx-auto mt-6 max-w-4xl text-lg font-medium leading-relaxed text-black sm:text-xl lg:text-[22px] dark:text-slate-100">
                Explore dynamic visual streams of our administrative, academic, laboratory, and super-speciality facilities. Designed strictly to National Medical Commission (NMC) standards to empower the next generation of healthcare pioneers.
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

          {/* Key facility tiles */}
          <div className="mx-auto mt-12 mb-10 grid max-w-5xl grid-cols-2 gap-4 text-left sm:gap-5 md:grid-cols-4">
            {HERO_TILES.map((t, i) => (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 + i * 0.1, ease: EASE }}
                className="group relative overflow-hidden rounded-3xl border border-black/[0.06] bg-white p-5 shadow-[0_14px_36px_rgba(19,42,82,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(19,42,82,0.16)] dark:border-white/10 dark:bg-white/[0.04]"
              >
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB]" />
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${t.tone}`}>
                  <t.icon className="h-6 w-6" />
                </span>
                <p className="mt-3 font-['Manrope',sans-serif] text-base font-extrabold uppercase tracking-[0.06em] text-black sm:text-lg dark:text-white">{t.title}</p>
                <p className="mt-1.5 text-sm font-medium leading-snug text-black sm:text-base dark:text-slate-200">{t.text}</p>
              </motion.div>
            ))}
          </div>

          {/* Filter pills: orange highlight glides between them */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1, ease: EASE }}
            className="inline-flex flex-wrap items-center justify-center gap-1 rounded-[28px] border border-black/[0.06] bg-white p-1.5 shadow-[0_10px_30px_rgba(19,42,82,0.10)] dark:border-white/15 dark:bg-slate-900/80"
          >
            {FILTERS.map((ft) => {
              const active = activeFilter === ft.id;
              return (
                <button
                  key={ft.id}
                  onClick={() => setActiveFilter(ft.id)}
                  className={`relative cursor-pointer overflow-hidden rounded-full px-5 py-2.5 text-sm font-bold transition-colors sm:px-6 sm:text-base ${
                    active ? "text-white" : "text-black hover:text-[#C2410C] dark:text-slate-200 dark:hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="labs-filter-glow"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-linear-to-r from-[#F97316] to-[#EA580C] shadow-[0_8px_20px_rgba(249,115,22,0.35)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{ft.label(arenaSections.length)}</span>
                </button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ─── Academic & Campus Facilities Stream ─── */}
      {(activeFilter === "all" || activeFilter === "academic") && (
        <section className="relative pb-16 sm:pb-20 pt-12 sm:pt-16">
          <motion.div {...rise()} className="mb-14 px-4">
            <Heading pill="Academic Campus" title="Academic & Campus Facilities">
              Teaching laboratories, simulation, library and administration, photographed on campus.
            </Heading>
          </motion.div>
          <div className="space-y-16 sm:space-y-20">
            {filteredSections
              .filter((s) => s.group === "academic")
              .map((section) => renderArenaRow(section))}
          </div>
        </section>
      )}

      {/* ─── Arundathi Hospital Section ─── */}
      {(activeFilter === "all" || activeFilter === "hospital") && (
        <section className="relative pb-20 sm:pb-28 pt-12 sm:pt-16">
          <motion.div {...rise()} className="mb-14 px-4">
            <Heading pill="Arundathi Hospital" title="Hospital & Clinical Care">
              Operation theatres, blood bank, central diagnostics and the patient atrium.
            </Heading>
          </motion.div>
          <div className="space-y-16 sm:space-y-20">
            {filteredSections
              .filter((s) => s.group === "hospital")
              .map((section) => renderArenaRow(section))}
          </div>
        </section>
      )}

      {/* ─── Lightbox Modal with Fluid Spring Scale-In Animation ─── */}
      {selectedPhoto && (
        <div
          id="arena-lightbox-modal"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#162740]/60 dark:bg-black/85 backdrop-blur-md p-4 sm:p-6 transition-all duration-300"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[92vh] flex flex-col bg-white dark:bg-[#0b172a] rounded-2xl sm:rounded-[28px] overflow-hidden shadow-2xl border border-[#e2e8f0] dark:border-white/15 animate-modal-scale"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close modal"
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-[#EA580C] dark:hover:bg-[#EA580C] text-white flex items-center justify-center border border-white/20 hover:border-teal-400 transition-all cursor-pointer hover:rotate-90"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Navigation Arrows */}
            <button
              onClick={handlePrevPhoto}
              aria-label="Previous photo"
              className="absolute left-3.5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-[#EA580C] dark:hover:bg-[#EA580C] text-white flex items-center justify-center border border-white/20 hover:border-teal-400 transition-all cursor-pointer shadow-md"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={handleNextPhoto}
              aria-label="Next photo"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-[#EA580C] dark:hover:bg-[#EA580C] text-white flex items-center justify-center border border-white/20 hover:border-teal-400 transition-all cursor-pointer shadow-md"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Image Stage */}
            <div className="relative w-full h-[50vh] sm:h-[62vh] overflow-hidden bg-[#f1f5f9] dark:bg-black flex items-center justify-center">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                className="w-full h-full object-contain select-none"
              />
            </div>

            {/* Details Footer */}
            <div className="p-5 sm:p-7 bg-white dark:bg-[#0b172a] text-[#162740] dark:text-white">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-linear-to-r from-[#F97316] to-[#EA580C] text-white shadow-md">
                  {selectedPhoto.category}
                </span>
                <span className="text-sm font-bold text-black dark:text-slate-300">
                  Photo {selectedPhoto.index} of {selectedPhoto.total}
                </span>
              </div>
              <h2 className="font-['Manrope',sans-serif] text-xl sm:text-2xl lg:text-3xl font-bold mb-2 text-[#162740] dark:text-white">
                {selectedPhoto.title}
              </h2>
              <p className="text-black font-medium dark:text-white/85 text-base sm:text-lg leading-relaxed max-w-3xl">
                {selectedPhoto.description}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Global Style for Keyframe Marquee and Modal Animation */}
      <style>{`
        @keyframes labMarqueeLtr {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }
        @keyframes labMarqueeRtl {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes modalScaleIn {
          from {
            opacity: 0;
            transform: scale(0.92);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-modal-scale {
          animation: modalScaleIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
    </MotionConfig>
  );
};

export default LaboratoriesPage;
