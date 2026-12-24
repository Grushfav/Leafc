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

const aboutIntro =
  "LEAF-C is a Jamaica-based firm specialising in vetting, investigations and professional training. We help businesses, insurers and public institutions assess integrity risks, investigate suspected fraud and misconduct, and build the skills to respond.";

const aboutVision =
  "Become a trusted Caribbean financial-crime and integrity firm, with solutions and training that organisations can use across markets.";

const aboutAim =
  "Build a Jamaica-based firm that helps institutions prevent financial crime, investigate concerns fairly and develop the skills to respond with confidence.";

const aboutObjectives = [
  "Help organisations identify fraud and integrity risks before they cause harm.",
  "Establish facts through fair, independent investigations and explain what the evidence does and does not support.",
  "Build practical skills in fraud prevention, financial crime and procurement integrity through LEAF-C Academy.",
] as const;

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
    href: "/operations",
    title: "Investigations and Intelligence",
    body: "Investigations, intelligence, digital forensics, and verification.",
  },
  {
    href: "/training",
    title: "LEAF-C Academy",
    body: "Structured programmes with case work and a LEAF-C certificate.",
  },
  {
    href: "/polygraph",
    title: "Vetting and Polygraph",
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

      <section className="bg-brand-navy text-white about-section">
        <div className="content-shell grid gap-6 lg:grid-cols-[10rem_minmax(0,1fr)] lg:gap-12">
          <div>
            <p className="type-eyebrow text-brand-gold">Mission</p>
            <span className="about-rule mt-3" aria-hidden />
          </div>
          <p className="max-w-3xl font-heading text-xl font-medium leading-snug text-white/90 sm:text-[1.375rem] sm:leading-snug">
            Our mission is to give governments, enterprises, and justice
            partners clear, defensible findings and capability, through
            disciplined investigation, compliance advice, professional
            training, and integrity testing, so they can decide and act with
            confidence.
          </p>
        </div>
      </section>

      <section className="bg-warm-cream about-section">
        <div className="content-shell grid items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <p className="type-eyebrow text-brand-gold-ink">About LEAF-C</p>
            <span className="about-rule mt-3" aria-hidden />
            <h2 className="type-h2 mt-4 text-brand-navy">
              Integrity by Design. Ethics by Nature.
            </h2>
          </div>
          <p className="type-body text-muted-foreground lg:pt-8">
            {aboutIntro}
          </p>
        </div>
      </section>

      <section className="border-y border-border-subtle bg-surface about-section">
        <div className="content-shell grid gap-8 lg:grid-cols-2 lg:gap-0">
          <div className="lg:pr-12">
            <p className="type-eyebrow text-brand-gold-ink">Our Vision</p>
            <span className="about-rule mt-3" aria-hidden />
            <p className="mt-4 type-body text-muted-foreground">{aboutVision}</p>
          </div>
          <div className="border-t border-border-subtle pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <p className="type-eyebrow text-brand-gold-ink">Our Aim</p>
            <span className="about-rule mt-3" aria-hidden />
            <p className="mt-4 type-body text-muted-foreground">{aboutAim}</p>
          </div>
        </div>
      </section>

      <section className="bg-warm-cream about-section">
        <div className="content-shell">
          <p className="type-eyebrow text-brand-gold-ink">Objectives</p>
          <span className="about-rule mt-3" aria-hidden />
          <h2 className="type-h2 mt-4 text-brand-navy">Our Objectives</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
            {aboutObjectives.map((item, index) => (
              <li key={item} className="border-t-2 border-brand-gold pt-4">
                <p className="font-heading text-sm font-semibold text-brand-gold-ink">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="type-body mt-3 text-brand-navy">{item}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-background about-section">
        <div className="content-shell grid items-start gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <p className="type-eyebrow text-brand-gold-ink">About</p>
            <span className="about-rule mt-3" aria-hidden />
            <h2 className="type-h2 mt-4 text-brand-navy">Who we are</h2>
          </div>
          <div className="space-y-4 type-body text-muted-foreground lg:pt-8">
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

      <section className="border-t border-border-subtle bg-background about-section">
        <div className="content-shell">
          <p className="type-eyebrow text-brand-gold-ink">Process</p>
          <span className="about-rule mt-3" aria-hidden />
          <h2 className="type-h2 mt-4 text-brand-navy">How we work</h2>
          <p className="type-lead mt-4 text-muted-foreground">
            Every engagement follows the same sequence. Scope and depth vary with
            the matter; the structure does not.
          </p>
          <ol className="mt-8 divide-y divide-border-subtle border-y border-border-subtle">
            {howWeWork.map((item, index) => (
              <li key={item.title} className="grid gap-3 py-5 sm:grid-cols-[4.5rem_1fr] sm:gap-8">
                <p className="font-heading text-lg font-semibold text-brand-gold-ink">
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

      <section className="border-t border-border-subtle bg-warm-cream about-section">
        <div className="content-shell">
          <p className="type-eyebrow text-brand-gold-ink">Practice areas</p>
          <span className="about-rule mt-3" aria-hidden />
          <h2 className="type-h2 mt-4 text-brand-navy">Our divisions</h2>
          <p className="type-body mt-4 text-muted-foreground">
            Three specialist units. Engagements are led by the division that fits
            the issue; more than one can be agreed before work begins.
          </p>
          <ul className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
            {divisionCopy.map((item) => (
              <li key={item.href} className="border-t-2 border-brand-gold pt-4">
                <Link href={item.href} className="group block transition-colors">
                  <span className="type-h3-card block text-brand-navy group-hover:text-brand-gold-ink">
                    {item.title}
                  </span>
                  <span className="type-body mt-2 block text-muted-foreground">
                    {item.body}
                  </span>
                  <span className="mt-4 inline-block text-sm font-medium text-brand-gold-ink">
                    View division
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="content-shell about-section">
        {experts.length > 0 ? (
          <>
            <p className="type-eyebrow text-brand-gold-ink">People</p>
            <span className="about-rule mt-3" aria-hidden />
            <h2 className="type-h2 mt-4 text-brand-navy">Leadership</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {experts.map((expert) => (
                <article
                  key={expert.slug}
                  className="flex h-full flex-col items-center px-2 py-2 text-center"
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
            <div className="mt-6">
              <Button href="/experts" variant="outline" size="sm">
                View experts
              </Button>
            </div>
          </>
        ) : null}

        <section className="mt-10 border-t border-border-subtle pt-8">
          <p className="type-eyebrow text-brand-gold-ink">Contact</p>
          <span className="about-rule mt-3" aria-hidden />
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
