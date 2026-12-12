import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { CmsOrFallback } from "@/components/cms/CmsOrFallback";
import { HomeHero } from "@/components/layout/HomeHero";
import { HomeAcademy } from "@/components/layout/HomeAcademy";
import { HomeDivisions } from "@/components/layout/HomeDivisions";
import { HomeWhoWeAre } from "@/components/layout/HomeWhoWeAre";
import { SectionIntro } from "@/components/layout/SectionIntro";
import { TrustStrip } from "@/components/layout/TrustStrip";
import { ServiceInquiryForm } from "@/components/forms/ServiceInquiryForm";
import { IconAlert, IconBuilding, IconClipboard, IconGlobe, IconGraduationCap, IconLock, IconMonitor, IconScale, IconUser } from "@/components/icons/MonoIcons";
import { INSIGHTS, categoriesWithArticles, getCategoryLabel } from "@/lib/insights";
import { getPublishedExperts } from "@/lib/experts";
import { ExpertPhotoPlaceholder } from "@/components/experts/ExpertPhotoPlaceholder";
import { ExpertContactLinks } from "@/components/experts/ExpertContactLinks";
import { PhotoCoverflowGallery } from "@/components/cms/PhotoCoverflowGallery";
import { NewsletterSignup } from "@/components/newsletter/NewsletterSignup";
import { INQUIRY_HREF, INQUIRY_LABEL, SITE_CONTACT } from "@/lib/nav";

const HOME_GALLERY_SLIDES = [
  {
    id: "gal-1",
    title: "Interview & examination",
    category: "Investigations",
    image: "/gallery/interrogation.jpg",
    imageAlt: "Interview room under focused lighting",
  },
  {
    id: "gal-2",
    title: "Team collaboration",
    category: "Training",
    image: "/gallery/team-celebration.jpg",
    imageAlt: "Professionals celebrating a successful collaboration",
  },
  {
    id: "gal-3",
    title: "Conference briefing",
    category: "Training",
    image: "/gallery/conference.jpg",
    imageAlt: "Professionals discussing information in conference",
  },
  {
    id: "gal-4",
    title: "Polygraph trace",
    category: "Compliance",
    image: "/gallery/polygraph-trace.jpg",
    imageAlt: "Polygraph needles recording on chart paper",
  },
  {
    id: "gal-5",
    title: "Surveillance awareness",
    category: "Field Operations",
    image: "/gallery/surveillance.jpg",
    imageAlt: "Surveillance footage with facial recognition overlay",
  },
  {
    id: "gal-6",
    title: "Forensic scene work",
    category: "Field Operations",
    image: "/gallery/forensics-scene.jpg",
    imageAlt: "Investigators documenting a forensic scene",
  },
];

const industries = [
  {
    title: "Financial services and insurance",
    body: "Fraud investigations, claims enquiries, due diligence, compliance reviews, financial crime training and integrity screening",
    Icon: IconScale,
  },
  {
    title: "Government and public bodies",
    body: "Procurement integrity, anti-corruption controls, investigations training, policy advisory and institutional capacity building",
    Icon: IconBuilding,
  },
  {
    title: "Law enforcement and security",
    body: "Specialist training, intelligence analysis, polygraph support, interviewing and digital evidence awareness",
    Icon: IconLock,
  },
  {
    title: "Telecommunications and technology",
    body: "Fraud risk, digital evidence, cybercrime training, due diligence and ethics advisory",
    Icon: IconMonitor,
  },
  {
    title: "Transportation, logistics and construction",
    body: "Accident and incident investigations, loss enquiries, background checks and integrity controls",
    Icon: IconAlert,
  },
  {
    title: "Hospitality, tourism and gaming",
    body: "Fraud prevention, integrity screening, background checks, incident enquiries and staff training",
    Icon: IconUser,
  },
  {
    title: "Legal and professional services",
    body: "Specialist investigative support, due diligence, forensic review and expert training",
    Icon: IconClipboard,
  },
  {
    title: "Education and training institutions",
    body: "Joint programmes, professional development, ethics education and curriculum support",
    Icon: IconGraduationCap,
  },
  {
    title: "NGOs and international organisations",
    body: "Governance reviews, integrity systems, due diligence, investigations support and capacity building",
    Icon: IconGlobe,
  },
];

