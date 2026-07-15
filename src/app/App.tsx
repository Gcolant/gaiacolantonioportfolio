import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import gaiaPhoto from "@/imports/Document/5756212121166772e3f6428fc65c5554ebc8dcfc.png";
import gaiaCVPhoto from "@/imports/Gaia-photo.png";
import sitonAppPhoto from "@/imports/Screenshot_2026-07-12_at_23.13.17.png";
import eahrPhoto from "@/imports/Screenshot_2026-07-12_at_23.18.31.png";
import caseImg10 from "@/imports/1784058647620-ffbb88c1-f661-4c74-840e-0f1eb3d2a624_10.png";
import caseImg11 from "@/imports/1784058647620-ffbb88c1-f661-4c74-840e-0f1eb3d2a624_11.png";
import caseImg12 from "@/imports/1784058647620-ffbb88c1-f661-4c74-840e-0f1eb3d2a624_12.png";
import caseImg13 from "@/imports/1784058647620-ffbb88c1-f661-4c74-840e-0f1eb3d2a624_13.png";
import caseImg14 from "@/imports/1784058647620-ffbb88c1-f661-4c74-840e-0f1eb3d2a624_14.png";
import caseImg15 from "@/imports/1784058647620-ffbb88c1-f661-4c74-840e-0f1eb3d2a624_15.png";
import caseImg16 from "@/imports/1784058647620-ffbb88c1-f661-4c74-840e-0f1eb3d2a624_16.png";
import caseImg17 from "@/imports/1784058647620-ffbb88c1-f661-4c74-840e-0f1eb3d2a624_17.png";
import caseImg18 from "@/imports/1784058647620-ffbb88c1-f661-4c74-840e-0f1eb3d2a624_18.png";

// ─── hand-drawn SVG illustrations ────────────────────────────────────────────

// Whimsical hand-drawn illustrations (no circle border — organic sketchy style)

