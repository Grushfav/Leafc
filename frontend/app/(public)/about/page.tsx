import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { CmsOrFallback } from "@/components/cms/CmsOrFallback";
import { PageHero } from "@/components/layout/PageHero";
import { ExpertPhotoPlaceholder } from "@/components/experts/ExpertPhotoPlaceholder";
import { ExpertContactLinks } from "@/components/experts/ExpertContactLinks";
import { getPublishedExperts } from "@/lib/experts";
import { SITE_CONTACT, SITE_EXPANSION } from "@/lib/nav";

export const metadata: Metadata = {
  title: "About us",
  description:
    "LEAF-C is Law Enforcement Against Financial Crimes. Specialist investigations, compliance, training, and integrity work from Kingston, Jamaica.",
  openGraph: {
    title: "About us | LEAF-C",
    description:
      "Who LEAF-C is, how engagements are scoped, and the divisions behind the work.",
    url: "/about",
    type: "website",
  },
  alternates: {
    canonical: "/about",
  },
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://leafc.co";

const howWeWork = [
  {
    title: "Confidential intake",
    body: "A first conversation to understand the issue, who needs to be involved, and whether we are the right firm. No account required. You receive a written proposal before any fees.",
  },
  {
    title: "Scope and assign",
    body: "We name the leading division, agree deliverables and confidentiality in writing, and confirm no paid work starts until that proposal is accepted.",
  },
  {
    title: "Deliver and brief",
    body: "Findings are communicated through clear reports, briefings, or training outcomes, work that can be explained under later review.",
  },
] as const;

const divisionCopy = [
  {
    href: "/consultancy",
    title: "Consultancy",
    body: "Advisory, compliance frameworks, risk assessment, and governance support.",
  },
  {
    href: "/operations",
    title: "Operations",
    body: "Investigations, intelligence, digital forensics, and verification.",
  },
  {
    href: "/training",
    title: "LEAF-C Academy",
    body: "Structured programmes with case work and a LEAF-C certificate.",
  },
  {
    href: "/polygraph",
    title: "Polygraph & Integrity",
    body: "Certified examiners, documented protocol, and confidential reporting.",
  },
] as const;

export default function AboutPage() {
  const experts = getPublishedExperts().slice(0, 6);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About LEAF-C",
    url: new URL("/about", siteUrl).toString(),
    mainEntity: {
      "@type": "ProfessionalService",
      name: "LEAF-C",
      alternateName: SITE_EXPANSION,
      url: siteUrl,
      email: SITE_CONTACT.email,
      telephone: SITE_CONTACT.phoneDisplay,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kingston",
        addressCountry: "JM",
      },
    },
  };

  return (
    <CmsOrFallback slug="about">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        title="Law Enforcement Against Financial Crimes"
        description="Specialist investigative, compliance, training, and integrity services for organisations that need capability without maintaining every discipline internally."
        imageSrc="/consulting_backgroung.jpeg"
        actions={
          <>
            <Button href="/get-started" variant="accent" size="md">
              Start an inquiry
            </Button>
            <Button
              href="/experts"
              variant="outline"
              size="md"
              className="border-white/70 text-white hover:bg-white hover:text-brand-navy"
            >
              Our Experts
            </Button>
          </>
        }
      />

      <section className="bg-brand-navy text-white section-pad">
        <div className="content-shell">
          <p className="type-eyebrow text-brand-gold">Mission</p>
          <h2 className="type-h2 mt-4 max-w-4xl">
            Our mission is to give governments, enterprises, and justice
            partners clear, defensible findings and capability, through
            disciplined investigation, compliance advice, professional
            training, and integrity testing, so they can decide and act with
            confidence.
          </h2>
        </div>
      </section>

      <section className="border-b border-border-subtle bg-warm-cream section-pad">
        <div className="content-shell">
          <p className="type-eyebrow text-brand-gold-ink">About</p>
          <h2 className="type-h2 mt-4 text-brand-navy">Who we are</h2>
          <div className="measure mt-6 space-y-4 type-body text-muted-foreground">
            <p>
              LEAF-C was established in Kingston, Jamaica to put specialist
              investigative and integrity capability within reach of private
              clients, companies, government agencies, and institutions that
              cannot, or should not, carry every discipline alone.
            </p>
            <p>
              Engagements are led by the division that fits the issue.
              Inquiries are confidential from first contact. We respond within
              two business days.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background section-pad">
        <div className="content-shell">
          <p className="type-eyebrow text-brand-gold-ink">Process</p>
          <h2 className="type-h2 mt-4 text-brand-navy">How we work</h2>
          <p className="type-lead measure mt-6 text-muted-foreground">
            Every engagement follows the same sequence. Scope and depth vary with
            the matter; the structure does not.
          </p>
          <ol className="mt-10 max-w-3xl divide-y divide-border-subtle border-y border-border-subtle">
            {howWeWork.map((item, index) => (
              <li key={item.title} className="grid gap-3 py-6 sm:grid-cols-[4.5rem_1fr] sm:gap-8">
                <p className="type-stat text-[2rem] text-brand-gold-ink sm:text-[2.5rem]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div>
                  <h3 className="type-h3-card text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="type-body mt-2 text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background section-pad">
        <div className="content-shell">
          <p className="type-eyebrow text-brand-gold-ink">Practice areas</p>
          <h2 className="type-h2 mt-4 text-brand-navy">Our divisions</h2>
          <p className="type-body measure mt-4 text-muted-foreground">
            Four specialist units. Engagements are led by the division that fits
            the issue; more than one can be agreed before work begins.
          </p>
          <ul className="mt-8 max-w-3xl divide-y divide-border-subtle border-y border-border-subtle">
            {divisionCopy.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex items-baseline justify-between gap-6 py-5 transition-colors"
                >
                  <span className="min-w-0">
                    <span className="type-h3-card block text-brand-navy group-hover:text-brand-gold-ink">
                      {item.title}
                    </span>
                    <span className="type-body mt-1 block text-muted-foreground">
                      {item.body}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="shrink-0 text-brand-gold-ink transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="content-shell section-pad">
        {experts.length > 0 ? (
          <>
            <p className="type-eyebrow text-brand-gold-ink">People</p>
            <h2 className="type-h2 mt-4 text-brand-navy">Leadership</h2>
            <div className="section-intro-gap grid gap-[var(--gap-cards)] sm:grid-cols-2 lg:grid-cols-3">
              {experts.map((expert) => (
                <article
                  key={expert.slug}
                  className="flex h-full flex-col items-center px-2 py-4 text-center"
                >
                  <ExpertPhotoPlaceholder
                    name={expert.name}
                    portrait={expert.portrait}
                    photoSrc={expert.photoSrc}
                    className="h-24 w-24 sm:h-28 sm:w-28"
                  />
                  <h3 className="type-h3-card mt-4 text-brand-navy">
                    {expert.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-brand-gold-ink">
                    {expert.title}
                  </p>
                  {expert.summary ? (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {expert.summary}
                    </p>
                  ) : null}
                  <ExpertContactLinks expert={expert} className="mt-4" />
                </article>
              ))}
            </div>
            <div className="mt-8">
              <Button href="/experts" variant="outline" size="sm">
                View experts
              </Button>
            </div>
          </>
        ) : null}

        <section className="mt-16 border-t border-border-subtle pt-12">
          <p className="type-eyebrow text-brand-gold-ink">Contact</p>
          <h2 className="type-h2 mt-4 text-brand-navy">
            Public office
          </h2>
          <p className="mt-2 font-sans text-lg font-semibold text-heading">
            {SITE_EXPANSION}
          </p>
          <address className="mt-3 not-italic text-sm leading-relaxed text-muted-foreground">
            <p>{SITE_CONTACT.location}</p>
            <p className="mt-1">
              <a
                href={SITE_CONTACT.phoneHref}
                className="font-medium text-brand-navy underline-offset-2 hover:underline"
              >
                {SITE_CONTACT.phoneDisplay}
              </a>
              <span aria-hidden> · </span>
              <a
                href={`mailto:${SITE_CONTACT.email}`}
                className="font-medium text-brand-navy underline-offset-2 hover:underline"
              >
                {SITE_CONTACT.email}
              </a>
            </p>
          </address>
          <p className="mt-4 text-sm text-muted-foreground">
            Inquiries are handled confidentially. We respond within two
            business days.
          </p>
          <Button href="/get-started" variant="accent" size="md" className="mt-5">
            Start an inquiry
          </Button>
        </section>
      </div>
    </CmsOrFallback>
  );
}
