import type {
  CmsPageSlug,
  ExpertDraft,
  FooterContent,
  NavContent,
  PageContent,
  SiteNoticeContent,
} from "./types.js";
// PageContent used by upgradeHomeContent

function id(prefix: string): string {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}

export const DEFAULT_NOTICE: SiteNoticeContent = {
  version: 1,
  enabled: false,
  id: "notice-default",
  title: "Welcome to LEAF-C",
  message:
    "We publish practical guidance and programmes for integrity, investigations, and financial crime. This notice can be updated from Site content.",
  dismissLabel: "Got it",
  linkLabel: "",
  linkHref: "",
};

export const DEFAULT_NAV: NavContent = {
  version: 1,
  primary: [
    { id: "nav-about", label: "About", href: "/about", visible: true },
    { id: "nav-insights", label: "Insights", href: "/insights", visible: true },
    { id: "nav-experts", label: "Experts", href: "/experts", visible: true },
    { id: "nav-programmes", label: "LEAF-C Academy", href: "/training", visible: true },
  ],
  divisions: [
    { id: "div-operations", label: "Investigations and Intelligence", href: "/operations", visible: true },
    { id: "div-training", label: "LEAF-C Academy", href: "/training", visible: true },
    {
      id: "div-polygraph",
      label: "Vetting and Polygraph",
      href: "/polygraph",
      visible: true,
    },
  ],
};

export const DEFAULT_FOOTER: FooterContent = {
  version: 1,
  blurb:
    "Law Enforcement Against Financial Crimes, delivering investigative excellence and compliance solutions for public and private sector clients worldwide.",
  location: "Kingston, Jamaica",
  phoneDisplay: "(876) 484-7802",
  phoneHref: "tel:+18764847802",
  email: "support@leafc.co",
  social: [
    {
      id: "soc-ig",
      label: "Instagram",
      href: "https://www.instagram.com/leafc.co?lqvp=NzY4OHpseGNreWI0",
    },
    {
      id: "soc-tt",
      label: "TikTok",
      href: "https://www.tiktok.com/@leafc.co?_r=1&_t=ZS-9C9MTQ3zovZ",
    },
    {
      id: "soc-li",
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/leaf-c-ltd/about/",
    },
  ],
  companyLinks: [
    { id: "co-about", label: "About us", href: "/about", visible: true },
    { id: "co-insights", label: "Insights", href: "/insights", visible: true },
    { id: "co-experts", label: "Our Experts", href: "/experts", visible: true },
    { id: "co-consultancy", label: "Consultancy", href: "/consultancy", visible: true },
    { id: "co-programmes", label: "LEAF-C Academy", href: "/training", visible: true },
    { id: "co-start", label: "Start an inquiry", href: "/get-started", visible: true },
    { id: "co-login", label: "Staff sign in", href: "/login", visible: true },
  ],
  trustBadges: [
    "ISO-Aligned",
    "Internationally Compliant",
    "Encrypted Data",
    "Independent Oversight",
  ],
};

export const DEFAULT_EXPERTS: ExpertDraft[] = [
  {
    slug: "adrian-wellington",
    name: "Adrian Wellington",
    initials: "AW",
    title: "Founder and Managing Director",
    portrait: "male",
    photoUrl: "/Adrian_Wellington_Headshot.jpeg",
    published: true,
    sortOrder: 0,
    summary:
      "Adrian Wellington is an investigations, ethics and compliance professional with experience spanning law enforcement, anti-corruption investigations, corporate investigations, financial crime and professional education.",
    specialistAreas: [
      "Investigations and financial crime",
      "Ethics and compliance",
      "Anti-corruption inquiries",
      "Corporate investigations",
      "Professional education and training design",
      "Polygraph examination and supervision",
    ],
    experience: [
      "Investigations, ethics and compliance work across public and private sector environments",
      "Development of policy, training and investigative frameworks",
      "Professional education in forensic accounting, fraud and integrity practice",
    ],
    qualifications: [
      "MSc in Forensic Accounting, with Distinction",
      "Trained polygraph examiner and supervisor",
      "ISO 37001 Lead Implementer",
    ],
    memberships: [
      "Certified Fraud Examiner",
      "Accredited Counter Fraud Professional",
    ],
  },
  {
    slug: "shanique-hutchinson",
    name: "Shanique Hutchinson",
    initials: "SH",
    title: "Director of the Academy",
    portrait: "female",
    photoUrl:
      "https://pub-ea4caef3f2904ae58ac4776b304b7ae2.r2.dev/cms/5cd96d0a-aff0-4c1c-9105-62a917cbf6ed.jpg",
    published: true,
    sortOrder: 1,
    summary:
      "Shanique Hutchinson leads LEAF-C Ltd.’s Academy. She brings more than seven years of experience in education and training across Jamaica and Japan, with a focus on curriculum design, programme delivery and learner development. She holds a master’s degree in Education and a bachelor’s degree in International Relations.",
    specialistAreas: [
      "Curriculum development and instructional design",
      "Assessment design",
      "Academic administration and programme coordination",
      "Training and programme delivery",
      "Student development",
      "Academic writing",
      "English language instruction",
      "Phonics and literacy development",
    ],
    experience: [
      "Served as a Lecturer, Course Leader and Programme Coordinator at the tertiary level",
      "Designed curricula and assessments, coordinated programme delivery and supported student development",
      "Helped introduce phonics instruction in rural Japanese elementary schools to support independent reading in English",
      "Presented on phonics and English literacy at international conferences in Japan",
      "Co-authored the peer-reviewed paper Developing Independent English Reading in Japanese Elementary Schools: An Action Research Approach",
      "Served as Secretary of the Kiwanis Club of St. Andrew Southern Professional Online",
    ],
  },
  {
    slug: "jemar-bailey",
    name: "Jemar Bailey",
    initials: "JB",
    title: "Director of Intelligence and Investigations",
    portrait: "male",
    photoUrl:
      "https://pub-ea4caef3f2904ae58ac4776b304b7ae2.r2.dev/cms/18a785bd-79ed-4c2c-9225-428098d853f1.jpg",
    published: true,
    sortOrder: 2,
    summary:
      "Jemar Bailey leads LEAF-C Ltd.’s Investigations and Intelligence practice. He brings more than 14 years of experience in intelligence and over three years of experience conducting insurance investigations. Drawing on his background in banking and finance, he identifies patterns in complex information and uses intelligence to guide investigative priorities and develop evidence-based findings. He holds a BSc in Banking and Finance (Special) with Upper Second-Class Honours.",
    specialistAreas: [
      "Criminal intelligence analysis",
      "Intelligence-led investigative planning",
      "Financial crime investigative support",
      "Insurance claims and suspected fraud investigations",
      "Motor vehicle accident investigations",
      "Liability disputes and workplace injury investigations",
    ],
    experience: [
      "Provided intelligence analysis and investigative support in financial crime matters",
      "Conducted insurance investigations involving motor vehicle accidents and suspected fraudulent claims",
      "Investigated insurance matters involving liability disputes and workplace injuries",
      "Used intelligence analysis to set investigative priorities and guide case planning",
      "Completed professional training in financial investigations and advanced criminal intelligence analysis",
      "Completed training in criminal intelligence supervision and management",
      "Completed training in cyber investigative tools and major investigation core skills",
    ],
  },
  {
    slug: "andraed",
    name: "Andrae Douglas",
    initials: "AD",
    title: "Director of Vetting and Polygraph",
    portrait: "male",
    published: true,
    sortOrder: 3,
    summary:
      "Andrae R. Douglas leads LEAF-C Ltd.’s vetting and polygraph practice. He is a Senior Polygraph Examiner and Polygraph Quality Assurance Officer with approximately four years of experience in polygraph examination, integrity screening and law enforcement support. He combines practical experience in credibility assessment and personnel vetting with a Global MBA and a background in finance and management.",
    specialistAreas: [
      "Polygraph examination",
      "Integrity screening and personnel vetting",
      "Credibility assessment",
      "Polygraph quality assurance and operational oversight",
      "Polygraph examination standards and procedures",
      "Law enforcement investigative support",
    ],
    experience: [
      "Conducts integrity screenings for Jamaica’s Ministry of National Security",
      "Conducts polygraph examinations in support of law enforcement investigations and personnel vetting",
      "Supports the oversight of polygraph operations and the consistent application of examination standards",
      "Graduated as valedictorian and received the Top Polygraph Examiner Trophy at the Canadian Police College’s 2022 Polygraph Examiners Course, the first polygraph examination course held in Jamaica",
      "Member of the Canadian Polygraph Association",
      "Completed a Global MBA at the London School of Business and Finance",
      "BSc in Business Administration with majors in Finance and Management and an AS in Business Studies from The Moneague College",
      "Holds an Associate Degree in Training and Development from Gomex Institute of Technology, accredited by Jamaica’s HEART Trust/NTA",
    ],
  },
];

