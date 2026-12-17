import logoWhite from "../assets/logo-white.webp";
import { ArrowUpRight, Hospital, Mail, MapPin, Phone } from "lucide-react";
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

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/people/Aims-MedCollege/100092051179931/",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/arundathihospital/",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@arundathihospital",
    path: "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/arundathi-institute-of-medical-sciences/",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
];

// Light blue is the footer's one accent: every icon, and links on hover.
const ICON = "h-[18px] w-[18px] shrink-0 text-[#7DD3FC]";
const HEADING = "text-base font-semibold text-white";
const TEXT_LINK = "text-sm leading-relaxed text-[#C3D3EA] transition-colors hover:text-[#7DD3FC]";

const contactRows = [
  { Icon: MapPin, href: MAPS_URL, text: CONTACT.address },
  {
    Icon: Phone,
    href: telHref(CONTACT.admissionsPhone),
    label: `Admissions (${CONTACT.admissionsContact})`,
    text: CONTACT.admissionsPhone,
  },
  { Icon: Mail, href: `mailto:${CONTACT.admissionsEmail}`, text: CONTACT.admissionsEmail },
  { Icon: Hospital, href: telHref(CONTACT.receptionPhone), label: "Hospital Reception", text: CONTACT.receptionPhone },
  { Icon: Hospital, href: telHref(CONTACT.hospitalPhone2), text: CONTACT.hospitalPhone2 },
  { Icon: Mail, href: `mailto:${CONTACT.email}`, text: CONTACT.email },
];

export default function Footer() {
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
      <footer className="atmos-footer bg-[#0d2346] dark:bg-[#040810] px-5 sm:px-8 lg:px-16 pt-10 pb-8 max-md:pb-28 tracking-[0.015em] border-t border-white/10 transition-colors duration-300">
        <div className="mx-auto w-full max-w-7xl">
          <div className="flex flex-col gap-6 border-b border-white/15 pb-8 sm:flex-row sm:items-center sm:justify-between">
            <a href="/" className="self-start">
              <img
                loading="lazy"
                decoding="async"
                src={logoWhite}
                alt="Arundathi Institute of Medical Sciences & Hospital"
                className="-ml-2 h-14 w-auto object-contain md:h-16"
              />
            </a>
            <ul className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#7DD3FC] transition-colors hover:border-[#7DD3FC] hover:bg-[#7DD3FC] hover:text-[#0d2346]"
                  >
                    <svg className="h-[18px] w-[18px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d={social.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Desktop: five columns with their headings on one line. Tablet: contact and map, then the three link lists.
              Phones: the lists pair up and the odd third one splits in two, so no row is half empty. */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-10 md:grid-cols-6 md:gap-x-8 xl:grid-cols-[1.45fr_1fr_1.1fr_0.95fr_1.5fr] xl:gap-x-10">
            <div className="col-span-2 md:col-span-3 xl:col-span-1">
              <h3 className={HEADING}>Contact Us</h3>
              <ul className="mt-5 flex flex-col gap-3.5">
                {contactRows.map(({ Icon, href, label, text }) => (
                  <li key={href}>
                    <a
                      href={href}
                      {...(href === MAPS_URL ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={`flex items-start gap-3 ${TEXT_LINK}`}
                    >
                      <Icon className={`${ICON} mt-0.5`} aria-hidden="true" />
                      <span className="min-w-0">
                        {label && <span className="block">{label}</span>}
                        <span className={href.startsWith("tel:") ? "whitespace-nowrap font-semibold text-white" : "break-words"}>{text}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {footerColumns.map((col, i) => (
              <div key={col.title} className={`md:order-2 md:col-span-2 xl:order-none xl:col-span-1 ${i === 2 ? "max-md:col-span-2" : ""}`}>
                <h3 className={HEADING}>{col.title}</h3>
                <ul className={`mt-5 flex flex-col gap-3.5 ${i === 2 ? "max-md:grid max-md:grid-cols-2 max-md:gap-x-6" : ""}`}>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className={TEXT_LINK}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="col-span-2 md:order-1 md:col-span-3 xl:order-none xl:col-span-1">
              <h3 className={HEADING}>Find Us on Map</h3>
              <div className="mt-5 overflow-hidden rounded-2xl border border-white/15">
                <iframe
                  src={MAPS_EMBED_URL}
                  title="Arundathi Institute of Medical Sciences"
                  aria-label="Map showing Arundathi Institute of Medical Sciences"
                  loading="lazy"
                  className="block h-60 w-full border-0"
                  allowFullScreen
                />
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-[#7DD3FC]"
              >
                Open in Google Maps for directions
                <ArrowUpRight className={ICON} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* The assistant button floats over this corner: room on the right here, and below on phones (footer padding). */}
          <div className="flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-[#C3D3EA] md:flex-row md:items-center md:justify-between md:pr-16 min-[1480px]:pr-0">
            <p>&copy; 2026 Arundathi Institute of Medical Sciences &amp; Hospital</p>
            <div className="flex items-center gap-5">
              <a href="/terms-and-conditions" className="transition-colors hover:text-[#7DD3FC]">
                Terms &amp; Conditions
              </a>
              <span className="h-4 w-px bg-white/25" aria-hidden="true" />
              <a href="/privacy-policy" className="transition-colors hover:text-[#7DD3FC]">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
