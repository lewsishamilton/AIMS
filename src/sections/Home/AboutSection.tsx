import React, { useState, useEffect, useRef } from "react";
import { HeadingBar, HeadingPill, HeadingTitle } from "../../components/HomeHeading";
import aboutImg from "../../assets/about.webp";
import hospitalImg from "../../assets/aims-hospital.webp";
import { Building2, Check, ShieldCheck, type LucideIcon } from "lucide-react";

interface AboutSlide {
  kicker: string;
  title: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  ticks: string[];
  badge: { icon: LucideIcon; title: string; sub: string; tone: string };
}

const ABOUT_KEYFRAMES = `
@keyframes about-kenburns { from { transform: scale(1.02); } to { transform: scale(1.12) translateX(-2%); } }
@keyframes about-flow { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
@keyframes about-blob { 0%,100% { transform: translate(0,0) scale(1); } 33% { transform: translate(36px,-26px) scale(1.08); } 66% { transform: translate(-28px,22px) scale(0.95); } }
`;

const TICK_TONES = [
  "from-[#1E3A8A] to-[#3B82F6]",
  "from-[#C2410C] to-[#F97316]",
  "from-[#047857] to-[#10B981]",
  "from-[#5B21B6] to-[#8B5CF6]",
];

const ORIGINAL_SLIDES: AboutSlide[] = [
  {
    kicker: "About AIMS INSTITUTION",
    title: "Preparing minds to serve humanity",
    image: aboutImg,
    imageAlt: "AIMS campus and facilities",
    paragraphs: [
      "At Arundathi Institute of Medical Sciences, we believe education is the foundation for unlocking every student's potential. Our approach combines academic excellence, practical learning, and a patient-first mindset.",
      "We strive to create an environment where students gain the knowledge, confidence, and empathy needed to make a meaningful difference in healthcare and serve society with compassion and professionalism.",
    ],
    ticks: [
      "Student-centered learning",
      "Clinical exposure",
      "Professional mentorship",
      "Academic excellence and research",
    ],
    badge: { icon: Building2, title: "Medical College", sub: "Arundathi Institute", tone: "from-[#1E3A8A] to-[#3B82F6]" },
  },
  {
    kicker: "About AIMS HOSPITAL",
    title: "Delivering Excellence in Healthcare",
    image: hospitalImg,
    imageAlt: "Arundathi Hospital facilities",
    paragraphs: [
      "At Arundathi Hospital, we believe quality healthcare should be accessible to everyone. Our approach combines advanced medical technology, experienced professionals, and compassionate, patient-centered care.",
      "We strive to ensure every patient receives respectful and ethical treatment, while support from the Marri Rajasekhar Reddy Foundation helps us provide free treatment and diagnostic services to those in need.",
    ],
    ticks: [
      "Medical & Super-Speciality Care",
      "Free Treatment & Diagnostics",
      "Advanced Medical Facilities",
      "Compassionate Patient Care",
    ],
    badge: { icon: ShieldCheck, title: "NABH Accredited", sub: "Arundathi Hospital", tone: "from-[#047857] to-[#10B981]" },
  },
];

// Track structure: [Clone of Slide 2, Slide 1, Slide 2, Clone of Slide 1]
const TRACK_SLIDES = [
  ORIGINAL_SLIDES[1],
  ORIGINAL_SLIDES[0],
  ORIGINAL_SLIDES[1],
  ORIGINAL_SLIDES[0],
];