const DEFAULT_DIVISION_SHELL: Record<string, unknown> = {
  heroBadge: "Division",
  heroTitle: "Division title",
  heroIntro: "",
  highlights: [],
  introTitle: "",
  paragraphs: [],
  steps: [],
  listTitle: "",
  items: [],
  inquiryTitle: "Start an inquiry",
  inquiryDescription: "",
  asideTitle: "",
  asideBody: "",
  linkLabel: "Learn more",
  badges: [],
};

function divisionPage(slug: CmsPageSlug, content: Record<string, unknown>): PageContent {
  return {
    version: 1,
    sections: [
      {
        id: id(`${slug}-division`),
        type: "divisionLayout",
        content: { ...DEFAULT_DIVISION_SHELL, ...content },
      },
    ],
  };
}

export function seedPageContent(slug: CmsPageSlug): PageContent {
  switch (slug) {
    case "home":
      return {
        version: 1,
        sections: [
          {
            id: id("home-hero"),
            type: "hero",
            label: "Integrity & Excellence",
            heading:
              "Specialist Investigations, Compliance and Professional Training",
            paragraph:
              "LEAF‑C provides multidisciplinary investigative, compliance, and training services, combining institutional rigor with deep expertise to support governments, enterprises, and justice partners worldwide.",
            mediaType: "video",
            mediaUrl: "/Lady_justice_Video.webm",
            primaryCta: { label: "Start an inquiry", href: "/get-started" },
            secondaryCta: { label: "Our courses", href: "/training" },
          },
          {
            id: id("home-about"),
            type: "richText",
            label: "About",
            heading: "Who we are",
            paragraphs: [
              "We help organisations strengthen prevention, improve investigative readiness, and decide with reliable information.",
              "We serve organisations that need specialist capability without maintaining every discipline internally, defining the scope, assigning the right expertise, and reporting through clear findings, briefings, or training outcomes.",
            ],
            sidePanel: {
              stats: [
                {
                  value: "1,000+",
                  label: "Polygraph examinations",
                  body: "Screening, investigation, and integrity assignments.",
                },
                {
                  value: "25+",
                  label: "Combined years of experience",
                },
              ],
              footerTitle: "Examination standards",
              footerItems: [
                "UK Polygraph Association",
                "American Polygraph Association (APA)",
                "Canadian Polygraph Association (CPA)",
              ],
            },
          },
          {
            id: id("home-services"),
            type: "cardGrid",
            label: "Services",
            heading: "Our Divisions",
            paragraph:
              "Three practices. Engagements are led by the unit that fits the matter.",
            cards: [
              {
                id: id("svc-ops"),
                title: "Investigations and Intelligence",
                href: "/operations",
                image: "/services-investigation.jpeg",
                imageAlt: "Investigator reviewing evidence",
                body: "Investigations, intelligence, digital forensics, and verification.",
              },
              {
                id: id("svc-train"),
                title: "LEAF-C Academy",
                href: "/training",
                image: "/services-training.png",
                imageAlt: "Professional training session",
                body: "Structured programmes with case work and a LEAF-C certificate.",
              },
              {
                id: id("svc-polygraph"),
                title: "Vetting and Polygraph",
                href: "/polygraph",
                image: "/polygraph-lie-detector.jpeg",
                imageAlt: "Certified polygraph lie detector examination equipment",
                body: "Certified examiners, documented protocol, and confidential reporting.",
              },
            ],
          },
          {
            id: id("home-gallery"),
            type: "photoCards",
            label: "In the field",
            heading: "Inside our operations",
            paragraph:
              "Moments from investigations, integrity testing, training, and forensic work.",
            cards: [
              {
                id: id("gal-1"),
                title: "Interview & examination",
                subtitle: "Investigations",
                image: "/gallery/interrogation.jpg",
                imageAlt: "Interview room under focused lighting",
              },
              {
                id: id("gal-2"),
                title: "Team collaboration",
                subtitle: "LEAF-C Academy",
                image: "/gallery/team-celebration.jpg",
                imageAlt: "Professionals celebrating a successful collaboration",
              },
              {
                id: id("gal-3"),
                title: "Conference briefing",
                subtitle: "LEAF-C Academy",
                image: "/gallery/conference.jpg",
                imageAlt: "Professionals discussing information in conference",
              },
              {
                id: id("gal-4"),
                title: "Polygraph trace",
                subtitle: "Compliance",
                image: "/gallery/polygraph-trace.jpg",
                imageAlt: "Polygraph needles recording on chart paper",
              },
              {
                id: id("gal-5"),
                title: "Surveillance awareness",
                subtitle: "Field Operations",
                image: "/gallery/surveillance.jpg",
                imageAlt: "Surveillance footage with facial recognition overlay",
              },
              {
                id: id("gal-6"),
                title: "Forensic scene work",
                subtitle: "Field Operations",
                image: "/gallery/forensics-scene.jpg",
                imageAlt: "Investigators documenting a forensic scene",
              },
            ],
          },
          {
            id: id("home-academy"),
            type: "academy",
            label: "LEAF-C Academy",
            heading: "LEAF-C Academy",
            paragraph:
              "Structured programmes for professionals and institutions, investigations, integrity, and financial crime, with case work and a LEAF-C certificate.",
            buttonLabel: "View upcoming programmes",
            buttonHref: "/training",
          },
          {
            id: id("home-insights"),
            type: "insights",
            label: "Practical guidance",
            heading: "Insights",
            paragraph:
              "Short briefings on fraud, integrity testing, digital evidence, and financial-crime risk for boards, counsel, and investigators.",
            buttonLabel: "View all insights",
            buttonHref: "/insights",
          },
          {
            id: id("home-industries"),
            type: "cardGrid",
            label: "Who We Serve",
            heading: "Industries We Serve",
            paragraph:
              "LEAF‑C supports individuals, families, and institutions with the same investigative, compliance, and integrity testing rigor, across sectors, and to international standards of accuracy, confidentiality, and accountability.",
            cards: [
              {
                id: id("ind-fin"),
                title: "Financial services and insurance",
                body: "Fraud investigations, claims enquiries, due diligence, compliance reviews, financial crime training and integrity screening",
              },
              {
                id: id("ind-gov"),
                title: "Government and public bodies",
                body: "Procurement integrity, anti-corruption controls, investigations training, policy advisory and institutional capacity building",
              },
              {
                id: id("ind-law"),
                title: "Law enforcement and security",
                body: "Specialist training, intelligence analysis, polygraph support, interviewing and digital evidence awareness",
              },
              {
                id: id("ind-tech"),
                title: "Telecommunications and technology",
                body: "Fraud risk, digital evidence, cybercrime training, due diligence and ethics advisory",
              },
              {
                id: id("ind-trans"),
                title: "Transportation, logistics and construction",
                body: "Accident and incident investigations, loss enquiries, background checks and integrity controls",
              },
              {
                id: id("ind-hosp"),
                title: "Hospitality, tourism and gaming",
                body: "Fraud prevention, integrity screening, background checks, incident enquiries and staff training",
              },
              {
                id: id("ind-legal"),
                title: "Legal and professional services",
                body: "Specialist investigative support, due diligence, forensic review and expert training",
              },
              {
                id: id("ind-edu"),
                title: "Education and training institutions",
                body: "Joint programmes, professional development, ethics education and curriculum support",
              },
              {
                id: id("ind-ngo"),
                title: "NGOs and international organisations",
                body: "Governance reviews, integrity systems, due diligence, investigations support and capacity building",
              },
            ],
          },
          {
            id: id("home-experts"),
            type: "experts",
            label: "Leadership",
            heading: "Our Experts",
            paragraph:
              "The professionals who lead LEAF-C’s investigations, training, and integrity work.",
          },
          {
            id: id("home-newsletter"),
            type: "newsletter",
            label: "Newsletter",
            heading: "Stay informed",
            paragraph:
              "Programme dates, LEAF-C updates, and occasional offers. No account required.",
          },
          {
            id: id("home-inquiry"),
            type: "inquiry",
            label: "Start an inquiry",
            heading: "Ready to use our services?",
            paragraph:
              "Submit an inquiry to begin your engagement, whether you need consultancy, investigations, training, or integrity screening. Our intake team responds within two business days.",
          },
        ],
      };
    case "about":
      return {
        version: 1,
        sections: [
          {
            id: id("about-hero"),
            type: "hero",
            heading: "Law Enforcement Against Financial Crimes",
            paragraph:
              "Specialist investigative, compliance, training, and integrity services for organisations that need capability without maintaining every discipline internally.",
          },
          {
            id: id("about-mission"),
            type: "richText",
            heading: "Mission",
            paragraphs: [
              "Our mission is to give governments, enterprises, and justice partners clear, defensible findings and capability, through disciplined investigation, compliance advice, professional training, and integrity testing, so they can decide and act with confidence.",
            ],
          },
          {
            id: id("about-intro"),
            type: "richText",
            label: "About LEAF-C",
            heading: "Integrity by Design. Ethics by Nature.",
            paragraphs: [
              "LEAF-C is a Jamaica-based firm specialising in vetting, investigations and professional training. We help businesses, insurers and public institutions assess integrity risks, investigate suspected fraud and misconduct, and build the skills to respond.",
            ],
          },
          {
            id: id("about-vision"),
            type: "richText",
            heading: "Our Vision",
            paragraphs: [
              "Become a trusted Caribbean financial-crime and integrity firm, with solutions and training that organisations can use across markets.",
            ],
          },
          {
            id: id("about-aim"),
            type: "richText",
            heading: "Our Aim",
            paragraphs: [
              "Build a Jamaica-based firm that helps institutions prevent financial crime, investigate concerns fairly and develop the skills to respond with confidence.",
            ],
          },
          {
            id: id("about-objectives"),
            type: "cardGrid",
            label: "Objectives",
            heading: "Our Objectives",
            cards: [
              {
                id: id("about-objective-risks"),
                title:
                  "Help organisations identify fraud and integrity risks before they cause harm.",
              },
              {
                id: id("about-objective-facts"),
                title:
                  "Establish facts through fair, independent investigations and explain what the evidence does and does not support.",
              },
              {
                id: id("about-objective-skills"),
                title:
                  "Build practical skills in fraud prevention, financial crime and procurement integrity through LEAF-C Academy.",
              },
            ],
          },
          {
            id: id("about-body"),
            type: "richText",
            heading: "Who we are",
            paragraphs: [
              "LEAF-C was established in Kingston, Jamaica to put specialist investigative and integrity capability within reach of private clients, companies, government agencies, and institutions that cannot, or should not, carry every discipline alone.",
              "Engagements are led by the division that fits the issue. Inquiries are confidential from first contact. We respond within two business days.",
            ],
          },
          {
            id: id("about-how-we-work"),
            type: "cardGrid",
            label: "Process",
            heading: "How we work",
            paragraph:
              "Every engagement follows the same sequence. Scope and depth vary with the matter; the structure does not.",
            cards: [
              {
                id: id("about-step-intake"),
                title: "Confidential intake",
                body: "A first conversation to understand the issue, who needs to be involved, and whether we are the right firm. No account required. You receive a written proposal before any fees.",
              },
              {
                id: id("about-step-scope"),
                title: "Scope and assign",
                body: "We name the leading division, agree deliverables and confidentiality in writing, and confirm no paid work starts until that proposal is accepted.",
              },
              {
                id: id("about-step-deliver"),
                title: "Deliver and brief",
                body: "Findings are communicated through clear reports, briefings, or training outcomes, work that can be explained under later review.",
              },
            ],
          },
          {
            id: id("about-divisions"),
            type: "cardGrid",
            label: "Practice areas",
            heading: "Our divisions",
            paragraph:
              "Three specialist units. Engagements are led by the division that fits the issue; more than one can be agreed before work begins.",
            cards: [
              {
                id: id("about-div-ops"),
                title: "Investigations and Intelligence",
                href: "/operations",
                body: "Investigations, intelligence, digital forensics, and verification.",
              },
              {
                id: id("about-div-train"),
                title: "LEAF-C Academy",
                href: "/training",
                body: "Structured programmes with case work and a LEAF-C certificate.",
              },
              {
                id: id("about-div-poly"),
                title: "Vetting and Polygraph",
                href: "/polygraph",
                body: "Certified examiners, documented protocol, and confidential reporting.",
              },
            ],
          },
          {
            id: id("about-experts"),
            type: "experts",
            heading: "Leadership",
          },
        ],
      };
    case "experts":
      return {
        version: 1,
        sections: [
          {
            id: id("experts-hero"),
            type: "hero",
            label: "Experts",
            heading: "Our experts",
            paragraph: "Meet the practitioners behind LEAF-C.",
          },
          {
            id: id("experts-list"),
            type: "experts",
            heading: "Team",
          },
        ],
      };
    case "insights":
      return {
        version: 1,
        sections: [
          {
            id: id("insights-hero"),
            type: "hero",
            label: "Insights",
            heading: "Guidance for integrity, investigations, and financial crime",
            paragraph:
              "LEAF-C publishes practical commentary for boards, counsel, and operators. These articles are written to be used.",
            mediaUrl: "/consulting_backgroung.jpeg",
            mediaType: "image",
            primaryCta: {
              label: "Start an inquiry",
              href: "/get-started",
            },
          },
        ],
      };
    case "consultancy":
      return divisionPage("consultancy", {
        heroBadge: "Consultancy",
        heroTitle: "Strategic Advisory & Compliance",
        heroIntro:
          "Expert guidance on governance, regulatory compliance, and organisational integrity for public and private sector institutions.",
        introTitle: "Our Advisory Process",
        inquiryTitle: "Request Advisory",
        inquiryDescription: "Submit an initial inquiry for consultancy services.",
      });
    case "operations":
      return divisionPage("operations", {
        heroBadge: "Investigations and Intelligence",
        heroTitle: "Investigations and Intelligence",
        heroIntro:
          "Discreet, evidence-led investigative support for complex financial crime and integrity matters.",
        introTitle: "How we work",
        inquiryTitle: "Request an investigation",
        inquiryDescription: "Submit a confidential inquiry for operational support.",
        ...OPERATIONS_HELP_DEFAULTS,
      });
    case "training":
      return divisionPage("training", {
        heroBadge: "LEAF-C Academy",
        heroTitle: "LEAF-C Academy",
        heroIntro:
          "Professional programmes that strengthen investigative, compliance, and integrity capabilities.",
        introTitle: "Learning approach",
        inquiryTitle: "Enquire about training",
        inquiryDescription: "Ask about courses, cohorts, and custom programmes.",
      });
    case "polygraph":
      return divisionPage("polygraph", {
        heroBadge: "Vetting and Polygraph",
        heroTitle: "Vetting and Polygraph",
        heroIntro:
          "Examiner-led polygraph and integrity support grounded in professional standards.",
        introTitle: "Our approach",
        inquiryTitle: "Request polygraph support",
        inquiryDescription: "Submit an inquiry for polygraph or integrity services.",
      });
  }
}

