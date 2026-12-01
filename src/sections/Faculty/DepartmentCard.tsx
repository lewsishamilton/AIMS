import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Users } from "lucide-react";
import type { Department } from "../../data/facultyData";

interface DepartmentCardProps {
  department: Department;
}

const CATEGORY_TONE: Record<string, string> = {
  "Pre-Clinical": "from-[#F47B20] to-[#D9581A]",
  "Para-Clinical": "from-[#1D4ED8] to-[#3B82F6]",
  Clinical: "from-[#047857] to-[#10B981]",
};

/** Department tile: photo with a slow zoom, gradient category pill, large name and an "Explore" call to action. */
export const DepartmentCard: React.FC<DepartmentCardProps> = ({ department }) => {
  const tone = CATEGORY_TONE[department.category] ?? CATEGORY_TONE["Pre-Clinical"];
  return (
    <Link
      to={`/departments/${department.id}`}
      className="group relative block h-[300px] cursor-pointer overflow-hidden rounded-[28px] border border-white/60 shadow-[0_14px_40px_rgba(19,42,82,0.14)] ring-1 ring-black/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_26px_60px_rgba(19,42,82,0.28)] sm:h-[330px] dark:border-white/15 dark:shadow-[0_15px_35px_rgba(0,0,0,0.4)]"
    >
      {/* Background image */}
      <img
        src={department.bgImage}
        alt={department.name}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
      />

      {/* Navy overlay, deepening on hover */}
      <div className="absolute inset-0 bg-linear-to-t from-[#081530] via-[#0d2346]/70 to-[#0d2346]/5 transition-opacity duration-500 group-hover:from-[#081530] group-hover:via-[#0d2346]/80" />

      {/* Orange-to-blue edge along the top */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#F47B20] via-[#F59E0B] to-[#1D4ED8]" />

      {/* Light sweep on hover */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/30 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[130%] group-hover:opacity-100" />

      {/* Top badges */}
      <div className="absolute left-4 right-4 top-5 z-10 flex items-center justify-between gap-2">
        <span className={`rounded-full bg-linear-to-r px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.08em] text-white shadow-md sm:text-[13px] ${tone}`}>
          {department.category}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-[#0b1f45] shadow-md backdrop-blur sm:text-[13px]">
          <Users className="h-3.5 w-3.5" />
          {department.facultyCount} Faculty
        </span>
      </div>

      {/* Bottom content */}
      <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-6">
        <h3 className="font-['Manrope',sans-serif] text-[26px] font-extrabold leading-tight tracking-tight text-white drop-shadow sm:text-[30px]">
          {department.name}
        </h3>
        <span aria-hidden="true" className="mt-2 block h-1 w-12 rounded-full bg-linear-to-r from-[#F47B20] to-[#FDBA74] transition-all duration-500 group-hover:w-24" />
        <p className="mt-2.5 line-clamp-2 text-[15px] font-medium leading-snug text-white sm:text-base">
          {department.description}
        </p>
        <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-[#F47B20] to-[#D9581A] py-1.5 pl-4 pr-1.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(244,123,32,0.4)] transition-all duration-300 group-hover:pr-2.5">
          Explore department
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#D9581A] transition-transform duration-300 group-hover:translate-x-0.5">
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </span>
      </div>
    </Link>
  );
};

export default DepartmentCard;
