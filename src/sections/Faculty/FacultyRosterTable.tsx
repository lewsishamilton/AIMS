import React from "react";
import { Crown } from "lucide-react";
import type { FacultyMember } from "../../data/facultyData";
import { formatFacultyName } from "./FacultyCardProp";

interface FacultyRosterTableProps {
  members: FacultyMember[];
  searchQuery?: string;
  className?: string;
  highlightHodId?: string;
}

export const FacultyRosterTable: React.FC<FacultyRosterTableProps> = ({
  members,
  searchQuery = "",
  className = "",
  highlightHodId,
}) => {
  if (members.length === 0) {
    return (
      <div className="p-8 text-center text-base font-medium text-black dark:text-slate-200">
        No faculty members matching &ldquo;<span className="font-bold">{searchQuery}</span>&rdquo; in this department.
      </div>
    );
  }

  return (
    <div className={`w-full overflow-x-auto ${className}`}>
      <table className="w-full text-left">
        <thead>
          <tr className="bg-linear-to-r from-[#0b1f45] via-[#132a52] to-[#1E3A8A] text-xs font-extrabold uppercase tracking-[0.1em] text-white sm:text-sm">
            <th scope="col" className="w-16 px-4 py-4 text-center sm:w-20 sm:px-6">
              Sl. No.
            </th>
            <th scope="col" className="px-4 py-4 sm:px-6">
              Faculty Name
            </th>
            <th scope="col" className="px-4 py-4 sm:px-6">
              Designation
            </th>
            <th scope="col" className="w-36 px-4 py-4 text-right sm:w-44 sm:px-6">
              Reg / Ref Code
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-black/[0.06] dark:divide-white/5">
          {members.map((faculty, index) => {
            const displayName = formatFacultyName(faculty.name);
            const isHod = faculty.id === highlightHodId || faculty.rank === 1;

            return (
              <tr
                key={faculty.id}
                className={`group transition-colors duration-150 hover:bg-[#FFF7ED] dark:hover:bg-white/[0.04] ${
                  isHod ? "bg-linear-to-r from-[#FFFBEB] to-transparent dark:from-white/[0.04]" : index % 2 === 1 ? "bg-[#FAF9F5]/70 dark:bg-white/[0.015]" : ""
                }`}
              >
                <td className="whitespace-nowrap px-4 py-4 text-center sm:px-6">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/[0.05] font-['Manrope',sans-serif] text-sm font-extrabold tabular-nums text-black transition-colors group-hover:bg-linear-to-br group-hover:from-[#F97316] group-hover:to-[#EA580C] group-hover:text-white dark:bg-white/10 dark:text-white">
                    {index + 1}
                  </span>
                </td>

                <td className="px-4 py-4 font-['Manrope',sans-serif] text-base font-extrabold tracking-wide text-[#0b1f45] sm:px-6 sm:text-[17px] dark:text-white">
                  <div className="flex flex-wrap items-center gap-2">
                    <span>{displayName}</span>
                    {isHod && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-linear-to-r from-[#B45309] via-[#D97706] to-[#F59E0B] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                        <Crown className="h-3 w-3" /> HOD
                      </span>
                    )}
                  </div>
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-sm font-bold text-[#C2410C] sm:px-6 sm:text-base dark:text-[#FDBA74]">
                  {faculty.designation}
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-right sm:px-6">
                  <span className="inline-flex items-center rounded-lg border border-[#0b1f45]/15 bg-white px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-black shadow-2xs transition-colors group-hover:border-[#F97316]/40 sm:text-sm dark:border-white/15 dark:bg-white/5 dark:text-white">
                    {faculty.regCode || `AIMS-${String(faculty.serialNumber || index + 1).padStart(3, "0")}`}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default FacultyRosterTable;
