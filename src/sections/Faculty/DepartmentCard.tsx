import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Department } from "../../data/facultyData";

interface DepartmentCardProps {
  department: Department;
}

const CATEGORY_TONE: Record<string, string> = {
  // Jewel tones: amethyst, sapphire and emerald, each finished with a gold edge.
  "Pre-Clinical": "from-[#3B0764] via-[#7E22CE] to-[#C084FC] shadow-[0_6px_18px_rgba(126,34,206,0.45)]",
  "Para-Clinical": "from-[#0B1F5C] via-[#1E40AF] to-[#60A5FA] shadow-[0_6px_18px_rgba(30,64,175,0.45)]",
  Clinical: "from-[#022C22] via-[#047857] to-[#34D399] shadow-[0_6px_18px_rgba(4,120,87,0.45)]",
};

/** Department tile: photo with a slow zoom, gradient category pill, large name and an "Explore" call to action. */
export const DepartmentCard: React.FC<DepartmentCardProps> = ({ department }) => {
  const tone = CATEGORY_TONE[department.category] ?? CATEGORY_TONE["Pre-Clinical"];
  return (
    <Link
      to={`/departments/${department.id}`}
      className="group relative block h-[300px] cursor-pointer overflow-hidden rounded-[28px] border border-[#D4AF37]/50 shadow-[0_14px_40px_rgba(11,31,69,0.18)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#F5D78E] hover:shadow-[0_26px_60px_rgba(11,31,69,0.3),0_0_0_1px_rgba(245,215,142,0.6),0_0_36px_rgba(212,175,55,0.35)] sm:h-[330px] dark:border-white/15 dark:shadow-[0_15px_35px_rgba(0,0,0,0.4)]"
    >
      {/* Background image */}
      <img
        src={department.bgImage}
        alt={department.name}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
      />

      {/* Midnight overlay, deepening on hover */}
      <div className="absolute inset-0 bg-linear-to-t from-[#050b1f] via-[#0b1f45]/75 to-[#0b1f45]/5 transition-colors duration-500 group-hover:via-[#0b1f45]/85" />

      {/* Metallic gold edge along the top */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#8C6A1C] via-[#F5D78E] to-[#8C6A1C]" />

      {/* Fine gold inner frame that brightens on hover */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-2.5 rounded-[22px] border border-[#F5D78E]/20 transition-colors duration-500 group-hover:border-[#F5D78E]/55" />

      {/* Light sweep on hover */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/30 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[130%] group-hover:opacity-100" />

      {/* Top badges */}
      <div className="absolute left-4 right-4 top-5 z-10 flex items-center gap-2">
        <span className={`relative overflow-hidden rounded-full bg-linear-to-r px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-white ring-1 ring-[#F5D78E]/70 sm:text-[13px] ${tone}`}>
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-white/20" />
          <span className="relative">{department.category}</span>
        </span>
      </div>

      {/* Bottom content */}
      <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-6">
        <h3 className="font-['Manrope',sans-serif] text-[26px] font-extrabold leading-tight tracking-tight text-white drop-shadow sm:text-[30px]">
          {department.name}
        </h3>
        <span aria-hidden="true" className="mt-2 block h-1 w-12 rounded-full bg-linear-to-r from-[#8C6A1C] via-[#F5D78E] to-[#D4AF37] transition-all duration-500 group-hover:w-24" />
        <p className="mt-2.5 line-clamp-2 text-[15px] font-medium leading-snug text-white sm:text-base">
          {department.description}
        </p>
        <span className="relative mt-4 inline-flex items-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-[#050b1f] via-[#0b1f45] to-[#1E3A8A] py-1.5 pl-4 pr-1.5 text-sm font-bold text-[#FDF3D1] shadow-[0_8px_22px_rgba(5,11,31,0.5)] ring-1 ring-[#F5D78E]/70 transition-all duration-300 group-hover:pr-2.5 group-hover:ring-[#F5D78E]">
          {/* Gold shimmer passing over the button on hover */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-[#F5D78E]/40 to-transparent transition-all duration-700 group-hover:left-[120%]" />
          <span className="relative">Explore department</span>
          <span className="flex h-6 w-6 items-center justify-center relative rounded-full bg-linear-to-br from-[#FDF3D1] via-[#F5D78E] to-[#B8860B] text-[#0b1f45] shadow-[0_2px_8px_rgba(212,175,55,0.5)] transition-transform duration-300 group-hover:translate-x-0.5">
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </span>
      </div>
    </Link>
  );
};

export default DepartmentCard;
