import { useState, useEffect, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import {
  ChevronRight,
  ChevronLeft,
  Users,
  Award,
  Layers,
  Briefcase,
  Sparkles,
  Quote,
  CheckCircle2,
  Flag,
  Medal,
  Microscope,
  Trophy,
  Flame,
  Activity,
} from "lucide-react";
import "./AwardsPage.css";
import { Heading, PremiumKeyframes } from "../components/MbbsShowcase";
import {
  institutionInfo,
  departments,
  facultyAchievements,
  nariShaktiPuraskar,
  nationalAwards,
  studentAchievements,
  academicToppers,
  sportsAccolades,
  sportsSeason2025,
  wings,
  type Department,
  type DeptAchievement,
} from "../data/awardsData";

/** "in all the headings make every first letter of every word to capital and rest to small" */
function toTitleCase(str: string) {
  if (!str) return str;
  return str.toLowerCase().replace(/(?:^|\s|-|\/)\S/g, (char) => char.toUpperCase());
}

const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade, lift and un-blur the first time an element scrolls into view. */
const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 40, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.8, delay, ease: EASE },
});

/** Premium section header: orange pill, gradient title, accent bar and black intro. */
function DomainHeader({ pill, title, children }: { pill: string; title: string; children?: ReactNode }) {
  return (
    <motion.div {...rise()} className="domain-section-header aw-premium-header">
      <Heading pill={pill} title={title}>
        {children}
      </Heading>
    </motion.div>
  );
}

function ImagePlaceholder({
  title = "AIMS Achievement",
  subtitle = "Institutional Recognition",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <div className="institutional-image-placeholder" aria-label="Achievement Visual Placeholder">
      <div className="placeholder-inner-frame">
        <div className="placeholder-icon-wrap">
          <Award size={36} className="placeholder-crest" />
        </div>
        <span className="placeholder-inst-title">ARUNDATHI INSTITUTE OF MEDICAL SCIENCES</span>
        <div className="placeholder-accent-line"></div>
        <p className="placeholder-category-text">{title}</p>
        <span className="placeholder-sub-note">{subtitle}</span>
      </div>
    </div>
  );
}

const HERO_STATS = [
  { icon: Layers, value: departments.length, label: "Departments" },
  { icon: Award, value: facultyAchievements.length, label: "Faculty honours" },
  { icon: Microscope, value: studentAchievements.length, label: "Student distinctions" },
  { icon: Sparkles, value: wings.length, label: "Student wings" },
];

