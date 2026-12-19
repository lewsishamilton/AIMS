import React, { useState } from "react";
import { Award, UserCheck, ShieldCheck, BookOpen, Crown } from "lucide-react";
import type { FacultyMember } from "../../data/facultyData";
import { formatFacultyName } from "./FacultyCardProp";

interface HodProfileCardProps {
  hod: FacultyMember;
  departmentName?: string;
  category?: string;
  className?: string;
}

export const HodProfileCard: React.FC<HodProfileCardProps> = ({
  hod,
  departmentName,
  category,
  className = "",
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const displayName = formatFacultyName(hod.name);
  const deptTitle = departmentName || hod.departmentName;
  const deptCategory = category || hod.category;
  const hasPhoto = Boolean(hod.photoUrl && !imgFailed);

  // Initials for the fallback portrait
  const getInitials = (fullName: string) => {
    const clean = fullName
      .replace(/^dr\.\s*/i, "")
      .replace(/^dr\s+/i, "")
      .replace(/[^a-zA-Z\s]/g, "")
      .trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "HOD";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <div
      className={`group relative overflow-hidden rounded-[28px] border border-black/[0.06] bg-linear-to-br from-white via-[#FFFBF5] to-[#EFF6FF] p-6 shadow-[0_16px_40px_rgba(19,42,82,0.10)] transition-all duration-500 hover:shadow-[0_24px_56px_rgba(19,42,82,0.16)] sm:p-8 dark:border-white/10 dark:from-white/[0.05] dark:via-white/[0.03] dark:to-transparent ${className}`}
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#F5D78E] via-[#F97316] to-[#2563EB]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#F97316]/10 blur-3xl" />

      <div className="relative z-10 flex flex-col gap-7 sm:flex-row sm:items-start sm:gap-9 md:gap-11">
        {/* Portrait in a gold-to-blue gradient frame */}
        <div className="relative shrink-0 self-center sm:self-start">
          <div className="rounded-[26px] bg-linear-to-br from-[#F5D78E] via-[#F97316] to-[#2563EB] p-[4px] shadow-[0_18px_40px_rgba(19,42,82,0.22)]">
            <div className="relative h-64 w-52 overflow-hidden rounded-[22px] bg-slate-200 sm:h-72 sm:w-60 md:h-80 md:w-64 dark:bg-slate-800">
              {hasPhoto ? (
                <img
                  src={hod.photoUrl}
                  alt={displayName}
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-linear-to-br from-[#0b1f45] via-[#132a52] to-[#1E3A8A] text-white">
                  <span className="font-['Manrope',sans-serif] text-5xl font-extrabold tracking-wider text-white">{getInitials(hod.name)}</span>
                  <span className="mt-2 text-xs font-bold uppercase tracking-wider text-white/90">Head of Department</span>
                </div>
              )}
            </div>
          </div>
          <div className="absolute -bottom-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-linear-to-r from-[#B45309] via-[#D97706] to-[#F59E0B] px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-white shadow-lg ring-2 ring-white dark:ring-[#0b1626]">
            <Crown className="h-3.5 w-3.5" /> HOD
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-1 flex-col justify-between self-stretch text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span className="relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-linear-to-r from-[#C2410C] to-[#F97316] px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.08em] text-white shadow-md sm:text-[13px]">
              <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-white/20" />
              <Award className="relative h-3.5 w-3.5" />
              <span className="relative">Head of the Department</span>
            </span>
            {deptCategory && (
              <span className="rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-bold text-black shadow-2xs sm:text-[13px] dark:border-white/15 dark:bg-white/5 dark:text-slate-200">
                {deptCategory}
              </span>
            )}
          </div>

          <div className="my-auto py-5">
            <h3 className="font-['Manrope',sans-serif] text-3xl font-extrabold leading-tight tracking-tight sm:text-[34px] lg:text-[38px]">
              <span className="bg-linear-to-r from-[#0d2346] via-[#1D4ED8] to-[#D9581A] bg-clip-text text-transparent dark:from-white dark:via-[#93C5FD] dark:to-[#FDBA74]">{displayName}</span>
            </h3>
            <p className="mt-2 text-lg font-extrabold text-[#C2410C] sm:text-xl dark:text-[#FDBA74]">{hod.designation}</p>
            <p className="mt-1 text-base font-semibold text-black sm:text-lg dark:text-slate-200">
              Department of {deptTitle} &bull; Arundathi Institute of Medical Sciences
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 border-t border-black/[0.08] pt-5 sm:justify-start dark:border-white/10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-1.5 font-mono text-xs font-bold text-black shadow-2xs sm:text-sm dark:border-white/15 dark:bg-white/5 dark:text-white">
              <ShieldCheck className="h-4 w-4 text-[#10B981]" />
              {hod.regCode ? `Reg: ${hod.regCode}` : `Ref: AIMS-${String(hod.serialNumber || 1).padStart(3, "0")}`}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-bold text-black shadow-2xs sm:text-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
              <UserCheck className="h-4 w-4 text-[#2563EB]" />
              NMC Recognized Faculty
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-bold text-black shadow-2xs sm:text-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
              <BookOpen className="h-4 w-4 text-[#F97316]" />
              Academic &amp; Clinical Lead
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HodProfileCard;