export const AboutSection: React.FC = () => {
  // Starts at track index 1 (Slide 1)
  const [trackIndex, setTrackIndex] = useState(1);
  const [enableTransition, setEnableTransition] = useState(true);
  const [isSliding, setIsSliding] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  // Phones only: text is collapsed behind "Read more" (the toggle is md:hidden, so desktop never sets this).
  const [expanded, setExpanded] = useState(false);

  // Drag & Swipe states
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const startXRef = useRef(0);
  const dragOffsetRef = useRef(0);
  const touchStartYRef = useRef(0);
  const isHorizontalSwipeRef = useRef<boolean | null>(null);

  const handleNext = () => {
    if (isSliding) return;
    setIsSliding(true);
    setEnableTransition(true);
    setTrackIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (isSliding) return;
    setIsSliding(true);
    setEnableTransition(true);
    setTrackIndex((prev) => prev - 1);
  };

  const goToSlide = (slideIdx: number) => {
    if (isSliding || isDragging) return;
    const targetTrack = slideIdx === 0 ? 1 : 2;
    if (targetTrack === trackIndex) return;
    setIsSliding(true);
    setEnableTransition(true);
    setTrackIndex(targetTrack);
  };

  const finishDrag = (offset: number) => {
    setIsDragging(false);
    const threshold = 60; // px needed to trigger slide

    if (offset < -threshold) {
      handleNext();
    } else if (offset > threshold) {
      handlePrev();
    } else {
      setEnableTransition(true);
      setIsSliding(false);
    }
    setDragOffset(0);
    dragOffsetRef.current = 0;
  };

  // Mouse Drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (isSliding) return;
    setIsDragging(true);
    startXRef.current = e.clientX;
    dragOffsetRef.current = 0;
    setDragOffset(0);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleWindowMouseMove = (e: MouseEvent) => {
      const delta = e.clientX - startXRef.current;
      dragOffsetRef.current = delta;
      setDragOffset(delta);
    };

    const handleWindowMouseUp = () => {
      finishDrag(dragOffsetRef.current);
    };

    window.addEventListener("mousemove", handleWindowMouseMove);
    window.addEventListener("mouseup", handleWindowMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleWindowMouseMove);
      window.removeEventListener("mouseup", handleWindowMouseUp);
    };
  }, [isDragging, isSliding]);

  // Touch Swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    if (isSliding) return;
    const touch = e.touches[0];
    startXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
    dragOffsetRef.current = 0;
    isHorizontalSwipeRef.current = null;
    setIsDragging(true);
    setDragOffset(0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    const deltaX = touch.clientX - startXRef.current;
    const deltaY = touch.clientY - touchStartYRef.current;

    if (isHorizontalSwipeRef.current === null) {
      if (Math.abs(deltaX) > 8 || Math.abs(deltaY) > 8) {
        isHorizontalSwipeRef.current = Math.abs(deltaX) >= Math.abs(deltaY);
      }
    }

    if (isHorizontalSwipeRef.current) {
      dragOffsetRef.current = deltaX;
      setDragOffset(deltaX);
    }
  };

  const handleTouchEnd = () => {
    if (isHorizontalSwipeRef.current) {
      finishDrag(dragOffsetRef.current);
    } else {
      setIsDragging(false);
      setDragOffset(0);
      dragOffsetRef.current = 0;
    }
    isHorizontalSwipeRef.current = null;
  };

  // Auto-slide every 3 seconds (pauses on hover or while dragging)
  useEffect(() => {
    if (isPaused || isDragging || expanded) return;

    const interval = setInterval(() => {
      handleNext();
    }, 3000);

    return () => clearInterval(interval);
  }, [trackIndex, isSliding, isPaused, isDragging, expanded]);

  // Silently reset the edge clones without animation
  const handleTransitionEnd = () => {
    setIsSliding(false);
    if (trackIndex === 3) {
      setEnableTransition(false);
      setTrackIndex(1);
    } else if (trackIndex === 0) {
      setEnableTransition(false);
      setTrackIndex(2);
    }
  };

  const activeDot = trackIndex === 1 || trackIndex === 3 ? 0 : 1;

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="atmos-soft relative pt-4 lg:pt-6 pb-6 sm:pb-8 bg-white dark:bg-transparent overflow-hidden tracking-[0.015em] transition-colors duration-300"
    >
      <style>{ABOUT_KEYFRAMES}</style>
      {/* Drifting colour glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#F97316]/12 blur-3xl motion-safe:animate-[about-blob_16s_ease-in-out_infinite]" />
        <span className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#2563EB]/10 blur-3xl motion-safe:animate-[about-blob_20s_ease-in-out_infinite_reverse]" />
      </div>
      <div className="relative z-10 w-full max-w-[1520px] mx-auto px-3 sm:px-6 lg:px-8">
        {/* Sliding & Draggable Viewport */}
        <div
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className={`m-reveal overflow-hidden w-full select-none ${isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
        >
          <div
            onTransitionEnd={handleTransitionEnd}
            className={`flex w-[400%] ${enableTransition && !isDragging
              ? "transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
              : "transition-none"
              }`}
            style={{
              transform: isDragging
                ? `translateX(calc(-${trackIndex * 25}% + ${dragOffset}px))`
                : `translateX(-${trackIndex * 25}%)`,
            }}
          >
            {TRACK_SLIDES.map((slide, idx) => (
              <div
                key={`${slide.kicker}-${idx}`}
                className="w-1/4 flex-shrink-0 px-2 py-6 sm:px-4 sm:py-8"
              >
                {/* One premium card per slide: photo on the left, words on the right. Everything stays inside the
                    card, so nothing is clipped by the sliding window. Every slide shares the tallest slide's height. */}
                <div className="relative grid h-full grid-cols-1 gap-6 overflow-hidden rounded-[32px] border border-black/[0.06] bg-white p-3 shadow-[0_24px_60px_rgba(19,42,82,0.12)] sm:p-4 lg:grid-cols-[1fr_1fr] lg:gap-10 lg:items-stretch dark:border-white/10 dark:bg-white/[0.04]">
                  {/* Flowing gradient edge along the top of the card */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 z-20 h-1.5 bg-linear-to-r from-[#F97316] via-[#F59E0B] to-[#2563EB] bg-size-[200%_100%] motion-safe:animate-[about-flow_6s_ease-in-out_infinite]"
                  />

                  {/* Image Column */}
                  <div className="relative overflow-hidden rounded-[24px] pointer-events-none lg:h-full">
                    <img loading="lazy" decoding="async"
                      src={slide.image}
                      alt={slide.imageAlt}
                      draggable={false}
                      className="w-full h-[240px] sm:h-[340px] lg:h-full lg:min-h-[500px] object-cover select-none motion-safe:animate-[about-kenburns_14s_ease-in-out_infinite_alternate]"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-[#0b172a]/65 via-transparent to-transparent" />
                    {/* Badge sits inside the photo */}
                    <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_12px_30px_rgba(0,0,0,0.25)] backdrop-blur sm:bottom-5 sm:left-5 dark:bg-[#0b1626]/95">
                      <span className={`flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br text-white shadow-md ${slide.badge.tone}`}>
                        <slide.badge.icon className="h-6 w-6" />
                      </span>
                      <span>
                        <span className="block font-['Manrope',sans-serif] text-base font-extrabold text-black dark:text-white">{slide.badge.title}</span>
                        <span className="block text-sm font-semibold text-black/80 dark:text-slate-200">{slide.badge.sub}</span>
                      </span>
                    </div>
                    {/* Slide number */}
                    <span className="absolute right-4 top-4 rounded-full bg-black/35 px-3 py-1 font-['Manrope',sans-serif] text-sm font-extrabold text-white backdrop-blur sm:right-5 sm:top-5">
                      0{(idx % 2 === 1 ? 1 : 2)} / 02
                    </span>
                  </div>

                  {/* Text Column */}
                  <div className="flex flex-col justify-center px-3 pb-5 sm:px-4 lg:py-8 lg:pl-0 lg:pr-8">
                    {/* Kicker with Academics-style lines design */}
                    <HeadingPill className="self-start select-none">{slide.kicker}</HeadingPill>
                    <HeadingTitle text={slide.title} className="text-[32px]! sm:text-[40px]! lg:text-[44px]!" />
                    <span className="mb-5 block"><HeadingBar left /></span>

                    <div className="space-y-4 text-base sm:text-lg lg:text-[19px] leading-[1.8] font-medium text-black dark:text-slate-100 mb-7 max-md:mb-2">
                      {slide.paragraphs.map((paragraph, pIdx) => (
                        <p
                          key={pIdx}
                          className={`text-justify [hyphens:auto] ${expanded ? (pIdx > 0 ? "m-rise" : "") : pIdx === 0 ? "max-md:line-clamp-3" : "max-md:hidden"}`}
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setExpanded((v) => !v)}
                      onTouchStart={(e) => e.stopPropagation()}
                      aria-expanded={expanded}
                      className="md:hidden self-start mb-5 inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-bold bg-linear-to-r from-[#F97316] to-[#EA580C] text-white shadow-[0_8px_20px_rgba(249,115,22,0.35)] active:scale-95 transition-transform"
                    >
                      {expanded ? "Read less" : "Read more"}
                      <svg className={`w-4 h-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                      </svg>
                    </button>

                    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-2 ${expanded ? "m-rise" : "max-md:hidden"}`}>
                      {slide.ticks.map((tick, tIdx) => (
                        <div
                          key={tIdx}
                          className="group/tick flex items-center gap-3 rounded-2xl border border-black/[0.06] bg-white px-3.5 py-3 shadow-[0_8px_24px_rgba(19,42,82,0.07)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F97316]/40 hover:shadow-[0_14px_32px_rgba(19,42,82,0.13)] dark:border-white/10 dark:bg-white/[0.04]"
                        >
                          <span className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl bg-linear-to-br text-white shadow-md transition-transform duration-300 group-hover/tick:scale-110 ${TICK_TONES[tIdx % TICK_TONES.length]}`}>
                            <Check className="h-4 w-4" strokeWidth={3} />
                          </span>
                          <strong className="text-base lg:text-lg font-bold text-black dark:text-white">
                            {tick}
                          </strong>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Animated Slider Movement Dots Indicator */}
        <div className="flex items-center justify-center gap-2.5 mt-6 sm:mt-7">
          {ORIGINAL_SLIDES.map((slide, i) => {
            const isActive = activeDot === i;
            return (
              <button
                key={slide.kicker}
                onClick={() => goToSlide(i)}
                aria-label={`Go to ${slide.kicker}`}
                className={`h-2.5 rounded-full transition-all duration-500 cursor-pointer ${isActive
                  ? "w-8 sm:w-10 bg-linear-to-r from-[#F97316] to-[#2563EB] shadow-[0_4px_12px_rgba(249,115,22,0.35)]"
                  : "w-2.5 bg-[#cbd5e1] dark:bg-white/20 hover:bg-[#94a3b8] dark:hover:bg-white/40"
                  }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
