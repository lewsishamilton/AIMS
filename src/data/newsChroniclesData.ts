import chronicle1 from "../assets/News/chronicle-1.webp";
import chronicle2 from "../assets/News/chronicle-2.webp";
import chronicle3 from "../assets/News/chronicle-3.webp";
import chronicle4 from "../assets/News/chronicle-4.webp";
import chronicle5 from "../assets/News/chronicle-5.webp";
import chronicle6 from "../assets/News/chronicle-6.webp";
import chronicle7 from "../assets/News/chronicle-7.png";
import chronicle8 from "../assets/News/chronicle-8.webp";
import chronicle9 from "../assets/News/chronicle-9.webp";
import chronicle10 from "../assets/News/chronicle-10.webp";
import chronicle11 from "../assets/News/chronicle-11.webp";
import chronicle12 from "../assets/News/chronicle-12.webp";
import chronicle13 from "../assets/News/chronicle-13.webp";
import chronicle14 from "../assets/News/chronicle-14.webp";
import chronicle15 from "../assets/News/chronicle-15.webp";
import image1 from "../assets/News/image-1.webp";
import image2 from "../assets/News/image-2.webp";
import image3 from "../assets/News/image-3.webp";

export interface ChronicleItem {
  id: number;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  tags: string[];
  description: string;
  supportingContent: string[];
  /** Full clipping, shown in "View Full Clipping". */
  image: string;
  /** 4:3 card thumbnail (headline over photo) when the clipping itself crops badly in the card. */
  cardImage?: string;
}

export interface GalleryFrame {
  id: string;
  tag: string;
  label: string;
  caption: string;
  image: string;
}

