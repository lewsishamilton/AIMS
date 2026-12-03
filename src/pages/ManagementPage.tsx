import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Phone, Copy, Check, Crown, Users, GraduationCap, Landmark } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import { Heading, PremiumKeyframes } from "../components/MbbsShowcase";
import {
  EXECUTIVE_MEMBERS,
  DEAN_AND_PRINCIPAL,
  type ManagementMember,
} from "../data/managementData";

const EASE = [0.22, 1, 0.36, 1] as const;

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 40, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.8, delay, ease: EASE },
});

// Helper to extract clean initials for avatar
const getInitials = (name: string) => {
  const clean = name
    .replace(/^dr\.\s*/i, "")
    .replace(/^mrs\.\s*/i, "")
    .replace(/^mr\.\s*/i, "")
    .replace(/[^a-zA-Z\s]/g, "")
    .trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "AM";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

// Seamless ID Card Component with bottom gradient for text readability
function MemberCard({
  member,
  isPresident = false,
  copiedNumber,
  onCopy,
}: {
  member: ManagementMember;
  isPresident?: boolean;
  copiedNumber: string | null;
  onCopy: (text: string) => void;
}) {
  const navigate = useNavigate();
  const hasProfile = !!member.profile;
  const [showProfileBtn, setShowProfileBtn] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasProfile || !showProfileBtn) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
        setShowProfileBtn(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [hasProfile, showProfileBtn]);

  const handleCardClick = () => {
    if (hasProfile) {
      setShowProfileBtn((prev) => !prev);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (hasProfile && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      setShowProfileBtn((prev) => !prev);
    }
  };

  return (
    <div
      ref={hasProfile ? cardRef : undefined}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      tabIndex={hasProfile ? 0 : undefined}
      role={hasProfile ? "button" : undefined}
      aria-label={hasProfile ? `${member.name}, ${member.role} - Click to reveal profile options` : undefined}
      aria-expanded={hasProfile ? showProfileBtn : undefined}
      className={`group relative overflow-hidden rounded-[26px] bg-[#0d2346] dark:bg-[#0b172c] border-4 ${isPresident ? "border-[#F5D78E]" : "border-white"} dark:border-white/15 shadow-[0_18px_44px_rgba(19,42,82,0.18)] hover:shadow-[0_30px_64px_rgba(19,42,82,0.30),0_0_0_3px_rgba(249,115,22,0.45)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-end ${
        hasProfile ? "cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/40" : ""
      } ${
        isPresident
          ? "max-w-xs sm:max-w-sm w-full mx-auto h-[400px] sm:h-[440px] ring-4 ring-[#D4AF37]/30 dark:ring-white/20"
          : "w-full h-[360px] sm:h-[390px]"
      }`}
    >
      {/* Photo or Initials Monogram Frame */}
      {member.photoUrl ? (
        <img loading="lazy" decoding="async"
          src={member.photoUrl}
          alt={member.name}
          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110 ${
            member.id === "dr-b-devanand" ? "object-center" : "object-top"
          }`}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-linear-to-br from-[#0b1f45] via-[#132a52] to-[#1E3A8A] dark:bg-[#0b172c] pb-16">
          <div className="w-24 h-24 rounded-full bg-linear-to-br from-[#F97316] to-[#2563EB] p-[3px] mb-3 shadow-[0_12px_30px_rgba(249,115,22,0.35)]">
            <div className="w-full h-full rounded-full bg-[#0b1f45] flex items-center justify-center text-white">
            <span className="font-['Manrope',sans-serif] text-3xl font-extrabold tracking-wider">
              {getInitials(member.name)}
            </span>
            </div>
          </div>
          <span className="text-xs font-bold tracking-widest text-white/80 uppercase">
            AIMS Leadership
          </span>
        </div>
      )}

      {/* Role badge top-left overlay */}
      <div
        className={`absolute top-3.5 left-3.5 z-10 transition-opacity duration-200 ${
          hasProfile ? (showProfileBtn ? "opacity-0 pointer-events-none" : "group-hover:opacity-0") : ""
        }`}
      >
        <span
          className={`relative inline-flex items-center gap-1.5 overflow-hidden px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.08em] text-white shadow-lg ring-1 ring-white/40 bg-linear-to-r ${
            isPresident
              ? "from-[#B45309] via-[#D97706] to-[#F59E0B]"
              : "from-[#C2410C] to-[#F97316]"
          }`}
        >
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-white/20" />
          {isPresident && <Crown className="relative w-3.5 h-3.5" />}
          <span className="relative">{member.role}</span>
        </span>
      </div>

      {/* Smooth photographic scrim gradient (zero harsh bar lines, continuous progressive fade) */}
      <div
        className={`absolute inset-x-0 bottom-0 h-44 sm:h-48 pointer-events-none z-[2] transition-opacity duration-200 ${
          hasProfile ? (showProfileBtn ? "opacity-0" : "group-hover:opacity-0") : ""
        }`}
        style={{
          background:
            "linear-gradient(to top, rgba(13, 35, 70, 0.96) 0%, rgba(13, 35, 70, 0.85) 20%, rgba(13, 35, 70, 0.6) 45%, rgba(13, 35, 70, 0.3) 70%, rgba(13, 35, 70, 0.08) 88%, rgba(13, 35, 70, 0) 100%)",
        }}
      />

      {/* Member Details over dark blue gradient */}
      <div
        className={`relative z-10 p-5 sm:p-6 text-white flex flex-col justify-end transition-opacity duration-200 ${
          hasProfile ? (showProfileBtn ? "opacity-0 pointer-events-none" : "group-hover:opacity-0") : ""
        }`}
      >
        <h3 className="font-['Manrope',sans-serif] text-xl sm:text-2xl font-extrabold text-white leading-snug drop-shadow-xs">
          {member.name}
        </h3>
        <span aria-hidden="true" className="mt-2 block h-1 w-12 rounded-full bg-linear-to-r from-[#F97316] to-[#FDBA74] transition-all duration-500 group-hover:w-20" />
        <p className="text-base font-semibold text-white mt-2 drop-shadow-xs">
          {member.role}
          {member.designationNote ? ` (${member.designationNote})` : ""}
        </p>

        {/* Contact action for members with phone numbers */}
        {member.contact && (
          <div className="mt-3.5 pt-3 border-t border-white/15">
            <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/20">
              <a
                href={`tel:${member.contact}`}
                className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white hover:text-white/90 transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-linear-to-br from-[#F97316] to-[#EA580C] text-white flex items-center justify-center shrink-0 shadow-md">
                  <Phone className="w-3 h-3" />
                </div>
                <span>{member.contact}</span>
              </a>

              <button
                onClick={(e) => {
                e.stopPropagation();
                onCopy(member.contact!);
              }}
                title="Copy Contact Number"
                className="p-1 rounded-md text-white/80 hover:text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                {copiedNumber === member.contact ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Profile Centered Hover / Click Overlay (Exact FacultyCard Style) */}
      {hasProfile && (
        <>
          {/* Dark Blue Gradient Overlay */}
          <div
            className={`absolute inset-0 transition-opacity duration-200 z-[3] pointer-events-none backdrop-blur-[1px] ${
              showProfileBtn
                ? "opacity-100"
                : "opacity-0 group-hover:opacity-100"
            }`}
            style={{
              background:
                "linear-gradient(180deg, rgba(13, 35, 70, 0.90) 0%, rgba(8, 23, 46, 0.93) 50%, rgba(4, 12, 24, 0.96) 100%)",
            }}
          />

          {/* Centered Details: Bold Name, Designation, Department, View profile */}
          <div
            className={`absolute inset-0 z-[4] flex flex-col items-center justify-center px-5 py-6 text-center transition-opacity duration-200 ${
              showProfileBtn
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
            }`}
          >
            {/* Name in bold on center */}
            <h3 className="font-['Manrope',sans-serif] text-[20px] sm:text-[22px] font-extrabold text-white leading-tight">
              {member.name}
            </h3>

            {/* Below it: Designation */}
            <p className="mt-1.5 text-sm sm:text-base font-semibold text-[#FDBA74] leading-snug max-w-[90%]">
              {member.role}
            </p>

            {/* Below it: Department / Institution */}
            <p className="mt-2.5 text-sm sm:text-base font-semibold text-white leading-relaxed max-w-[92%] px-2">
              Arundathi Institute of Medical Sciences
            </p>

            {/* View profile button matching exact FacultyCard design */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/leadership/${member.id}`);
              }}
              className="mt-5 inline-flex items-center justify-center px-7 py-2.5 rounded-full bg-linear-to-r from-[#F97316] to-[#EA580C] shadow-[0_8px_20px_rgba(249,115,22,0.4)] hover:-translate-y-0.5 active:scale-95 text-white text-sm font-bold tracking-wide transition-transform duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/80"
            >
              View profile
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default function ManagementPage() {
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedNumber(text);
    setTimeout(() => setCopiedNumber(null), 2000);
  };

  // Hierarchy segmentation
  const president = EXECUTIVE_MEMBERS.find((m) => m.hierarchyTier === "President");
  const executiveProfiles = EXECUTIVE_MEMBERS.filter(
    (m) => m.hierarchyTier !== "President"
  );

  return (
    <MotionConfig reducedMotion="user">
    <PremiumKeyframes />
    <div className="atmos-page relative min-h-screen overflow-hidden bg-[#FAF9F5] dark:bg-transparent text-black dark:text-white tracking-[0.015em] transition-colors duration-300">
      {/* Drifting colour glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-[#F97316]/15 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
        <span className="absolute -right-32 top-[35%] h-[28rem] w-[28rem] rounded-full bg-[#2563EB]/12 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
        <span className="absolute bottom-20 left-1/3 h-80 w-80 rounded-full bg-[#F59E0B]/12 blur-3xl motion-safe:animate-[mbbs-blob_18s_ease-in-out_infinite]" />
      </div>

      {/* ─── Hero ─── */}
      <header className="relative px-4 pb-12 pt-32 text-center sm:px-6 sm:pt-40">
        <motion.div
          className="mx-auto max-w-4xl"
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
        >
          {[
            <motion.span
              key="icon"
              className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-linear-to-br from-[#F59E0B] via-[#F97316] to-[#2563EB] text-white shadow-[0_18px_40px_rgba(249,115,22,0.4)]"
              animate={{ y: [0, -8, 0], rotate: [0, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Landmark className="h-10 w-10" />
            </motion.span>,
            <span key="pill" className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#F97316]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#EA580C] shadow-[0_0_24px_rgba(249,115,22,0.18)] sm:text-[13px] dark:text-[#FDBA74]">
              <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-[#F97316]" />
              Leadership &amp; Governance
            </span>,
            <h1 key="h" className="mt-5 font-['Manrope',sans-serif] text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-[72px]">
              <span className="bg-linear-to-r from-[#0b1f45] via-[#F97316] to-[#2563EB] bg-size-[200%_auto] bg-clip-text text-transparent motion-safe:animate-[mbbs-flow_6s_ease-in-out_infinite] dark:from-white">
                Management
              </span>
            </h1>,
            <span key="bar" aria-hidden="true" className="mx-auto mt-5 block h-1.5 w-28 rounded-full bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB]" />,
            <p key="lead" className="mx-auto mt-6 max-w-3xl text-lg font-medium leading-relaxed text-black sm:text-xl lg:text-[22px] dark:text-slate-100">
              The executive committee and academic leadership who guide Arundathi Institute of Medical Sciences.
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

        <div className="relative mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-4 sm:gap-5">
          {[
            { icon: Users, value: EXECUTIVE_MEMBERS.length, label: "Executive Committee" },
            { icon: GraduationCap, value: DEAN_AND_PRINCIPAL.length, label: "Academic Leaders" },
          ].map((st, i) => (
            <motion.div
              key={st.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 + i * 0.1, ease: EASE }}
              className="group relative overflow-hidden rounded-3xl border border-black/[0.06] bg-white p-5 text-center shadow-[0_14px_36px_rgba(19,42,82,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(19,42,82,0.16)] dark:border-white/10 dark:bg-white/[0.04]"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB]" />
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-[#0b1f45] to-[#2563EB] text-white shadow-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                <st.icon className="h-6 w-6" />
              </span>
              <p className="mt-3 font-['Manrope',sans-serif] text-3xl font-extrabold text-black sm:text-4xl dark:text-white">{st.value}</p>
              <p className="mt-1 text-sm font-bold uppercase tracking-[0.08em] text-black sm:text-base dark:text-slate-200">{st.label}</p>
            </motion.div>
          ))}
        </div>
      </header>

      {/* ─── Main Content ─── */}
      <div className="relative w-full max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-12 pb-20 pt-8">
        {/* Executive Committee */}
        <section className="mb-24">
          <motion.div {...rise()} className="mb-12">
            <Heading pill="Executive Committee" title="Members Of The Executive Committee" />
          </motion.div>

          {president && (
            <motion.div {...rise()} className="mb-12 flex justify-center">
              <MemberCard member={president} isPresident={true} copiedNumber={copiedNumber} onCopy={handleCopy} />
            </motion.div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto gap-y-8 gap-x-5 sm:gap-x-7">
            {executiveProfiles.map((member, i) => (
              <motion.div key={member.id} {...rise((i % 3) * 0.12)}>
                <MemberCard member={member} copiedNumber={copiedNumber} onCopy={handleCopy} />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Dean & Principal */}
        <section>
          <motion.div {...rise()} className="mb-12">
            <Heading pill="Academic Leadership" title="Dean & Principal">
              Academic and institutional leadership driving medical excellence, patient care standards, and student education at AIMS.
            </Heading>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-6 sm:gap-x-8 max-w-2xl mx-auto">
            {DEAN_AND_PRINCIPAL.map((leader, i) => (
              <motion.div key={leader.id} {...rise(i * 0.12)}>
                <MemberCard member={leader} copiedNumber={copiedNumber} onCopy={handleCopy} />
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
    </MotionConfig>
  );
}
