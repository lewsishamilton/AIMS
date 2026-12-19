import meuPdf from "../assets/MEU.pdf";
import scientificPdf from "../assets/Scientific-committee.pdf";
import antiRaggingPdf from "../assets/Anti Ragging Committee.pdf";
import ethicsPdf from "../assets/Ethics Committee.pdf";
import poshInternalPdf from "../assets/POSH internal committee.pdf";
import pharmacovigilancePdf from "../assets/pharmacvigilance committee.pdf";
import disciplinaryPdf from "../assets/Disciplinary committee.pdf";

export interface CommitteeMember {
  name: string;
  designation?: string;
  department?: string;
  role: string;
  /** What the member represents on the committee, shown as a soft tag (e.g. "Legal Expert"). */
  focus?: string;
}

export interface Committee {
  path: string;
  title: string;
  subtitle: string;
  pdfUrl: string;
  /** When given, the page shows these members as a designed roster instead of the PDF (no signatures). */
  members?: CommitteeMember[];
  /** Date the committee was constituted, as printed on its order. */
  constitutedOn?: string;
  /** Short facts from the order (e.g. governing guidelines, tenure), shown as chips under the title. */
  notes?: string[];
}

/** Each committee page shows its constitution PDF. App.tsx and the SEO metadata both read this list. */
export const COMMITTEES: Committee[] = [
  {
    path: "/committess/meu",
    title: "Medical Educational Unit",
    subtitle:
      "Enhancing the quality of medical education through innovative teaching methodologies, curriculum development, faculty training, student-centered learning and continuous assessment to foster academic excellence and professional growth",
    pdfUrl: meuPdf,
    constitutedOn: "17-08-2026",
    // From the MEU composition order dated 17-08-2026 (names and roles only).
    members: [
      { name: "Dr. B. Devanand", designation: "Dean", role: "Chairman" },
      { name: "Dr. A. Suma Preethi", designation: "Principal, In-charge", role: "Vice-Chairman" },
      { name: "Dr. B. Sudhakar Babu", designation: "Professor & HOD", department: "Community Medicine", role: "Co-ordinator" },
      { name: "Dr. Sonal Onkar Dayama", designation: "Associate Professor", department: "Community Medicine", role: "Co-Co-ordinator" },
      { name: "Dr. T. Vijay", designation: "Professor", department: "Anaesthesia", role: "Co-Co-ordinator" },
      { name: "Dr. S. Radha", designation: "Professor & HOD", department: "Pathology", role: "Member" },
      { name: "Dr. Fazeel Zubair Ahmed", designation: "Professor & HOD", department: "Pharmacology", role: "Member" },
      { name: "Dr. D. Swetha", designation: "Associate Professor", department: "Community Medicine", role: "Member" },
      { name: "Dr. Rajesh Jinka", designation: "Professor", department: "General Surgery", role: "Member" },
      { name: "Dr. V. Jayasree", designation: "Associate Professor", department: "Obstetrics & Gynaecology", role: "Member" },
    ],
  },
  {
    path: "/committess/scientific",
    title: "Scientific Committee",
    subtitle:
      "Fostering a culture of scientific inquiry, research and innovation by encouraging academic collaboration, supporting research methodology, promoting evidence-based practices and advancing knowledge in medical and pharmaceutical sciences",
    pdfUrl: scientificPdf,
    constitutedOn: "30-07-2026",
    // From the Scientific Committee constitution order dated 30-07-2026 (names and positions only).
    members: [
      { name: "Dr. B. Devanand", designation: "Dean", role: "Chairman" },
      { name: "Dr. A. Suma Preethi", designation: "Principal", role: "Vice-Chairman" },
      { name: "Dr. Lalitha Devi Seerla", department: "Biochemistry", role: "Member Secretary" },
      { name: "Dr. T. Vijay Kumar", department: "Anaesthesiology", role: "Member" },
      { name: "Dr. Ramireddy Krishna Chaitanya", department: "Gastroenterology", role: "Member" },
      { name: "Dr. K. S. P. Prashanth", department: "General Medicine", role: "Member" },
      { name: "Dr. O. Phalguna", department: "Paediatrics", role: "Member" },
      { name: "Dr. D. T. V. Naresh", department: "Pharmacology", role: "Member" },
      { name: "Dr. D. Santhoshi Roopa", department: "Pharmacology", role: "Member" },
      { name: "Dr. K. Shilpa Madhuri", department: "Pathology", role: "Member" },
      { name: "Dr. M. Venkateshwarlu", department: "Microbiology", role: "Member" },
      { name: "Dr. Nuzath Shaik", department: "Pathology", role: "Member" },
      { name: "Dr. Beena T B", department: "Biochemistry", role: "Member" },
      { name: "Dr. Samiya", department: "Social & Preventive Medicine", role: "Member" },
      { name: "Dr. A. Lavanya", designation: "Biostatistician", role: "Member" },
    ],
  },
  {
    path: "/committess/anti-ragging",
    title: "Anti Ragging Committee",
    subtitle:
      "Ensuring a safe, inclusive and respectful academic environment through awareness programmes, preventive measures, student counselling and effective monitoring while promoting dignity, equality, mutual respect and a campus culture free from ragging",
    pdfUrl: antiRaggingPdf,
    constitutedOn: "05-07-2026",
    // From the Anti-Ragging Committee constitution order dated 05.07.2026 (names and roles only).
    members: [
      { name: "Dr. B. Devanand", designation: "Dean", role: "Chairman" },
      { name: "Dr. A. Suma Preethi", designation: "Principal, In-charge", role: "Vice-Chairman" },
      { name: "Dr. S. Radha", designation: "Professor & HOD", department: "Pathology", role: "Member Secretary" },
      { name: "Dr. Mounika", designation: "Assistant Professor", department: "Psychiatry", role: "Member" },
      { name: "Dr. K. Vijay Kumar", designation: "Professor & HOD", department: "Anatomy", role: "Member" },
      { name: "Dr. S. Lalitha Devi", designation: "Professor", department: "Biochemistry", role: "Member" },
      { name: "Dr. P. Anil Kumar", designation: "Assistant Professor", department: "Biochemistry", role: "Member" },
      { name: "Mr. Ratna Satish", designation: "Administrative Officer", role: "Member" },
      { name: "Mrs. Sudha Rani", role: "Member" },
      { name: "Mr. G. Rana Prathap", role: "Member" },
    ],
  },
  {
    path: "/committess/ethics",
    title: "Ethics Committee",
    subtitle:
      "Upholding ethical principles in medical education, research and healthcare by protecting the rights, safety and dignity of individuals, promoting responsible scientific conduct, ensuring informed consent and encouraging integrity in professional practice",
    pdfUrl: ethicsPdf,
    constitutedOn: "14-07-2026",
    notes: ["As per ICMR guidelines", "Tenure: 3 years"],
    // From the Institutional Ethics Committee office order dated 14 July 2026 (names and roles only).
    members: [
      { name: "Dr. Anand Pyati", designation: "Additional Professor", department: "Biochemistry, AIIMS Bibinagar", role: "Chairperson (External)" },
      { name: "Dr. B. Devanand", designation: "Dean", role: "Chairperson (Internal)" },
      { name: "Dr. A. Suma Preethi", designation: "Principal", role: "Vice Chairperson" },
      { name: "Dr. Fazeel Zubair Ahmed", designation: "Professor & Head", department: "Pharmacology", role: "Member Secretary (Clinician)" },
      { name: "Dr. S. Radha", designation: "Professor & Head", department: "Pathology", role: "Member" },
      { name: "Dr. T. Vijay Kumar", designation: "Professor & Head", department: "Anaesthesia", role: "Member (Clinician)" },
      { name: "Dr. Shyamala", designation: "Associate Professor", department: "Radiology", role: "Member (Clinician)" },
      { name: "Dr. G. Sirisha", designation: "Professor", department: "Pharmacology", role: "Member (Basic Medical Scientist)" },
      { name: "Dr. D. Swetha", designation: "Associate Professor", role: "Member (Basic Medical Scientist)" },
      { name: "Dr. Pranavanth", designation: "Assistant Professor", role: "Member" },
      { name: "Mr. Tagore Bala", designation: "Advocate", role: "Member (Legal Expert)" },
      { name: "Mr. Eshwar Lingam", designation: "Representative Philosopher / Theologian / NGO / Ethicist", role: "Member (Social Scientist)" },
      { name: "Mr. Nagu", designation: "Layperson", role: "Member (Community Person)" },
    ],
  },
  {
    path: "/committess/posh-internal",
    title: "POSH Internal Committee",
    subtitle:
      "Promoting a safe, inclusive and dignified educational and working environment through awareness initiatives, prevention of sexual harassment, confidential complaint handling and appropriate redressal mechanisms while safeguarding the rights and well-being of every individual",
    pdfUrl: poshInternalPdf,
    constitutedOn: "25-06-2026",
    notes: ["POSH Act 2013 & UGC Regulations 2015", "Complaints: arundathihospital@gmail.com"],
    // From the POSH Internal Committee office order dated 25 June 2026 (names and roles only).
    members: [
      { name: "Dr. A. Suma Preethi", designation: "Professor", role: "Presiding Officer (Chairperson)" },
      { name: "Dr. Radha", designation: "Professor", role: "Member", focus: "Pre / Para-Clinical Department" },
      { name: "Dr. T. Vijay Kumar", designation: "Professor", role: "Member", focus: "Clinical Department" },
      { name: "Mrs. Ravuri Suez", designation: "Director, Marpu Trust", role: "External Member", focus: "NGO / POSH Expert" },
      { name: "Dr. Lalitha Devi", designation: "Professor", role: "Member", focus: "Women's Issues / Social Work / Counselling" },
      { name: "Mrs. Kaveri", designation: "Professor", role: "Member", focus: "Nursing Superintendent / Chief Nursing Officer" },
      { name: "Mr. Tagore Bala", role: "Member", focus: "Women's Rights / Legal Experience" },
      { name: "Mrs. Sudha Rani", designation: "HR", role: "Member", focus: "Administrative Officer / HR Representative" },
      { name: "Subbalaxmi", role: "Member", focus: "Lady Hostel Warden" },
      { name: "Dr. Mounika", role: "Member", focus: "Counsellor / Psychologist" },
      { name: "Dr. Asiya Ameera", designation: "Senior Resident", role: "Member", focus: "Female Resident Doctor Representative" },
      { name: "Ms. Janaki", role: "Member", focus: "Female UG Student Representative" },
      { name: "Swathi", designation: "Technician", role: "Member", focus: "Female Non-Teaching Staff Representative" },
    ],
  },
  {
    path: "/committess/pharmacovigilance",
    title: "Pharmacovigilance Committee",
    subtitle:
      "Strengthening patient safety and the responsible use of medicines through adverse drug reaction reporting, drug safety monitoring, identification and assessment of medication-related risks, rational drug use and continuous improvement in pharmaceutical care",
    pdfUrl: pharmacovigilancePdf,
    // From the Pharmacovigilance Committee order (names, designations and departments only; the order is undated).
    members: [
      { name: "Dr. B. Devanand", designation: "Dean", role: "Chairman" },
      { name: "Dr. Fazeel Zubair", designation: "Professor & HOD", department: "Pharmacology", role: "Member Secretary cum Co-ordinator" },
      { name: "Dr. D. T. V. Naresh", department: "Pharmacology", role: "Deputy Co-ordinator" },
      { name: "Dr. P. Rajendra", department: "Orthopaedics", role: "Member" },
      { name: "Dr. Abhilasha", department: "Obstetrics & Gynaecology", role: "Member" },
      { name: "Dr. O. Falguna", department: "Paediatrics", role: "Member" },
      { name: "Dr. K. S. P. Prashanth", department: "General Medicine", role: "Member" },
      { name: "Dr. Chakravarthy", department: "General Surgery", role: "Member" },
      { name: "Dr. S. Bala Murali Mohan", department: "Pharm. D / Pharmacy Practice", role: "Member" },
      { name: "Mrs. Shravanthi", department: "Medical and Surgical Nursing", role: "Member" },
    ],
  },
  {
    path: "/committess/disciplinary",
    title: "Disciplinary Committee",
    subtitle:
      "Promoting academic integrity, professional responsibility and adherence to institutional rules through fair disciplinary procedures, awareness of student responsibilities, ethical conduct and constructive guidance to maintain a harmonious, respectful and well-disciplined campus community",
    pdfUrl: disciplinaryPdf,
    constitutedOn: "05-07-2026",
    // From the Disciplinary Committee constitution order dated 05.07.2026 (names and roles only).
    members: [
      { name: "Dr. B. Devanand", designation: "Dean", role: "Chairman" },
      { name: "Dr. A. Suma Preethi", designation: "Principal, In-charge", role: "Vice-Chairman" },
      { name: "Dr. S. Radha", designation: "Professor & HOD", department: "Pathology", role: "Member Secretary" },
      { name: "Dr. Mounika", designation: "Assistant Professor", department: "Psychiatry", role: "Member" },
      { name: "Dr. K. Vijay Kumar", designation: "Professor & HOD", department: "Anatomy", role: "Member" },
      { name: "Dr. S. Lalitha Devi", designation: "Professor", department: "Biochemistry", role: "Member" },
      { name: "Dr. P. Anil Kumar", designation: "Assistant Professor", department: "Biochemistry", role: "Member" },
      { name: "Mr. Ratna Satish", designation: "Administrative Officer", role: "Member" },
      { name: "Mrs. Sudha Rani", role: "Member" },
      { name: "Mr. G. Rana Prathap", role: "Member" },
    ],
  },
];