function IllustrationPlant() {
  return (
    <svg viewBox="0 0 90 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* stem */}
      <path d="M45 88 C44 70 43 58 45 42" stroke="#1a1714" strokeWidth="1.6" strokeLinecap="round" />
      {/* left big leaf */}
      <path d="M45 62 C38 56 28 52 22 44 C30 40 42 46 45 62Z" stroke="#1a1714" strokeWidth="1.4" fill="none" strokeLinejoin="round" />
      <path d="M45 62 C36 55 28 50 22 44" stroke="#1a1714" strokeWidth="0.8" strokeLinecap="round" strokeDasharray="2 2" />
      {/* right leaf */}
      <path d="M45 52 C52 46 62 44 66 36 C58 33 48 38 45 52Z" stroke="#1a1714" strokeWidth="1.4" fill="none" strokeLinejoin="round" />
      <path d="M45 52 C53 45 61 42 66 36" stroke="#1a1714" strokeWidth="0.8" strokeLinecap="round" strokeDasharray="2 2" />
      {/* small top sprout */}
      <path d="M45 42 C42 34 36 28 36 22 C42 22 48 28 45 42Z" stroke="#1a1714" strokeWidth="1.3" fill="none" strokeLinejoin="round" />
      {/* pot */}
      <path d="M36 88 Q45 92 54 88 L51 76 Q45 78 39 76 Z" stroke="#1a1714" strokeWidth="1.4" fill="none" strokeLinejoin="round" />
      <path d="M34 76 Q45 80 56 76" stroke="#1a1714" strokeWidth="1.3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function IllustrationPortfolio() {
  return (
    <svg viewBox="0 0 100 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* back document */}
      <rect x="32" y="14" width="38" height="50" rx="3" stroke="#1a1714" strokeWidth="1.4" fill="none" transform="rotate(6 51 39)" />
      {/* middle document */}
      <rect x="22" y="18" width="38" height="50" rx="3" stroke="#1a1714" strokeWidth="1.4" fill="none" transform="rotate(-4 41 43)" />
      {/* front document */}
      <rect x="28" y="22" width="38" height="50" rx="3" stroke="#1a1714" strokeWidth="1.5" fill="#f5f1eb" />
      {/* lines on front doc */}
      <path d="M36 34 H58" stroke="#1a1714" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M36 41 H58" stroke="#1a1714" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M36 48 H50" stroke="#1a1714" strokeWidth="1.1" strokeLinecap="round" />
      {/* small star/highlight */}
      <path d="M62 18 L63 15 L64 18 L67 19 L64 20 L63 23 L62 20 L59 19 Z" stroke="#1a1714" strokeWidth="1" fill="none" strokeLinejoin="round" />
    </svg>
  );
}

function IllustrationPencil() {
  return (
    <svg viewBox="0 0 90 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* notebook body */}
      <rect x="20" y="18" width="50" height="62" rx="3" stroke="#1a1714" strokeWidth="1.5" fill="none" />
      {/* spine binding bumps */}
      <circle cx="20" cy="30" r="2.5" stroke="#1a1714" strokeWidth="1.2" fill="none" />
      <circle cx="20" cy="44" r="2.5" stroke="#1a1714" strokeWidth="1.2" fill="none" />
      <circle cx="20" cy="58" r="2.5" stroke="#1a1714" strokeWidth="1.2" fill="none" />
      <circle cx="20" cy="72" r="2.5" stroke="#1a1714" strokeWidth="1.2" fill="none" />
      {/* lines */}
      <path d="M30 36 H62" stroke="#1a1714" strokeWidth="1" strokeLinecap="round" />
      <path d="M30 46 H62" stroke="#1a1714" strokeWidth="1" strokeLinecap="round" />
      <path d="M30 56 H62" stroke="#1a1714" strokeWidth="1" strokeLinecap="round" />
      <path d="M30 66 H52" stroke="#1a1714" strokeWidth="1" strokeLinecap="round" />
      {/* pencil diagonally across corner */}
      <path d="M54 68 L72 22 L78 26 L60 72 Z" stroke="#1a1714" strokeWidth="1.4" fill="#f5f1eb" strokeLinejoin="round" />
      <path d="M72 22 L75 18 L80 22 L78 26 Z" stroke="#1a1714" strokeWidth="1.3" fill="none" strokeLinejoin="round" />
      <path d="M56 68 L60 72" stroke="#1a1714" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M60 72 L58 76 L64 74 Z" stroke="#1a1714" strokeWidth="1.2" fill="none" strokeLinejoin="round" />
    </svg>
  );
}

function IllustrationMail() {
  return (
    <svg viewBox="0 0 100 95" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* mailbox post */}
      <path d="M50 72 L50 90" stroke="#1a1714" strokeWidth="2" strokeLinecap="round" />
      <path d="M42 90 L58 90" stroke="#1a1714" strokeWidth="1.5" strokeLinecap="round" />
      {/* mailbox body */}
      <path d="M18 44 Q18 28 36 28 L64 28 Q82 28 82 44 L82 64 Q82 70 76 70 L24 70 Q18 70 18 64 Z" stroke="#1a1714" strokeWidth="1.5" fill="none" />
      {/* door flap */}
      <path d="M18 50 L82 50" stroke="#1a1714" strokeWidth="1.2" strokeLinecap="round" />
      {/* slot */}
      <path d="M34 50 L34 60" stroke="#1a1714" strokeWidth="1" strokeLinecap="round" strokeDasharray="2 2" />
      {/* flag */}
      <path d="M72 52 L72 34" stroke="#1a1714" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M72 34 L84 38 L72 44 Z" stroke="#1a1714" strokeWidth="1.3" fill="none" strokeLinejoin="round" />
      {/* envelope peeking out */}
      <rect x="30" y="42" width="28" height="18" rx="1.5" stroke="#1a1714" strokeWidth="1.2" fill="#f5f1eb" />
      <path d="M30 44 L44 53 L58 44" stroke="#1a1714" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IllustrationArchive() {
  return (
    <svg viewBox="0 0 100 95" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* back frame */}
      <rect x="14" y="22" width="34" height="28" rx="2" stroke="#1a1714" strokeWidth="1.3" fill="none" transform="rotate(-5 31 36)" />
      {/* middle frame */}
      <rect x="52" y="16" width="30" height="22" rx="2" stroke="#1a1714" strokeWidth="1.3" fill="none" transform="rotate(4 67 27)" />
      {/* bottom photo */}
      <rect x="10" y="54" width="28" height="22" rx="2" stroke="#1a1714" strokeWidth="1.3" fill="#f5f1eb" transform="rotate(3 24 65)" />
      {/* front main photo */}
      <rect x="38" y="42" width="44" height="34" rx="2" stroke="#1a1714" strokeWidth="1.5" fill="#f5f1eb" />
      {/* landscape line in front photo */}
      <path d="M42 64 Q52 56 60 62 Q68 68 78 60" stroke="#1a1714" strokeWidth="1" strokeLinecap="round" fill="none" />
      {/* sun */}
      <circle cx="72" cy="50" r="4" stroke="#1a1714" strokeWidth="1.1" fill="none" />
      {/* small stitch/pin mark */}
      <path d="M38 42 L36 38 L40 40 Z" stroke="#1a1714" strokeWidth="1" fill="none" strokeLinejoin="round" />
      {/* label strip */}
      <rect x="38" y="76" width="44" height="7" rx="1" stroke="#1a1714" strokeWidth="1" fill="none" />
      <path d="M44 80 H74" stroke="#1a1714" strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  );
}

// ─── sections ─────────────────────────────────────────────────────────────────

const sections = [
  { id: "about",   label: "About",   Icon: IllustrationPlant },
  { id: "archive", label: "Archive", Icon: IllustrationArchive },
  { id: "cv",      label: "CV",      Icon: IllustrationPencil },
  { id: "contact", label: "Contact", Icon: IllustrationMail },
];

// ─── data ─────────────────────────────────────────────────────────────────────

type BulletItem = { plain?: string; pre?: string; bold?: string; post?: string };

const experience: {
  company: string; role: string; location: string; period: string; bullets: BulletItem[];
}[] = [
  {
    company: "VELUX Group",
    role: "Service Designer and Design Lead",
    location: "Hørsholm",
    period: "Mar 2023 — Present",
    bullets: [
      { pre: "Lead service design initiatives for a ", bold: "customer-facing digital platform", post: ", defining end-to-end experiences across the service ecosystem that align customer needs with business objectives." },
      { plain: "Plan and conduct customer research using interviews, usability testing, behavioral analytics, NPS and CSAT to identify opportunities and inform service improvements." },
      { pre: "Create and evolve current-state and future-state ", bold: "service journeys", post: " for homeowner and professional audiences." },
      { pre: "Translate customer insights and strategic priorities into actionable initiatives, shaping and prioritising the ", bold: "product roadmap", post: " in collaboration with cross-functional teams." },
      { pre: "Facilitate ", bold: "service design workshops", post: " and stakeholder alignment across global and regional teams, building shared understanding and driving decision-making." },
      { pre: "Provide ", bold: "strategic design leadership", post: " by reviewing concepts and delivered solutions to ensure they address customer needs and support the intended end-to-end service experience." },
      { pre: "Define and establish ", bold: "service design practices", post: " and customer journey mapping frameworks to increase design maturity across the organisation." },
      { pre: "Advocate for customer-centred and ", bold: "evidence-based decision-making", post: ", challenging assumptions and ensuring initiatives remain focused on delivering meaningful customer value." },
      { plain: "Lead design direction for the platform, fostering collaboration across Product, UX, Marketing, Brand, Customer Service, and Engineering to deliver cohesive customer experiences." },
    ],
  },
  {
    company: "Danish Design Center",
    role: "Service Designer — Master Thesis",
    location: "Copenhagen",
    period: "Jan 2022 — Jun 2022",
    bullets: [
      { pre: "Designed a ", bold: "workshop toolkit", post: " to support Danish municipalities in leading local circular and sustainability projects." },
      { plain: "Identified opportunities in Danish municipalities for circular projects and researched public servants needs." },
      { plain: "Communicated project status to primary stakeholders and project management personnel." },
    ],
  },
  {
    company: "Leo Innovation Lab, LEO Pharma",
    role: "Service Designer and Researcher",
    location: "Copenhagen",
    period: "Aug 2021 — Jan 2022",
    bullets: [
      { pre: "Supported the design of ", bold: "remote clinical trials", post: " offered to patients in Denmark — concept design." },
      { pre: "Crafted a handbook to communicate the ", bold: "value proposition", post: " of our service to other departments and stakeholders." },
      { pre: "Implemented feedback from team members and ", bold: "user research", post: " into designs with minimal revisions required." },
    ],
  },
  {
    company: "LEGO Group",
    role: "UX Researcher — Curricular Internship",
    location: "Billund",
    period: "Aug 2021 — Dec 2021",
    bullets: [
      { pre: "Planned and conducted 3 short ", bold: "user research studies", post: " to support future product development." },
      { plain: "Demonstrated ability to work independently as well as collaboratively with teams of researchers on various projects." },
      { plain: "Prepared presentations outlining study objectives and actionable insights results at professional conferences — internal to LEGO." },
    ],
  },
  {
    company: "OSK Group",
    role: "Designer and Strategist — Freelance",
    location: "Copenhagen",
    period: "Aug 2020 — Jul 2021",
    bullets: [
      { pre: "Planned remote ", bold: "UX Research studies", post: " for a future ferry system in New Zealand." },
      { plain: "Worked on clients' projects, visualising insights and presenting future solutions to international clients." },
      { pre: "Facilitated meetings with senior management to discuss ", bold: "strategy development", post: " and implementation — supporting roadmaps and futures thinking sessions." },
    ],
  },
  {
    company: "Botsupply",
    role: "UX and Conversational Designer",
    location: "Copenhagen",
    period: "Aug 2018 — Mar 2020",
    bullets: [
      { pre: "Defined ", bold: "information architecture", post: " systems enabling users to navigate complex AI applications easily." },
      { pre: "Planned and conducted ", bold: "user research", post: " — reporting findings, insights, and actionable suggestions to development." },
      { pre: "Led workshop sessions with stakeholders and clients in ", bold: "5+ countries", post: "." },
      { plain: "Presented concepts and solutions to stakeholders and executives." },
    ],
  },
];

const education = [
  { degree: "M.Sc Service Systems Design", school: "Aalborg University (AAU)", location: "Copenhagen, Denmark", note: "Graduated 12/12" },
  { degree: "MA Codesign", school: "KADK — Royal Danish Academy", location: "Copenhagen, Denmark", note: "Participatory & co-design focus" },
  { degree: "B.Sc Industrial Design & Visual Communication", school: "Politecnico di Torino", location: "Turin, Italy", note: "" },
];

const skills = [
  "Service Design", "Systems Thinking", "Customer Journey Mapping", "Service Blueprinting",
  "Stakeholder Management", "Workshop Facilitation", "Cross-functional Collaboration",
  "Service Ecosystem Design", "Design Strategy", "User Research",
  "Change Facilitation", "Strategic Roadmapping", "Usability Testing",
  "Behavioural Analytics", "Future-oriented Design",
];

const courses = [
  { title: "Journey Mapping and Service Blueprinting Essentials", provider: "@Snook", date: "February 2023" },
  { title: "The Drawing Gym — techniques of drawing for facilitation", provider: "Giovanni Ruello", date: "January 2025" },
  { title: "This is Journey Management Online Course", provider: "Marc Stickdorn", date: "November 2025" },
  { title: "Let's Do Design Research Right", provider: "Erika Hall", date: "June 2024" },
];

const achievements = [
  { value: "63%", desc: "Reduced customer service handling time via self-service" },
  { value: "40%", desc: "Reduced outsourcing costs of 3D drawing service" },
  { value: "Silver", desc: "Danish Design Award — product design lead" },
  { value: "25+", desc: "Services consolidated through a new configuration ecosystem" },
];

const archiveProjects = [
  {
    title: "EAHR — Emergency Architecture and Human Rights",
    year: "2016–2020",
    tags: ["Graphic Design", "Communication Strategy", "Social Media", "Web Design", "Codesign", "Facilitation"],
    desc: "Contract projects across four years working as graphic designer, social media manager, communication strategist, and website designer. Also engaged as co-design consultant to support research activities, workshop planning, and facilitation. Collaborated closely with architects, founders, and funding managers at the organisation.",
    image: eahrPhoto,
    url: "https://ea-hr.com",
  },
  {
    title: "Materiale Centralen",
    year: "2017",
    tags: ["Codesign", "Sustainability", "Upcycling", "Exhibition"],
    desc: "Pilot project at Valby FabLab collecting reusable building materials from Copenhagen's Sydhavns recycling station. Coordinated a month-long student project exploring waste materials as creative inspiration, bridging the municipality, public institutions, and KADK students.",
    image: "https://payload.cargocollective.com/1/20/667798/13208616/P1000125_670.JPG",
    url: "https://cargocollective.com/gaiacolantonio/Materiale-Centralen",
  },
  {
    title: "MA Thesis — Textile Inquiries",
    year: "2016",
    tags: ["Codesign", "Textiles", "Lookbook", "Sustainability"],
    desc: "Master's dissertation exploring sustainability, upcycling, and young women's relationship to fast fashion. Facilitated three workshops with a girls' club at Tingbjerg Library, resulting in a lookbook and toolbox — a conversation starter around fashion, aesthetics, and re-use.",
    image: "https://payload.cargocollective.com/1/20/667798/11690045/IMG_8501_670.JPG",
    url: "https://cargocollective.com/gaiacolantonio/MA-Thesis-Textile-Inquiries",
  },
  {
    title: "Biblioteket Skaberværelset Tingbjerg — Fix Hub",
    year: "2016",
    tags: ["Codesign", "Project Management", "Graphic Design", "Exhibition"],
    desc: "Community-based codesign project at Tingbjerg Library exploring upcycling and repair culture with local participants. Designed collaborative workshops bridging students, library staff, and the local community around making and sustainability.",
    image: "https://payload.cargocollective.com/1/20/667798/11676922/IMG_7844_copy_1340_c.jpg",
    url: "https://cargocollective.com/gaiacolantonio/Biblioteket-Skabervarelset-Tingbjerg-Fix-Hub",
  },
  {
    title: "Alzheimer's Portraits",
    year: "2015",
    tags: ["Codesign", "Video-making", "Health", "Portraits"],
    desc: "A three-part video portrait series shifting focus away from Alzheimer's as a medical condition and toward the value of active, social living. Made in collaboration with two couples and a dance organiser at Aalholmhjemmet.",
    image: "https://payload.cargocollective.com/1/20/667798/11049329/DSC01082_1340_c.jpg",
    url: "https://cargocollective.com/gaiacolantonio/Alzheimers-Portraits",
  },
  {
    title: "Folkemødet 2015",
    year: "2015",
    tags: ["Graphic Design", "Visual Identity", "Logo", "Political Festival"],
    desc: "Visual identity and communication design for Folkemødet, Denmark's annual political festival on Bornholm. Delivered logo, banners, and video-making for the event.",
    image: "https://payload.cargocollective.com/1/20/667798/11676817/IMG_8666_1340_c.JPG",
    url: "https://cargocollective.com/gaiacolantonio/Folkemoedet-2015",
  },
  {
    title: "Democratic Design Experiments — Codesign Book",
    year: "2015",
    tags: ["Codesign", "Project Management", "Graphic Design", "Book"],
    desc: "Collaborative book project documenting democratic design experiments. Managed the project from concept to print, contributing graphic design and editorial coordination.",
    image: "https://payload.cargocollective.com/1/20/667798/11676664/IMG_8559_670.JPG",
    url: "https://cargocollective.com/gaiacolantonio/Democratic-Design-Experiments-Codesign-Book-Project",
  },
  {
    title: "Workout Østerbro",
    year: "2014",
    tags: ["Codesign", "Urban", "Collaborative Design"],
    desc: "Collaborative design project in the Østerbro neighbourhood of Copenhagen, developed as part of the KADK master's programme. Explored how community engagement and co-design can shape shared urban spaces.",
    image: "https://payload.cargocollective.com/1/20/667798/11673146/2_half_12_20150128_670.jpg",
    url: "https://cargocollective.com/gaiacolantonio/Workout-Osterbro",
  },
  {
    title: "Trakatan + StudioAta",
    year: "2013",
    tags: ["Product Design", "Design Research", "Crafts"],
    desc: "Research-driven collaboration between an architecture studio and a leather goods crafts workshop. The project explored the dialogue between architecture and contemporary craft, resulting in products designed with intentional imperfection to humanise and individualise each piece.",
    image: "https://payload.cargocollective.com/1/20/667798/11019866/Gaia.Colantonio.Portfolio_TRAKATAN4_1340_c.jpg",
    url: "https://cargocollective.com/gaiacolantonio/Trakatan-StudioAta",
  },
  {
    title: "SitOnApp — Urban Design",
    year: "2011",
    tags: ["Product Design", "Urban Design", "IF Award"],
    desc: "Urban seating design concept submitted to the IF Award. Explored how public furniture and digital tools can interact to improve urban comfort and social interaction in city spaces.",
    image: sitonAppPhoto,
    url: "https://cargocollective.com/gaiacolantonio/SitOnApp-Urban-Design",
  },
];

// ─── case studies ─────────────────────────────────────────────────────────────

type CaseSection = { heading: string; body: string; images: string[]; bullets?: string[] };
type VELUXProject = { id: string; title: string; sections: CaseSection[] };
type CaseStudy = {
  id: string; title: string; subtitle: string; tags: string[];
  role: string; date: string; collaboration?: string;
  intro: string; sections: CaseSection[]; cover: string; locked?: boolean;
  veluxProjects?: VELUXProject[];
};

const caseStudies: CaseStudy[] = [
  {
    id: "get-there-safe",
    title: "GET THERE SAFE",
    subtitle: "A service focusing on women and non-binary people and their perceived safety in public spaces.",
    tags: ["Social Innovation", "Accessibility", "Technology", "Co-creation"],
    role: "Service Designer · Facilitator · Researcher",
    date: "February 2021 — June 2021",
    collaboration: "Kultur Distriktet, Østerbro & Nordhavn",
    intro: "Get There Safe is a digital platform that allows verified users to gain a sense of safety outside of their homes. Through the app, users can see the closest safety spots — police stations, supermarkets, pharmacies — seek help from nearby community members, or call the police. All users are verified through a state-issued ID or social security number.",
    sections: [
      {
        heading: "The challenge",
        body: "Women and non-binary people in Østerbro and Nordhavn frequently reported feeling unsafe in public spaces, particularly at night. The challenge was to design a service that addressed perceived safety in a way that went beyond physical infrastructure — one that could be prototyped and tested with the community itself.",
        images: [caseImg10],
      },
      {
        heading: "Participatory process",
        body: "The ideation workshop aimed at collecting insights about people's behaviour around safety and how they'd want to be supported. After conducting user research, I led a team of 13 participants through a co-design session at the FabLab. During the session, participants prototyped solutions and discussed the digital and physical touchpoints of the service. User interviews were then conducted and synthesised to refine the concept.",
        images: [caseImg11],
      },
      {
        heading: "Service blueprint",
        body: "This blueprint was based on the digital customer journey of one of the personas identified during the design process. It was made to understand the relation between the different actors and actions involved in the service, and to visualise the support processes necessary to perform the service.",
        images: [caseImg12],
      },
      {
        heading: "Customer journey",
        body: "A draft customer journey was created to visualise user actions and painpoints across the key stages: Before (finding the closest safety spot and how to get there), During (asking for help at the safety spot and applying the safety procedure), and After (Anna gets home safely).",
        images: [caseImg13],
      },
    ],
    cover: caseImg10,
  },
  {
    id: "allefarmad",
    title: "ALLEFÅRMAD",
    subtitle: "Delivering local food for users with specific diet needs.",
    tags: ["Service Design", "Product-Service Systems", "Accessibility"],
    role: "Service Designer",
    date: "2020",
    intro: "Allefårmad is an online platform that delivers local food prepared from different local restaurants to offices in the area. Its main mission is to provide customers with an accessible experience for all — good quality local food in line with special-needs diets such as diabetes, allergies, and other dietary requirements.",
    sections: [
      {
        heading: "System architecture",
        body: "During the first semester I developed the system architecture for the food delivery service. The ecosystem map portrays all the actors present in the service system — from service providers to the infrastructure that permits the service to run its daily tasks. At the core sits the Allefårmad platform, connecting restaurants, employees, transportation, and customer service within a broader infrastructure of access providers.",
        images: [caseImg14],
      },
      {
        heading: "Customer journey — Jytte",
        body: "The customer journey uses personas to help design the experience and set touchpoints and service interactions. Jytte is 55, works as an accountant, found out she has diabetes last year, and is not extremely tech-savvy. Her journey maps the stages from ordering to delivery: choosing healthy diabetes-friendly meals, paying, receiving confirmation, and getting her food on time. Key insights include her discomfort with credit card payment and distraction from notification overload.",
        images: [caseImg15, caseImg16],
      },
    ],
    cover: caseImg14,
  },
  {
    id: "alle-sammen",
    title: "ALLE SAMMEN",
    subtitle: "A framework to co-create future strategies at Sydhavn's Bibliotek.",
    tags: ["Public Service", "Social Innovation", "Democratic Design", "Co-creation"],
    role: "Service Designer · Co-creation Facilitator",
    date: "September 2020 — January 2021",
    collaboration: "Sydhavns Biblioteket",
    intro: "Alle Sammen is a monthly local board meeting where users and librarians co-create possible solutions to library issues, strategies, and potential improvements in the library service. Every person living in the neighbourhood can sign up to participate — the event is free. It has a bottom-up function, supporting librarians with decision making and keeping a pulse on how the service is experienced at all times.",
    sections: [
      {
        heading: "The challenge",
        body: "\"How might we connect librarians and locals in innovative ways that cannot be achieved through machines?\" Libraries are becoming increasingly automated, leaving librarians with less time to help users — while users want more digital tools but also human connection. The project explored how co-design could bridge this gap at Sydhavns Biblioteket.",
        images: [caseImg17],
      },
      {
        heading: "Co-creation and user research",
        body: "I conducted interviews and observations at the library, then facilitated a service walkthrough with staff. After developing a first draft service architecture with 13 participants, the design was tested through a co-creation session where participants could add, remove, and comment on the proposed service elements. Insights were documented and shared back with the library team.",
        images: [caseImg18],
      },
      {
        heading: "Personas",
        body: "Personas were used to steer the project direction and keep the team focused on who we were designing for. Kristine is a history teacher who volunteers at the library and runs a reading club — she wants to attract people with diverse backgrounds but struggles with limited time to promote events. Bente is an elderly user who has been visiting the library for 30 years — she needs help with new digital services and wants her accessibility needs considered in any new design.",
        images: [],
      },
    ],
    cover: caseImg17,
  },
  {
    id: "my-velux",
    title: "VELUX",
    subtitle: "Service Designer and Design Lead — VELUX Group, 2023 — Present.",
    tags: ["Service Design", "CX Strategy", "Platform Design", "VELUX"],
    role: "Service Designer and Design Lead",
    date: "2023 — Present",
    collaboration: "VELUX Group",
    intro: "What this role is here to do: To deeply understand how Homeowner and Professional customers experience the VELUX marketing website, mapping where they are today, designing where we want them to be, and ensuring the team and its stakeholders are aligned around the right opportunities to act on.",
    sections: [
      {
        heading: "Key Responsibilities",
        body: "",
        images: [],
        bullets: [
          "Conduct and synthesize customer research — including user interviews, usability inputs, and behavioral data — to build a grounded understanding of how customers navigate and experience the marketing website.",
          "Map and continuously maintain current-state and to-be journeys for Homeowner and Professional audiences, keeping them current as new learnings emerge from Group Insights, performance analysis, NPS, CSAT, and more.",
          "Design to-be journeys that describe the ideal experience across the marketing website, including the emotional arc of the customer, not just the functional steps.",
          "Translate customer situations defined by organisational strategy into concrete opportunities and initiatives that the WebX team can act on, building a prioritised backlog that helps the team and stakeholders make informed decisions about where to invest.",
          "Facilitate alignment between Group CXU, Group stakeholders (brand, category, business marketing, customer service, etc.), and Regional CXU — running workshops and structured conversations that build shared understanding and agreement around priorities.",
          "Review design and developed work to provide feedback on whether it aligns with the overall customer journey and effectively solves the problem it was intended to address.",
          "Define and evolve VELUX's best practices for customer journey mapping within the WebX team, building a shared methodology that can over time serve as a foundation for journey work across other parts of the business.",
          "Challenge stakeholder requests respectfully when they are not grounded in customer evidence or fall outside the scope of the marketing website experience.",
        ],
      },
    ],
    veluxProjects: [
      {
        id: "configurators",
        title: "Global Configurators Consolidation",
        sections: [
          {
            heading: "Role",
            body: "Service Designer — Ultimate responsible for design and user experience.",
            images: [],
          },
          {
            heading: "Primary Responsibilities",
            body: "",
            images: [],
            bullets: [
              "Design & UX leadership: Hold overall accountability for the design direction and user experience of the product; make final decisions on design strategy and approach.",
              "End-to-end service design: Map and design holistic customer and employee journeys that span digital touchpoints, processes, and organisational interfaces.",
              "Research & insight: Plan and conduct user research, interviews, and usability studies; synthesise findings into actionable insights for the product and design teams.",
              "Service blueprinting: Create and maintain service blueprints that visualise front-stage experiences alongside back-stage systems and processes.",
              "Co-creation facilitation: Facilitate workshops with stakeholders, SMEs, and end users to co-create solutions and validate concepts early.",
              "Design standards: Ensure all design outputs adhere to VELUX design principles and contribute to a consistent customer experience across products.",
              "Design team leadership & alignment: Lead alignment across the design team (UX Architect, UI Designer), ensuring correct focus, necessary inputs, and momentum.",
            ],
          },
          {
            heading: "Additional Duties",
            body: "",
            images: [],
            bullets: [
              "Ambassador for human-centred design practices within the broader project team.",
              "Support through deliverables for senior stakeholder and steering forums.",
              "Contribute to VELUX-wide design standards and DesignOps practices.",
            ],
          },
        ],
      },
      {
        id: "design-studio",
        title: "Design Studio",
        sections: [],
      },
      {
        id: "my-velux-project",
        title: "MyVELUX",
        sections: [],
      },
    ],
    cover: "",
    locked: true,
  },
];

// ─── helpers ──────────────────────────────────────────────────────────────────

function useClock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(t);
  }, []);
  const hh = time.getHours().toString().padStart(2, "0");
  const mm = time.getMinutes().toString().padStart(2, "0");
  return `${hh}:${mm}`;
}

