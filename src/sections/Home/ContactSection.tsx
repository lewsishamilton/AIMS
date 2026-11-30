import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { CONTACT, localDigits, telHref } from "../../data/siteInfo";
import { motion } from "motion/react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Loader2,
  AlertCircle,
  ChevronDown,
  Check,
  Copy,
  PhoneCall,
  GraduationCap,
} from "lucide-react";

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);

  const handleCopyNumber = (num: string) => {
    navigator.clipboard.writeText(num);
    setCopiedNumber(num);
    setTimeout(() => setCopiedNumber(null), 2500);
  };

  const copied = copiedNumber === localDigits(CONTACT.admissionsPhone);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const subjectOptions = [
    "General Inquiry",
    "Academic Admissions (MBBS / PG)",
    "Hospital & Patient Appointment",
    "Allied Health Sciences / Nursing",
    "Administrative Support",
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Spam trap: real visitors never see or fill the hidden "website" field; bots usually do.
    if ((e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value) {
      setIsSubmitted(true);
      return;
    }
    setIsSubmitting(true);
    setErrorMessage(null);
    setIsSubmitted(false);

    const targetEmail = CONTACT.email;
    const subjectLine = formData.subject
      ? `[AIMS Inquiry] ${formData.subject} - from ${formData.name}`
      : `[AIMS Inquiry] New Contact Message from ${formData.name}`;

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${targetEmail}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            subject: formData.subject || "General Inquiry",
            message: formData.message,
            _subject: subjectLine,
            _replyto: formData.email,
            _template: "table",
            _captcha: "false",
          }),
        }
      );

      const data = await response.json();

      // FormSubmit only delivers once arundathihospital@gmail.com has clicked its one-time
      // activation link. Until then it replies "needs Activation" and drops the message, so
      // treat that as a failure and fall back to the visitor's email app instead.
      const needsActivation = typeof data.message === "string" && /activat/i.test(data.message);
      if (response.ok && String(data.success) === "true" && !needsActivation) {
        setIsSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        throw new Error(data.message || "Unable to send message.");
      }
    } catch (err: unknown) {
      console.warn(
        "FormSubmit encountered an error, triggering mail client fallback:",
        err
      );
      // Fallback: trigger user's default email client pre-filled to arundathihospital@gmail.com
      const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(
        subjectLine
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nSubject: ${formData.subject || "General Inquiry"
        }\n\nMessage:\n${formData.message}`
      )}`;
      window.location.href = mailtoUrl;
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="atmos-cta relative overflow-x-clip scroll-mt-20 bg-white dark:bg-transparent pt-6 sm:pt-8 pb-16 sm:pb-24 lg:pb-28 tracking-[0.015em] transition-colors duration-300"
    >
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header: glowing pill, gradient title and accent bar. */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative text-center max-w-3xl mx-auto mb-12 sm:mb-14"
        >
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-6 -z-10 h-40 w-[28rem] max-w-full -translate-x-1/2 rounded-full bg-[#F97316]/10 blur-3xl dark:bg-[#F97316]/15" />
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/40 bg-[#F97316]/10 px-4 py-1.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.24em] text-[#EA580C] shadow-[0_0_24px_rgba(249,115,22,0.18)] dark:text-[#FDBA74]">
            <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-[#F97316]" />
            Get in touch
          </span>

          <h2 className="mt-5 font-['Manrope',sans-serif] text-4xl sm:text-5xl lg:text-[60px] font-extrabold text-[#0b1f45] dark:text-white leading-[1.05] tracking-tight">
            Contact{" "}
            <span className="bg-linear-to-r from-[#F97316] via-[#FB923C] to-[#2563EB] bg-clip-text text-transparent">Us</span>
          </h2>
          <span aria-hidden="true" className="mx-auto mt-5 block h-1.5 w-28 rounded-full bg-linear-to-r from-[#F97316] via-[#FB923C] to-[#2563EB]" />

          <p className="mt-5 text-[#1f2937] dark:text-slate-200 text-base sm:text-lg leading-relaxed font-medium">
            Have questions about admissions, medical departments, or healthcare
            services? Reach out to our dedicated team.
          </p>
        </motion.div>

        {/* ─── Admissions Enquiry Spotlight: light peach-orange card with navy text ─── */}
        <motion.div
          id="admissions-enquiry"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-10 sm:mb-14 scroll-mt-24 sm:scroll-mt-28"
        >
          <div className="relative isolate overflow-hidden rounded-[28px] border border-[#FDBA74]/60 bg-linear-to-br from-[#FFF7ED] via-[#FFEDD5] to-[#FED7AA] p-5 sm:p-7 lg:px-10 lg:py-9 text-[#0b1f45] shadow-[0_24px_55px_rgba(249,115,22,0.18)] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-12">
            {/* Decorative rings, glow and dotted texture */}
            <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full border-[22px] border-[#F97316]/10" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-56 w-56 rounded-full bg-[#FB923C]/25 blur-3xl" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 opacity-30"
              style={{ backgroundImage: "radial-gradient(rgba(249,115,22,0.35) 1px, transparent 1px)", backgroundSize: "18px 18px" }}
            />

            {/* Who to contact, and their number */}
            <div className="flex items-center gap-4 sm:gap-6 min-w-0">
              <div className="hidden sm:flex relative w-20 h-20 rounded-3xl bg-linear-to-br from-[#FB923C] to-[#EA580C] text-white items-center justify-center shrink-0 shadow-[0_12px_28px_rgba(234,88,12,0.35)]">
                <GraduationCap className="w-10 h-10" aria-hidden="true" />
                <span aria-hidden="true" className="absolute -right-1.5 -top-1.5 h-4 w-4 rounded-full bg-[#22C55E] ring-4 ring-[#FFEDD5]" />
              </div>
              <div className="min-w-0">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F97316]/15 px-3 py-1 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-[#C2410C] ring-1 ring-[#F97316]/35">
                  Admissions Enquiry
                </span>
                <h3 className="mt-2 font-['Manrope',sans-serif] text-3xl sm:text-[38px] font-extrabold tracking-tight leading-tight text-[#0b1f45]">
                  Dr.Ch.Achireddy
                </h3>
                <div className="mt-1.5 flex items-center gap-2">
                  <a
                    href={telHref(CONTACT.admissionsPhone)}
                    className="text-lg sm:text-2xl font-bold tracking-wide whitespace-nowrap text-[#C2410C] hover:underline underline-offset-4"
                  >
                    {CONTACT.admissionsPhone}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyNumber(localDigits(CONTACT.admissionsPhone))}
                    aria-label={copied ? "Number copied" : "Copy admissions number"}
                    title={copied ? "Copied" : "Copy number"}
                    className="relative shrink-0 w-9 h-9 rounded-xl after:absolute after:-inset-1.5 after:content-[''] bg-white text-[#0b1f45] ring-1 ring-[#F97316]/30 hover:bg-[#F97316] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* What you can do */}
            <div className="flex flex-col gap-3 w-full lg:w-[360px] shrink-0">
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <a
                  href={telHref(CONTACT.admissionsPhone)}
                  className="inline-flex items-center justify-center gap-2 min-h-13 px-3 rounded-2xl bg-linear-to-r from-[#F97316] to-[#EA580C] text-white hover:from-[#EA580C] hover:to-[#0b1f45] font-extrabold text-sm sm:text-base shadow-[0_10px_24px_rgba(234,88,12,0.35)] hover:-translate-y-0.5 transition-all duration-200 active:scale-[0.97]"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={`https://wa.me/91${localDigits(CONTACT.admissionsPhone)}?text=Hello%20Dr.%20Ch.%20Achireddy%20Sir,%20I%20am%20inquiring%20about%20admissions%20at%20AIMS.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-13 px-3 rounded-2xl bg-white hover:bg-[#FFF7ED] text-[#0b1f45] ring-1 ring-[#F97316]/30 shadow-[0_8px_18px_rgba(249,115,22,0.12)] font-extrabold text-sm sm:text-base hover:-translate-y-0.5 transition-all duration-200 active:scale-[0.97]"
                >
                  {/* WhatsApp logo in its own brand green. */}
                  <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                    <path fill="#25D366" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2z" />
                    <path fill="#fff" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>
              </div>
              <Link
                to="/admissions"
                className="group inline-flex items-center justify-center gap-1.5 py-1 text-sm font-bold text-[#9A3412] hover:text-[#0b1f45] transition-colors"
              >
                Admissions overview &amp; criteria
                <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Immersive navy panel: contact story and glass tiles on the left, a floating white form card on the right. */}
        <div className="relative isolate overflow-hidden rounded-[32px] bg-linear-to-br from-[#0b1f45] via-[#12306a] to-[#1b4596] p-5 sm:p-8 lg:p-12 shadow-[0_40px_90px_rgba(11,31,69,0.35)] dark:shadow-[0_40px_90px_rgba(0,0,0,0.6)]">
          {/* Backdrop: fine grid, orange and blue glows, and a slow-spinning ring. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.9) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />
          <div aria-hidden="true" className="pointer-events-none absolute -top-32 -left-24 -z-10 h-96 w-96 rounded-full bg-[#F97316]/25 blur-[110px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-[#3B82F6]/35 blur-[120px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-28 -top-28 -z-10 h-80 w-80 rounded-full border-[18px] border-dashed border-[#F97316]/15 animate-[spin_60s_linear_infinite]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* ─── Left: story + contact tiles ─── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 text-white"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F97316]/50 bg-[#F97316]/15 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FDBA74]">
              <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-[#F97316]" />
              Reach AIMS
            </span>
            <h3 className="mt-5 font-['Manrope',sans-serif] text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.1] tracking-tight">
              Let&apos;s start a{" "}
              <span className="bg-linear-to-r from-[#FFD08A] via-[#FB923C] to-[#F97316] bg-clip-text text-transparent">conversation</span>
            </h3>
            <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-white/75">
              Admissions, appointments or a quick question — our team replies promptly, and the hospital is open round the clock.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                { Icon: MapPin, label: "Campus", body: <p className="text-sm leading-relaxed text-white/90">{CONTACT.address}</p>, wide: true },
                {
                  Icon: Phone,
                  label: "Reception",
                  body: (
                    <a href={telHref(CONTACT.receptionPhone)} className="text-[15px] font-bold text-white hover:text-[#FDBA74] transition-colors whitespace-nowrap">
                      {CONTACT.receptionPhone}
                    </a>
                  ),
                },
                { Icon: Clock, label: "OPD Hours", body: <p className="text-sm font-semibold text-white/90">Mon – Sat · 9 AM – 4 PM</p> },
                {
                  Icon: Mail,
                  label: "Email",
                  body: (
                    <a href={`mailto:${CONTACT.email}`} className="break-all text-sm font-semibold text-white hover:text-[#FDBA74] transition-colors">
                      {CONTACT.email}
                    </a>
                  ),
                  wide: true,
                },
              ].map(({ Icon, label, body, wide }) => (
                <div
                  key={label}
                  className={`group flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F97316]/50 hover:bg-white/[0.1] ${wide ? "sm:col-span-2" : ""}`}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#FDBA74] to-[#EA580C] text-white shadow-[0_8px_18px_rgba(234,88,12,0.4)] transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#FB923C]">{label}</span>
                    <div className="mt-1">{body}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* 24/7 emergency call strip */}
            <a
              href={telHref(CONTACT.receptionPhone)}
              className="group mt-5 flex items-center justify-between gap-4 rounded-2xl bg-linear-to-r from-[#F97316] to-[#EA580C] px-5 py-4 shadow-[0_14px_30px_rgba(249,115,22,0.4)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span>
                <span className="block text-[11px] font-extrabold uppercase tracking-[0.2em] text-white/85">Emergency &amp; Ambulance</span>
                <span className="block text-lg font-extrabold text-white">Available 24 / 7</span>
              </span>
              <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#EA580C]">
                <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-white/60" />
                <PhoneCall className="relative h-5 w-5" />
              </span>
            </a>
          </motion.div>

          {/* ─── Right: floating form card ─── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative lg:col-span-7"
          >
            {/* Tilted orange card peeking out behind the form. */}
            <div aria-hidden="true" className="absolute inset-0 hidden translate-x-3 translate-y-3 rotate-2 rounded-[28px] bg-linear-to-br from-[#FB923C] to-[#EA580C] opacity-90 sm:block" />
            <div className="relative overflow-hidden rounded-[28px] bg-white dark:bg-[#0f1d32] p-6 sm:p-9 lg:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.3)]">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-[#F97316] via-[#FB923C] to-[#2563EB]" />
              <h3 className="font-['Manrope',sans-serif] text-xl sm:text-2xl font-bold text-[#1f3351] dark:text-white mb-2">
                Send Us a Message
              </h3>
              <p className="text-sm text-[#62748a] dark:text-slate-300 mb-6">
                Fill in your details below and our administration will get back
                to you promptly.
              </p>

              {/* Success Notification Alert */}
              {isSubmitted && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-200 flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <span className="font-bold block">
                      Message Sent Successfully!
                    </span>
                    <span>
                      Thank you for contacting us. Your message has been sent to{" "}
                      <span className="font-semibold text-emerald-950 dark:text-emerald-200">
                        {CONTACT.email}
                      </span>{" "}
                      and our team will respond to you promptly.
                    </span>
                  </div>
                </div>
              )}

              {/* Error Notification Alert */}
              {errorMessage && (
                <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <span className="font-bold block">
                      Notice Regarding Delivery
                    </span>
                    <span>{errorMessage}</span>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Spam trap, hidden from people and screen readers */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute -left-[9999px] h-px w-px opacity-0"
                />
                {/* Full Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-bold uppercase tracking-wider text-[#1f3351] dark:text-slate-200 mb-1.5"
                    >
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-[#f8fafc] dark:bg-white/5 border border-[#dce8ee] dark:border-white/15 text-[#1f3351] dark:text-white placeholder-[#94a3b8] dark:placeholder-slate-400 text-sm focus:bg-white dark:focus:bg-white/10 focus:border-[#1f3351] dark:focus:border-teal-400 focus:ring-2 focus:ring-[#1f3351]/10 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold uppercase tracking-wider text-[#1f3351] dark:text-slate-200 mb-1.5"
                    >
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. john@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#f8fafc] dark:bg-white/5 border border-[#dce8ee] dark:border-white/15 text-[#1f3351] dark:text-white placeholder-[#94a3b8] dark:placeholder-slate-400 text-sm focus:bg-white dark:focus:bg-white/10 focus:border-[#1f3351] dark:focus:border-teal-400 focus:ring-2 focus:ring-[#1f3351]/10 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Phone Number & Subject */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-bold uppercase tracking-wider text-[#1f3351] dark:text-slate-200 mb-1.5"
                    >
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl bg-[#f8fafc] dark:bg-white/5 border border-[#dce8ee] dark:border-white/15 text-[#1f3351] dark:text-white placeholder-[#94a3b8] dark:placeholder-slate-400 text-sm focus:bg-white dark:focus:bg-white/10 focus:border-[#1f3351] dark:focus:border-teal-400 focus:ring-2 focus:ring-[#1f3351]/10 outline-none transition-all"
                    />
                  </div>

                  <div className="relative" ref={dropdownRef}>
                    <label
                      id="subject-label"
                      className="block text-xs font-bold uppercase tracking-wider text-[#1f3351] dark:text-slate-200 mb-1.5"
                    >
                      Inquiry Subject
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsDropdownOpen((prev) => !prev)}
                      aria-haspopup="listbox"
                      aria-expanded={isDropdownOpen}
                      className={`w-full px-4 py-3 rounded-xl bg-[#f8fafc] dark:bg-white/5 border border-[#dce8ee] dark:border-white/15 text-sm flex items-center justify-between transition-all outline-none text-left cursor-pointer ${isDropdownOpen
                        ? "border-[#1f3351] dark:border-teal-400 ring-2 ring-[#1f3351]/10 bg-white dark:bg-white/10"
                        : "hover:border-[#1f3351]/40 dark:hover:border-white/30"
                        }`}
                    >
                      <span
                        className={
                          formData.subject
                            ? "text-[#1f3351] dark:text-white font-medium"
                            : "text-[#94a3b8] dark:text-slate-400"
                        }
                      >
                        {formData.subject || "Select an option"}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#62748a] dark:text-slate-400 transition-transform duration-200 shrink-0 ${isDropdownOpen
                          ? "rotate-180 text-[#1f3351] dark:text-teal-400"
                          : ""
                          }`}
                      />
                    </button>

                    {/* Custom Rounded Dropdown Menu */}
                    {isDropdownOpen && (
                      <div
                        role="listbox"
                        aria-labelledby="subject-label"
                        className="absolute z-50 left-0 right-0 mt-2 p-1.5 bg-white dark:bg-[#0f1d32] border border-[#dce8ee] dark:border-white/15 rounded-2xl shadow-xl backdrop-blur-md animate-in fade-in zoom-in-95 duration-150 overflow-hidden"
                      >
                        <div className="max-h-60 overflow-y-auto space-y-1">
                          {subjectOptions.map((option) => {
                            const isSelected = formData.subject === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onClick={() => {
                                  setFormData((prev) => ({
                                    ...prev,
                                    subject: option,
                                  }));
                                  setIsDropdownOpen(false);
                                }}
                                className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between transition-colors text-left cursor-pointer ${isSelected
                                  ? "bg-[#1f3351] text-white dark:bg-teal-500/20 dark:text-teal-300"
                                  : "text-[#1f3351] dark:text-slate-200 hover:bg-[#f1f5f9] dark:hover:bg-white/10"
                                  }`}
                              >
                                <span>{option}</span>
                                {isSelected && (
                                  <Check className="w-4 h-4 shrink-0 text-white dark:text-teal-300 ml-2" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Message Field */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-bold uppercase tracking-wider text-[#1f3351] dark:text-slate-200 mb-1.5"
                  >
                    Your Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Please write your inquiry or message here..."
                    className="w-full px-4 py-3 rounded-xl bg-[#f8fafc] dark:bg-white/5 border border-[#dce8ee] dark:border-white/15 text-[#1f3351] dark:text-white placeholder-[#94a3b8] dark:placeholder-slate-400 text-sm focus:bg-white dark:focus:bg-white/10 focus:border-[#1f3351] dark:focus:border-teal-400 focus:ring-2 focus:ring-[#1f3351]/10 outline-none transition-all resize-none"
                  />
                </div>

                {/* Send Button */}
                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#1f3351] dark:bg-teal-500 hover:bg-[#0d2346] dark:hover:bg-teal-400 text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all active:scale-[0.98] cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
