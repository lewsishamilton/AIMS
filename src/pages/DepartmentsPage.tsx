import React, { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import DepartmentCard from "../sections/Faculty/DepartmentCard";
import { HeadingBar, HeadingPill } from "../components/HomeHeading";

const EASE = [0.22, 1, 0.36, 1] as const;
import {
  DEPARTMENTS,
  getCategoryCounts,
  type DepartmentCategory,
} from "../data/facultyData";

const ITEM = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: EASE } },
};

export const DepartmentsPage: React.FC = () => {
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

  // Scroll to top when category or page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [categoryParam]);

  const handleCategorySelect = (cat: "All" | DepartmentCategory) => {
    if (cat === "All") {
      searchParams.delete("category");
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  const categoryCounts = getCategoryCounts();

  const filteredDepartments =
    selectedCategory === "All"
      ? DEPARTMENTS
      : DEPARTMENTS.filter((dept) => dept.category === selectedCategory);

  const categories: ("All" | DepartmentCategory)[] = [
    "All",
    "Pre-Clinical",
    "Para-Clinical",
    "Clinical",
  ];

  return (
    <MotionConfig reducedMotion="user">
    <section className="atmos-page relative pt-24 lg:pt-32 pb-20 bg-[#fbfaf5] dark:bg-transparent overflow-hidden tracking-[0.015em] min-h-screen transition-colors duration-300">
      <div className="relative z-10 w-full max-w-[1340px] mx-auto px-4 sm:px-14 lg:px-20">
        {/* Main Heading & Subtitle */}
        <motion.div
          className="text-center max-w-4xl mx-auto mb-10 lg:mb-14"
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div variants={ITEM}>
            <HeadingPill>Explore AIMS</HeadingPill>
          </motion.div>
          <motion.h1
            variants={ITEM}
            className="mt-5 font-['Manrope',sans-serif] text-4xl sm:text-5xl lg:text-[60px] font-extrabold leading-[1.08] tracking-tight text-[#0b1f45] dark:text-white"
          >
            Academic{" "}
            <span className="bg-linear-to-r from-[#F97316] via-[#FB923C] to-[#2563EB] bg-clip-text text-transparent">Departments</span>
          </motion.h1>
          <motion.div variants={ITEM}>
            <HeadingBar />
          </motion.div>
          <motion.p variants={ITEM} className="text-lg sm:text-xl lg:text-[22px] font-medium leading-relaxed text-black dark:text-slate-100 mt-5">
            Explore the specialized academic departments across Pre-Clinical, Para-Clinical, and Clinical disciplines at Arundathi Institute of Medical Sciences.
          </motion.p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: EASE }}
          className="flex items-center justify-center gap-2 sm:gap-3 mb-12 flex-wrap"
        >
          {categories.map((cat) => {
            const count = categoryCounts[cat];
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => handleCategorySelect(cat)}
                className={`relative overflow-hidden px-6 py-3 rounded-full text-sm sm:text-base font-bold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "text-white shadow-[0_8px_20px_rgba(244,123,32,0.35)]"
                    : "bg-white dark:bg-white/5 text-black dark:text-slate-100 hover:text-[#D9581A] hover:border-[#F47B20]/50 dark:hover:text-[#FDBA74] border border-[#dce8ee] dark:border-white/15 shadow-xs"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="dept-cat-glow"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-linear-to-r from-[#F47B20] to-[#D9581A]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">
                  {cat} <span className={isActive ? "opacity-90" : "text-[#D9581A] dark:text-[#FDBA74]"}>({count})</span>
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Departments Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          <AnimatePresence mode="popLayout">
            {filteredDepartments.map((dept, i) => (
              <motion.div
                key={dept.id}
                layout
                initial={{ opacity: 0, y: 40, scale: 0.96, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.25 } }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: EASE }}
              >
                <DepartmentCard department={dept} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
    </MotionConfig>
  );
};

export default DepartmentsPage;