function Bullet({ item }: { item: BulletItem }) {
  if (item.plain) return <span>{item.plain}</span>;
  return (
    <span>
      {item.pre}
      <strong className="font-semibold text-foreground/90">{item.bold}</strong>
      {item.post}
    </span>
  );
}

// Highlights "Label:" prefix pattern in plain case-study bullets
function CaseBullet({ text }: { text: string }) {
  const colonIdx = text.indexOf(": ");
  if (colonIdx > 0 && colonIdx < 42) {
    return (
      <span>
        <strong className="font-semibold text-foreground/90">{text.slice(0, colonIdx)}</strong>
        <span className="text-foreground/50">:</span>
        {text.slice(colonIdx + 1)}
      </span>
    );
  }
  return <span>{text}</span>;
}

// ─── layout ───────────────────────────────────────────────────────────────────

type ActiveSection = string | null;

function Nav({ setActive }: { setActive: (s: ActiveSection) => void }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 h-14">
      <p className="font-['Caveat'] text-base text-foreground/50 leading-none hidden sm:block" style={{ transform: "rotate(-1deg)" }}>
        What does your service need?
      </p>
      <button
        onClick={() => setActive(null)}
        className="absolute left-1/2 -translate-x-1/2 font-['Caveat'] text-2xl font-semibold text-accent hover:opacity-75 transition-opacity whitespace-nowrap"
        style={{ transform: "translateX(-50%) rotate(-0.5deg)" }}
      >
        Gaia Colantonio
      </button>
      <button
        className="w-7 h-7 flex items-center justify-center text-foreground/40 hover:text-foreground transition-colors ml-auto"
        onClick={() => setActive("contact")}
        aria-label="Get in touch"
      >
        <svg viewBox="0 0 14 14" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M7 1 V13 M1 7 H13" />
        </svg>
      </button>
    </header>
  );
}

