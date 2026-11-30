import logoWhite from "../assets/logo-white.webp";
import { Hospital } from "lucide-react";
import { useLocation } from "react-router-dom";
import { CONTACT, MAPS_EMBED_URL, MAPS_URL, telHref } from "../data/siteInfo";

// Mirrors the navbar's order: Discover → Academics/Admissions → Hospital/Patient Care.
const footerColumns = [
  {
    title: "Institution",
    links: [
      { label: "About Institution", href: "/about-institution" },
      { label: "About Hospital", href: "/about-hospital" },
      { label: "Founder", href: "/founder" },
      { label: "Management", href: "/management" },
      { label: "Awards", href: "/about/awards" },
      { label: "Media Gallery", href: "/media-gallery" },
      { label: "AIMS in the News", href: "/aims-in-the-news" },
    ],
  },
  {
    title: "Academics",
    links: [
      { label: "MBBS Programme", href: "/academics/mbbs" },
      { label: "Postgraduate (MD/MS)", href: "/academics/postgraduate" },
      { label: "Admissions", href: "/admissions" },
      { label: "Fee Structure", href: "/admissions/fee-structure" },
      { label: "Departments", href: "/departments" },
      { label: "Academic Calendar", href: "/academics/calendar" },
      { label: "Bus Routes", href: "/facilities/transport" },
    ],
  },
  {
    title: "Patient Care",
    links: [
      { label: "Specialities", href: "/services/specialities" },
      { label: "Emergency Care", href: "/services/emergency-trauma" },
      { label: "Diagnostics", href: "/services/diagnostics" },
      { label: "OPD Timings", href: "/patient-care/opd-timings" },
      { label: "Citizen Charter", href: "/patient-care/citizen-charter" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

export default function Footer() {
  // Home page only: the upper footer sits in one unified blue panel with orange accents.
  const isHome = useLocation().pathname === "/";
  const heading = isHome ? "text-[#FB923C] font-semibold uppercase tracking-[0.12em]" : "text-white font-medium";
  const icon = isHome ? "text-[#F97316]!" : "";
  const linkHover = isHome ? "hover:text-[#FB923C]" : "hover:text-white";
  const social = isHome
    ? "bg-[#F97316]/15 ring-1 ring-[#F97316]/40 hover:bg-[#F97316]"
    : "bg-white/10 hover:bg-white/20";
  const socialIcon = isHome ? "text-[#FDBA74] group-hover:text-white" : "text-white/70";

  return (
    <>
      <style>{`
            
                * {
                    font-family: "DM Sans", sans-serif;
                }

                h3 {
                    font-family: "Manrope", sans-serif;
                    font-weight: 600;
                }
            `}</style>
      <footer className="atmos-footer bg-[#0d2346] dark:bg-[#040810] py-12 px-4 sm:px-6 lg:px-8 tracking-[0.015em] border-t dark:border-white/10 transition-colors duration-300">
        <div className="w-full max-w-7xl mx-auto">
          <div
            className={
              isHome
                ? "relative overflow-hidden rounded-[28px] max-md:rounded-2xl border border-[#F97316]/35 bg-linear-to-br from-[#16397a] via-[#0f2a5c] to-[#0a1f45] p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
                : ""
            }
          >
          {isHome && (
            <>
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#F97316] via-[#FB923C] to-[#2563EB]" />
              <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#F97316]/15 blur-3xl" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#2563EB]/25 blur-3xl" />
            </>
          )}
          <div className="relative grid grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-x-8 gap-y-10 max-md:gap-x-6 max-md:gap-y-9">

            <div className="col-span-2 md:col-span-3 lg:col-span-3 flex flex-col items-center md:items-start text-center md:text-left">
              <a
                href="/"
                className="flex items-center justify-center md:justify-start"
              >
                <img loading="lazy" decoding="async"
                  src={logoWhite}
                  alt="Arundathi Institute of Medical Sciences & Hospital"
                  className="h-13 md:h-16 w-auto object-contain transition-colors duration-300 drop-shadow-sm"
                />
              </a>

              <h3 className={`text-sm mt-5 ${heading}`}>
                Contact Us
              </h3>
              {/* Left-aligned on every width so each icon lines up with its text; on phones it sits centred as a block,
                  with room on the right for the Apply tabs. */}
              <div className="mt-4 flex w-full max-w-sm flex-col items-start gap-3 text-left max-md:w-fit max-md:pr-6">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-start gap-3 text-sm text-white/60 ${linkHover} transition-colors`}
                >
                  <svg
                    className={`w-4 h-4 mt-0.5 text-white/70 shrink-0 ${icon}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 0C5.86 0 2.5 3.36 2.5 7.5c0 6.25 7.5 12.5 7.5 12.5s7.5-6.25 7.5-12.5C17.5 3.36 14.14 0 10 0zm0 10.5a3 3 0 110-6 3 3 0 010 6z" />
                  </svg>
                  <span>{CONTACT.address}</span>
                </a>
                <a
                  href={telHref(CONTACT.admissionsPhone)}
                  className="flex items-start gap-3 text-sm text-white/90 hover:text-white transition-colors font-medium"
                >
                  <svg
                    className={`w-4 h-4 mt-0.5 text-white/80 shrink-0 ${icon}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2 3.5A1.5 1.5 0 013.5 2h2.1a1 1 0 01.98.8l.9 4.5a1 1 0 01-.6 1.14l-2.08.83a13.1 13.1 0 005.9 5.9l.83-2.08a1 1 0 011.14-.6l4.5.9a1 1 0 01.8.98v2.1a1.5 1.5 0 01-1.5 1.5h-1C9.2 19 2 11.65 2 5v-1.5z" />
                  </svg>
                  <span>Admissions (Dr. Ch. Achireddy): <span className="whitespace-nowrap">{CONTACT.admissionsPhone}</span></span>
                </a>
                <a
                  href={`mailto:${CONTACT.admissionsEmail}`}
                  className="flex items-center gap-3 text-sm text-white/90 hover:text-white transition-colors font-medium"
                >
                  <svg className={`w-4 h-4 text-white/80 shrink-0 ${icon}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.5 4A1.5 1.5 0 001 5.5v.32l9 4.5 9-4.5V5.5A1.5 1.5 0 0017.5 4h-15zM19 7.68l-8.55 4.27a1 1 0 01-.9 0L1 7.68V14.5A1.5 1.5 0 002.5 16h15a1.5 1.5 0 001.5-1.5V7.68z" />
                  </svg>
                  <span>{CONTACT.admissionsEmail}</span>
                </a>
                {/* Hospital lines: cyan hospital icon, bright white number. */}
                {[CONTACT.receptionPhone, CONTACT.hospitalPhone2].map((phone) => (
                  <a
                    key={phone}
                    href={telHref(phone)}
                    aria-label={`Call the hospital on ${phone}`}
                    className="flex items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-[#A5F3FC]"
                  >
                    <Hospital className="h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                    <span>{phone}</span>
                  </a>
                ))}
                <a
                  href={`mailto:${CONTACT.email}`}
                  className={`flex items-center gap-3 text-sm text-white/60 ${linkHover} transition-colors`}
                >
                  <svg
                    className={`w-4 h-4 text-white/70 shrink-0 ${icon}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4v6a2 2 0 002 2h12a2 2 0 002-2v-6z" />
                  </svg>
                  <span>{CONTACT.email}</span>
                </a>
              </div>

              <div className="flex items-center gap-4 mt-6">
                <a
                  href="https://www.facebook.com/people/Aims-MedCollege/100092051179931/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group w-9 h-9 rounded-full flex items-center justify-center transition-colors ${social}`}
                  aria-label="Facebook"
                >
                  <svg className={`w-4 h-4 ${socialIcon}`} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/arundathihospital/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group w-9 h-9 rounded-full flex items-center justify-center transition-colors ${social}`}
                  aria-label="Instagram"
                >
                  <svg className={`w-4 h-4 ${socialIcon}`} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@arundathihospital"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group w-9 h-9 rounded-full flex items-center justify-center transition-colors ${social}`}
                  aria-label="YouTube"
                >
                  <svg className={`w-4 h-4 ${socialIcon}`} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/company/arundathi-institute-of-medical-sciences/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group w-9 h-9 rounded-full flex items-center justify-center transition-colors ${social}`}
                  aria-label="LinkedIn"
                >
                  <svg className={`w-4 h-4 ${socialIcon}`} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>

            {footerColumns.map((col, i) => (
              // Phones: the odd third column spans the row and splits its links in two, so no half-empty row.
              <div key={col.title} className={`lg:col-span-2 flex flex-col items-start ${i === 2 ? "max-md:col-span-2" : ""}`}>
                <h3 className={`text-sm ${heading}`}>{col.title}</h3>
                <ul className={`flex flex-col gap-2.5 mt-4 ${i === 2 ? "max-md:grid max-md:grid-cols-2 max-md:gap-x-6 max-md:w-full" : ""}`}>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className={`text-sm text-white/60 ${linkHover} transition-colors duration-200`}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="col-span-2 md:col-span-3 lg:col-span-3 flex flex-col items-center md:items-start max-md:items-start">
              <h3 className={`text-sm mb-4 ${heading}`}>
                Find Us on Map
              </h3>
              <div className={`w-full rounded-[26px] max-md:rounded-2xl overflow-hidden border ${isHome ? "border-[#F97316]/40" : "border-white/10"} max-md:shadow-[0_12px_30px_rgba(0,0,0,0.35)]`}>
                <iframe
                  src={MAPS_EMBED_URL}
                  title="Arundathi Institute of Medical Sciences"
                  aria-label="Map showing Arundathi Institute of Medical Sciences"
                  loading="lazy"
                  className="w-full h-56 max-md:h-auto max-md:aspect-[4/3] rounded-[26px] max-md:rounded-2xl border-0 max-md:block"
                  allowFullScreen
                />
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-3 inline-flex items-center gap-1.5 text-sm font-semibold ${isHome ? "text-[#FB923C]" : "text-[#FBBF24]"} hover:text-white`}
              >
                Open in Google Maps for directions
                <span aria-hidden="true">↗</span>
              </a>
            </div>

          </div>
          </div>

          <div className="w-full h-px mt-6 sm:mt-8 mb-4 bg-linear-to-r from-black via-white/25 to-black"></div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/60">
              &copy; 2026 Arundathi Institute of Medical Sciences & Hospital
            </p>
            <div className="flex items-center gap-6">
              <a
                href="/terms-and-conditions"
                className="text-xs text-white/60 hover:text-white transition-colors"
              >
                Terms & Conditions
              </a>
              <div className="w-px h-4 bg-white/20"></div>
              <a
                href="/privacy-policy"
                className="text-xs text-white/60 hover:text-white transition-colors"
              >
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