export function isCmsPageSlug(value: string): value is CmsPageSlug {
  return (
    value === "home" ||
    value === "about" ||
    value === "experts" ||
    value === "insights" ||
    value === "consultancy" ||
    value === "operations" ||
    value === "training" ||
    value === "polygraph"
  );
}

function aboutMissingSidePanel(sections: unknown[]): boolean {
  const about = sections.find(
    (section) =>
      section &&
      typeof section === "object" &&
      (section as { type?: string }).type === "richText" &&
      String((section as { label?: string }).label ?? "")
        .toLowerCase()
        .includes("about"),
  );
  if (!about || typeof about !== "object") return true;
  const panel = (about as { sidePanel?: unknown }).sidePanel;
  if (!panel || typeof panel !== "object") return true;
  const stats = (panel as { stats?: unknown }).stats;
  return !Array.isArray(stats) || stats.length === 0;
}

/** True when a stored home draft is the short v1 seed (missing About/industries/etc.). */
export function isIncompleteHomeContent(content: unknown): boolean {
  if (!content || typeof content !== "object") return true;
  const sections = (content as { sections?: unknown }).sections;
  if (!Array.isArray(sections) || sections.length < 8) return true;
  const types = new Set(
    sections
      .map((section) =>
        section && typeof section === "object"
          ? String((section as { type?: unknown }).type ?? "")
          : "",
      )
      .filter(Boolean),
  );
  return (
    !types.has("newsletter") ||
    !types.has("academy") ||
    !types.has("insights") ||
    !types.has("richText") ||
    !types.has("photoCards") ||
    aboutMissingSidePanel(sections)
  );
}

