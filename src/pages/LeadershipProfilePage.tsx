import { Navigate, useParams, Link } from "react-router-dom";
import { motion, MotionConfig } from "motion/react";
import { ArrowLeft, Award, Quote } from "lucide-react";
import { ALL_LEADERSHIP_MEMBERS } from "../data/managementData";
import { PremiumKeyframes } from "../components/MbbsShowcase";

const EASE = [0.22, 1, 0.36, 1] as const;

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 36, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.8, delay, ease: EASE },
});

export default function LeadershipProfilePage({ id }: { id?: string }) {
  const params = useParams();
  const member = ALL_LEADERSHIP_MEMBERS.find((m) => m.id === (id ?? params.id));
  if (!member?.profile) return <Navigate to="/management" replace />;
  const { profile } = member;
  const firstLetter = profile.message[0]?.charAt(0) ?? "";
  const firstRest = profile.message[0]?.slice(1) ?? "";

  return (
    <MotionConfig reducedMotion="user">
      <PremiumKeyframes />
      <div className="atmos-page relative min-h-screen overflow-hidden bg-[#FAF9F5] pb-24 pt-28 tracking-[0.015em] text-black transition-colors duration-300 lg:pt-36 dark:bg-transparent dark:text-white">
        {/* Drifting colour glows */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <span className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-[#F97316]/15 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
          <span className="absolute -right-32 top-[40%] h-[28rem] w-[28rem] rounded-full bg-[#2563EB]/12 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
          <span className="absolute bottom-10 left-1/3 h-80 w-80 rounded-full bg-[#F59E0B]/12 blur-3xl motion-safe:animate-[mbbs-blob_18s_ease-in-out_infinite]" />
        </div>

        <div className="relative mx-auto w-full max-w-[1360px] px-4 sm:px-8 lg:px-10">
          {/* ─── Header ─── */}
          <motion.div
            className="mb-12 flex flex-col items-center text-center sm:mb-16"
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          >
            {[
              <Link
                key="back"
                to="/management"
                className="mb-6 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-black shadow-sm ring-1 ring-black/5 transition-colors hover:text-[#C2410C] dark:bg-white/10 dark:text-white"
              >
                <ArrowLeft className="h-4 w-4" /> Management
              </Link>,
              <span key="pill" className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#F97316]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#EA580C] shadow-[0_0_24px_rgba(249,115,22,0.18)] sm:text-[13px] dark:text-[#FDBA74]">
                <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-[#F97316]" />
                AIMS Leadership
              </span>,
              <h1 key="h" className="mt-5 font-['Manrope',sans-serif] text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0b1f45] sm:text-5xl lg:text-[58px] dark:text-white">
                Leadership &amp;{" "}
                <span className="bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB] bg-size-[200%_auto] bg-clip-text text-transparent motion-safe:animate-[mbbs-flow_6s_ease-in-out_infinite]">
                  Governance
                </span>
              </h1>,
              <span key="bar" aria-hidden="true" className="mx-auto mt-5 block h-1.5 w-28 rounded-full bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB]" />,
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

          {/* ─── Profile ─── */}
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[380px_1fr] lg:gap-14 xl:grid-cols-[420px_1fr]">
            {/* Portrait */}
            <motion.div
              initial={{ opacity: 0, x: -50, rotate: -2 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: EASE }}
              className="relative mx-auto w-full max-w-md lg:sticky lg:top-28 lg:max-w-none"
            >
              <motion.span
                aria-hidden="true"
                className="absolute -inset-2.5 rounded-[36px] bg-linear-to-br from-[#F5D78E] via-[#F97316] to-[#2563EB]"
                animate={{ rotate: [-2, -3.5, -2] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="group relative overflow-hidden rounded-[30px] border-4 border-white bg-[#0d2346] shadow-[0_30px_70px_rgba(19,42,82,0.28)] dark:border-white/15">
                <img
                  src={member.photoUrl}
                  alt={`${profile.fullName} — ${member.role}, AIMS`}
                  className={`h-[440px] w-full object-cover sm:h-[500px] lg:h-[560px] xl:h-[600px] ${member.id === "dr-b-devanand" ? "object-center" : "object-top"} transition-transform duration-[1400ms] ease-out group-hover:scale-105`}
                />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#0b1f45] via-[#0b1f45]/80 to-transparent px-6 pb-6 pt-20">
                  <span className="relative inline-flex overflow-hidden rounded-full bg-linear-to-r from-[#B45309] via-[#D97706] to-[#F59E0B] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.1em] text-white shadow-md ring-1 ring-white/40 sm:text-[13px]">
                    <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-white/20" />
                    <span className="relative">{member.role}</span>
                  </span>
                  <h2 className="mt-3 font-['Manrope',sans-serif] text-2xl font-extrabold tracking-tight text-white sm:text-[28px]">
                    {profile.fullName}
                    {profile.qualifications && (
                      <span className="ml-2 align-middle text-sm font-bold tracking-wide text-white/90 sm:text-base">{profile.qualifications}</span>
                    )}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-white sm:text-base">Arundathi Institute of Medical Sciences</p>
                </div>
              </div>
              <motion.div
                aria-hidden="true"
                className="absolute -right-4 -top-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-[#F59E0B] to-[#EA580C] text-white shadow-[0_14px_32px_rgba(249,115,22,0.45)]"
                animate={{ y: [0, -6, 0], rotate: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Award className="h-8 w-8" />
              </motion.div>
            </motion.div>

            {/* Words */}
            <div className="flex w-full flex-col">
              <motion.div {...rise(0.1)}>
                <h2 className="font-['Manrope',sans-serif] text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-[44px]">
                  <span className="bg-linear-to-r from-[#0d2346] via-[#1D4ED8] to-[#D9581A] bg-clip-text text-transparent dark:from-white dark:via-[#93C5FD] dark:to-[#FDBA74]">
                    {profile.fullName}
                  </span>
                  {profile.qualifications && (
                    <span className="ml-2.5 align-middle text-base font-bold tracking-wide text-[#C2410C] sm:text-lg lg:text-xl dark:text-[#FDBA74]">
                      {profile.qualifications}
                    </span>
                  )}
                </h2>
                <p className="mt-2 text-lg font-bold tracking-wide text-[#C2410C] sm:text-xl dark:text-[#FDBA74]">{profile.title}</p>
                <span aria-hidden="true" className="mt-4 block h-1.5 w-24 rounded-full bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB]" />
              </motion.div>

              {profile.bio && (
                <motion.div
                  {...rise(0.15)}
                  className="mt-8 space-y-5 text-justify text-[17px] font-medium leading-[1.85] text-black [hyphens:auto] sm:text-[18px] lg:text-[19px] dark:text-slate-100"
                >
                  {profile.bio.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </motion.div>
              )}

              {/* Message card */}
              <motion.div
                {...rise(0.2)}
                className="relative mt-10 overflow-hidden rounded-[30px] bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB] bg-size-[220%_220%] p-[2px] shadow-[0_24px_60px_rgba(19,42,82,0.14)] motion-safe:animate-[mbbs-flow_8s_ease-in-out_infinite]"
              >
                <div className="relative overflow-hidden rounded-[28px] bg-white p-7 sm:p-10 dark:bg-[#0b1626]">
                  <Quote aria-hidden="true" className="pointer-events-none absolute -right-4 -top-4 h-36 w-36 text-[#F97316]/[0.08]" />
                  <div className="relative flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-[#F97316] to-[#EA580C] text-white shadow-[0_10px_24px_rgba(249,115,22,0.4)]">
                      <Quote className="h-6 w-6" />
                    </span>
                    <h3 className="font-['Manrope',sans-serif] text-2xl font-extrabold tracking-tight text-[#0b1f45] sm:text-[28px] dark:text-white">
                      {profile.messageTitle ?? "Message"}
                    </h3>
                  </div>
                  <div className="relative mt-6 space-y-5 text-justify text-[17px] font-medium leading-[1.85] text-black [hyphens:auto] sm:text-[18px] lg:text-[19px] dark:text-slate-100">
                    {profile.message.map((p, i) =>
                      i === 0 ? (
                        <p key={i} className="overflow-hidden">
                          <span className="float-left bg-linear-to-br from-[#F97316] to-[#2563EB] bg-clip-text pr-3 pt-1 font-['Manrope',sans-serif] text-6xl font-extrabold leading-none text-transparent">
                            {firstLetter}
                          </span>
                          {firstRest}
                        </p>
                      ) : (
                        <p key={i}>{p}</p>
                      )
                    )}
                  </div>

                  {/* Sign-off */}
                  <div className="relative mt-9 flex items-center gap-4 border-t border-black/[0.08] pt-7 dark:border-white/10">
                    <span aria-hidden="true" className="h-14 w-1.5 shrink-0 rounded-full bg-linear-to-b from-[#F97316] to-[#2563EB]" />
                    <div>
                      <p className="text-base font-semibold italic text-black sm:text-lg dark:text-slate-200">
                        {profile.signOff?.closing || "Warm regards,"}
                      </p>
                      <p className="mt-1 font-['Manrope',sans-serif] text-xl font-extrabold text-[#0b1f45] sm:text-2xl dark:text-white">
                        {profile.signOff?.name || profile.fullName}
                        {profile.qualifications && (
                          <span className="ml-2 align-middle text-sm font-bold tracking-wide text-[#C2410C] sm:text-base dark:text-[#FDBA74]">
                            {profile.qualifications}
                          </span>
                        )}
                      </p>
                      <p className="text-base font-bold text-[#C2410C] dark:text-[#FDBA74]">{profile.signOff?.role || member.role}</p>
                      <p className="mt-0.5 text-sm font-semibold text-black sm:text-base dark:text-slate-300">
                        {profile.signOff?.institution || "Arundathi Institute of Medical Sciences (AIMS)"}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
