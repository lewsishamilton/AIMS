import React, { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import {
  getDepartmentById,
  getFacultyByDepartment,
  getDepartmentHod,
} from "../data/facultyData";
import { groupSections, renderContentBlock } from "../components/ContentBlocks";
import HodProfileCard from "../sections/Faculty/HodProfileCard";
import FacultyRosterTable from "../sections/Faculty/FacultyRosterTable";
import { NmcDeclarationDocs } from "../components/DocumentList";
import DeptHeroSlideshow from "../components/DeptHeroSlideshow";
import AnatomyIllustration from "../components/AnatomyIllustration";
import { Users, ArrowLeft } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

const HEADER_ITEM = {
  hidden: { opacity: 0, x: -40, filter: "blur(6px)" },
  show: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: EASE } },
};

/** Fades, lifts and un-blurs its child the first time it scrolls into view. */
function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36, scale: 0.97, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Orange pill that glides between the two tabs. */
function TabGlow() {
  return (
    <motion.span
      layoutId="dept-tab-glow"
      aria-hidden="true"
      className="absolute inset-0 rounded-full bg-linear-to-r from-[#F47B20] to-[#D9581A]"
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
    />
  );
}

export const DepartmentFacultyPage: React.FC = () => {
  const { departmentId } = useParams<{ departmentId: string }>();

  const department = useMemo(() => {
    if (!departmentId) return undefined;
    return getDepartmentById(departmentId);
  }, [departmentId]);

  const allFaculty = useMemo(() => {
    if (!department) return [];
    return getFacultyByDepartment(department.id);
  }, [department]);

  const hod = useMemo(() => {
    if (!department) return undefined;
    return getDepartmentHod(department.id);
  }, [department]);

  const totalFacultyCount = allFaculty.length;

  const [activeTab, setActiveTab] = useState<"overview" | "faculty">("overview");

  const details = department?.details;

  const sectionGroups = useMemo(() => {
    if (!details?.sections) return [];
    return groupSections(details.sections);
  }, [details]);

  // If invalid department, show simple not found
  if (!department) {
    return (
      <div className="atmos-page min-h-screen bg-[#fbfaf5] dark:bg-transparent font-['Inter',sans-serif] pt-32 pb-20 px-6 text-center transition-colors duration-300">
        <div className="max-w-md mx-auto bg-white dark:bg-white/[0.04] dark:backdrop-blur-xl rounded-2xl p-8 border border-[#dce8ee] dark:border-white/10 shadow-sm dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
          <h2 className="font-['Manrope',sans-serif] text-2xl font-semibold text-[#1f3351] dark:text-white mb-2">
            Department Not Found
          </h2>
          <p className="text-sm text-[#62748a] dark:text-slate-300 mb-6">
            The requested medical department does not exist or has been moved.
          </p>
          <Link
            to="/departments"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1f3351] dark:bg-teal-500 hover:bg-[#15243b] dark:hover:bg-teal-400 text-white text-xs font-semibold transition-colors"
          >
            ← Back to Departments
          </Link>
        </div>
      </div>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
    <section className="atmos-page relative pt-24 lg:pt-32 pb-20 bg-[#fbfaf5] dark:bg-transparent overflow-hidden tracking-[0.015em] min-h-screen transition-colors duration-300">
      <div className="relative z-10 w-full max-w-[1340px] mx-auto px-4 sm:px-14 lg:px-20">
        {/* Navigation Breadcrumb / Back Link */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mb-6 flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold"
        >
          <Link
            to="/departments"
            className="inline-flex items-center gap-1.5 text-[#1f3351] hover:text-[#0f172a] dark:text-white dark:hover:text-slate-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Departments</span>
          </Link>
          <span className="text-[#94a3b8]">&bull;</span>
          <Link
            to="/faculty"
            className="text-black hover:text-[#D9581A] dark:text-slate-200 dark:hover:text-white"
          >
            Faculty Directory
          </Link>
        </motion.div>

        {/* Header: title and description on the left, department photo on the right (same height). */}
        <div className="mb-10 grid items-stretch gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-12">
        <motion.div
          className="flex flex-col justify-center"
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}
        >
          <motion.div variants={HEADER_ITEM} className="flex flex-wrap items-center gap-2 mb-2">
            <span className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-[0.08em] text-white bg-linear-to-r from-[#F47B20] to-[#D9581A] shadow-[0_6px_16px_rgba(244,123,32,0.35)]">
              {department.category}
            </span>
            <span className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-white dark:bg-white/10 text-black dark:text-slate-100 border border-[#F47B20]/30 shadow-xs">
              {totalFacultyCount} {totalFacultyCount === 1 ? "Faculty Member" : "Faculty Members"}
            </span>
          </motion.div>
          <motion.h1 variants={HEADER_ITEM} className="font-['Manrope',sans-serif] text-4xl sm:text-5xl lg:text-[58px] font-extrabold leading-[1.1] tracking-tight text-[#0b1f45] dark:text-white">
            Department of{" "}
            <span className="bg-linear-to-r from-[#F47B20] via-[#D9581A] to-[#1D4ED8] bg-clip-text text-transparent dark:from-[#FDBA74] dark:to-[#93C5FD]">
              {department.name}
            </span>
          </motion.h1>
          <motion.span
            aria-hidden="true"
            variants={{ hidden: { scaleX: 0, opacity: 0 }, show: { scaleX: 1, opacity: 1, transition: { duration: 0.9, ease: EASE } } }}
            className="mt-4 block h-1.5 w-24 origin-left rounded-full bg-linear-to-r from-[#F47B20] to-[#1D4ED8]"
          />
          <motion.p variants={HEADER_ITEM} className="text-lg sm:text-xl font-medium leading-relaxed text-black dark:text-slate-100 mt-4 max-w-3xl">
            {department.description}
          </motion.p>
        </motion.div>
        {department.bgImage && (
          <motion.div
            className="group relative"
            initial={{ opacity: 0, x: 60, rotate: 3 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: EASE }}
          >
            <motion.span
              aria-hidden="true"
              className="absolute -inset-2 -z-0 rounded-[32px] bg-linear-to-br from-[#F47B20] via-[#F59E0B] to-[#1D4ED8] opacity-90"
              animate={{ rotate: [2, 3.5, 2] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="relative h-[240px] overflow-hidden rounded-[28px] border-4 border-white shadow-[0_24px_60px_rgba(19,42,82,0.22)] sm:h-[320px] lg:h-full lg:min-h-[340px] dark:border-white/10">
              {department.id === "anatomy" ? (
                <AnatomyIllustration />
              ) : (
                <DeptHeroSlideshow departmentId={department.id} departmentName={department.name} mainImage={department.bgImage} />
              )}
              {/* Light sweep across the photo on hover */}
              <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/40 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[120%] group-hover:opacity-100" />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0b172a]/55 via-transparent to-transparent" />
              <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.08em] text-[#0b1f45] shadow-md backdrop-blur sm:text-sm">
                {department.name}
              </span>
            </div>
          </motion.div>
        )}
        </div>

        {/* View Switcher Tabs if detailed info is available */}
        {details && details.sections.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: EASE }}
            className="flex items-center gap-2 sm:gap-3 mb-10 flex-wrap"
          >
            <button
              onClick={() => setActiveTab("overview")}
              className={`relative overflow-hidden px-6 py-3 rounded-full text-sm sm:text-base font-bold transition-all duration-200 cursor-pointer ${
                activeTab === "overview"
                  ? "text-white shadow-[0_8px_20px_rgba(244,123,32,0.35)]"
                  : "bg-white dark:bg-white/5 text-[#1f3351] dark:text-slate-200 hover:bg-[#f8fafc] dark:hover:text-white dark:hover:border-white/30 border border-[#cbd5e1] dark:border-white/15"
              }`}
            >
              <span className="relative z-10">Overview &amp; Facilities</span>
              {activeTab === "overview" && <TabGlow />}
            </button>
            <button
              onClick={() => setActiveTab("faculty")}
              className={`relative overflow-hidden px-6 py-3 rounded-full text-sm sm:text-base font-bold transition-all duration-200 cursor-pointer ${
                activeTab === "faculty"
                  ? "text-white shadow-[0_8px_20px_rgba(244,123,32,0.35)]"
                  : "bg-white dark:bg-white/5 text-[#1f3351] dark:text-slate-200 hover:bg-[#f8fafc] dark:hover:text-white dark:hover:border-white/30 border border-[#cbd5e1] dark:border-white/15"
              }`}
            >
              <span className="relative z-10">Departmental Faculty ({totalFacultyCount})</span>
              {activeTab === "faculty" && <TabGlow />}
            </button>
          </motion.div>
        )}

        {/* DETAILS VIEW (Overview, Labs, Facilities & Embedded Faculty) */}
        <AnimatePresence mode="wait">
        {details && details.sections.length > 0 && activeTab === "overview" ? (
          <motion.div
            key="overview"
            className="space-y-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {/* Dynamic Custom Content Sections */}
            {sectionGroups.map((group, gIdx) => {
              if (group.type === "full") {
                return <Reveal key={`full-${gIdx}`}>{renderContentBlock(group.section, `full-${gIdx}`)}</Reveal>;
              }
              return (
                <div
                  key={`grid-${gIdx}`}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
                >
                  {group.sections.map((sec, sIdx) => (
                    <Reveal key={`half-${gIdx}-${sIdx}`} delay={sIdx * 0.15} className="h-full">
                      {renderContentBlock(sec, `half-${gIdx}-${sIdx}`)}
                    </Reveal>
                  ))}
                </div>
              );
            })}

            {/* Departmental Faculty Hierarchy Section */}
            <Reveal>
            <div className="relative overflow-hidden rounded-[28px] border border-[#e6edf3] dark:border-white/10 bg-white dark:bg-white/[0.04] dark:backdrop-blur-xl p-6 sm:p-9 shadow-[0_14px_40px_rgba(19,42,82,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-linear-to-r before:from-[#F47B20] before:via-[#F59E0B] before:to-[#1D4ED8] before:content-[''] space-y-6">
              <div className="border-b border-[#e4ecf2] pb-5 dark:border-white/10">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[#F47B20] to-[#D9581A] text-white shadow-[0_8px_18px_rgba(244,123,32,0.35)]">
                    <Users className="h-5 w-5" />
                  </span>
                  <h3 className="font-['Manrope',sans-serif] text-2xl sm:text-[30px] lg:text-[34px] font-extrabold leading-tight tracking-tight">
                    <span className="bg-linear-to-r from-[#0d2346] via-[#1D4ED8] to-[#D9581A] bg-clip-text text-transparent dark:from-white dark:via-[#93C5FD] dark:to-[#FDBA74]">
                      Departmental Faculty &amp; Staff
                    </span>
                  </h3>
                </div>
                <p className="text-base sm:text-lg font-medium text-black dark:text-slate-100 mt-3">
                  Full fledged medical and academic faculty adhering strictly to National Medical Commission (NMC) staffing regulations.
                </p>
              </div>

              {/* 1. HOD PROFILE WITH IMAGE */}
              {hod && (
                <div>
                  <h4 className="mb-4 inline-flex rounded-full bg-linear-to-r from-[#132a52] to-[#1D4ED8] px-4 py-1.5 text-xs sm:text-sm font-extrabold uppercase tracking-[0.1em] text-white shadow-[0_6px_16px_rgba(29,78,216,0.25)]">
                    Head of Department
                  </h4>
                  <HodProfileCard
                    hod={hod}
                    departmentName={department.name}
                    category={department.category}
                  />
                </div>
              )}

              {/* 2. FACULTY ROWS (LIKE STUDENT LIST, NO PHOTOS) */}
              <div>
                <h4 className="mb-4 inline-flex rounded-full bg-linear-to-r from-[#132a52] to-[#1D4ED8] px-4 py-1.5 text-xs sm:text-sm font-extrabold uppercase tracking-[0.1em] text-white shadow-[0_6px_16px_rgba(29,78,216,0.25)]">
                  All Department Faculty ({allFaculty.length})
                </h4>
                <div className="overflow-hidden rounded-xl border border-[#e4ecf2] dark:border-white/10">
                  <FacultyRosterTable
                    members={allFaculty}
                    highlightHodId={hod?.id}
                  />
                </div>
              </div>
            </div>
            </Reveal>
          </motion.div>
        ) : (
          /* PURE FACULTY DIRECTORY VIEW FOR DEPARTMENT */
          <motion.div
            key="faculty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="relative overflow-hidden rounded-[28px] border border-[#e6edf3] dark:border-white/10 bg-white dark:bg-white/[0.04] dark:backdrop-blur-xl p-6 sm:p-9 shadow-[0_14px_40px_rgba(19,42,82,0.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-linear-to-r before:from-[#F47B20] before:via-[#F59E0B] before:to-[#1D4ED8] before:content-[''] space-y-8">
            {/* 1. HOD Profile with Image */}
            {hod && (
              <div>
                <h3 className="mb-4 inline-flex rounded-full bg-linear-to-r from-[#132a52] to-[#1D4ED8] px-4 py-1.5 text-xs sm:text-sm font-extrabold uppercase tracking-[0.1em] text-white shadow-[0_6px_16px_rgba(29,78,216,0.25)]">
                  Department Leadership
                </h3>
                <HodProfileCard
                  hod={hod}
                  departmentName={department.name}
                  category={department.category}
                />
              </div>
            )}

            {/* 2. Faculty Data Rows (By Tier or Complete List) */}
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#e4ecf2] pb-3 dark:border-white/10">
                <h3 className="font-['Manrope',sans-serif] text-2xl sm:text-[30px] font-extrabold tracking-tight bg-linear-to-r from-[#0d2346] via-[#1D4ED8] to-[#D9581A] bg-clip-text text-transparent dark:from-white dark:to-[#FDBA74]">
                  Faculty Members
                </h3>
                <span className="text-sm font-bold text-black dark:text-slate-200">
                  {allFaculty.length} Total Members
                </span>
              </div>

              <div className="overflow-hidden rounded-xl border border-[#e4ecf2] dark:border-white/10">
                <FacultyRosterTable
                  members={allFaculty}
                  highlightHodId={hod?.id}
                />
              </div>
            </div>
          </motion.div>
        )}
        </AnimatePresence>

        <Reveal>
          <NmcDeclarationDocs departmentId={department.id} departmentName={department.name} />
        </Reveal>
      </div>
    </section>
    </MotionConfig>
  );
};

export default DepartmentFacultyPage;
