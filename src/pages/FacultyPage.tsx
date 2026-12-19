import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, MotionConfig } from "motion/react";
import { PremiumKeyframes } from "../components/MbbsShowcase";
import {
  Search,
  X,
  Users,
  Building2,
  GraduationCap,
  Download,
  Stethoscope,
  Microscope,
  BookOpen,
} from "lucide-react";
import {
  DEPARTMENTS,
  getFacultyByDepartment,
  getDepartmentHod,
  type DepartmentCategory,
} from "../data/facultyData";
import DepartmentFacultySection from "../sections/Faculty/DepartmentFacultySection";

const EASE = [0.22, 1, 0.36, 1] as const;

export const FacultyPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");

  const normalizedCat = categoryParam?.toLowerCase().replace(/[^a-z]/g, "");
  const selectedCategory: "All" | DepartmentCategory =
    normalizedCat === "preclinical"
      ? "Pre-Clinical"
      : normalizedCat === "paraclinical"
      ? "Para-Clinical"
      : normalizedCat === "clinical"
      ? "Clinical"
      : "All";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDeptFilter, setSelectedDeptFilter] = useState<string>("all");

  // Track expanded state for each department ID. All start closed until clicked.
  const [expandedDepts, setExpandedDepts] = useState<Record<string, boolean>>({});

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleCategorySelect = (cat: "All" | DepartmentCategory) => {
    if (cat === "All") {
      searchParams.delete("category");
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  const toggleDept = (id: string) => {
    setExpandedDepts((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandAll = () => {
    const allOpen: Record<string, boolean> = {};
    DEPARTMENTS.forEach((d) => {
      allOpen[d.id] = true;
    });
    setExpandedDepts(allOpen);
  };

  const collapseAll = () => {
    const allClosed: Record<string, boolean> = {};
    DEPARTMENTS.forEach((d) => {
      allClosed[d.id] = false;
    });
    setExpandedDepts(allClosed);
  };

  // Prepare full data for each department
  const fullDeptData = useMemo(() => {
    return DEPARTMENTS.map((dept) => {
      const members = getFacultyByDepartment(dept.id);
      const hod = getDepartmentHod(dept.id);
      return {
        department: dept,
        hod,
        members,
      };
    });
  }, []);

  // Filter departments & faculty based on category, search query, and department dropdown
  const filteredData = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return fullDeptData
      .filter(({ department }) => {
        if (selectedCategory !== "All" && department.category !== selectedCategory) {
          return false;
        }
        if (selectedDeptFilter !== "all" && department.id !== selectedDeptFilter) {
          return false;
        }
        return true;
      })
      .map(({ department, hod, members }) => {
        if (!q) {
          return {
            department,
            hod,
            members,
            filteredMembers: members,
            matches: true,
          };
        }

        const deptNameMatches = department.name.toLowerCase().includes(q);
        const hodMatches = hod && (
          hod.name.toLowerCase().includes(q) ||
          hod.designation.toLowerCase().includes(q)
        );

        const matchingMembers = members.filter(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.designation.toLowerCase().includes(q) ||
            m.roleBadge.toLowerCase().includes(q) ||
            (m.regCode && m.regCode.toLowerCase().includes(q))
        );

        const hasMatch = deptNameMatches || hodMatches || matchingMembers.length > 0;

        return {
          department,
          hod,
          members,
          filteredMembers: hasMatch && (deptNameMatches || hodMatches) ? members : matchingMembers,
          matches: hasMatch,
        };
      })
      .filter((item) => (q ? item.matches : true));
  }, [fullDeptData, selectedCategory, selectedDeptFilter, searchQuery]);

  // When searching, auto-expand matching departments
  useEffect(() => {
    if (searchQuery.trim()) {
      const openMatching: Record<string, boolean> = {};
      filteredData.forEach((item) => {
        openMatching[item.department.id] = true;
      });
      setExpandedDepts((prev) => ({ ...prev, ...openMatching }));
    }
  }, [searchQuery, filteredData]);

  // Total counts for summary stats
  const totalFacultyCount = useMemo(() => {
    return fullDeptData.reduce((acc, d) => acc + d.members.length, 0);
  }, [fullDeptData]);

  const preClinicalCount = useMemo(() => {
    return fullDeptData
      .filter((d) => d.department.category === "Pre-Clinical")
      .reduce((acc, d) => acc + d.members.length, 0);
  }, [fullDeptData]);

  const paraClinicalCount = useMemo(() => {
    return fullDeptData
      .filter((d) => d.department.category === "Para-Clinical")
      .reduce((acc, d) => acc + d.members.length, 0);
  }, [fullDeptData]);

  const clinicalCount = useMemo(() => {
    return fullDeptData
      .filter((d) => d.department.category === "Clinical")
      .reduce((acc, d) => acc + d.members.length, 0);
  }, [fullDeptData]);

  const totalFilteredFaculty = useMemo(() => {
    return filteredData.reduce((acc, d) => acc + d.filteredMembers.length, 0);
  }, [filteredData]);

  // PDF export of the faculty currently shown (respects category, department and search filters).
  // jsPDF is loaded only when someone downloads.
  const exportFacultyPDF = async () => {
    const [{ jsPDF }, { default: autoTable }] = await Promise.all([
      import("jspdf"),
      import("jspdf-autotable"),
    ]);
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(31, 51, 81);
    doc.text("Arundathi Institute of Medical Sciences", 40, 50);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(89, 109, 134);
    const total = filteredData.reduce((n, d) => n + d.filteredMembers.length, 0);
    doc.text(`Faculty Directory${selectedCategory === "All" ? "" : ` - ${selectedCategory}`} - ${total} faculty members`, 40, 68);

    autoTable(doc, {
      startY: 84,
      head: [["Sl. No.", "Faculty Name", "Designation", "Reg. Code"]],
      body: filteredData.flatMap(({ department, filteredMembers }) => [
        [
          {
            content: `${department.name} (${department.category}) - ${filteredMembers.length}`,
            colSpan: 4,
            styles: { fillColor: [241, 245, 249], textColor: [31, 51, 81], fontStyle: "bold" as const },
          },
        ],
        ...filteredMembers.map((f, idx) => [idx + 1, f.name, f.designation, f.regCode || "-"]),
      ]),
      styles: { fontSize: 8.5, cellPadding: 4 },
      headStyles: { fillColor: [31, 51, 81] },
      margin: { left: 40, right: 40 },
    });

    doc.save(selectedCategory === "All" ? "AIMS_Faculty_Directory_All.pdf" : `AIMS_Faculty_Directory_${selectedCategory}.pdf`);
  };

  const categories: ("All" | DepartmentCategory)[] = [
    "All",
    "Pre-Clinical",
    "Para-Clinical",
    "Clinical",
  ];

  const STAT_TILES = [
    { icon: Users, value: totalFacultyCount, label: "Total Faculty", tone: "from-[#0b1f45] to-[#2563EB]" },
    { icon: BookOpen, value: preClinicalCount, label: "Pre-Clinical Faculty", tone: "from-[#3B0764] to-[#A855F7]" },
    { icon: Microscope, value: paraClinicalCount, label: "Para-Clinical Faculty", tone: "from-[#0B1F5C] to-[#3B82F6]" },
    { icon: Stethoscope, value: clinicalCount, label: "Clinical Faculty", tone: "from-[#022C22] to-[#10B981]" },
  ];

  return (
    <MotionConfig reducedMotion="user">
    <PremiumKeyframes />
    <section className="atmos-page relative min-h-screen overflow-hidden bg-[#FAF9F5] pb-24 pt-24 tracking-[0.015em] transition-colors duration-300 lg:pt-32 dark:bg-transparent">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-[#F97316]/12 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
        <span className="absolute -right-32 top-[30%] h-[28rem] w-[28rem] rounded-full bg-[#2563EB]/10 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
        <span className="absolute bottom-20 left-1/3 h-80 w-80 rounded-full bg-[#7C3AED]/10 blur-3xl motion-safe:animate-[mbbs-blob_18s_ease-in-out_infinite]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1340px] px-4 sm:px-10 lg:px-16">
        {/* ─── Header ─── */}
        <motion.header
          className="mx-auto mb-12 max-w-4xl text-center"
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
        >
          {[
            <motion.span
              key="icon"
              className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-linear-to-br from-[#F59E0B] via-[#F97316] to-[#2563EB] text-white shadow-[0_18px_40px_rgba(249,115,22,0.4)]"
              animate={{ y: [0, -8, 0], rotate: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <GraduationCap className="h-10 w-10" />
            </motion.span>,
            <span key="pill" className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#F97316]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#EA580C] shadow-[0_0_24px_rgba(249,115,22,0.18)] sm:text-[13px] dark:text-[#FDBA74]">
              <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-[#F97316]" />
              Arundathi Institute of Medical Sciences
            </span>,
            <h1 key="h" className="mt-5 font-['Manrope',sans-serif] text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0b1f45] sm:text-5xl lg:text-[62px] dark:text-white">
              Faculty{" "}
              <span className="bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB] bg-size-[200%_auto] bg-clip-text text-transparent motion-safe:animate-[mbbs-flow_6s_ease-in-out_infinite]">
                Directory
              </span>
            </h1>,
            <span key="bar" aria-hidden="true" className="mx-auto mt-5 block h-1.5 w-28 rounded-full bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB]" />,
            <p key="p" className="mx-auto mt-6 max-w-3xl text-lg font-medium leading-relaxed text-black sm:text-xl lg:text-[22px] dark:text-slate-100">
              Distinguished medical educators, researchers, and clinical specialists leading {DEPARTMENTS.length} academic departments in accordance with National Medical Commission (NMC) standards.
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
        </motion.header>

        {/* ─── Stats ─── */}
        <div className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
          {STAT_TILES.map((t, i) => (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 + i * 0.1, ease: EASE }}
              className="group relative overflow-hidden rounded-3xl border border-black/[0.06] bg-white p-5 text-center shadow-[0_14px_36px_rgba(19,42,82,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(19,42,82,0.16)] sm:p-6 dark:border-white/10 dark:bg-white/[0.04]"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB]" />
              <span className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br text-white shadow-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${t.tone}`}>
                <t.icon className="h-6 w-6" />
              </span>
              <p className="mt-3 font-['Manrope',sans-serif] text-3xl font-extrabold text-black sm:text-4xl dark:text-white">{t.value}</p>
              <p className="mt-1 text-sm font-bold uppercase tracking-[0.06em] text-black sm:text-base dark:text-slate-200">{t.label}</p>
            </motion.div>
          ))}
        </div>

        {/* ─── Controls ─── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: EASE }}
          className="mb-10 rounded-[28px] bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB] p-[2px] shadow-[0_18px_44px_rgba(19,42,82,0.12)]"
        >
          <div className="flex flex-col gap-4 rounded-[26px] bg-white p-4 sm:p-6 dark:bg-[#0b1626]">
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#C2410C]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search faculty name, designation, department, or registration..."
                  className="w-full rounded-full border-2 border-black/10 bg-[#FAF9F5] py-3 pl-12 pr-10 text-base font-medium text-black placeholder:text-black/50 transition-all focus:border-[#F97316] focus:bg-white focus:outline-hidden dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-400"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-black/60 hover:bg-black/5 hover:text-black dark:text-slate-400 dark:hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <div className="w-full md:w-72">
                <select
                  value={selectedDeptFilter}
                  onChange={(e) => setSelectedDeptFilter(e.target.value)}
                  className="w-full rounded-full border-2 border-black/10 bg-[#FAF9F5] px-4 py-3 text-base font-bold text-black transition-all focus:border-[#F97316] focus:bg-white focus:outline-hidden dark:border-white/10 dark:bg-white/5 dark:text-slate-100"
                >
                  <option value="all">All Departments ({DEPARTMENTS.length})</option>
                  {DEPARTMENTS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.facultyCount})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] pt-4 dark:border-white/5">
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  const count =
                    cat === "All" ? totalFacultyCount : cat === "Pre-Clinical" ? preClinicalCount : cat === "Para-Clinical" ? paraClinicalCount : clinicalCount;
                  return (
                    <button
                      key={cat}
                      onClick={() => handleCategorySelect(cat)}
                      className={`relative cursor-pointer overflow-hidden rounded-full px-4 py-2 text-sm font-bold transition-colors sm:text-base ${
                        isActive ? "text-white" : "border border-black/10 bg-white text-black hover:text-[#C2410C] dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="faculty-cat-glow"
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full bg-linear-to-r from-[#F97316] to-[#EA580C] shadow-[0_8px_20px_rgba(249,115,22,0.35)]"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative z-10">
                        {cat} ({count})
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={expandAll}
                  className="cursor-pointer rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-bold text-black transition-colors hover:border-[#F97316]/50 hover:text-[#C2410C] dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
                >
                  Expand All
                </button>
                <button
                  type="button"
                  onClick={collapseAll}
                  className="cursor-pointer rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-bold text-black transition-colors hover:border-[#F97316]/50 hover:text-[#C2410C] dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
                >
                  Collapse All
                </button>
                <button
                  type="button"
                  onClick={exportFacultyPDF}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-linear-to-r from-[#0b1f45] to-[#1E3A8A] px-4 py-2 text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-0.5"
                >
                  <Download className="h-4 w-4" />
                  <span className="hidden sm:inline">Download PDF</span>
                  <span className="sm:hidden">PDF</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {searchQuery && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white px-5 py-3 text-base font-semibold text-black shadow-sm ring-1 ring-black/5 dark:bg-white/5 dark:text-white">
            <span>
              Found <strong className="text-[#C2410C] dark:text-[#FDBA74]">{totalFilteredFaculty}</strong> matching faculty across{" "}
              <strong className="text-[#C2410C] dark:text-[#FDBA74]">{filteredData.length}</strong> departments for &ldquo;<span className="italic">{searchQuery}</span>&rdquo;
            </span>
            <button onClick={() => setSearchQuery("")} className="cursor-pointer font-bold text-[#C2410C] underline hover:no-underline dark:text-[#FDBA74]">
              Clear Search
            </button>
          </div>
        )}

        {filteredData.length === 0 ? (
          <div className="rounded-[28px] border border-black/[0.06] bg-white p-16 text-center shadow-[0_16px_40px_rgba(19,42,82,0.08)] dark:border-white/10 dark:bg-white/[0.03]">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-[#F97316] to-[#EA580C] text-white shadow-md">
              <Building2 className="h-8 w-8" />
            </span>
            <h3 className="mt-5 font-['Manrope',sans-serif] text-2xl font-extrabold text-[#0b1f45] dark:text-white">No matching faculty found</h3>
            <p className="mt-2 text-base font-medium text-black dark:text-slate-300">Try adjusting your search query or selecting a different department category.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedDeptFilter("all");
                handleCategorySelect("All");
              }}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-linear-to-r from-[#F97316] to-[#EA580C] px-6 py-2.5 text-base font-bold text-white shadow-[0_8px_20px_rgba(249,115,22,0.35)] transition-transform hover:-translate-y-0.5"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredData.map(({ department, hod, filteredMembers }) => (
              <DepartmentFacultySection
                key={department.id}
                department={department}
                hod={hod}
                members={filteredMembers}
                isOpen={!!expandedDepts[department.id]}
                onToggle={() => toggleDept(department.id)}
                searchQuery={searchQuery}
                showDeptLink={true}
              />
            ))}
          </div>
        )}
      </div>
    </section>
    </MotionConfig>
  );
};

export default FacultyPage;