const HOME_DIVISION_DEFAULTS: {
  href: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
}[] = [
  {
    href: "/operations",
    title: "Investigations and Intelligence",
    body: "Investigations, intelligence, digital forensics, and verification.",
    image: "/services-investigation.jpeg",
    imageAlt: "Investigator reviewing evidence",
  },
  {
    href: "/training",
    title: "LEAF-C Academy",
    body: "Structured programmes with case work and a LEAF-C certificate.",
    image: "/services-training.png",
    imageAlt: "Professional training session",
  },
  {
    href: "/polygraph",
    title: "Vetting and Polygraph",
    body: "Certified examiners, documented protocol, and confidential reporting.",
    image: "/polygraph-lie-detector.jpeg",
    imageAlt: "Certified polygraph lie detector examination equipment",
  },
];

const DIVISION_PUBLIC_NAMES: Record<string, string> = {
  "/operations": "Investigations and Intelligence",
  "/training": "LEAF-C Academy",
  "/polygraph": "Vetting and Polygraph",
};

function publicDivisionTitle(href: string | undefined, title: string) {
  if (!href) return title;
  return DIVISION_PUBLIC_NAMES[href] ?? title;
}

const ACADEMY_PUBLIC_NAME = "LEAF-C Academy";

const LEGACY_TRAINING_TITLES = new Set([
  "training",
  "training division",
  "training & capacity building",
  "training and capacity building",
  "programmes",
  "leafy academy",
]);