function PageHero() {
  return (
    <header className="aw-premium-hero relative overflow-hidden px-4 pb-14 pt-32 sm:px-8 lg:pb-16 lg:pt-40" id="hero-archive">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute -left-24 top-16 h-96 w-96 rounded-full bg-[#F97316]/15 blur-3xl motion-safe:animate-[mbbs-blob_16s_ease-in-out_infinite]" />
        <span className="absolute -right-24 top-24 h-[26rem] w-[26rem] rounded-full bg-[#2563EB]/12 blur-3xl motion-safe:animate-[mbbs-blob_20s_ease-in-out_infinite_reverse]" />
        <span className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#F59E0B]/15 blur-3xl motion-safe:animate-[mbbs-blob_18s_ease-in-out_infinite]" />
      </div>
      <motion.div
        className="relative mx-auto max-w-5xl text-center"
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
      >
        {[
          <motion.span
            key="trophy"
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-linear-to-br from-[#F59E0B] via-[#F97316] to-[#EA580C] text-white shadow-[0_18px_40px_rgba(249,115,22,0.4)]"
            animate={{ y: [0, -8, 0], rotate: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Trophy className="h-10 w-10" />
          </motion.span>,
          <span key="pill" className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#F97316]/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.22em] text-[#EA580C] shadow-[0_0_24px_rgba(249,115,22,0.18)] sm:text-[13px]">
            <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-[#F97316]" />
            The AIMS Story
          </span>,
          <h1 key="h" className="mt-5 font-['Manrope',sans-serif] text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0b1f45] sm:text-5xl lg:text-[64px] dark:text-white">
            Awards &amp;{" "}
            <span className="bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB] bg-size-[200%_auto] bg-clip-text text-transparent motion-safe:animate-[mbbs-flow_6s_ease-in-out_infinite]">
              Achievements
            </span>
          </h1>,
          <span key="bar" aria-hidden="true" className="mx-auto mt-5 block h-1.5 w-28 rounded-full bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB]" />,
          <p key="lead" className="mx-auto mt-6 max-w-4xl text-lg font-medium leading-relaxed text-black sm:text-xl lg:text-[22px] dark:text-slate-100">
            {institutionInfo.introStatement}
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

      <div className="relative mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {HERO_STATS.map((st, i) => (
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
  );
}

const MAIN_DOMAINS = [
  { id: "domain-departments", label: "Departments" },
  { id: "domain-faculty", label: "Faculty Achievements" },
  { id: "domain-students", label: "Student Achievements" },
  { id: "domain-sports", label: "Sports" },
  { id: "domain-wings", label: "Wings" },
];

function StickyNavIndex() {
  const [activeDomain, setActiveDomain] = useState("domain-departments");

  const scrollToDomain = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -70;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 120;
      for (let i = MAIN_DOMAINS.length - 1; i >= 0; i--) {
        const el = document.getElementById(MAIN_DOMAINS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveDomain(MAIN_DOMAINS[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="quick-nav-bar" aria-label="Awards and Achievements Major Navigation">
      <div className="quick-nav-inner">
        <div className="quick-nav-domains-track">
          {MAIN_DOMAINS.map((dom) => (
            <button
              key={dom.id}
              type="button"
              className={`main-domain-btn ${activeDomain === dom.id ? "domain-btn-active" : ""}`}
              onClick={() => scrollToDomain(dom.id)}
            >
              {dom.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

function DepartmentSection({ department, index }: { department: Department; index: number }) {
  const { id, name, achievements = [] } = department;
  const [currentSlide, setCurrentSlide] = useState(0);

  const totalSlides = achievements.length;
  const activeAchievement: DeptAchievement = achievements[currentSlide] || achievements[0];

  const handleNext = () => setCurrentSlide((prev) => (prev + 1) % totalSlides);
  const handlePrev = () => setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  const [paused, setPaused] = useState(false);

  // Slides advance on their own every few seconds; hovering pauses them.
  useEffect(() => {
    if (totalSlides < 2 || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setCurrentSlide((prev) => (prev + 1) % totalSlides), 5500);
    return () => window.clearTimeout(t);
  }, [currentSlide, paused, totalSlides]);

  const isEven = index % 2 === 0;

  return (
    <section
      id={`dept-${id}`}
      className={`fixed-department-section ${isEven ? "dept-bg-white" : "dept-bg-tint"}`}
      aria-label={name}
    >
      <div className="section-container">
        <motion.div {...rise()} className="dept-header-wrap">
          <h2 className="dept-main-title">{toTitleCase(name)}</h2>
        </motion.div>

        <motion.div
          {...rise(0.1)}
          className="dept-fixed-card-container"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="dept-slide-layout">
            <div className="dept-image-pane">
              <AnimatePresence initial={false}>
                <motion.div
                  key={currentSlide}
                  className="aw-slide-layer"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: "easeInOut" }}
                >
                  {activeAchievement.image ? (
                    <motion.img
                      src={activeAchievement.image}
                      alt={activeAchievement.title}
                      loading="lazy"
                      className="dept-fixed-img"
                      initial={{ scale: 1.12 }}
                      animate={{ scale: 1.02 }}
                      transition={{ duration: 6.5, ease: "linear" }}
                    />
                  ) : (
                    <ImagePlaceholder title={name} subtitle={activeAchievement.category || "Departmental Achievement"} />
                  )}
                </motion.div>
              </AnimatePresence>

              {activeAchievement.badge && <span className="dept-floating-badge">{activeAchievement.badge}</span>}

              {totalSlides > 1 && (
                <>
                  <button
                    type="button"
                    className="dept-arrow-btn dept-arrow-left"
                    onClick={handlePrev}
                    aria-label="Previous achievement slide"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    className="dept-arrow-btn dept-arrow-right"
                    onClick={handleNext}
                    aria-label="Next achievement slide"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            <motion.div
              key={currentSlide}
              className="dept-content-pane"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <div className="dept-content-top-row">
                {activeAchievement.category && <span className="dept-category-tag">{activeAchievement.category}</span>}
                {totalSlides > 1 && (
                  <span className="dept-slide-counter">
                    {currentSlide + 1} / {totalSlides}
                  </span>
                )}
              </div>

              <h3 className="dept-achievement-heading">{activeAchievement.title}</h3>

              {activeAchievement.people && (
                <div className="dept-meta-item">
                  <Users size={14} className="dept-meta-icon" />
                  <span>{activeAchievement.people}</span>
                </div>
              )}

              {activeAchievement.collaborators && (
                <div className="dept-meta-item dept-collab-item">
                  <Layers size={14} className="dept-meta-icon" />
                  <span>
                    <strong>Collaboration:</strong> {activeAchievement.collaborators}
                  </span>
                </div>
              )}

              <div className="dept-description-box">
                <p className="dept-desc-text">{activeAchievement.description}</p>
              </div>

              {activeAchievement.recognition && (
                <div className="dept-recognition-bar">
                  <Award size={16} className="dept-rec-icon" />
                  <div className="dept-rec-text-wrap">
                    <span className="dept-rec-lead">Recognition:</span>
                    <p className="dept-rec-text">{activeAchievement.recognition}</p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function NariShaktiSection() {
  const { title, subtitle, quote, description, presidedBy, images = [], categories } = nariShaktiPuraskar;

  return (
    <motion.div {...rise()} className="nari-shakti-subdomain-block" id="subdomain-nari-shakti">
      <div className="ns-hero-banner">
        <div className="ns-tagline-wrap">
          <Sparkles size={16} className="ns-sparkle-icon" />
          <span className="ns-tagline-text">{toTitleCase(subtitle)}</span>
        </div>

        <h3 className="ns-main-heading">{toTitleCase(title)}</h3>
        <div className="ns-accent-gold-line"></div>

        <blockquote className="ns-institutional-quote">
          <Quote size={18} className="ns-quote-icon" />
          <span>"{quote}"</span>
        </blockquote>

        <p className="ns-event-summary">{description}</p>
        <p className="ns-presided-note">
          <strong>Auspices:</strong> {presidedBy}
        </p>
      </div>

      <div className="ns-content-split">
        <div className="ns-images-vertical-stack">
          {images && images.length > 0 ? (
            images.map((imgSrc, idx) => (
              <div key={idx} className={`ns-stacked-photo-wrap ${idx === 1 ? "ns-second-image-full-wrap" : "ns-first-image-wrap"}`}>
                <img
                  src={imgSrc}
                  alt={`Nari Shakti Puraskar Ceremony - Photo ${idx + 1}`}
                  loading="lazy"
                  className={idx === 1 ? "ns-second-full-img" : "ns-featured-image"}
                />
              </div>
            ))
          ) : (
            <ImagePlaceholder title="Nari Shakti Puraskar" subtitle="Honouring Women of AIMS" />
          )}
        </div>

        <div className="ns-categories-grid">
          {categories.map((cat, idx) => {
            const isOjaswi = cat.award.toLowerCase().includes("ojaswi");
            const isArundathi = cat.award.toLowerCase().includes("arundathi");
            return (
              <motion.div
                {...rise(idx * 0.08)}
                key={idx}
                className={`ns-award-category-card ${isArundathi ? "ns-arundathi-card" : ""} ${isOjaswi ? "ns-ojaswi-card" : ""}`}
              >
                <div className="ns-award-header">
                  <span className="ns-award-sparkle">✦</span>
                  <h4 className="ns-award-category-title">{cat.award}</h4>
                </div>
                <p className="ns-award-category-desc">{cat.description}</p>

                {"recognition" in cat && cat.recognition && (
                  <div className="ns-award-distinction-badge">
                    <strong>Distinction:</strong> {cat.recognition}
                  </div>
                )}

                <div className="ns-awardees-list">
                  <div className="ns-awardee-badges">
                    {cat.awardees.map((awardee, aIdx) => (
                      <div key={aIdx} className="ns-awardee-chip">
                        <CheckCircle2 size={13} className="ns-check-icon" />
                        <span className="ns-awardee-name">{awardee.name}</span>
                        {awardee.program && <span className="ns-awardee-dept">({awardee.program})</span>}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

function NationalAwardsSection() {
  return (
    <div className="national-awards-subdomain-block" id="subdomain-national-awards">
      <div className="national-sub-header">
        <div className="national-badge-top">
          <Flag size={14} />
          <span>National Laureates</span>
        </div>
        <h3 className="national-block-title">National awards</h3>
        <p className="national-block-desc">
          Honoring AIMS scholars and athletes whose achievements have brought distinction at the national level.
        </p>
      </div>

      <div className="national-awards-grid">
        {nationalAwards.map((item, i) => (
          <motion.div {...rise((i % 3) * 0.1)} key={item.id} className="national-award-card">
            <div className="national-card-media">
              {item.image ? (
                <img src={item.image} alt={`${item.recipient} - ${item.award}`} loading="lazy" className="national-card-img" />
              ) : (
                <ImagePlaceholder title={item.recipient} subtitle={item.award} />
              )}
            </div>

            <div className="national-card-body">
              <span className="national-award-domain-tag">{item.domain}</span>
              <h4 className="national-awardee-name">{item.recipient}</h4>
              <span className="national-awardee-prog">{item.program}</span>

              <div className="national-award-box">
                <Medal size={15} className="medal-icon" />
                <span className="national-award-title-text">{item.award}</span>
              </div>

              <p className="national-award-desc">{item.details}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function FacultyAchievements() {
  return (
    <section id="domain-faculty" className="major-domain-section faculty-domain" aria-label="Faculty Achievements Domain">
      <div className="section-container">
        <DomainHeader pill="Faculty Recognition" title="Faculty Achievements">
            Celebrating pedagogical excellence, clinical milestones, research discoveries, and institutional leadership of AIMS faculty.
          </DomainHeader>

        <div className="faculty-cards-grid">
          {facultyAchievements.map((faculty, i) => (
            <motion.div {...rise((i % 3) * 0.1)} key={faculty.id} className={`faculty-award-card ${faculty.id === "fac-10" ? "faculty-card-center" : ""}`}>
              <div className="faculty-card-photo-wrapper">
                {faculty.image ? (
                  <img
                    src={faculty.image}
                    alt={`${faculty.name} - ${faculty.department}`}
                    loading="lazy"
                    className="faculty-photo"
                    style={{ objectPosition: faculty.objectPosition || "center 20%" }}
                  />
                ) : (
                  <ImagePlaceholder title={faculty.name} subtitle={faculty.department} />
                )}
                <span className="faculty-badge-pill">{faculty.award}</span>
              </div>

              <div className="faculty-card-details">
                <h3 className="faculty-person-name">{faculty.name}</h3>

                <div className="faculty-dept-line">
                  <Briefcase size={14} className="meta-icon" />
                  <span>{faculty.department}</span>
                </div>

                <p className="faculty-desc-text">{faculty.description}</p>

                <div className="faculty-significance-bar">
                  <strong>Honour:</strong> {faculty.significance}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <NariShaktiSection />
        <NationalAwardsSection />
      </div>
    </section>
  );
}

function StudentAchievements() {
  return (
    <section id="domain-students" className="major-domain-section student-domain" aria-label="Student Achievements Domain">
      <div className="section-container">
        <DomainHeader pill="Scholar Distinctions" title="Student Achievements">
            Showcasing scholastic rigor, research presentations, hackathons, and state-level competitive distinctions.
          </DomainHeader>

        <div className="student-research-grid">
          {studentAchievements.map((item, i) => {
            const isCentered = item.id === "stu-7" || item.title.includes("Webinar");
            return (
              <motion.div {...rise((i % 3) * 0.1)} key={item.id} className={`student-rigor-card ${isCentered ? "student-rigor-card-centered" : ""}`}>
                <div className="rigor-card-media">
                  {item.image ? (
                    <img src={item.image} alt={item.title} loading="lazy" className="rigor-img" />
                  ) : (
                    <ImagePlaceholder title={item.title} subtitle={item.event} />
                  )}
                </div>

                <div className="rigor-card-body">
                  <p className="rigor-event-line">
                    <Microscope size={13} />
                    <span>{item.event}</span>
                  </p>
                  <h3 className="rigor-card-title">{item.title}</h3>

                  <div className="rigor-scholars-box">
                    <span className="scholars-lead">Student Scholars:</span>
                    <p className="scholars-names">
                      {item.students} ({item.year})
                    </p>
                  </div>

                  <p className="rigor-desc-text">{item.details}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div {...rise()} className="annual-day-block" id="subdomain-toppers">
          <div className="annual-day-header">
            <div className="annual-badge">
              <Trophy size={16} />
              <span>{academicToppers.event}</span>
            </div>
            <h3 className="annual-title">Academic Toppers Felicitation</h3>
            <p className="annual-subline">"{academicToppers.quote}"</p>
          </div>

          {academicToppers.toppers.length > 0 && (
            <div className="ns-awardee-badges toppers-names">
              {academicToppers.toppers.map((t) => (
                <div key={`${t.name}-${t.program}`} className="ns-awardee-chip">
                  <CheckCircle2 size={13} className="ns-check-icon" />
                  <span className="ns-awardee-name">{t.name}</span>
                  <span className="ns-awardee-dept">({t.program})</span>
                </div>
              ))}
            </div>
          )}

          {academicToppers.gallery && academicToppers.gallery.length > 0 && (
            <div className="toppers-eight-images-grid">
              {academicToppers.gallery.map((imgSrc, idx) => (
                <motion.div {...rise((idx % 4) * 0.08)} key={idx} className="topper-grid-cell">
                  <img src={imgSrc} alt={`Academic Topper Felicitation ${idx + 1}`} loading="lazy" className="topper-grid-img" />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

/** One event row: event name, winner(s) and a placing chip (gold/silver/bronze, or "Selected"). */
function SportsResultRow({ event, winner, position }: { event: string; winner: string; position: string }) {
  const medal = position.includes("1st") ? "gold" : position.includes("2nd") ? "silver" : position.includes("3rd") ? "bronze" : null;
  return (
    <div className="sports-compact-row">
      <div className="sports-row-main">
        <div className="sports-row-meta">
          <Activity size={12} className="sports-activity-icon" />
          <span className="sports-event-name">{event}</span>
        </div>
        <span className="sports-winner-text">{winner}</span>
      </div>
      <div className="sports-row-winner">
        <span className={`sports-chip ${medal ? `chip-${medal}` : "chip-selected"}`}>
          {medal && (
            <span className="sports-chip-medal" aria-label={`${position.split(" ")[0]} Prize`}>
              {medal === "gold" ? "🥇" : medal === "silver" ? "🥈" : "🥉"}
            </span>
          )}
          <span className="sports-chip-label">{position}</span>
        </span>
      </div>
    </div>
  );
}

function SportsSection() {
  const { event, venue, highlights, images = [], internalEvents, externalEvents } = sportsAccolades;

  return (
    <section id="domain-sports" className="major-domain-section sports-domain" aria-label="Sports Domain">
      <div className="section-container">
        <DomainHeader pill="Athletics" title="Sports Glory">
            Celebrating athletic triumphs, collegiate tournaments, and indomitable sportsmanship of AIMS athletes.
          </DomainHeader>

        <motion.div {...rise()} className="sports-single-hero-card">
          <div className="sports-dual-images-row sports-three-images-row">
            {images.map((imgSrc, idx) => (
              <div key={idx} className={`sports-dual-pane sports-pane-${idx + 1}`}>
                <img src={imgSrc} alt={`NIRBHAYA 2026 Annual Sports Meet - Photo ${idx + 1}`} loading="lazy" className="sports-dual-img" />
              </div>
            ))}
            <span className="sports-badge-pill">{toTitleCase(event)}</span>
          </div>

          <div className="sports-single-content-pane">
            <span className="sports-venue-lead">Venue: {venue}</span>
            <h3 className="sports-meet-heading">{toTitleCase(event)}</h3>
            <p className="sports-summary-desc">{highlights}</p>

            <div className="sports-columns-grid">
              <div className="sports-subcolumn">
                <div className="sports-subcol-title">
                  <Flame size={16} className="col-icon" />
                  <h4>Intra-Institutional Tournament Winners</h4>
                </div>
                <div className="sports-events-compact-list">
                  {internalEvents.map((evt, idx) => (
                    <SportsResultRow key={idx} {...evt} />
                  ))}
                </div>
              </div>

              <div className="sports-subcolumn">
                <div className="sports-subcol-title">
                  <Trophy size={16} className="col-icon" />
                  <h4>External Inter-Collegiate Tournaments</h4>
                </div>
                <div className="external-medals-stack">
                  {externalEvents.map((ext, eIdx) => (
                    <motion.div {...rise(eIdx * 0.08)} key={eIdx} className="external-medal-tile">
                      <div className="ext-medal-badge">
                        <Medal size={14} />
                        <span>{ext.result}</span>
                      </div>
                      <h5 className="ext-tourn-heading">{ext.tournament}</h5>
                      <p className="ext-meta-line">
                        <strong>Discipline:</strong> {ext.category}
                      </p>
                      <p className="ext-meta-line">
                        <strong>Athlete:</strong> {ext.athlete}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div {...rise()} className="sports-single-hero-card sports-season-card">
          <div className="sports-single-content-pane">
            <h3 className="sports-meet-heading">{sportsSeason2025.title}</h3>
            <p className="sports-summary-desc">{sportsSeason2025.summary}</p>

            <div className="sports-columns-grid">
              {sportsSeason2025.events.map((ev) => (
                <div key={ev.name} className="sports-subcolumn">
                  <div className="sports-subcol-title">
                    <Trophy size={16} className="col-icon" />
                    <h4>
                      {ev.name}
                      <span className="sports-subcol-when">{ev.when}</span>
                    </h4>
                  </div>
                  <div className="sports-events-compact-list">
                    {ev.results.map((r, idx) => (
                      <SportsResultRow key={idx} {...r} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CulturalWingsSection() {
  return (
    <section id="domain-wings" className="major-domain-section wings-domain" aria-label="Wings Domain">
      <div className="section-container">
        <DomainHeader pill="Student Council" title="Student Wings">
            Specialized collectives of the Student Council orchestrating co-curricular, artistic, and literary life.
          </DomainHeader>

        <div className="wings-clean-grid">
          {wings.map((wing, i) => (
            <motion.div {...rise((i % 3) * 0.1)} key={wing.id} className="wing-card-clean" data-wing={wing.id}>
              <div className="wing-single-media">
                {wing.image ? (
                  <img src={wing.image} alt={wing.name} loading="lazy" className="wing-single-img" />
                ) : (
                  <ImagePlaceholder title={wing.name} subtitle={wing.motto} />
                )}
              </div>

              <div className="wing-content-clean">
                <h3 className="wing-typography-title">{toTitleCase(wing.name)}</h3>
                <span className="wing-motto-text">“{wing.motto}”</span>
                <p className="wing-short-desc">{wing.description}</p>

                {wing.highlight && (
                  <div className="wing-key-activity">
                    <span className="activity-label">Key Activity:</span>
                    <p className="activity-text">{wing.highlight}</p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AwardsPage() {
  return (
    <MotionConfig reducedMotion="user">
    <PremiumKeyframes />
    <div className="awards-page aims-awards-app aw-premium">
      <PageHero />
      <StickyNavIndex />

      <main className="archive-main-flow">
        <section id="domain-departments" className="major-domain-container">
          <div className="section-container">
            <DomainHeader pill="Academics & Clinical Units" title="Department Milestones">
            Every academic and clinical department operating at the forefront of medical training, bedside diagnostics, and foundational science.
          </DomainHeader>
          </div>

          <div className="departments-flow-list">
            {departments.map((dept, index) => (
              <DepartmentSection key={dept.id} department={dept} index={index} />
            ))}
          </div>
        </section>

        <FacultyAchievements />
        <StudentAchievements />
        <SportsSection />
        <CulturalWingsSection />
      </main>
    </div>
    </MotionConfig>
  );
}
