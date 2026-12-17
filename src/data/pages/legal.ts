import type { StaticPageDef } from "../../components/StaticPage";

// Drafted from what the site actually does (contact form via FormSubmit, theme saved in the browser,
// YouTube / Google Maps / CARTO / Google Fonts embeds, configurable analytics). Review before publishing.
export const LEGAL_PAGES: Record<string, StaticPageDef> = {
  "/terms-and-conditions": {
    eyebrow: "Legal",
    title: "Terms & Conditions",
    subtitle:
      "The terms on which Arundathi Institute of Medical Sciences & Hospital makes this website available. By using the site you accept them.",
    sections: [
      {
        title: "About This Website",
        content:
          "This website is published by Arundathi Institute of Medical Sciences & Hospital, Beside MLRIT, Dundigal, Gandi Maisamma, Medchal-Malkajgiri District, Telangana 500043. It provides information about the institute's academic programmes, admissions, hospital services and campus.",
        layout: "full",
      },
      {
        title: "Not Medical Advice",
        content:
          "Information on this website is general and is not a substitute for consultation with a qualified doctor. Do not use it to diagnose or treat any condition. In an emergency, come to the casualty department, which is open 24×7.",
        layout: "half",
      },
      {
        title: "Accuracy of Information",
        content:
          "We work to keep timings, fees, seat matrices, faculty lists and other details current, but they can change. Statutory notifications from the National Medical Commission, KNRUHS and the State Government always prevail over anything stated here. Please confirm important details with the relevant office before acting on them.",
        layout: "half",
      },
      {
        title: "Documents and Forms",
        content:
          "Copies of approvals, certificates, forms and the brochure are provided for reference. Originals can be inspected at the administrative office on request. Forms must be completed and submitted exactly as their instructions require.",
        layout: "half",
      },
      {
        title: "Use of Content",
        content:
          "Text, photographs, logos and documents on this site belong to the institute or are used with permission. You may view, download and print them for personal, non-commercial use. Any other use requires our written permission.",
        layout: "half",
      },
      {
        title: "Links and Embedded Services",
        content:
          "The site links to and embeds third-party services such as YouTube videos, Google Maps and Street View tours, and university and regulator websites. We are not responsible for their content, availability or privacy practices.",
        layout: "full",
      },
      {
        title: "Acceptable Use",
        bullets: [
          "Do not submit false, misleading or offensive information through the contact form",
          "Do not attempt to disrupt, overload or gain unauthorised access to the website",
          "Do not copy content from the site in bulk or republish it as your own",
        ],
        layout: "full",
      },
      {
        title: "Changes to These Terms",
        content:
          "We may update these terms from time to time. The version published on this page applies from the date it is posted. These terms are governed by the laws of India.",
        layout: "full",
      },
    ],
    quickLinks: [
      { name: "Privacy Policy", path: "/privacy-policy" },
      { name: "Contact", path: "/contact" },
      { name: "Citizen Charter", path: "/patient-care/citizen-charter" },
    ],
  },

  "/privacy-policy": {
    eyebrow: "Legal",
    title: "Privacy Policy",
    subtitle:
      "What personal information this website collects, why, and how it is handled.",
    sections: [
      {
        title: "Information You Send Us",
        content:
          "We collect what you type into the forms on this website: the contact form, the admission enquiry, the complaints and feedback form (including any photos you attach) and the faculty application. Each is delivered to the institute by email through FormSubmit, a third-party form-delivery service, and is used to deal with your enquiry, complaint or application.",
        layout: "full",
      },
      {
        title: "Cookies We Use With Your Permission",
        content:
          "Optional cookies stay off until you allow them in the cookie popup. Analytics: Google Analytics (_ga cookies, kept for up to two years) counts visits to public pages and taps on phone and WhatsApp links. Advertising: Google Ads (_gcl cookies, kept for about 90 days) shows us which of our Google adverts lead to visits and calls; we do not use it to personalise adverts. Google receives the address of the page you are on and technical details such as your IP address. We do not send what you type into our forms to either service. Google Tag Manager, which helps run these tools, loads only if you allow both.",
        layout: "half",
      },
      {
        title: "Essential Storage",
        content:
          "Your light or dark mode choice and your cookie choices are saved in your own browser so the site remembers them. They are never sent to us, and clearing your browser data removes them. We ask about cookies again after a year. You can change your choices at any time with Cookie Settings at the foot of this page; turning a category off also deletes the cookies it saved on this site.",
        layout: "half",
      },
      {
        title: "Third-Party Services",
        bullets: [
          "YouTube (privacy-enhanced mode) for patient testimonial videos",
          "Google Maps and Street View for the location map and virtual tours",
          "CARTO map tiles for the bus routes map",
          "Google Fonts for the website's typefaces",
        ],
        layout: "full",
      },
      {
        title: "How These Services Use Data",
        content:
          "When a page loads one of these services, your browser connects to that provider, which receives technical details such as your IP address and may set its own cookies under its own privacy policy. The YouTube player only loads when you open a video.",
        layout: "full",
      },
      {
        title: "Patient Records",
        content:
          "This policy covers the website only. Medical records created during treatment at the hospital are kept confidential and handled under the hospital's medical records procedures. They are never published on this website.",
        layout: "half",
      },
      {
        title: "Your Choices and Contact",
        content:
          "To ask what information we hold from a form you sent us, or to have it deleted, email arundathihospital@gmail.com or write to the institute at Beside MLRIT, Dundigal, Gandi Maisamma, Medchal-Malkajgiri District, Telangana 500043.",
        layout: "half",
      },
      {
        title: "Changes to This Policy",
        content:
          "We will update this page if the website's handling of information changes. The version published here is the one that applies.",
        layout: "full",
      },
    ],
    quickLinks: [
      { name: "Terms & Conditions", path: "/terms-and-conditions" },
      { name: "Contact", path: "/contact" },
      { name: "Complaints & Feedback", path: "/patient-care/feedback" },
    ],
  },
};
