import { motion, MotionConfig } from "motion/react";
import { BadgeCheck, CalendarCheck, Crown, Network, ShieldCheck, Star, Users, type LucideIcon } from "lucide-react";
import type { Committee, CommitteeMember } from "../data/committees";
import { PremiumKeyframes } from "../components/MbbsShowcase";

const EASE = [0.22, 1, 0.36, 1] as const;

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 36, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.8, delay, ease: EASE },
});

// One look per tier of the committee, from the top of the chart down.
const TIER_LOOKS: { icon: LucideIcon; tone: string; ring: string; soft: string }[] = [
  { icon: Crown, tone: "from-[#B45309] via-[#D97706] to-[#F59E0B]", ring: "from-[#F5D78E] via-[#F59E0B] to-[#B45309]", soft: "from-[#FFFBEB] to-white" },
  { icon: Star, tone: "from-[#C2410C] to-[#F97316]", ring: "from-[#FDBA74] via-[#F97316] to-[#2563EB]", soft: "from-[#FFF7ED] to-white" },
  { icon: Network, tone: "from-[#5B21B6] to-[#8B5CF6]", ring: "from-[#C4B5FD] via-[#8B5CF6] to-[#2563EB]", soft: "from-[#F5F3FF] to-white" },
  { icon: Users, tone: "from-[#047857] to-[#10B981]", ring: "from-[#6EE7B7] via-[#10B981] to-[#2563EB]", soft: "from-[#ECFDF5] to-white" },
];

const initials = (name: string) => {
  const parts = name.replace(/^(dr|mrs|mr|ms)\.?\s*/i, "").replace(/[^A-Za-z\s]/g, " ").split(/\s+/).filter((p) => p.length > 1);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return ((parts[0]?.[0] ?? "") + (parts[parts.length - 1]?.[0] ?? "")).toUpperCase();
};

/** Groups members into tiers in the order their roles first appear; Chairman and Vice-Chairman share the top tier. */
function toTiers(members: CommitteeMember[]) {
  const tiers: { label: string; members: CommitteeMember[] }[] = [];
  for (const m of members) {
    // Chair roles share the top tier; every other "… Member (…)" role (but not Member Secretary) joins the Members tier.
    const key = /chair/i.test(m.role) ? "Leadership" : /\bmember\b/i.test(m.role) && !/secretary/i.test(m.role) ? "Member" : m.role;
    let tier = tiers.find((t) => t.label === key);
    if (!tier) {
      tier = { label: key, members: [] };
      tiers.push(tier);
    }
    tier.members.push(m);
  }
  return tiers;
}

const plural = (label: string, n: number) => (n > 1 && !/s$|ship$/i.test(label) && label !== "Leadership" ? `${label}s` : label);

function MemberCard({ m, look, big, delay }: { m: CommitteeMember; look: (typeof TIER_LOOKS)[number]; big: boolean; delay: number }) {
  return (
    <motion.article {...rise(delay)} className="group h-full">
      <div className={`h-full rounded-[28px] bg-linear-to-r bg-size-[220%_220%] p-[2px] motion-safe:animate-[mbbs-flow_7s_ease-in-out_infinite] ${look.ring}`}>
        <div className={`relative flex h-full flex-col items-center overflow-hidden rounded-[26px] bg-linear-to-b px-6 text-center transition-transform duration-500 group-hover:-translate-y-1 dark:from-[#0b1626] dark:to-[#0b1626] ${big ? "pb-8 pt-9" : "pb-7 pt-8"} ${look.soft}`}>
          <look.icon aria-hidden="true" strokeWidth={1.2} className="pointer-events-none absolute -right-5 -top-5 h-28 w-28 text-black/[0.04] dark:text-white/[0.05]" />
          {/* Initials monogram with a slowly turning gradient ring */}
          <div className={`relative ${big ? "h-24 w-24" : "h-20 w-20"}`}>
            <motion.span
              aria-hidden="true"
              className={`absolute inset-0 rounded-full bg-linear-to-br ${look.ring}`}
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
            <span className={`absolute inset-[3px] flex items-center justify-center rounded-full bg-linear-to-br font-['Manrope',sans-serif] font-extrabold text-white shadow-inner ${look.tone} ${big ? "text-3xl" : "text-2xl"}`}>
              {initials(m.name)}
            </span>
          </div>
          <span className={`relative mt-4 inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-linear-to-r px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.1em] text-white shadow-md ring-1 ring-white/40 sm:text-[13px] ${look.tone}`}>
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-white/20" />
            <look.icon className="relative h-3.5 w-3.5" />
            <span className="relative">{m.role}</span>
          </span>
          <h3 className={`mt-3 font-['Manrope',sans-serif] font-extrabold leading-tight tracking-tight text-[#0b1f45] dark:text-white ${big ? "text-2xl sm:text-[26px]" : "text-xl sm:text-[22px]"}`}>
            {m.name}
          </h3>
          {m.designation && <p className="mt-1.5 text-base font-bold text-[#C2410C] sm:text-lg dark:text-[#FDBA74]">{m.designation}</p>}
          {m.department && (
            <p className={`text-base font-semibold text-black sm:text-lg dark:text-slate-200 ${m.designation ? "mt-0.5" : "mt-1.5"}`}>{m.department}</p>
          )}
          {m.focus && (
            <p className="mt-3 rounded-2xl border border-black/[0.06] bg-white/80 px-3.5 py-2 text-sm font-semibold leading-snug text-black sm:text-[15px] dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-100">
              {m.focus}
            </p>
          )}
        </div>
      </div>
    </motion.article>
  );
}