export default function HomePage() {
  return (
    <CmsOrFallback slug="home">
      <HomeHero />
      <TrustStrip />

      <HomeWhoWeAre />

      <HomeDivisions />

      <PhotoCoverflowGallery
        heading="Inside our operations"
        paragraph="Moments from investigations, integrity testing, training, and forensic work."
        slides={HOME_GALLERY_SLIDES}
      />

      <HomeAcademy />

      <section className="relative overflow-hidden bg-background section-pad">
        <div className="content-shell relative">
          <SectionIntro eyebrow="Guidance" heading="Insights">
            <p>
              Short briefings on fraud, integrity testing, digital evidence,
              and financial-crime risk for boards, counsel, and
              investigators. Written to be used, not to advertise a product.
            </p>
          </SectionIntro>
          <div className="section-intro-gap grid items-start gap-10 lg:grid-cols-12 lg:gap-[var(--gap-split)]">
            <div className="lg:col-span-5">

              <div className="grid grid-cols-3 gap-3 border-y border-border-subtle py-5">
                <div>
                  <p className="type-stat text-[2.5rem] text-brand-navy sm:text-5xl">
                    {INSIGHTS.length}
                  </p>
                  <p className="type-eyebrow mt-2 text-brand-gold-ink">
                    Published articles
                  </p>
                </div>
                <div>
                  <p className="type-stat text-[2.5rem] text-brand-navy sm:text-5xl">
                    {categoriesWithArticles().length}
                  </p>
                  <p className="type-eyebrow mt-2 text-brand-gold-ink">
                    Active topics
                  </p>
                </div>
                <div>
                  <p className="type-stat text-[2.5rem] text-brand-navy sm:text-5xl">
                    {INSIGHTS[0]?.readMinutes ?? 8}
                  </p>
                  <p className="type-eyebrow mt-2 text-brand-gold-ink">
                    Min. typical read
                  </p>
                </div>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2">
                {categoriesWithArticles().map((category) => (
                  <li
                    key={category.id}
                    className="rounded-full bg-warm-cream px-3 py-1 font-sans text-[13px] font-semibold text-brand-navy"
                  >
                    {category.label}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              {INSIGHTS[0] ? (
                <Link
                  href={`/insights/${INSIGHTS[0].slug}`}
                  className="group relative block min-h-[280px] overflow-hidden rounded-3xl bg-charcoal sm:min-h-[380px] lg:min-h-[480px]"
                >
                  <div
                    className="absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-brand-navy via-brand-orange to-brand-gold"
                    aria-hidden
                  />
                  <Image
                    src="/consulting_backgroung.jpeg"
                    alt=""
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-transparent" aria-hidden />
                  <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8">
                    <p className="type-eyebrow text-brand-gold">
                      {getCategoryLabel(INSIGHTS[0].category)} · {INSIGHTS[0].readMinutes} min read
                    </p>
                    <h3 className="type-h3 mt-3 text-white">
                      {INSIGHTS[0].title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75">
                      {INSIGHTS[0].description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-gold">
                      Read article
                      <span aria-hidden>→</span>
                    </span>
                  </div>
                </Link>
              ) : null}
            </div>
          </div>

          <div className="mt-16">
            <SectionIntro heading="More from Insights" />
            <div className="mt-4 text-center">
              <Link
                href="/insights"
                className="text-sm font-medium text-brand-gold-ink hover:text-brand-navy"
              >
                View all insights
              </Link>
            </div>

            <div className="mt-8 grid gap-[var(--gap-cards)] sm:grid-cols-2 lg:grid-cols-3">
              {INSIGHTS.slice(1, 4).map((article) => (
                <article key={article.slug} className="border-t border-border-subtle px-1 py-6">
                  <p className="type-eyebrow text-brand-gold-ink">
                    {getCategoryLabel(article.category)}
                  </p>
                  <h3 className="type-h3-card mt-3 text-brand-navy">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="hover:underline decoration-brand-orange/50 underline-offset-4"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="type-body mt-2 text-muted-foreground">
                    {article.description}
                  </p>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="mt-4 inline-block text-sm font-semibold text-brand-gold-ink hover:text-brand-navy"
                  >
                    Read article →
                  </Link>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-12 overflow-hidden rounded-3xl bg-charcoal px-6 py-8 text-white sm:px-10 sm:py-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <p className="type-eyebrow text-brand-gold">
                  Confidential consultation
                </p>
                <h3 className="type-h3 mt-3 text-white">
                  Need advice on a live matter?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  These articles are general guidance. For a suspected fraud,
                  integrity issue, or evidence problem, speak with LEAF-C
                  confidentially.
                </p>
              </div>
              <div className="flex w-full shrink-0 flex-col gap-3 sm:max-w-xs">
                <Button href={INQUIRY_HREF} variant="accent" size="lg" className="w-full">
                  {INQUIRY_LABEL}
                </Button>
                <Link
                  href="/insights"
                  className="inline-flex h-12 w-full items-center justify-center whitespace-nowrap rounded-lg border border-white/30 px-7 font-sans text-base font-semibold text-white transition-colors hover:bg-white hover:text-brand-navy"
                >
                  All insights
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries we serve */}
      <section className="relative overflow-hidden section-pad">
        <div
          className="absolute inset-0 bg-gradient-to-br from-warm-cream via-warm-white to-brand-orange/10"
          aria-hidden
        />
        <div
          className="absolute inset-0 opacity-70"
          style={{ background: "var(--gradient-mesh)" }}
          aria-hidden
        />
        <div className="pattern-grid-warm absolute inset-0 opacity-50" aria-hidden />

        <div className="content-shell relative">
          <SectionIntro eyebrow="Who we serve" heading="Industries We Serve">
            <p>
              LEAF‑C supports individuals, families, and institutions with the
              same investigative, compliance, and integrity testing rigor,
              across sectors, and to international standards of accuracy,
              confidentiality, and accountability.
            </p>
          </SectionIntro>

          <div className="section-intro-gap grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <article
                key={industry.title}
                className="flex h-full gap-2.5"
              >
                <span
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-orange/15 text-brand-orange"
                  aria-hidden
                >
                  <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none">
                    <path
                      d="M3.5 8.5 6.5 11.5 12.5 4.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div className="min-w-0">
                  <h3 className="type-h3-card text-brand-navy">
                    {industry.title}
                  </h3>
                  <p className="mt-1 type-body text-muted-foreground">
                    {industry.body}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Button href={INQUIRY_HREF} variant="accent" size="lg" className="w-full shadow-glow sm:w-auto">
              {INQUIRY_LABEL}
            </Button>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-background section-pad">
        <div className="content-shell relative">
          <SectionIntro eyebrow="Leadership" heading="Our Experts">
            <p>
              The professionals who lead LEAF-C’s investigations, training,
              and integrity work.
            </p>
          </SectionIntro>

          <div className="section-intro-gap grid gap-[var(--gap-cards)] sm:grid-cols-2 lg:grid-cols-3">
            {getPublishedExperts()
              .slice(0, 6)
              .map((expert) => (
                <article
                  key={expert.slug}
                  className="flex h-full flex-col items-center px-5 py-5 text-center"
                >
                  <ExpertPhotoPlaceholder
                    name={expert.name}
                    portrait={expert.portrait}
                    photoSrc={expert.photoSrc}
                    fit="cover"
                    className="h-24 w-24 sm:h-28 sm:w-28"
                  />
                  <h3 className="type-h3-card mt-3 text-brand-navy">
                    {expert.name}
                  </h3>
                    <p className="mt-1 text-sm font-medium text-brand-gold-ink">
                    {expert.title}
                  </p>
                  <ExpertContactLinks expert={expert} className="mt-3" />
                </article>
              ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Button href="/experts" variant="outline" size="md">
              View experts
            </Button>
          </div>
        </div>
      </section>

      <section
        id="stay-informed"
        className="relative overflow-hidden bg-brand-navy text-white section-pad scroll-mt-24"
      >
        <div
          className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-brand-navy via-brand-orange to-brand-gold"
          aria-hidden
        />
        <div className="content-shell relative grid items-center gap-[var(--gap-split)] lg:grid-cols-2 lg:gap-[var(--gap-split-lg)]">
          <div>
            <p className="type-eyebrow text-brand-gold">Newsletter</p>
            <h2 className="type-h2 mt-4">Stay informed</h2>
            <p className="type-lead measure mt-5 text-white/80">
              Programme dates, LEAF-C updates, and occasional offers. No
              account required.
            </p>
          </div>
          <div className="rounded-2xl bg-warm-white p-6 text-heading sm:p-8">
            <NewsletterSignup />
          </div>
        </div>
      </section>

      {/* Get started, service inquiry */}
      <section id="get-started" className="border-t border-border-subtle bg-warm-cream section-pad">
        <div className="content-shell">
          <div className="grid items-start gap-[var(--gap-split)] lg:grid-cols-2 lg:gap-[var(--gap-split-lg)]">
            <div>
              <p className="type-eyebrow text-brand-gold-ink">Inquiry</p>
              <h2 className="type-h2 mt-4 text-brand-navy">
                Ready to use our services?
              </h2>
              <p className="type-lead measure mt-6 text-charcoal/80">
                Submit an inquiry to begin your engagement, whether you need
                consultancy, investigations, training, or integrity screening.
                Our intake team responds within two business days.
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  "Confidential handling from first contact",
                  "Tailored to private, corporate, and government clients",
                  "Reference number provided for every submission",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-orange text-xs font-bold text-white"
                      aria-hidden
                    >
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <address className="mt-8 not-italic text-sm text-muted-foreground">
                <p className="font-sans text-sm font-semibold text-heading">
                  {SITE_CONTACT.location}
                </p>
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
            </div>
            <div className="rounded-3xl border border-border-subtle bg-surface p-6 shadow-card sm:p-8">
              <h3 className="type-h3-card text-heading">
                Service inquiry
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Choose your service, add your details, and submit, three quick steps.
              </p>
              <ServiceInquiryForm className="mt-6" compact />
            </div>
          </div>
        </div>
      </section>
    </CmsOrFallback>
  );
}