export const chronicles: ChronicleItem[] = [
  {
    id: 1,
    number: "01",
    title: "WOMEN'S HEALTH & PREVENTIVE WELLNESS",
    subtitle: "INTERNATIONAL WOMEN'S DAY INITIATIVE",
    category: "WOMEN'S HEALTH",
    tags: ["Women's Health", "IWD"],
    description: "Arundathi Institute of Medical Sciences (AIMS) marked International Women’s Day (IWD) with an engaging, educational event centered on women's health and well-being.",
    supportingContent: [
      "The initiative highlighted the critical need for proactive health literacy and preventive screenings across all stages of life. Through interactive clinical counseling and educational displays, medical faculty addressed pervasive yet often overlooked concerns, emphasizing timely diagnostic evaluations and routine health consultations.",
      "By fostering open discussions on nutrition, lifestyle management, and holistic wellness, the institution reaffirmed its commitment to community-wide health advocacy. The observance served as an enduring reminder of the importance of encouraging women to prioritize their personal physical and emotional well-being."
    ],
    image: chronicle1
  },
  {
    id: 2,
    number: "02",
    title: "FREE PEDIATRIC CAMP FOR ORPHAN CHILDREN",
    subtitle: "COMMUNITY OUTREACH INITIATIVE",
    category: "COMMUNITY HEALTH",
    tags: ["Medical Camp", "Social Outreach"],
    description: "On the occasion of the birthday of K. T. Rama Rao (KTR)—Minister for IT and Municipal Administration, and BRS Party Working President—a free medical check-up camp was organized for orphan children.",
    supportingContent: [
      "Organized as a dedicated social outreach initiative, the camp provided comprehensive clinical screenings and diagnostic evaluations for young children residing in local welfare homes. The effort focused on early detection of common developmental and nutritional concerns, ensuring that vulnerable youth receive attentive medical care.",
      "Such community-oriented clinical programs underscore the vital role healthcare institutions play in bridging systemic accessibility gaps. By delivering essential consultations and necessary medications directly to underserved children, the camp reflected a sustained institutional dedication to public health equity."
    ],
    image: chronicle2
  },
  {
    id: 3,
    number: "03",
    title: "PHILANTHROPIC HEALTHCARE & SOCIAL WELFARE",
    subtitle: "ACCESSIBLE COMMUNITY HEALTHCARE MODEL",
    category: "SOCIAL WELFARE",
    tags: ["Social Welfare", "Healthcare Model"],
    description: "In an era where education and medical treatments have become highly commercialized, the services rendered by the Marri family stand out as a model for social welfare across the region.",
    supportingContent: [
      "Their philanthropic approach to institutional healthcare has continually prioritized social responsibility, ensuring that quality treatment and diagnostic services remain accessible to families from all socioeconomic backgrounds. This patient-first philosophy counters prevailing commercialization by placing human healing and community well-being above fiscal considerations.",
      "Through sustained institutional patronage and compassionate clinical leadership, this model of service continues to impact the wider region. It serves as an enduring reminder of the foundational responsibility medical and academic establishments hold in uplifting surrounding communities through accessible care."
    ],
    image: chronicle3
  },
  {
    id: 4,
    number: "04",
    title: "OCCUPATIONAL HEALTH CAMP FOR JOURNALISTS",
    subtitle: "TUWJ COLLABORATIVE WELLNESS",
    category: "JOURNALIST HEALTH",
    tags: ["Health Camp", "TUWJ"],
    description: "A free health camp was organized at Arundathi Hospital (located in Dundigal) specifically for working journalists under the leadership of the Telangana Union of Working Journalists (TUWJ), Medchal District Chapter.",
    supportingContent: [
      "Recognizing the demanding schedules, occupational stress, and irregular hours inherent in media reporting, the dedicated camp offered journalists streamlined access to multispecialty consultations and vital health screenings. The initiative emphasized the importance of regular clinical check-ups for working professionals who frequently postpone routine medical care.",
      "Collaborations between professional associations like TUWJ and tertiary medical facilities play a crucial role in promoting sustained occupational health and preventive wellness. The camp facilitated personalized diagnostic guidance, empowering media personnel to take proactive measures for their long-term health."
    ],
    image: chronicle4
  },
  {
    id: 5,
    number: "05",
    title: "MEDICAL SOLIDARITY & DOCTOR SAFETY REFORMS",
    subtitle: "INSTITUTIONAL VOICES FOR JUSTICE",
    category: "INSTITUTIONAL VOICES",
    tags: ["Medical Community", "Solidarity"],
    description: "Protests were held across multiple medical institutes in the Quthbullapur, Dundigal, and Kompally regions against the horrific rape and murder of a trainee postgraduate doctor at RG Kar Medical College in Kolkata.",
    supportingContent: [
      "Resident doctors, senior faculty, and clinical staff assembled in collective solidarity to voice profound concern over workplace vulnerabilities faced by medical trainees and healthcare workers nationwide. The peaceful demonstrations underscored urgent calls for systemic legal protections and immediate accountability.",
      "The widespread institutional response brought to the forefront critical imperatives surrounding institutional security, secure duty environments, and institutional safety measures across teaching hospitals. Medical fraternity members stood unified in demanding institutional reforms that guarantee a safe, dignified working environment for all healthcare professionals."
    ],
    image: chronicle5
  },
  {
    id: 6,
    number: "06",
    title: "ADVANCED CLINICAL CARE & INFRASTRUCTURE",
    subtitle: "TERTIARY HEALTHCARE EXCELLENCE",
    category: "HEALTHCARE SERVICES",
    tags: ["Hospital Facilities", "Specialized Care"],
    description: "Marri Laxman Reddy, Chairman of Arundathi Hospital, welcomed the MLA and briefed him on the various healthcare services, advanced equipment, and specialized departments operating in the hospital.",
    supportingContent: [
      "The comprehensive briefing highlighted the hospital's clinical infrastructure, including advanced surgical suites, modern diagnostic facilities, and round-the-clock emergency departments. Institutional leadership demonstrated how modern medical technology is integrated with compassionate patient care to serve the wider regional population.",
      "Engagements between public representatives and medical leaders foster vital coordination in identifying community health priorities and expanding healthcare access. The walkthrough reaffirmed the hospital's ongoing mission to provide high-standard tertiary medical treatments and specialized clinical care within reach of all citizens."
    ],
    image: chronicle6
  },
  {
    id: 7,
    number: "07",
    title: "FOURTH MBBS BATCH INAUGURATED",
    subtitle: "ACADEMIC MILESTONE 2026-27",
    category: "MEDICAL EDUCATION",
    tags: ["MBBS Batch", "Medical Education"],
    description: "Arundathi Institute of Medical Sciences (AIMS), Dundigal, inaugurated its fourth batch of MBBS students for the academic year 2026-2027, marking another milestone in the institution's medical education journey.",
    supportingContent: [
      "Dr. Raja Rao, Principal and ADME of Osmania Medical College, Koti, attended as chief guest and appreciated the facilities available at AIMS, particularly the hospital's free medical care for patients. He commended the management for its commitment to making healthcare accessible to the poor and needy.",
      "Founder Secretary Marri Rajashekar Reddy reiterated the institution's commitment to affordable healthcare. The incoming batch joins a growing academic community that pairs rigorous clinical training with a strong ethos of service to the region."
    ],
    image: chronicle7
  },
  {
    id: 8,
    number: "08",
    title: "FOURTH MBBS BATCH WELCOMED",
    subtitle: "AI, ROBOTIC SURGERY & FUTURE CARE",
    category: "MEDICAL EDUCATION",
    tags: ["MBBS Batch", "Robotic Surgery"],
    description: "Arundathi Institute of Medical Sciences (AIMS), Dundigal, held a grand welcome ceremony for its fourth batch of MBBS students for the 2026-27 academic year at the Arundathi Auditorium.",
    supportingContent: [
      "Chief guest Dr. Raja Rao, Principal of Osmania Medical College, spoke about the growing role of technology in medicine and urged students to keep pace with artificial intelligence, machine learning, and the latest advances in robotic surgery.",
      "Founder Secretary and Malkajgiri MLA Marri Rajashekar Reddy said accessible healthcare is the institution's goal, and that Arundathi Hospital provides free treatment and care to the poor. Chairman Marri Laxman Reddy, Director Marri Dheeran Reddy, Dean Dr. Devanand and Principal Dr. Suma Preeti also participated."
    ],
    image: chronicle8
  },
  {
    id: 9,
    number: "09",
    title: "30,000 FREE SURGERIES & A NEW MBBS BATCH",
    subtitle: "ORIENTATION DAY 2026-27",
    category: "COMMUNITY HEALTH",
    tags: ["Orientation Day", "Free Healthcare"],
    description: "Arundathi Institute of Medical Sciences (AIMS), Dundigal, celebrated its fourth Orientation Day for the 2026-27 MBBS batch, with Malkajgiri MLA Marri Rajashekar Reddy joining as guest of honour.",
    supportingContent: [
      "Addressing the students, the MLA said the institution's goal is to provide better free medical care to the poor, and noted that more than 30,000 surgeries have already been performed free of cost. He urged future doctors to pair clinical skills with compassion and ethical values.",
      "Chief guest Dr. Raja Rao, Principal of Osmania Medical College, encouraged students to build awareness of modern technologies such as AI, machine learning and robotic surgery. Chairman Marri Laxman Reddy, Director Marri Dheeran Reddy, Dean Dr. B. Devanand, Principal Dr. Suma Preeti, faculty, students and parents attended."
    ],
    image: chronicle9
  },
  {
    id: 10,
    number: "10",
    title: "40 PG MEDICAL SEATS ACROSS 10 SPECIALITIES",
    subtitle: "NMC UPDATED PG SEAT MATRIX 2026-27",
    category: "MEDICAL EDUCATION",
    tags: ["NMC Recognition", "PG Medical Seats"],
    description: "Arundathi Institute of Medical Sciences (AIMS), Medchal, Telangana, has been included in the National Medical Commission (NMC) updated PG Seat Matrix for the academic year 2026-27.",
    supportingContent: [
      "A total of 40 Postgraduate Medical Seats across 10 specialities are reflected in the latest NMC list — a proud milestone for the institute and its postgraduate medical education programme.",
      "The recognition reflects AIMS' continued investment in clinical training, faculty strength and patient care across its specialities."
    ],
    image: chronicle10
  },
  {
    id: 11,
    number: "11",
    title: "SPORTSPERSONS FELICITATED AT ARUNDATHI",
    subtitle: "NAMASTHE TELANGANA · 14 NOVEMBER 2026",
    category: "SPORTS & FITNESS",
    tags: ["Felicitation", "Sports & Fitness"],
    description: "Arundathi Institute of Medical Sciences and Hospital, Dundigal, held a felicitation programme on Friday evening to honour people excelling in sports, with retired IAS officer Dr. N. Satyanarayana attending as chief guest.",
    supportingContent: [
      "Veteran athlete Marri Laxman Reddy, Chairman of MLR Institutions, Arundathi Hospital and St. Martin's Children's Educational Society, urged young people to develop an interest in exercise and sports. Physiotherapist Dr. Jaganmohan Reddy Soma, national-level cyclist Dr. B.R. Hariharan, and Tanisk and Kulashekar, who excel in swimming and cycling competitions, were felicitated, and coach Krishna was honoured with a cash award.",
      "Avanthika Constructions Chairman and Managing Director Yannam Srinivasa Reddy, Medgenix Pharma India Pvt. Ltd. Managing Director Bhaskar Uppala, K Ramesh, MLR Institute of Technology Director Dr. Radhika Devi, Arundathi Hospital Dean Dr. Devanand, and AIMS students and faculty attended."
    ],
    image: chronicle11
  },
  {
    id: 12,
    number: "12",
    title: "VETERAN SPORTSPERSONS HONOURED",
    subtitle: "ANDHRA JYOTHY · 15 NOVEMBER 2026",
    category: "SPORTS & FITNESS",
    tags: ["Felicitation", "Veteran Athletes"],
    description: "Marri Laxman Reddy, Chairman of MLRIT Institutions, urged young people to take veteran sportspersons as their inspiration and make sports and exercise part of their daily lives, at a felicitation ceremony held at Arundathi Medical College, Dundigal.",
    supportingContent: [
      "Marathon runner Dr. Jagan Mohan Reddy, sprinter Hariharan, national cyclist Tanisk and swimmer Kulashekar were felicitated at the ceremony.",
      "Retired IAS officer Satyanarayana, members of the Masters Athletics Association of Telangana, Avanthika Constructions MD Yannam Srinivasa Reddy, Medgenix Pharma MD Bhaskar Uppala and others attended."
    ],
    image: chronicle12
  },
  {
    id: 13,
    number: "13",
    title: "FELICITATION CEREMONY FOR ACHIEVERS",
    subtitle: "TELANGANA TODAY · CITY BUREAU, HYDERABAD",
    category: "SPORTS & FITNESS",
    tags: ["Felicitation", "Healthy Lifestyle"],
    description: "Arundathi Institute of Medical Sciences and Hospital organised a special Felicitation Ceremony for Achievers, with the objective of encouraging students and the younger generation to pursue sports, fitness and a healthy lifestyle.",
    supportingContent: [
      "The programme was organised under the leadership of Marri Laxman Reddy, Chairman of Arundathi Institute of Medical Sciences, MLR Group of Institutions and St. Martin's Children Educational Society, whose continued efforts towards promoting sports and fitness have been inspiring students and young achievers. First-year MBBS students, doctors, faculty and staff attended.",
      "Dr. N. Satyanarayana, IAS (Retd.), recognised the achievements of Dr. Jagan Mohan Reddy Soma, Dr. B. R. Hariharan, Tanisk and Kulashekar. The event also highlighted the Masters Athletic Association, Telangana State, and its supporters — Yannam Srinivasa Reddy, Chairman and MD of Avanthika Constructions and Chief Patron; Bhaskar Uppala, Managing Director of Medgenix Pharma India Pvt Ltd and Patron; and K Ramesh, Patron."
    ],
    image: chronicle13
  },
  {
    id: 14,
    number: "14",
    title: "YOUTH SHOULD EMBRACE SPORTS & EXERCISE",
    subtitle: "CS NEWS · 14 NOVEMBER 2026",
    category: "SPORTS & FITNESS",
    tags: ["Felicitation", "Youth & Fitness"],
    description: "Young people should develop an interest in sports and exercise alongside their studies and adopt a healthy lifestyle through daily exercise, said Marri Laxman Reddy, Chairman of Arundathi Institute of Medical Sciences and Hospital, as talented sportspersons were felicitated at the institute on Friday.",
    supportingContent: [
      "Retired IAS officer Dr. N. Satyanarayana attended as chief guest. Dr. Jagan Mohan Reddy Soma, Dr. B. R. Hariharan, Tanisk and Kulashekar, who have excelled in sports at national and international level, were felicitated and presented with cash prizes, and coach Krishna was specially honoured for training the sportspersons.",
      "Marri Laxman Reddy urged parents to give sports the same importance as studies, saying sport builds discipline and determination along with physical fitness, and that the achievers' success is an inspiration to young people. MLRIT Director Dr. Radhika Devi, Arundathi Hospital Dean Dr. Devanand, first-year MBBS students, doctors, faculty and hospital staff attended."
    ],
    image: chronicle14
  },
  {
    id: 15,
    number: "15",
    title: "WHITE COAT CEREMONY FOR 2026-27 MBBS BATCH",
    subtitle: "CS NEWS · 4 DECEMBER 2026",
    category: "MEDICAL EDUCATION",
    tags: ["White Coat Ceremony", "MBBS Batch"],
    description: "Arundhathi Institute of Medical Sciences (AIMS), Hyderabad, conducted its White Coat Ceremony for the 2026–27 batch on December 4, marking the beginning of the medical journey for 150 first-year MBBS students.",
    supportingContent: [
      "Retired Major General (Dr.) Alapati Venkata Krishna Mohan attended as Chief Guest, while international para-swimmer and Asian Para Games medalist Ravi Karthik Budigina and his coach John Siddiqui joined as Guests of Honour, alongside Special Guest Kulashekar Varanasi. Presided over by Chairman Marri Laxman Reddy with Dean Dr. Devanand and Principal Dr. Suma Preethi, the ceremony saw students receive their white coats and collectively take the medical oath, pledging to uphold ethics, discipline, compassion and commitment to patient care.",
      "Addressing the gathering, the Chief Guest emphasized dedication, integrity and service in the medical profession, while Chairman Marri Laxman Reddy reaffirmed AIMS' commitment to nurturing skilled and compassionate doctors. The distinguished sportspersons were also felicitated for their achievements, inspiring the 150 aspiring doctors with stories of perseverance and determination."
    ],
    image: chronicle15
  }
];

export const bottomGalleryFrames: GalleryFrame[] = [
  {
    id: "frame-1",
    tag: "ARCHIVE 01",
    label: "CLINICAL CAMPUS",
    caption: "AIMS Arundhati Central Complex",
    image: image1
  },
  {
    id: "frame-2",
    tag: "ARCHIVE 02",
    label: "SURGICAL SUITE",
    caption: "Advanced Precision Operating Theatres",
    image: image2
  },
  {
    id: "frame-3",
    tag: "ARCHIVE 03",
    label: "PATIENT SPACES",
    caption: "Healing Sanctuary & Inpatient Rooms",
    image: image3
  }
];