/** A committee page that shows its members as an organisation chart, built from data rather than the signed order. */
export default function CommitteeRosterPage({ committee }: { committee: Committee }) {
  const members = committee.members ?? [];
  const tiers = toTiers(members);
  const cut = committee.title.lastIndexOf(" ");
  const lead = cut === -1 ? "" : committee.title.slice(0, cut + 1);
  const accent = cut === -1 ? committee.title : committee.title.slice(cut + 1);

  return (
    <MotionConfig reducedMotion="user">
      <PremiumKeyframes />
      <div className="relative min-h-screen overflow-hidden bg-[#FAF9F5] pb-24 pt-28 tracking-[0.015em] text-black lg:pt-36 dark:bg-transparent dark:text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <span className="absolute -left-32 top-24 h-96 w-96 rounded-full bg-[#F97316]/15 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
          <span className="absolute -right-32 top-[40%] h-[28rem] w-[28rem] rounded-full bg-[#2563EB]/12 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
          <span className="absolute bottom-10 left-1/3 h-80 w-80 rounded-full bg-[#10B981]/10 blur-3xl motion-safe:animate-[mbbs-blob_18s_ease-in-out_infinite]" />
        </div>

        <div className="relative mx-auto w-full max-w-[1200px] px-4 sm:px-8">
          {/* ─── Header ─── */}
          <motion.header
            className="mx-auto max-w-4xl text-center"
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          >
            {[
              <span key="pill" className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#F97316]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#EA580C] shadow-[0_0_24px_rgba(249,115,22,0.18)] sm:text-[13px] dark:text-[#FDBA74]">
                <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-[#F97316]" />
                AIMS Committees
              </span>,
              <h1 key="h" className="mt-5 font-['Manrope',sans-serif] text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0b1f45] sm:text-5xl lg:text-[60px] dark:text-white">
                {lead}
                <span className="bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB] bg-size-[200%_auto] bg-clip-text text-transparent motion-safe:animate-[mbbs-flow_6s_ease-in-out_infinite]">
                  {accent}
                </span>
              </h1>,
              <span key="bar" aria-hidden="true" className="mx-auto mt-5 block h-1.5 w-28 rounded-full bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB]" />,
              <p key="p" className="mx-auto mt-6 max-w-3xl text-lg font-medium leading-relaxed text-black sm:text-xl dark:text-slate-100">
                {committee.subtitle}
              </p>,
              <div key="chips" className="mt-7 flex flex-wrap justify-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-black shadow-sm ring-1 ring-black/5 sm:text-base dark:bg-white/10 dark:text-white">
                  <Users className="h-4 w-4 text-[#2563EB]" /> {members.length} members
                </span>
                {committee.constitutedOn && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-black shadow-sm ring-1 ring-black/5 sm:text-base dark:bg-white/10 dark:text-white">
                    <CalendarCheck className="h-4 w-4 text-[#F97316]" /> Constituted {committee.constitutedOn}
                  </span>
                )}
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-black shadow-sm ring-1 ring-black/5 sm:text-base dark:bg-white/10 dark:text-white">
                  <ShieldCheck className="h-4 w-4 text-[#10B981]" /> Arundathi Institute of Medical Sciences
                </span>
                {(committee.notes ?? []).map((note) => (
                  <span key={note} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-black shadow-sm ring-1 ring-black/5 sm:text-base dark:bg-white/10 dark:text-white">
                    <BadgeCheck className="h-4 w-4 text-[#7C3AED]" /> {note}
                  </span>
                ))}
              </div>,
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

          {/* ─── Organisation chart ─── */}
          <div className="mt-16">
            {tiers.map((tier, t) => {
              // Members are always green; tiers above take the gold, orange and violet looks in order.
              const look = tier.label === "Member" ? TIER_LOOKS[TIER_LOOKS.length - 1] : TIER_LOOKS[Math.min(t, TIER_LOOKS.length - 2)];
              const n = tier.members.length;
              const cols = n === 1 ? "max-w-sm" : n === 2 ? "max-w-3xl sm:grid-cols-2" : "max-w-6xl sm:grid-cols-2 lg:grid-cols-3";
              return (
                <section key={tier.label} aria-label={tier.label}>
                  {/* Connector drawn from the tier above */}
                  {t > 0 && (
                    <div aria-hidden="true" className="flex justify-center">
                      <motion.span
                        className="block h-14 w-1 origin-top rounded-full bg-linear-to-b from-[#F97316] to-[#2563EB]"
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: EASE }}
                      />
                    </div>
                  )}
                  <motion.div {...rise()} className="mb-6 flex justify-center">
                    <span className={`inline-flex items-center gap-2 rounded-full bg-linear-to-r px-5 py-2 text-sm font-extrabold uppercase tracking-[0.16em] text-white shadow-lg sm:text-base ${look.tone}`}>
                      <look.icon className="h-4 w-4" />
                      {plural(tier.label, n)}
                    </span>
                  </motion.div>
                  <div className={`mx-auto grid gap-6 ${cols}`}>
                    {tier.members.map((m, i) => (
                      <MemberCard key={m.name} m={m} look={look} big={t === 0} delay={(i % 3) * 0.1} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