function isLegacyAcademyName(value: string) {
  return LEGACY_TRAINING_TITLES.has(value.trim().toLowerCase());
}

function rewriteAcademyCopy(value: string) {
  if (isLegacyAcademyName(value)) return ACADEMY_PUBLIC_NAME;
  return value
    .replace(/Our Training Division is dedicated/gi, `${ACADEMY_PUBLIC_NAME} is dedicated`)
    .replace(/the Training Division ensures/gi, `${ACADEMY_PUBLIC_NAME} ensures`)
    .replace(/\bTraining Division\b/g, ACADEMY_PUBLIC_NAME)
    .replace(/^Request training\s*→$/i, `Enquire with ${ACADEMY_PUBLIC_NAME} →`)
    .replace(/^Accredited training\b/i, "Professional training")
    .replace(/\bAccredited programmes\b/gi, "Programmes")
    .replace(/\s*CPE credits available for select courses\.?/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function isHomeDivisionsGrid(section: { type?: string; heading?: string; label?: string }) {
  return (
    section.type === "cardGrid" &&
    (section.heading === "Our Divisions" || section.label === "Services")
  );
}

/** Keep the three homepage division cards editable and current. */
export function healHomeDivisionCards(content: unknown): {
  content: PageContent;
  changed: boolean;
} {
  const page = content as PageContent;
  if (!page || !Array.isArray(page.sections)) {
    return { content: seedPageContent("home"), changed: true };
  }

  let changed = false;
  const withoutRetiredPolygraph = page.sections.filter((section) => {
    if (section.type !== "textImage") return true;
    const retired = (section.heading ?? "").toLowerCase().includes("polygraph");
    if (retired) changed = true;
    return !retired;
  });
  const sections = withoutRetiredPolygraph.map((section) => {
    if (!isHomeDivisionsGrid(section) || section.type !== "cardGrid") return section;

    let sectionChanged = false;
    const cards = section.cards
      .filter((card) => {
        if (card.href === "/consultancy") {
          sectionChanged = true;
          return false;
        }
        return true;
      })
      .map((card) => {
        const title = publicDivisionTitle(card.href, card.title);
        if (title !== card.title) {
          sectionChanged = true;
          return { ...card, title };
        }
        return card;
      });

    for (const fallback of HOME_DIVISION_DEFAULTS) {
      if (cards.some((card) => card.href === fallback.href)) continue;
      sectionChanged = true;
      cards.push({
        id: id(`svc-${fallback.href.slice(1)}`),
        ...fallback,
      });
    }

    const paragraph =
      typeof section.paragraph === "string"
        ? section.paragraph
            .replace(/\bFour practices\b/g, "Three practices")
            .replace(
              /Specialist divisions across advisory, investigations, and training\.?/gi,
              "Specialist divisions across investigations, training, and vetting.",
            )
        : section.paragraph;
    if (paragraph !== section.paragraph) sectionChanged = true;

    if (!sectionChanged) return section;
    changed = true;
    return { ...section, cards, paragraph };
  });

  const withAcademy = sections.map((section) => {
    if (section.type !== "academy") return section;
    const label = typeof section.label === "string" ? section.label : "";
    if (!isLegacyAcademyName(label)) return section;
    changed = true;
    return { ...section, label: ACADEMY_PUBLIC_NAME };
  });

  return changed
    ? { content: { ...page, sections: withAcademy }, changed }
    : { content: page, changed };
}

export function healAboutAcademyCard(content: unknown): {
  content: PageContent;
  changed: boolean;
} {
  const page = content as PageContent;
  if (!page || !Array.isArray(page.sections)) {
    return { content: seedPageContent("about"), changed: true };
  }

  let changed = false;
  const sections = page.sections.map((section) => {
    if (section.type !== "cardGrid") return section;
    const heading = String(section.heading ?? "").toLowerCase();
    const label = String(section.label ?? "").toLowerCase();
    const isDivisions = heading.includes("division") || label.includes("practice");
    let sectionChanged = false;
    const cards = section.cards
      .filter((card) => {
        if (isDivisions && card.href === "/consultancy") {
          sectionChanged = true;
          return false;
        }
        return true;
      })
      .map((card) => {
        const title = publicDivisionTitle(card.href, card.title);
        if (title !== card.title) {
          sectionChanged = true;
          return { ...card, title };
        }
        return card;
      });
    const paragraph =
      typeof section.paragraph === "string"
        ? section.paragraph.replace(/\bFour specialist units\b/g, "Three specialist units")
        : section.paragraph;
    if (paragraph !== section.paragraph) sectionChanged = true;
    if (!sectionChanged) return section;
    changed = true;
    return { ...section, cards, paragraph };
  });

  return changed ? { content: { ...page, sections }, changed } : { content: page, changed };
}

const LEGACY_CONSULTANCY_TITLES = new Set([
  "investigations & intelligence",
  "investigations and intelligence",
  "operations",
  "operations division",
  "investigations & field operations",
  "investigations & operations",
]);

function rewriteConsultancyCopy(value: string) {
  if (LEGACY_CONSULTANCY_TITLES.has(value.trim().toLowerCase())) {
    return "Strategic Advisory & Compliance";
  }
  return value
    .replace(/\bOur Consultancy Division\b/g, "Our consultancy practice")
    .replace(/\bConsultancy Division\b/g, "Consultancy");
}

export function healConsultancyCopy(content: unknown): {
  content: PageContent;
  changed: boolean;
} {
  const page = content as PageContent;
  if (!page || !Array.isArray(page.sections)) {
    return { content: seedPageContent("consultancy"), changed: true };
  }

  let changed = false;
  const sections = page.sections.map((section) => {
    if (section.type !== "divisionLayout") return section;
    const nextContent = { ...section.content };
    let sectionChanged = false;
    for (const [key, value] of Object.entries(nextContent)) {
      if (typeof value === "string") {
        const rewritten = rewriteConsultancyCopy(value);
        if (rewritten !== value) {
          nextContent[key] = rewritten;
          sectionChanged = true;
        }
      }
      if (Array.isArray(value)) {
        const rewritten = value.map((entry) =>
          typeof entry === "string" ? rewriteConsultancyCopy(entry) : entry,
        );
        if (rewritten.some((entry, index) => entry !== value[index])) {
          nextContent[key] = rewritten;
          sectionChanged = true;
        }
      }
    }
    if (!sectionChanged) return section;
    changed = true;
    return { ...section, content: nextContent };
  });

  return changed ? { content: { ...page, sections }, changed } : { content: page, changed };
}

export function healTrainingAcademyCopy(content: unknown): {
  content: PageContent;
  changed: boolean;
} {
  const page = content as PageContent;
  if (!page || !Array.isArray(page.sections)) {
    return { content: seedPageContent("training"), changed: true };
  }

  let changed = false;
  const sections = page.sections.map((section) => {
    if (section.type !== "divisionLayout") return section;
    const nextContent = { ...section.content };
    for (const [key, value] of Object.entries(nextContent)) {
      if (typeof value === "string") {
        const rewritten = rewriteAcademyCopy(value);
        if (rewritten !== value) {
          nextContent[key] = rewritten;
          changed = true;
        }
      }
      if (Array.isArray(value)) {
        const rewritten = value.map((entry) =>
          typeof entry === "string" ? rewriteAcademyCopy(entry) : entry,
        );
        const cleaned =
          key === "badges"
            ? rewritten.filter(
                (entry) =>
                  typeof entry !== "string" ||
                  !["accredited", "cpe available"].includes(entry.trim().toLowerCase()),
              )
            : rewritten;
        if (
          cleaned.some((entry, index) => entry !== value[index]) ||
          cleaned.length !== value.length
        ) {
          nextContent[key] = cleaned;
          changed = true;
        }
      }
    }
    return changed ? { ...section, content: nextContent } : section;
  });

  return changed ? { content: { ...page, sections }, changed } : { content: page, changed };
}

const LEGACY_OPERATIONS_CAPABILITY_TITLES = new Set([
  "Field investigations & surveillance",
  "Digital forensics & evidence recovery",
  "Intelligence analysis & reporting",
  "Witness interview coordination",
  "Cross-jurisdictional liaison",
  "Covert operations support",
]);

const OPERATIONS_HELP_DEFAULTS: Record<string, unknown> = {
  listTitle: "How can we help?",
  items: [
    {
      title: "Insurance investigations",
      body:
        "Review disputed or suspicious claims and document facts relevant to the insurer’s review.",
    },
    {
      title: "Corporate and financial investigations",
      body:
        "Assess allegations of fraud, misconduct, or financial irregularity within an agreed scope.",
    },
    {
      title: "Procurement and fraud risk",
      body:
        "Examine concerns involving supplier selection, conflicts of interest, or payments; identify control gaps where the scope includes recommendations.",
    },
    {
      title: "Intelligence and digital evidence support",
      body:
        "Assess information relevant to an inquiry and agree what specialist support is appropriate before work begins.",
    },
  ],
  witnessTitle: "What you receive?",
  witnessParagraphs: [
    "Depending on scope, you receive a written report or briefing that sets out the evidence reviewed, the findings, the limits of the work, and any agreed recommendations. We do not promise a particular finding or outcome.",
  ],
};

function operationsContentNeedsHelp(content: Record<string, unknown>): boolean {
  const listTitle = typeof content.listTitle === "string" ? content.listTitle : "";
  const staleListTitle =
    !listTitle.trim() || listTitle === "Operational Capabilities";
  const witnessTitle =
    typeof content.witnessTitle === "string" ? content.witnessTitle : "";
  const witnessParagraphs = Array.isArray(content.witnessParagraphs)
    ? content.witnessParagraphs
    : [];
  const missingDeliverables =
    !witnessTitle.trim() || witnessParagraphs.length === 0;
  const items = Array.isArray(content.items) ? content.items : [];
  const legacyItems =
    items.some(
      (entry) =>
        entry &&
        typeof entry === "object" &&
        typeof (entry as { title?: string }).title === "string" &&
        LEGACY_OPERATIONS_CAPABILITY_TITLES.has((entry as { title: string }).title),
    ) ||
    (items.length > 0 &&
      items.every(
        (entry) =>
          entry &&
          typeof entry === "object" &&
          typeof (entry as { body?: string }).body === "string" &&
          !(entry as { body: string }).body.trim(),
      ));
  return staleListTitle || missingDeliverables || legacyItems;
}

export function healOperationsHelpSections(content: unknown): {
  content: PageContent;
  changed: boolean;
} {
  const page = content as PageContent;
  if (!page || !Array.isArray(page.sections)) {
    return { content: seedPageContent("operations"), changed: true };
  }

  let changed = false;
  const sections = page.sections.map((section) => {
    if (section.type !== "divisionLayout") return section;
    const sectionContent = section.content as Record<string, unknown>;
    if (!operationsContentNeedsHelp(sectionContent)) return section;
    changed = true;
    return {
      ...section,
      content: { ...sectionContent, ...OPERATIONS_HELP_DEFAULTS },
    };
  });

  return changed ? { content: { ...page, sections }, changed } : { content: page, changed };
}

export function healNavAcademyLabel(nav: unknown): {
  content: NavContent;
  changed: boolean;
} {
  const content = (nav ?? DEFAULT_NAV) as NavContent;
  if (!content || !Array.isArray(content.divisions)) {
    return { content: DEFAULT_NAV, changed: true };
  }

  let changed = false;
  const primary = Array.isArray(content.primary)
    ? content.primary.map((item) => {
        if (item.href === "/training" && isLegacyAcademyName(item.label)) {
          changed = true;
          return { ...item, label: ACADEMY_PUBLIC_NAME };
        }
        return item;
      })
    : content.primary;
  const divisions = content.divisions
    .filter((item) => {
      if (item.href === "/consultancy") {
        changed = true;
        return false;
      }
      return true;
    })
    .map((item) => {
      const label = publicDivisionTitle(item.href, item.label);
      if (label !== item.label) {
        changed = true;
        return { ...item, label };
      }
      return item;
    });

  return changed
    ? { content: { ...content, primary, divisions }, changed }
    : { content, changed };
}

/**
 * Rebuild home from the full seed while preserving a customized hero / first services grid.
 */
export function upgradeHomeContent(current: unknown): PageContent {
  const full = seedPageContent("home");
  if (!current || typeof current !== "object") return full;
  const sections = (current as { sections?: unknown[] }).sections;
  if (!Array.isArray(sections)) return full;

  const hero = sections.find(
    (section) =>
      section &&
      typeof section === "object" &&
      (section as { type?: string }).type === "hero",
  );
  const services = sections.find(
    (section) =>
      section &&
      typeof section === "object" &&
      (section as { type?: string }).type === "cardGrid",
  );

  const next = structuredClone(full);
  if (hero) next.sections[0] = hero as PageContent["sections"][number];
  if (services) {
    const servicesIndex = next.sections.findIndex(
      (section) =>
        section.type === "cardGrid" &&
        (section.heading === "Our Divisions" || section.label === "Services"),
    );
    if (servicesIndex >= 0) {
      next.sections[servicesIndex] = services as PageContent["sections"][number];
    }
  }

  const about = sections.find(
    (section) =>
      section &&
      typeof section === "object" &&
      (section as { type?: string }).type === "richText",
  );
  const aboutIndex = next.sections.findIndex((section) => section.type === "richText");
  if (about && aboutIndex >= 0) {
    const seeded = next.sections[aboutIndex];
    if (seeded.type === "richText") {
      const currentAbout = about as Extract<PageContent["sections"][number], { type: "richText" }>;
      next.sections[aboutIndex] = {
        ...seeded,
        ...currentAbout,
        sidePanel: currentAbout.sidePanel?.stats?.length
          ? currentAbout.sidePanel
          : seeded.sidePanel,
      };
    }
  }

  const gallery = sections.find(
    (section) =>
      section &&
      typeof section === "object" &&
      (section as { type?: string }).type === "photoCards",
  );
  const galleryIndex = next.sections.findIndex((section) => section.type === "photoCards");
  if (gallery && galleryIndex >= 0) {
    next.sections[galleryIndex] = gallery as PageContent["sections"][number];
  }
  return healHomeDivisionCards(next).content;
}

function aboutHasProcessAndDivisions(sections: unknown[]): boolean {
  const cardGrids = sections.filter(
    (section) =>
      section &&
      typeof section === "object" &&
      (section as { type?: string }).type === "cardGrid",
  ) as Array<{ heading?: string; label?: string }>;
  const hasHowWeWork = cardGrids.some((section) =>
    String(section.heading ?? "")
      .toLowerCase()
      .includes("how we work"),
  );
  const hasDivisions = cardGrids.some((section) => {
    const heading = String(section.heading ?? "").toLowerCase();
    const label = String(section.label ?? "").toLowerCase();
    return heading.includes("division") || label.includes("practice");
  });
  return hasHowWeWork && hasDivisions;
}

function aboutSectionHeading(section: unknown): string {
  if (!section || typeof section !== "object") return "";
  return String((section as { heading?: string }).heading ?? "")
    .trim()
    .toLowerCase();
}

function aboutSectionLabel(section: unknown): string {
  if (!section || typeof section !== "object") return "";
  return String((section as { label?: string }).label ?? "")
    .trim()
    .toLowerCase();
}

function aboutSectionType(section: unknown): string {
  if (!section || typeof section !== "object") return "";
  return String((section as { type?: string }).type ?? "");
}

function isAboutIntroSection(section: unknown): boolean {
  if (aboutSectionType(section) !== "richText") return false;
  const heading = aboutSectionHeading(section);
  const label = aboutSectionLabel(section);
  return heading.includes("integrity by design") || label === "about leaf-c";
}

function isAboutVisionSection(section: unknown): boolean {
  return (
    aboutSectionType(section) === "richText" &&
    aboutSectionHeading(section).includes("vision")
  );
}

function isAboutAimSection(section: unknown): boolean {
  if (aboutSectionType(section) !== "richText") return false;
  const heading = aboutSectionHeading(section);
  return heading === "our aim" || heading === "aim" || heading.includes("our aim");
}

function isAboutObjectivesSection(section: unknown): boolean {
  return (
    aboutSectionType(section) === "cardGrid" &&
    aboutSectionHeading(section).includes("objective")
  );
}

function aboutHasIdentitySections(sections: unknown[]): boolean {
  return (
    sections.some(isAboutIntroSection) &&
    sections.some(isAboutVisionSection) &&
    sections.some(isAboutAimSection) &&
    sections.some(isAboutObjectivesSection)
  );
}

function aboutIdentitySeedSections(): PageContent["sections"] {
  return seedPageContent("about").sections.filter(
    (section) =>
      isAboutIntroSection(section) ||
      isAboutVisionSection(section) ||
      isAboutAimSection(section) ||
      isAboutObjectivesSection(section),
  );
}

/** Insert About LEAF-C, Vision, Aim, and Objectives when a stored page is missing them. */
export function ensureAboutIdentitySections(content: unknown): {
  content: PageContent;
  changed: boolean;
} {
  const page = content as PageContent;
  if (!page || !Array.isArray(page.sections)) {
    return { content: seedPageContent("about"), changed: true };
  }
  if (aboutHasIdentitySections(page.sections)) {
    return { content: page, changed: false };
  }

  const seedIdentity = aboutIdentitySeedSections();
  const nextSections = [...page.sections];
  const missionIndex = nextSections.findIndex(
    (section) => aboutSectionHeading(section) === "mission",
  );
  const heroIndex = nextSections.findIndex((section) => section.type === "hero");
  let insertAt =
    missionIndex >= 0 ? missionIndex + 1 : heroIndex >= 0 ? heroIndex + 1 : 0;

  for (const seedSection of seedIdentity) {
    const alreadyPresent = nextSections.some((section) => {
      if (isAboutIntroSection(seedSection)) return isAboutIntroSection(section);
      if (isAboutVisionSection(seedSection)) return isAboutVisionSection(section);
      if (isAboutAimSection(seedSection)) return isAboutAimSection(section);
      if (isAboutObjectivesSection(seedSection)) {
        return isAboutObjectivesSection(section);
      }
      return false;
    });
    if (alreadyPresent) continue;
    nextSections.splice(insertAt, 0, seedSection);
    insertAt += 1;
  }

  return {
    content: { ...page, sections: nextSections },
    changed: true,
  };
}

/** True when a stored About draft is missing process, divisions, or identity copy. */
export function isIncompleteAboutContent(content: unknown): boolean {
  if (!content || typeof content !== "object") return true;
  const sections = (content as { sections?: unknown }).sections;
  if (!Array.isArray(sections) || sections.length < 5) return true;
  return !aboutHasProcessAndDivisions(sections) || !aboutHasIdentitySections(sections);
}

/**
 * Rebuild About from the full seed while preserving customized hero / text / experts.
 */
export function upgradeAboutContent(current: unknown): PageContent {
  const full = seedPageContent("about");
  if (!current || typeof current !== "object") return full;
  const sections = (current as { sections?: unknown[] }).sections;
  if (!Array.isArray(sections)) return full;

  const next = structuredClone(full);

  const hero = sections.find(
    (section) =>
      section &&
      typeof section === "object" &&
      (section as { type?: string }).type === "hero",
  );
  if (hero) {
    const heroIndex = next.sections.findIndex((section) => section.type === "hero");
    if (heroIndex >= 0) {
      next.sections[heroIndex] = hero as PageContent["sections"][number];
    }
  }

  const richTexts = sections.filter(
    (section) =>
      section &&
      typeof section === "object" &&
      (section as { type?: string }).type === "richText",
  ) as Array<Extract<PageContent["sections"][number], { type: "richText" }>>;

  for (const rich of richTexts) {
    const heading = String(rich.heading ?? "").toLowerCase();
    const targetIndex = next.sections.findIndex((section) => {
      if (section.type !== "richText") return false;
      const seedHeading = String(section.heading ?? "").toLowerCase();
      if (heading === "mission" || seedHeading === "mission") {
        return seedHeading === "mission" && heading === "mission";
      }
      return seedHeading === heading || (heading.includes("who we") && seedHeading.includes("who we"));
    });
    if (targetIndex >= 0) {
      next.sections[targetIndex] = {
        ...(next.sections[targetIndex] as Extract<
          PageContent["sections"][number],
          { type: "richText" }
        >),
        ...rich,
      };
    }
  }

  const existingGrids = sections.filter(
    (section) =>
      section &&
      typeof section === "object" &&
      (section as { type?: string }).type === "cardGrid",
  ) as Array<Extract<PageContent["sections"][number], { type: "cardGrid" }>>;

  for (const grid of existingGrids) {
    const heading = String(grid.heading ?? "").toLowerCase();
    const targetIndex = next.sections.findIndex((section) => {
      if (section.type !== "cardGrid") return false;
      const seedHeading = String(section.heading ?? "").toLowerCase();
      if (heading.includes("how we work")) return seedHeading.includes("how we work");
      if (heading.includes("division")) return seedHeading.includes("division");
      if (heading.includes("objective")) return seedHeading.includes("objective");
      return false;
    });
    if (targetIndex >= 0) {
      next.sections[targetIndex] = grid;
    }
  }

  const experts = sections.find(
    (section) =>
      section &&
      typeof section === "object" &&
      (section as { type?: string }).type === "experts",
  );
  const expertsIndex = next.sections.findIndex((section) => section.type === "experts");
  if (experts && expertsIndex >= 0) {
    next.sections[expertsIndex] = experts as PageContent["sections"][number];
  }

  return next;
}