function Home({ setActive }: { setActive: (s: string) => void }) {
  const time = useClock();
  return (
    <motion.div
      key="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen flex flex-col"
    >
      <div className="pt-20 pb-4 text-center">
        <span className="font-['DM_Mono'] text-[10px] text-foreground/45 tracking-[0.2em] uppercase">
          Service Designer · CX & Transformation · Copenhagen
        </span>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-4 pb-16">
        <div className="w-full max-w-3xl grid grid-cols-[1fr_auto_1fr] gap-4 md:gap-8 items-stretch min-h-[420px] md:min-h-[480px]">

          {/* Left icons — About, Archive */}
          <div className="flex flex-col items-end justify-between py-2">
            {sections.slice(0, 2).map(({ id, label, Icon }) => (
              <motion.button
                key={id}
                onClick={() => setActive(id)}
                className="flex flex-col items-center gap-2 group"
                aria-label={`Go to ${label}`}
                whileHover={{ scale: 1.07 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
              >
                <div className="w-16 h-16 md:w-20 md:h-20 opacity-70 group-hover:opacity-100 transition-opacity">
                  <Icon />
                </div>
                <span className="font-['DM_Sans'] text-[11px] text-foreground/50 group-hover:text-foreground transition-colors tracking-wide text-center leading-tight">
                  {label}
                </span>
              </motion.button>
            ))}
          </div>

          {/* Center text */}
          <div className="flex flex-col items-center justify-center text-center px-3 md:px-8 max-w-[240px] md:max-w-xs">
            <p className="font-['Spectral'] text-lg md:text-xl leading-relaxed text-foreground font-light">
              Hi, I am{" "}
              <span className="font-['Caveat'] text-xl md:text-2xl text-accent font-semibold">Gaia</span>
              , a Service Designer specialising in{" "}
              <span className="underline decoration-1 underline-offset-3 cursor-pointer hover:text-accent transition-colors" onClick={() => setActive("work")}>
                end-to-end service design
              </span>
              ,{" "}
              <span className="underline decoration-1 underline-offset-3 cursor-pointer hover:text-accent transition-colors" onClick={() => setActive("work")}>
                CX strategy
              </span>
              {" "}and{" "}
              <span className="underline decoration-1 underline-offset-3 cursor-pointer hover:text-accent transition-colors" onClick={() => setActive("work")}>
                service transformation
              </span>
              .
            </p>
            <button
              onClick={() => setActive("cases")}
              className="mt-7 inline-block font-['DM_Sans'] text-sm text-foreground/60 border border-foreground/20 rounded-full px-5 py-1.5 hover:border-foreground/50 hover:text-foreground transition-all duration-200"
            >
              See my work
            </button>
          </div>

          {/* Right icons — CV, Contact */}
          <div className="flex flex-col items-start justify-between py-2">
            {sections.slice(2).map(({ id, label, Icon }) => (
              <motion.button
                key={id}
                onClick={() => setActive(id)}
                className="flex flex-col items-center gap-2 group"
                aria-label={`Go to ${label}`}
                whileHover={{ scale: 1.07 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
              >
                <div className="w-16 h-16 md:w-20 md:h-20 opacity-70 group-hover:opacity-100 transition-opacity">
                  <Icon />
                </div>
                <span className="font-['DM_Sans'] text-[11px] text-foreground/50 group-hover:text-foreground transition-colors tracking-wide text-center leading-tight">
                  {label}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 md:px-10 py-4 border-t border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-1">
        <span className="font-['DM_Mono'] text-[10px] text-foreground/45">
          Hi, internet wanderer! It&apos;s {time} over here.
        </span>
        <span className="font-['DM_Mono'] text-[10px] text-foreground/45">
          Based in Copenhagen · Open to new opportunities
        </span>
      </div>
    </motion.div>
  );
}

function SectionWrapper({ title, onBack, children }: { title: string; onBack: () => void; children: React.ReactNode }) {
  return (
    <motion.main
      key={title}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen flex flex-col"
      aria-label={title}
    >
      <div className="pt-20 px-6 md:px-16 pb-7 flex items-center justify-between border-b border-border">
        <h1 className="font-['Caveat'] text-3xl font-semibold text-foreground" style={{ transform: "rotate(-0.5deg)" }}>
          {title}
        </h1>
        <button
          onClick={onBack}
          aria-label={`Back from ${title}`}
          className="font-['DM_Sans'] text-sm text-foreground/45 hover:text-foreground transition-colors flex items-center gap-1.5"
        >
          <svg viewBox="0 0 12 12" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <path d="M10 6H2M5 3L2 6l3 3" />
          </svg>
          Back
        </button>
      </div>
      <div className="flex-1 px-6 md:px-16 py-10">
        {children}
      </div>
    </motion.main>
  );
}

// ─── sections ─────────────────────────────────────────────────────────────────

function AboutSection({ onBack }: { onBack: () => void }) {
  return (
    <SectionWrapper title="About" onBack={onBack}>
      <div className="max-w-2xl">
        <div className="flex flex-col sm:flex-row gap-8 mb-10">
          <div className="w-36 h-44 shrink-0 overflow-hidden rounded-lg bg-card border border-border/50">
            <img src={gaiaPhoto} alt="Gaia Colantonio" className="w-full h-full object-cover" />
          </div>
          <div className="space-y-4">
            <p className="font-['Spectral'] text-lg leading-relaxed text-foreground font-light">
              Service Designer with <span className="font-normal">6+ years</span> of experience designing end-to-end services across global organisations, start-ups and the public sector.
            </p>
            <p className="font-['DM_Sans'] font-light text-sm leading-relaxed text-foreground/75">
              I specialise in translating complex customer and operational challenges into{" "}
              <span className="text-foreground/85 font-normal">service strategies</span> that create value for both users and the business. My work combines{" "}
              <span className="text-foreground/85 font-normal">systems thinking</span>, customer research, facilitation and cross-functional collaboration to improve services across digital and physical touch-points.
            </p>
          </div>
        </div>

        <div className="mb-10 bg-card border border-border/50 rounded-lg p-5">
          <p className="font-['DM_Mono'] text-[9px] text-foreground/40 tracking-[0.25em] uppercase mb-3">Specialised in</p>
          <div className="flex flex-col gap-1.5">
            {["Service Strategy", "Customer Research", "Systems Thinking", "Workshop Facilitation", "Design Leadership"].map((s) => (
              <div key={s} className="flex items-center gap-3">
                <span className="w-1 h-1 rounded-full bg-accent/60 shrink-0" />
                <span className="font-['DM_Sans'] font-light text-sm text-foreground/70">{s}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="font-['DM_Mono'] text-[9px] text-foreground/40 tracking-[0.25em] uppercase mb-4">Key Achievements</p>
          <div className="grid grid-cols-2 gap-3">
            {achievements.map((a) => (
              <div key={a.value} className="bg-card border border-border/50 p-4">
                <p className="font-['Spectral'] text-2xl text-foreground font-light mb-2">{a.value}</p>
                <p className="font-['DM_Sans'] text-[11px] font-normal text-foreground/50 leading-snug">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function CVSection({ onBack }: { onBack: () => void }) {
  return (
    <SectionWrapper title="CV" onBack={onBack}>
      <div className="max-w-2xl">
        <div className="flex items-start gap-8 mb-12">
          <div className="w-28 h-36 shrink-0 rounded-lg overflow-hidden bg-card">
            <img src={gaiaCVPhoto} alt="Gaia Colantonio" className="w-full h-full object-cover object-top" />
          </div>
          <div className="flex-1 flex flex-col justify-between h-36">
            <p className="font-['Spectral'] italic text-foreground/55 font-light leading-relaxed">The full picture — achievements, experience, education, and skills.</p>
            <a href="#" className="font-['DM_Sans'] text-sm text-foreground/45 border border-border rounded-full px-4 py-1.5 hover:border-accent/50 hover:text-accent transition-all duration-200 flex items-center gap-2 w-fit">
              <svg viewBox="0 0 12 12" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 1v7M3 5l3 3 3-3M1 11h10" />
              </svg>
              Download PDF
            </a>
          </div>
        </div>

        {/* Key Achievements */}
        <div className="mb-12">
          <p className="font-['DM_Mono'] text-[9px] text-foreground/40 tracking-[0.25em] uppercase mb-5">Key Achievements</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {achievements.map((a, i) => (
              <motion.div key={a.value} className="bg-card border border-border/50 rounded-lg p-6" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06, duration: 0.3 }}>
                <p className="font-['Spectral'] text-4xl text-foreground font-light mb-3">{a.value}</p>
                <p className="font-['DM_Sans'] text-sm font-normal text-foreground/55 leading-snug">{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Experience — full detail */}
        <div className="mb-12">
          <p className="font-['DM_Mono'] text-[9px] text-foreground/40 tracking-[0.25em] uppercase mb-5">Experience</p>
          <div className="divide-y divide-border">
            {experience.map((job, i) => (
              <motion.div key={job.company} className="py-7" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.06, duration: 0.35 }}>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                  <h3 className="font-['Spectral'] text-base font-medium text-foreground">{job.company}</h3>
                  <span className="font-['DM_Mono'] text-[10px] text-foreground/40 tracking-[0.05em] shrink-0">{job.period}</span>
                </div>
                <p className="font-['DM_Sans'] text-[12px] font-normal text-accent mb-3">
                  {job.role}
                  <span className="font-['DM_Mono'] text-[9px] text-foreground/40 tracking-[0.05em] ml-3">— {job.location}</span>
                </p>
                <ul className="space-y-2" role="list">
                  {job.bullets.map((b, bi) => (
                    <li key={bi} className="flex gap-3 items-start">
                      <span className="text-foreground/40 font-light mt-0.5 shrink-0 font-['DM_Sans']" aria-hidden="true">—</span>
                      <span className="font-['DM_Sans'] font-light text-[12px] text-foreground/75 leading-relaxed">
                        <Bullet item={b} />
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <div className="pt-4 border-t border-border">
            <p className="font-['DM_Mono'] text-[9px] text-foreground/45 tracking-[0.2em] uppercase mb-1">Also worked for</p>
            <p className="font-['DM_Sans'] font-light text-xs text-foreground/50">Lundbeck · National Museum of Denmark · SAS · A1 Telekom Austria · Kaleyra PaaS · ORACLE</p>
          </div>
        </div>

        {/* Education */}
        <div className="mb-12">
          <p className="font-['DM_Mono'] text-[9px] text-foreground/40 tracking-[0.25em] uppercase mb-5">Education</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {education.map((e, i) => (
              <motion.div key={e.degree} className="bg-card border border-border/50 rounded-lg p-4" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.06, duration: 0.3 }}>
                <p className="font-['Spectral'] text-[13px] text-foreground leading-snug mb-2">{e.degree}</p>
                <p className="font-['DM_Sans'] text-[11px] font-normal text-accent">{e.school}</p>
                <p className="font-['DM_Mono'] text-[9px] text-foreground/40 mt-1 tracking-[0.05em]">{e.location}</p>
                {e.note && <p className="font-['DM_Sans'] font-light italic text-[10px] text-foreground/40 mt-2">{e.note}</p>}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="mb-12">
          <p className="font-['DM_Mono'] text-[9px] text-foreground/40 tracking-[0.25em] uppercase mb-5">Skills</p>
          <div className="flex flex-wrap gap-2">
            {skills.map((s, i) => (
              <motion.span key={s} className="font-['DM_Sans'] font-light text-[11px] text-foreground/75 bg-card border border-border/50 rounded-lg px-3 py-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 + i * 0.02, duration: 0.25 }}>
                {s}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Courses */}
        <div>
          <p className="font-['DM_Mono'] text-[9px] text-foreground/40 tracking-[0.25em] uppercase mb-5">Courses & Training</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {courses.map((c, i) => (
              <motion.div key={c.title} className="bg-card border border-border/50 rounded-lg p-4" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.06, duration: 0.3 }}>
                <p className="font-['Spectral'] text-[13px] text-foreground leading-snug mb-2">{c.title}</p>
                <p className="font-['DM_Sans'] text-[11px] font-normal text-accent">{c.provider}</p>
                <p className="font-['DM_Mono'] text-[9px] text-foreground/40 mt-1 tracking-[0.05em]">{c.date}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function ArchiveSection({ onBack }: { onBack: () => void }) {
  return (
    <SectionWrapper title="Archive" onBack={onBack}>
      <p className="font-['DM_Sans'] text-sm text-foreground/50 mb-10 leading-relaxed max-w-lg">
        Earlier work spanning codesign, product design, and graphic design — projects from studies and early career.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {archiveProjects.map((p, i) => (
          <motion.a
            key={p.title}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group border border-border rounded-lg overflow-hidden hover:border-foreground/25 transition-colors duration-200 block"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.35 }}
          >
            <div className="relative h-44 overflow-hidden bg-muted">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover grayscale opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-500"
              />
              <span className="absolute top-3 right-3 font-['DM_Mono'] text-[10px] text-white/80 bg-black/30 backdrop-blur-sm px-2 py-0.5 rounded-full">
                {p.year}
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-['Spectral'] text-base font-light text-foreground leading-snug mb-2">{p.title}</h3>
              <p className="font-['DM_Sans'] text-xs text-foreground/55 leading-relaxed mb-4">{p.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span key={t} className="font-['DM_Sans'] text-[10px] text-foreground/45 border border-foreground/15 rounded-full px-2.5 py-0.5">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </SectionWrapper>
  );
}

function ContactSection({ onBack }: { onBack: () => void }) {
  return (
    <SectionWrapper title="Get in Touch" onBack={onBack}>
      <div className="max-w-md">
        <p className="font-['Spectral'] text-xl leading-relaxed text-foreground font-light mb-10">
          Always happy to discuss new projects, service design challenges, or just <em>interesting ideas</em>.
        </p>

        <div className="space-y-6">
          <div>
            <span className="font-['DM_Mono'] text-[9px] uppercase tracking-[0.2em] text-foreground/40 block mb-1.5">Email</span>
            <a href="mailto:gaia.colantonio@gmail.com" className="font-['Spectral'] text-lg text-accent underline decoration-1 underline-offset-4 hover:decoration-2 transition-all">
              gaia.colantonio@gmail.com
            </a>
          </div>

          <div>
            <span className="font-['DM_Mono'] text-[9px] uppercase tracking-[0.2em] text-foreground/40 block mb-1.5">Phone</span>
            <a href="tel:+4542689894" className="font-['DM_Sans'] font-light text-base text-foreground/70 hover:text-foreground transition-colors">
              +45 42 68 98 94
            </a>
          </div>

          <div className="pt-4 border-t border-border">
            <span className="font-['DM_Mono'] text-[9px] uppercase tracking-[0.2em] text-foreground/40 block mb-2">LinkedIn</span>
            <a href="https://linkedin.com/in/gaiacolantonio" target="_blank" rel="noopener noreferrer" className="font-['DM_Sans'] font-light text-sm text-foreground/75 hover:text-foreground underline decoration-1 underline-offset-3 transition-colors">
              linkedin.com/in/gaiacolantonio
            </a>
          </div>

          <div className="pt-4 border-t border-border">
            <span className="font-['DM_Mono'] text-[9px] uppercase tracking-[0.2em] text-foreground/40 block mb-2">Location</span>
            <span className="font-['DM_Sans'] font-light text-sm text-foreground/75">Copenhagen, Denmark</span>
          </div>
        </div>

        <p className="mt-14 font-['Caveat'] text-2xl text-foreground/25 leading-snug" style={{ transform: "rotate(-1.5deg)" }}>
          Don&apos;t be a stranger :)
        </p>
      </div>
    </SectionWrapper>
  );
}

// ─── case studies components ──────────────────────────────────────────────────

function CasesOverview({ onBack, onOpen }: { onBack: () => void; onOpen: (id: string) => void }) {
  return (
    <SectionWrapper title="Work" onBack={onBack}>
      <p className="font-['Spectral'] italic text-foreground/50 font-light mb-10 max-w-lg">
        Selected case studies across service design, co-creation, and digital product.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl">
        {/* External VELUX case study — no password */}
        <motion.a
          href="https://www.merkle.com/en/work/case-studies/velux.html"
          target="_blank"
          rel="noopener noreferrer"
          className="group text-left border border-border rounded-lg overflow-hidden hover:border-foreground/30 transition-colors duration-200"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0, duration: 0.35 }}
        >
          <div className="h-44 bg-muted overflow-hidden">
            <img
              src="https://assets.merkle.com/is/image/merkle/Velux_CS_hero_1920x1080?qlt=85&wid=1600&ts=1760527439570&op_sharpen=1&op_usm=1.0,0.3,1.0,0&fmt=png-alpha&dpr=off"
              alt="VELUX case study hero"
              className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500"
            />
          </div>
          <div className="p-5">
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <h3 className="font-['Spectral'] text-base font-light text-foreground leading-snug">VELUX — Merkle Case Study</h3>
              <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 text-foreground/40 group-hover:text-foreground/80 transition-colors shrink-0 mt-1" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <path d="M3 3h10v10M13 3L3 13" />
              </svg>
            </div>
            <p className="font-['DM_Sans'] text-xs text-foreground/50 leading-relaxed mb-3">Published case study on merkle.com — open access.</p>
            <div className="flex flex-wrap gap-1.5">
              {["Service Design", "CX Strategy", "VELUX"].map(t => (
                <span key={t} className="font-['DM_Mono'] text-[9px] text-foreground/40 border border-foreground/12 rounded-full px-2 py-0.5 tracking-wide uppercase">{t}</span>
              ))}
            </div>
          </div>
        </motion.a>

        {caseStudies.map((c, i) => (
          <motion.button
            key={c.id}
            onClick={() => onOpen(c.id)}
            className="group text-left border border-border rounded-lg overflow-hidden hover:border-foreground/30 transition-colors duration-200"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: (i + 1) * 0.07, duration: 0.35 }}
          >
            <div className="relative h-44 bg-muted overflow-hidden">
              {c.cover ? (
                <img src={c.cover} alt={c.title} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <svg viewBox="0 0 40 40" className="w-10 h-10 text-foreground/20" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="8" y="6" width="24" height="28" rx="2" />
                    <path d="M14 14h12M14 20h12M14 26h8" strokeLinecap="round" />
                  </svg>
                </div>
              )}
              {c.locked && (
                <div className="absolute inset-0 bg-foreground/60 backdrop-blur-sm flex flex-col items-center justify-center gap-2">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 text-white/80" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                    <rect x="5" y="11" width="14" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 018 0v4" />
                  </svg>
                  <span className="font-['DM_Mono'] text-[9px] text-white/70 tracking-[0.2em] uppercase">Password protected</span>
                </div>
              )}
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <h3 className="font-['Spectral'] text-base font-light text-foreground leading-snug">{c.title}</h3>
                <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 text-foreground/40 group-hover:text-foreground/80 transition-colors shrink-0 mt-1" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </div>
              <p className="font-['DM_Sans'] text-xs text-foreground/50 leading-relaxed mb-3">{c.subtitle}</p>
              <div className="flex flex-wrap gap-1.5">
                {c.tags.slice(0, 3).map(t => (
                  <span key={t} className="font-['DM_Mono'] text-[9px] text-foreground/40 border border-foreground/12 rounded-full px-2 py-0.5 tracking-wide uppercase">{t}</span>
                ))}
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </SectionWrapper>
  );
}

const VELUX_PASSWORD = "GaiaVELUX2023"; // ← change this to your preferred password

function CaseSections({ sections }: { sections: CaseSection[] }) {
  return (
    <div className="space-y-14">
      {sections.map((s, i) => (
        <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}>
          <h2 className="font-['DM_Mono'] text-[9px] uppercase tracking-[0.25em] text-foreground/40 mb-3">{s.heading}</h2>
          {s.body && <p className="font-['DM_Sans'] font-light text-sm text-foreground/75 leading-relaxed mb-6">{s.body}</p>}
          {s.bullets && s.bullets.length > 0 && (
            <ul className="space-y-2 mb-6" role="list">
              {s.bullets.map((b, bi) => (
                <li key={bi} className="flex gap-3 items-start">
                  <span className="text-foreground/40 font-light mt-0.5 shrink-0 font-['DM_Sans']" aria-hidden="true">—</span>
                  <span className="font-['DM_Sans'] font-light text-[12px] text-foreground/75 leading-relaxed"><CaseBullet text={b} /></span>
                </li>
              ))}
            </ul>
          )}
          {s.images.length > 0 && (
            <div className={`grid gap-4 ${s.images.length > 1 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"}`}>
              {s.images.map((img, j) => (
                <div key={j} className="rounded-lg overflow-hidden border border-border/50 bg-card">
                  <img src={img} alt={`${s.heading} ${j + 1}`} className="w-full h-auto object-contain" />
                </div>
              ))}
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}

function BackButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button onClick={onClick} className="flex items-center gap-2 font-['DM_Sans'] text-sm text-foreground/45 hover:text-foreground transition-colors">
      <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M13 8H3M7 4l-4 4 4 4" /></svg>
      {label}
    </button>
  );
}

function CaseDetail({ caseId, onBack }: { caseId: string; onBack: () => void }) {
  const c = caseStudies.find(x => x.id === caseId)!;
  const [unlocked, setUnlocked] = useState(false);
  const [pw, setPw] = useState("");
  const [error, setError] = useState(false);
  const [activeProject, setActiveProject] = useState<string | null>(null);

  // Password screen
  if (c.locked && !unlocked) {
    return (
      <motion.div key="locked" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="min-h-screen flex flex-col">
        <div className="pt-20 px-6 md:px-16 pb-7 border-b border-border">
          <BackButton onClick={onBack} label="Back" />
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-6 gap-6 pb-20">
          <svg viewBox="0 0 48 48" className="w-12 h-12 text-foreground/25" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
            <rect x="10" y="22" width="28" height="20" rx="3" />
            <path d="M16 22V16a8 8 0 0116 0v6" />
          </svg>
          <div className="text-center">
            <h2 className="font-['Spectral'] text-2xl font-light text-foreground mb-1">{c.title}</h2>
            <p className="font-['DM_Sans'] text-sm text-foreground/45">This case study is password protected.</p>
          </div>
          <div className="flex flex-col gap-2 w-full max-w-xs">
            <input
              type="password"
              placeholder="Enter password"
              value={pw}
              onChange={e => { setPw(e.target.value); setError(false); }}
              onKeyDown={e => { if (e.key === "Enter") { if (pw === VELUX_PASSWORD) setUnlocked(true); else setError(true); } }}
              className={`font-['DM_Sans'] text-sm bg-card border rounded-lg px-4 py-2.5 outline-none w-full text-foreground placeholder:text-foreground/30 transition-colors ${error ? "border-destructive" : "border-border focus:border-foreground/40"}`}
            />
            {error && <p className="font-['DM_Mono'] text-[10px] text-destructive tracking-wide">Incorrect password.</p>}
            <button onClick={() => { if (pw === VELUX_PASSWORD) setUnlocked(true); else setError(true); }} className="font-['DM_Sans'] text-sm bg-foreground text-background rounded-lg px-4 py-2.5 hover:opacity-80 transition-opacity">
              Unlock
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  // VELUX project detail page
  if (c.veluxProjects && activeProject) {
    const proj = c.veluxProjects.find(p => p.id === activeProject)!;
    return (
      <motion.div key={activeProject} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="min-h-screen flex flex-col">
        <div className="pt-20 px-6 md:px-16 pb-7 border-b border-border flex items-center gap-6">
          <BackButton onClick={() => setActiveProject(null)} label="VELUX" />
          <span className="text-foreground/20 font-['DM_Sans'] text-sm">/</span>
          <span className="font-['DM_Sans'] text-sm text-foreground/60">{proj.title}</span>
        </div>
        <div className="px-6 md:px-16 py-10 max-w-3xl">
          <h1 className="font-['Spectral'] text-3xl font-light text-foreground leading-tight mb-10">{proj.title}</h1>
          {proj.sections.length > 0
            ? <CaseSections sections={proj.sections} />
            : <p className="font-['Spectral'] italic text-foreground/45 font-light">Content coming soon.</p>
          }
        </div>
      </motion.div>
    );
  }

  // VELUX overview (with project cards) or standard case detail
  return (
    <motion.div key={caseId} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="min-h-screen flex flex-col">
      <div className="pt-20 px-6 md:px-16 pb-7 border-b border-border">
        <BackButton onClick={onBack} label="All cases" />
      </div>

      <div className="px-6 md:px-16 py-10 max-w-3xl">
        {/* Header */}
        <div className="mb-10">
          <div className="flex flex-wrap gap-1.5 mb-4">
            {c.tags.map(t => (
              <span key={t} className="font-['DM_Mono'] text-[9px] text-foreground/40 border border-foreground/12 rounded-full px-2 py-0.5 tracking-wide uppercase">{t}</span>
            ))}
          </div>
          <h1 className="font-['Spectral'] text-3xl md:text-4xl font-light text-foreground leading-tight mb-3">{c.title}</h1>
          <p className="font-['Spectral'] text-lg italic text-foreground/55 font-light mb-6">{c.subtitle}</p>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <div>
              <span className="font-['DM_Mono'] text-[9px] uppercase tracking-[0.2em] text-foreground/45 block mb-0.5">Role</span>
              <span className="font-['DM_Sans'] text-xs text-foreground/75">{c.role}</span>
            </div>
            <div>
              <span className="font-['DM_Mono'] text-[9px] uppercase tracking-[0.2em] text-foreground/45 block mb-0.5">Date</span>
              <span className="font-['DM_Sans'] text-xs text-foreground/75">{c.date}</span>
            </div>
            {c.collaboration && (
              <div>
                <span className="font-['DM_Mono'] text-[9px] uppercase tracking-[0.2em] text-foreground/45 block mb-0.5">Collaboration</span>
                <span className="font-['DM_Sans'] text-xs text-foreground/75">{c.collaboration}</span>
              </div>
            )}
          </div>
        </div>

        {/* Intro */}
        {c.intro && (
          <p className="font-['Spectral'] text-base leading-relaxed text-foreground/75 font-light mb-12 border-l-2 border-accent/40 pl-5">
            {c.intro}
          </p>
        )}

        {/* Shared sections (Key Responsibilities etc.) */}
        {c.sections.length > 0 && (
          <div className="mb-16">
            <CaseSections sections={c.sections} />
          </div>
        )}

        {/* VELUX sub-projects */}
        {c.veluxProjects && (
          <div>
            <p className="font-['DM_Mono'] text-[9px] uppercase tracking-[0.25em] text-foreground/40 mb-5">Projects</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {c.veluxProjects.map((proj, i) => (
                <motion.button
                  key={proj.id}
                  onClick={() => setActiveProject(proj.id)}
                  className="group text-left border border-border rounded-lg p-5 hover:border-foreground/30 transition-colors duration-200"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.3 }}
                >
                  <span className="font-['DM_Mono'] text-[9px] text-foreground/45 uppercase tracking-wide block mb-2">0{i + 1}</span>
                  <h3 className="font-['Spectral'] text-base font-light text-foreground leading-snug mb-3">{proj.title}</h3>
                  <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 text-foreground/25 group-hover:text-foreground/60 transition-colors" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </motion.button>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ─── root ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [active, setActive] = useState<ActiveSection>(null);
  const [activeCase, setActiveCase] = useState<string | null>(null);
  const handleBack = () => setActive(null);
  const handleBackToCases = () => setActiveCase(null);

  return (
    <div className="bg-background text-foreground min-h-screen overflow-x-hidden">
      <style>{`
        ::-webkit-scrollbar { display: none; }
        * { scrollbar-width: none; }
        html { scroll-behavior: smooth; }
      `}</style>
      <Nav setActive={(s) => { setActive(s); setActiveCase(null); }} />
      <AnimatePresence mode="wait">
        {active === null        && <Home key="home" setActive={setActive} />}
        {active === "about"     && <AboutSection key="about" onBack={handleBack} />}
        {active === "archive"   && <ArchiveSection key="archive" onBack={handleBack} />}
        {active === "cv"        && <CVSection key="cv" onBack={handleBack} />}
        {active === "contact"   && <ContactSection key="contact" onBack={handleBack} />}
        {active === "cases" && activeCase === null && (
          <CasesOverview key="cases" onBack={handleBack} onOpen={setActiveCase} />
        )}
        {active === "cases" && activeCase !== null && (
          <CaseDetail key={activeCase} caseId={activeCase} onBack={handleBackToCases} />
        )}
      </AnimatePresence>
    </div>
  );
}
