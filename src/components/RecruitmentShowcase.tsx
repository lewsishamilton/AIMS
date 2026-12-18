import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import poster from "../assets/careers/recruitment-notification.webp";
import {
  BLANK_FORM_FILENAME,
  BLANK_FORM_URL,
  COLLEGE_POSTAL_ADDRESS,
  RECRUITMENT_DEPARTMENTS,
  RECRUITMENT_EMAIL,
  RECRUITMENT_OPENINGS,
  RECRUITMENT_PHONES,
} from "../data/facultyApplication";
import { telHref } from "../data/siteInfo";

/**
 * The Careers page: current openings, how to apply and who to contact, set out as a plain notice.
 * Every fact comes from the recruitment poster, which opens full size from the contact panel.
 */

function Lightbox({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Recruitment notification poster"
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close poster"
        className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white text-[#1f3351] shadow-lg"
      >
        <X className="h-5 w-5" />
      </button>
      <img
        src={poster}
        alt="Arundathi Institute of Medical Sciences recruitment notification"
        className="max-h-[92svh] w-auto max-w-full rounded-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />
    </div>,
    document.body
  );
}

const HEADING = "font-['Manrope',sans-serif] font-extrabold text-[#0d2346] dark:text-white";
const BODY = "text-base leading-relaxed text-[#33445c] dark:text-slate-300";
const LINK =
  "font-semibold text-[#1d4f9c] underline decoration-[#1d4f9c]/35 underline-offset-4 transition-colors hover:decoration-current dark:text-[#7DD3FC] dark:decoration-[#7DD3FC]/40";
const BUTTON =
  "inline-flex min-h-11 items-center justify-center rounded-full bg-[#0d2346] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#1d4f9c] dark:bg-white dark:text-[#0d2346] dark:hover:bg-[#7DD3FC]";

const cvLink = (post: string) => `mailto:${RECRUITMENT_EMAIL}?subject=${encodeURIComponent(`Job application: ${post}`)}`;

function Opening({ title, children, action }: { title: string; children: ReactNode; action: ReactNode }) {
  return (
    <li className="grid gap-x-10 gap-y-4 border-t border-[#0d2346]/15 py-8 lg:grid-cols-[240px_minmax(0,1fr)_200px] dark:border-white/15">
      <h3 className={`${HEADING} text-xl sm:text-[22px]`}>{title}</h3>
      <div className={BODY}>{children}</div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:flex-col lg:items-start">{action}</div>
    </li>
  );
}

export default function RecruitmentShowcase() {
  const [posterOpen, setPosterOpen] = useState(false);
  const [faculty, ...staff] = RECRUITMENT_OPENINGS;

  return (
    <div className="space-y-16 sm:space-y-20">
      <section aria-labelledby="openings-heading">
        <h2 id="openings-heading" className={`${HEADING} text-3xl sm:text-4xl`}>
          Current openings
        </h2>
        <p className={`${BODY} mb-8 mt-3 max-w-[65ch] sm:text-lg`}>
          We are recruiting faculty, nursing staff and computer operators for the college and hospital at Dundigal.
        </p>

        <ul className="border-b border-[#0d2346]/15 dark:border-white/15">
          <Opening
            title={faculty.title}
            action={
              <>
                <Link to="/careers/teaching/apply" className={BUTTON}>
                  Apply online
                </Link>
                <a href={BLANK_FORM_URL} download={BLANK_FORM_FILENAME} className={LINK}>
                  Download form (PDF)
                </a>
              </>
            }
          >
            <p className="font-semibold text-[#0d2346] dark:text-white">
              Professor, Associate Professor, Assistant Professor and Senior Resident
            </p>
            <p className="mt-4">In these {RECRUITMENT_DEPARTMENTS.length} departments:</p>
            <ul className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3">
              {RECRUITMENT_DEPARTMENTS.map((department) => (
                <li key={department}>{department}</li>
              ))}
            </ul>
          </Opening>

          {staff.map(({ key, title, lines: [qualification, ...details] }) => (
            <Opening
              key={key}
              title={title}
              action={
                <a href={cvLink(title)} className={BUTTON}>
                  Email your CV
                </a>
              }
            >
              <p className="font-semibold text-[#0d2346] dark:text-white">{qualification}</p>
              {details.map((detail) => (
                <p key={detail} className="mt-1">
                  {detail}
                </p>
              ))}
            </Opening>
          ))}
        </ul>
      </section>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
        <section aria-labelledby="apply-heading">
          <h2 id="apply-heading" className={`${HEADING} text-2xl sm:text-3xl`}>
            How to apply
          </h2>
          <dl className="mt-6 max-w-[65ch] space-y-6">
            <div>
              <dt className={`${HEADING} text-lg`}>Walk in</dt>
              <dd className={`${BODY} mt-1`}>
                Interviews are held at the Dean's Office, {COLLEGE_POSTAL_ADDRESS}.
              </dd>
            </div>
            <div>
              <dt className={`${HEADING} text-lg`}>Online, for faculty posts</dt>
              <dd className={`${BODY} mt-1`}>
                Fill in the{" "}
                <Link to="/careers/teaching/apply" className={LINK}>
                  faculty application form
                </Link>{" "}
                on this website.
              </dd>
            </div>
            <div>
              <dt className={`${HEADING} text-lg`}>By email</dt>
              <dd className={`${BODY} mt-1`}>
                Send your CV to{" "}
                <a href={`mailto:${RECRUITMENT_EMAIL}`} className={`${LINK} break-words`}>
                  {RECRUITMENT_EMAIL}
                </a>{" "}
                and name the post you are applying for.
              </dd>
            </div>
          </dl>
        </section>

        <aside
          aria-labelledby="recruitment-contact-heading"
          className="self-start rounded-2xl border border-[#0d2346]/12 bg-white p-6 sm:p-8 dark:border-white/15 dark:bg-white/[0.04]"
        >
          <h2 id="recruitment-contact-heading" className={`${HEADING} text-xl`}>
            Questions about a post?
          </h2>
          <p className={`${BODY} mt-2`}>Call the recruitment team.</p>
          <ul className="mt-4 space-y-2">
            {RECRUITMENT_PHONES.map((phone) => (
              <li key={phone}>
                <a
                  href={telHref(phone)}
                  className="inline-flex min-h-11 items-center text-xl font-bold tabular-nums text-[#0d2346] transition-colors hover:text-[#1d4f9c] dark:text-white dark:hover:text-[#7DD3FC]"
                >
                  {phone}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setPosterOpen(true)}
            className={`${LINK} mt-4 min-h-11 cursor-pointer border-0 bg-transparent p-0 text-left text-base`}
          >
            View the recruitment poster
          </button>
        </aside>
      </div>

      {posterOpen && <Lightbox onClose={() => setPosterOpen(false)} />}
    </div>
  );
}
