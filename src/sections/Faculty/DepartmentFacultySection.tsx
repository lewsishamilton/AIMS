import React from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Building2, Users, ArrowUpRight, Crown, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { Department, FacultyMember } from "../../data/facultyData";
import HodProfileCard from "./HodProfileCard";
import FacultyRosterTable from "./FacultyRosterTable";

const EASE = [0.22, 1, 0.36, 1] as const;

// Jewel tones per category, matching the Departments page cards.
const CATEGORY_TONE: Record<string, { tile: string; ring: string }> = {
  "Pre-Clinical": { tile: "from-[#3B0764] via-[#7E22CE] to-[#C084FC]", ring: "from-[#7E22CE] via-[#C4B5FD] to-[#F97316]" },
  "Para-Clinical": { tile: "from-[#0B1F5C] via-[#1E40AF] to-[#60A5FA]", ring: "from-[#2563EB] via-[#93C5FD] to-[#F97316]" },
  Clinical: { tile: "from-[#022C22] via-[#047857] to-[#34D399]", ring: "from-[#059669] via-[#6EE7B7] to-[#2563EB]" },
};

interface DepartmentFacultySectionProps {
  department: Department;
  hod?: FacultyMember;
  members: FacultyMember[];
  isOpen: boolean;
  onToggle: () => void;
  searchQuery?: string;
  showDeptLink?: boolean;
}

export const DepartmentFacultySection: React.FC<DepartmentFacultySectionProps> = ({
  department,
  hod,
  members,
  isOpen,
  onToggle,
  searchQuery = "",
  showDeptLink = true,
}) => {
  const tone = CATEGORY_TONE[department.category] ?? CATEGORY_TONE.Clinical;
  return (
    <motion.section
      id={department.id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className={`rounded-[28px] p-[2px] transition-all duration-500 ${
        isOpen ? `bg-linear-to-r bg-size-[220%_220%] motion-safe:animate-[mbbs-flow_7s_ease-in-out_infinite] ${tone.ring} shadow-[0_24px_56px_rgba(19,42,82,0.16)]` : "bg-black/[0.06] shadow-[0_12px_32px_rgba(19,42,82,0.07)] hover:shadow-[0_18px_44px_rgba(19,42,82,0.12)] dark:bg-white/10"
      }`}
    >
      <div className="overflow-hidden rounded-[26px] bg-white dark:bg-[#0b1626]">
        {/* Header / toggle */}
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className="group flex w-full items-center justify-between gap-4 p-5 text-left transition-colors duration-200 hover:bg-[#FFF7ED] sm:px-7 sm:py-6 dark:hover:bg-white/[0.03]"
        >
          <div className="flex items-center gap-4 sm:gap-5">
            <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${tone.tile}`}>
              <Building2 className="h-6 w-6" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-['Manrope',sans-serif] text-xl font-extrabold tracking-tight text-[#0b1f45] sm:text-2xl dark:text-white">
                  Department of {department.name}
                </h3>
                <span className={`rounded-full bg-linear-to-r px-3 py-0.5 text-xs font-extrabold uppercase tracking-[0.08em] text-white shadow-sm ${tone.tile}`}>
                  {department.category}
                </span>
              </div>
              <p className="mt-1 text-sm font-semibold text-black sm:text-base dark:text-slate-200">
                <span className="font-extrabold text-[#C2410C] dark:text-[#FDBA74]">{members.length}</span>{" "}
                {members.length === 1 ? "Faculty Member" : "Faculty Members"}
                {hod ? ` • Headed by ${hod.name}` : ""}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 pr-1 sm:pr-2">
            {showDeptLink && (
              <Link
                to={`/departments/${department.id}`}
                onClick={(e) => e.stopPropagation()}
                className="hidden items-center gap-1 rounded-full border border-[#0b1f45]/15 bg-white px-3.5 py-1.5 text-sm font-bold text-[#0b1f45] transition-colors hover:border-[#F97316]/50 hover:text-[#C2410C] sm:inline-flex dark:border-white/15 dark:bg-white/5 dark:text-white"
              >
                <span>Overview</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
            <span className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 ${isOpen ? "bg-linear-to-br from-[#F97316] to-[#EA580C] text-white shadow-md" : "bg-black/[0.05] text-black group-hover:bg-black/10 dark:bg-white/10 dark:text-white"}`}>
              <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
            </span>
          </div>
        </button>

        {/* Expandable content */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key={`content-${department.id}`}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="border-t border-black/[0.06] dark:border-white/10"
            >
              <div className="space-y-8 p-5 sm:p-7">
                {hod && (
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-linear-to-r from-[#B45309] to-[#F59E0B] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.1em] text-white shadow-sm sm:text-[13px]">
                        <Crown className="h-3.5 w-3.5" /> Department Leadership
                      </span>
                      {showDeptLink && (
                        <Link to={`/departments/${department.id}`} className="inline-flex items-center gap-1 text-sm font-bold text-[#C2410C] hover:underline sm:hidden dark:text-[#FDBA74]">
                          Overview <ArrowRight className="h-4 w-4" />
                        </Link>
                      )}
                    </div>
                    <HodProfileCard hod={hod} departmentName={department.name} category={department.category} />
                  </div>
                )}

                <div>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-linear-to-r from-[#0b1f45] to-[#1E3A8A] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.1em] text-white shadow-sm sm:text-[13px]">
                      <Users className="h-3.5 w-3.5" /> Departmental Faculty
                    </span>
                    <span className="text-sm font-bold text-black dark:text-slate-200">As per NMC Staffing Norms</span>
                  </div>
                  <div className="overflow-hidden rounded-2xl border border-black/[0.06] shadow-[0_10px_28px_rgba(19,42,82,0.07)] dark:border-white/10">
                    <FacultyRosterTable members={members} highlightHodId={hod?.id} searchQuery={searchQuery} />
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex flex-col gap-2 border-t border-black/[0.06] bg-linear-to-r from-[#FFF7ED] to-[#EFF6FF] p-4 text-sm text-black sm:flex-row sm:items-center sm:justify-between sm:px-7 dark:border-white/10 dark:from-white/[0.03] dark:to-white/[0.02] dark:text-slate-200">
                <span className="font-medium">
                  Department of <strong className="text-[#0b1f45] dark:text-white">{department.name}</strong> &bull; Recognized by{" "}
                  <strong className="text-[#0b1f45] dark:text-white">National Medical Commission (NMC)</strong>
                </span>
                {showDeptLink && (
                  <Link to={`/departments/${department.id}`} className="inline-flex items-center gap-1 font-bold text-[#C2410C] hover:underline dark:text-[#FDBA74]">
                    View Facilities, Labs &amp; Academic Curriculum <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
};

export default DepartmentFacultySection;
