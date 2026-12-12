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

export const DIVISION_LINKS = [
  { href: "/consultancy", label: "Consultancy" },
  { href: "/operations", label: "Operations" },
  { href: "/training", label: "Training" },
  { href: "/polygraph", label: "Polygraph & Integrity" },
] as const;

export const PRIMARY_NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
  { href: "/experts", label: "Experts" },
  { href: "/training", label: "Programmes" },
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
