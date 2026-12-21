export const SITE_EXPANSION =
  "Law Enforcement Against Financial Crimes";

export const INQUIRY_LABEL = "Start an inquiry";
export const INQUIRY_HREF = "/get-started";

const LEGACY_INQUIRY_LABELS = new Set([
  "contact us",
  "get started",
  "request services",
  "request a consultation",
]);

/** One label for every public action that opens the same inquiry form. */
export function inquiryLabel(label?: string | null) {
  if (!label?.trim()) return INQUIRY_LABEL;
  return LEGACY_INQUIRY_LABELS.has(label.trim().toLowerCase())
    ? INQUIRY_LABEL
    : label;
}

export const TRUST_BADGES = [
  "ISO-Aligned",
  "Internationally Compliant",
  "Encrypted Data",
  "Independent Oversight",
] as const;

export const SITE_CONTACT = {
  location: "Kingston, Jamaica",
  phoneDisplay: "(876) 484-7802",
  phoneHref: "tel:+18764847802",
  email: "support@leafc.co",
} as const;

export const ACADEMY_PUBLIC_NAME = "LEAF-C Academy";
export const INVESTIGATIONS_PUBLIC_NAME = "Investigations and Intelligence";
export const VETTING_PUBLIC_NAME = "Vetting and Polygraph";

const LEGACY_ACADEMY_NAMES = new Set([
  "training",
  "training division",
  "training & capacity building",
  "training and capacity building",
  "programmes",
  "leafy academy",
]);

export function isLegacyAcademyName(label: string) {
  return LEGACY_ACADEMY_NAMES.has(label.trim().toLowerCase());
}

export const DIVISION_LINKS = [
  { href: "/operations", label: INVESTIGATIONS_PUBLIC_NAME },
  { href: "/training", label: ACADEMY_PUBLIC_NAME },
  { href: "/polygraph", label: VETTING_PUBLIC_NAME },
] as const;

const DIVISION_PUBLIC_NAMES: Record<string, string> = {
  "/operations": INVESTIGATIONS_PUBLIC_NAME,
  "/training": ACADEMY_PUBLIC_NAME,
  "/polygraph": VETTING_PUBLIC_NAME,
};

export function isPublicDivisionHref(href: string) {
  return href in DIVISION_PUBLIC_NAMES;
}

export function publicDivisionLabel(href: string, label: string) {
  return DIVISION_PUBLIC_NAMES[href] ?? label;
}

/** Rewrite legacy Training Division names in public academy copy. */
export function publicAcademyCopy(text: string) {
  if (!text) return text;
  if (isLegacyAcademyName(text)) return ACADEMY_PUBLIC_NAME;
  return text
    .replace(
      /Our Training Division is dedicated/gi,
      `${ACADEMY_PUBLIC_NAME} is dedicated`,
    )
    .replace(
      /the Training Division ensures/gi,
      `${ACADEMY_PUBLIC_NAME} ensures`,
    )
    .replace(/\bTraining Division\b/g, ACADEMY_PUBLIC_NAME)
    .replace(
      /^Request training\s*→$/i,
      `Enquire with ${ACADEMY_PUBLIC_NAME} →`,
    );
}

export const PRIMARY_NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
  { href: "/experts", label: "Experts" },
  { href: "/training", label: ACADEMY_PUBLIC_NAME },
] as const;

export const SOCIAL_LINKS = [
  {
    href: "https://www.instagram.com/leafc.co?lqvp=NzY4OHpseGNreWI0",
    label: "Instagram",
  },
  {
    href: "https://www.tiktok.com/@leafc.co?_r=1&_t=ZS-9C9MTQ3zovZ",
    label: "TikTok",
  },
  {
    href: "https://www.linkedin.com/company/leaf-c-ltd/about/",
    label: "LinkedIn",
  },
] as const;
