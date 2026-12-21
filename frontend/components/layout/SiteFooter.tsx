"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  useCmsFooterState,
  useCmsNavState,
  useCmsPoliciesState,
} from "@/components/cms/usePublishedCms";
import { cn } from "@/lib/utils";
import { ACADEMY_PUBLIC_NAME, DIVISION_LINKS, INQUIRY_HREF, INQUIRY_LABEL, SITE_CONTACT, SITE_EXPANSION, SOCIAL_LINKS, inquiryLabel, isPublicDivisionHref, publicDivisionLabel } from "@/lib/nav";
import { policyPublicPath } from "@/lib/cms/types";
import {
  IconFacebook,
  IconInstagram,
  IconLinkedIn,
  IconTikTok,
} from "@/components/icons/MonoIcons";

const socialIcons: Record<string, typeof IconInstagram> = {
  Instagram: IconInstagram,
  TikTok: IconTikTok,
  LinkedIn: IconLinkedIn,
  Facebook: IconFacebook,
};

const defaultCompany = [
  { href: "/about", label: "About us" },
  { href: "/insights", label: "Insights" },
  { href: "/experts", label: "Our Experts" },
  { href: "/consultancy", label: "Consultancy" },
  { href: "/training", label: ACADEMY_PUBLIC_NAME },
  { href: INQUIRY_HREF, label: INQUIRY_LABEL },
  { href: "/login", label: "Staff sign in" },
];

const defaultGovernance = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/data-protection", label: "Data Protection" },
  { href: "/terms", label: "Terms and Conditions" },
];

export function SiteFooter() {
  const { footer: cmsFooter, status: footerStatus } = useCmsFooterState();
  const { nav: cmsNav, status: navStatus } = useCmsNavState();
  const { policies: cmsPolicies, status: policiesStatus } = useCmsPoliciesState();
  // Hide built-in copy until published footer content arrives (or the API is slow).
  const holding =
    footerStatus === "loading" ||
    navStatus === "loading" ||
    policiesStatus === "loading";

  const blurb = cmsFooter?.blurb ?? `${SITE_EXPANSION}, delivering investigative excellence and compliance solutions for public and private sector clients worldwide.`;
  const location = cmsFooter?.location ?? SITE_CONTACT.location;
  const phoneDisplay = cmsFooter?.phoneDisplay ?? SITE_CONTACT.phoneDisplay;
  const phoneHref = cmsFooter?.phoneHref ?? SITE_CONTACT.phoneHref;
  const email = cmsFooter?.email ?? SITE_CONTACT.email;
  const socialDefaults = new Map(
    SOCIAL_LINKS.map((item) => [item.label.toLowerCase(), item.href]),
  );
  const social = (
    cmsFooter?.social?.length
      ? cmsFooter.social
      : SOCIAL_LINKS.map((item) => ({
          id: item.label,
          label: item.label,
          href: item.href,
        }))
  )
    .filter((item) => item.label.toLowerCase() !== "facebook")
    .map((item) => ({
      ...item,
      href: socialDefaults.get(item.label.toLowerCase()) ?? item.href,
    }));
  const company = useMemo(() => {
    const items = cmsFooter?.companyLinks?.length
      ? cmsFooter.companyLinks.filter((item) => item.visible)
      : defaultCompany;
    const withConsultancy = items.some((item) => item.href === "/consultancy")
      ? items
      : [
          ...items.slice(0, 3),
          { href: "/consultancy", label: "Consultancy" },
          ...items.slice(3),
        ];
    return withConsultancy.map((item) =>
      item.href === "/training"
        ? { ...item, label: ACADEMY_PUBLIC_NAME }
        : item,
    );
  }, [cmsFooter]);
  const governance = useMemo(() => {
    if (cmsPolicies?.length) {
      return cmsPolicies.map((policy) => ({
        href: policyPublicPath(policy.slug),
        label: policy.title,
      }));
    }
    return defaultGovernance;
  }, [cmsPolicies]);
  const divisions = useMemo(() => {
    const items = cmsNav?.divisions?.length
      ? cmsNav.divisions.filter((item) => item.visible && isPublicDivisionHref(item.href))
      : DIVISION_LINKS;
    return items.map((item) => ({
      ...item,
      label: publicDivisionLabel(item.href, item.label),
    }));
  }, [cmsNav]);

  return (
    <footer
      className={cn(
        "type-footer mt-auto bg-charcoal text-white transition-opacity duration-200",
        holding ? "opacity-0" : "opacity-100",
      )}
      aria-busy={holding}
    >
      <div className="h-1 bg-gradient-to-r from-brand-navy via-brand-orange to-brand-gold" aria-hidden />

      <div className="pattern-grid">
        <div className="content-shell py-12">
          <div className="grid gap-10 md:grid-cols-4">
            <div>
              <p className="font-heading text-xl font-semibold tracking-tight">LEAF-C</p>
              <p className="mt-4 max-w-xs leading-relaxed text-white/75">{blurb}</p>
              <address className="mt-5 not-italic text-white/75">
                <p>{location}</p>
                <p className="mt-1">
                  <a
                    href={phoneHref}
                    className="transition-colors hover:text-white hover:underline underline-offset-2"
                  >
                    {phoneDisplay}
                  </a>
                </p>
                <p className="mt-1">
                  <a
                    href={`mailto:${email}`}
                    className="transition-colors hover:text-white hover:underline underline-offset-2"
                  >
                    {email}
                  </a>
                </p>
              </address>
              <ul className="mt-5 flex items-center gap-2">
                {social.map((item) => {
                  const Icon = socialIcons[item.label] ?? IconLinkedIn;
                  return (
                    <li key={item.id ?? item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.label}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-brand-gold/50 hover:text-brand-gold"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <h3 className="type-eyebrow text-brand-orange">
                Divisions
              </h3>
              <ul className="mt-4 space-y-2">
                {divisions.map((link) => (
                  <li key={`${link.href}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="text-white/75 transition-colors duration-150 hover:text-white hover:underline decoration-brand-navy/60 underline-offset-2"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="type-eyebrow text-brand-orange">
                Company
              </h3>
              <ul className="mt-4 space-y-2">
                {company.map((link) => (
                  <li key={`${link.href}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="text-white/75 transition-colors duration-150 hover:text-white hover:underline decoration-brand-navy/60 underline-offset-2"
                    >
                      {inquiryLabel(link.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="type-eyebrow text-brand-orange">
                Governance
              </h3>
              <ul className="mt-4 space-y-2">
                {governance.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/75 transition-colors duration-150 hover:text-white hover:underline decoration-brand-navy/60 underline-offset-2"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
            <p className="text-white/60">
              © {new Date().getFullYear()} LEAF-C. All rights reserved.
            </p>
            <p className="text-white/60">
              Global operations · ISO-aligned processes · Encrypted document handling
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
