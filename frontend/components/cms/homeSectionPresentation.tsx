"use client";

/**
 * Fixed visual chrome for the Home page CMS sections.
 * Backgrounds, patterns, and text alignment are design-locked, not CMS fields.
 * Only editable copy/media from the section document is injected.
 */

import { CmsImage } from "@/components/cms/CmsImage";
import { ServiceInquiryForm } from "@/components/forms/ServiceInquiryForm";
import { ExpertContactLinks } from "@/components/experts/ExpertContactLinks";
import { ExpertPhotoPlaceholder } from "@/components/experts/ExpertPhotoPlaceholder";
import { NewsletterSignup } from "@/components/newsletter/NewsletterSignup";
import { PhotoCoverflowGallery } from "@/components/cms/PhotoCoverflowGallery";
import { HomeInsightsShowcase } from "@/components/insights/HomeInsightsShowcase";
import {
  DEFAULT_ACADEMY_HEADING,
  DEFAULT_ACADEMY_PARAGRAPH,
  HomeAcademy,
} from "@/components/layout/HomeAcademy";
import {
  DEFAULT_DIVISIONS_INTRO,
  HomeDivisions,
} from "@/components/layout/HomeDivisions";
import {
  DEFAULT_WHO_WE_ARE_PARAGRAPHS,
  HomeWhoWeAre,
} from "@/components/layout/HomeWhoWeAre";
import { SectionIntro } from "@/components/layout/SectionIntro";
import { Button } from "@/components/ui/Button";
import { resolveCmsAssetUrl } from "@/lib/cms/api";
import type { ExpertDraft, Section } from "@/lib/cms/types";
import { INQUIRY_HREF, INQUIRY_LABEL, SITE_CONTACT } from "@/lib/nav";

function mediaSrc(url?: string) {
  return resolveCmsAssetUrl(url);
}

function isIndustriesGrid(section: Extract<Section, { type: "cardGrid" }>) {
  const heading = (section.heading ?? "").toLowerCase();
  const label = (section.label ?? "").toLowerCase();
  return heading.includes("industr") || label.includes("who we serve");
}

export function renderHomeSection(section: Section, experts: ExpertDraft[]) {
  switch (section.type) {
    case "richText": {
      const paragraphs =
        section.paragraphs.filter(Boolean).length > 0
          ? section.paragraphs
          : [...DEFAULT_WHO_WE_ARE_PARAGRAPHS];
      return (
        <div key={section.id}>
          <HomeWhoWeAre
            paragraphs={paragraphs}
            sidePanel={section.sidePanel ?? null}
          />
        </div>
      );
    }

    case "cardGrid": {
      if (isIndustriesGrid(section)) {
        return (
          <section
            key={section.id}
            className="relative overflow-hidden section-pad"
          >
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
              <SectionIntro heading={section.heading}>
                {section.paragraph ? <p>{section.paragraph}</p> : null}
              </SectionIntro>
              <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
                {section.cards.map((card) => (
                  <article key={card.id} className="flex h-full gap-2.5 text-left">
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
                      <h3 className="font-heading text-lg font-bold leading-7 text-brand-navy">
                        {card.title}
                      </h3>
                      {card.body ? (
                        <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                          {card.body}
                        </p>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
              <div className="mt-12 flex justify-center">
                <Button
                  href={INQUIRY_HREF}
                  variant="accent"
                  size="lg"
                  className="w-full shadow-glow sm:w-auto"
                >
                  {INQUIRY_LABEL}
                </Button>
              </div>
            </div>
          </section>
        );
      }

      return (
        <div key={section.id}>
          <HomeDivisions
            heading={section.heading || "Our Divisions"}
            paragraph={DEFAULT_DIVISIONS_INTRO}
            cards={section.cards.map((card) => ({
              href: card.href,
              title: card.title,
              body: card.body,
              image: mediaSrc(card.image) ?? card.image,
              imageAlt: card.imageAlt,
            }))}
          />
        </div>
      );
    }

    case "textImage": {
      // Polygraph now lives as a fourth division card; skip the old dedicated block.
      if ((section.heading ?? "").toLowerCase().includes("polygraph")) {
        return null;
      }
      const image = mediaSrc(section.image) ?? section.image;
      return (
        <section key={section.id} className="bg-warm-white section-pad">
          <div className="content-shell">
            <SectionIntro heading={section.heading} />
            <div className="mx-auto mt-12 grid max-w-6xl overflow-hidden rounded-2xl bg-brand-navy lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
              <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-12">
                {section.paragraph ? (
                  <p className="text-base leading-relaxed text-white/85 sm:text-lg">
                    {section.paragraph}
                  </p>
                ) : null}
              </div>
              {image ? (
                <div className="relative aspect-[735/414] max-h-[414px] w-full bg-charcoal">
                  <CmsImage
                    src={image}
                    alt={section.imageAlt ?? ""}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 735px"
                  />
                </div>
              ) : null}
            </div>
          </div>
        </section>
      );
    }

    case "photoCards":
      return (
        <PhotoCoverflowGallery
          key={section.id}
          label={section.label}
          heading={section.heading}
          paragraph={section.paragraph}
          slides={section.cards}
        />
      );

    case "academy":
      return (
        <div key={section.id}>
          <HomeAcademy
            heading={section.heading || DEFAULT_ACADEMY_HEADING}
            paragraph={DEFAULT_ACADEMY_PARAGRAPH}
            buttonLabel={section.buttonLabel}
            buttonHref={section.buttonHref}
          />
        </div>
      );

    case "insights":
      return (
        <HomeInsightsShowcase
          key={section.id}
          label={section.label}
          heading={section.heading}
          paragraph={section.paragraph}
          buttonLabel={section.buttonLabel}
          buttonHref={section.buttonHref}
        />
      );

    case "experts": {
      const HOME_EXPERTS_LIMIT = 6;
      const visible = experts
        .filter((expert) => expert.published)
        .slice(0, HOME_EXPERTS_LIMIT);
      return (
        <section
          key={section.id}
          className="relative overflow-hidden bg-background section-pad"
        >
          <div className="content-shell relative">
            <SectionIntro heading={section.heading}>
              {section.paragraph ? <p>{section.paragraph}</p> : null}
            </SectionIntro>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((expert) => {
                const photo = mediaSrc(expert.photoUrl ?? undefined);
                return (
                  <article
                    key={expert.slug}
                    className="flex h-full flex-col items-center rounded-2xl bg-surface px-5 py-5 text-center"
                  >
                    <ExpertPhotoPlaceholder
                      name={expert.name}
                      portrait={expert.portrait ?? "male"}
                      photoSrc={photo}
                      fit="cover"
                      className="h-24 w-24 sm:h-28 sm:w-28"
                    />
                    <h3 className="mt-3 font-heading text-lg font-bold text-brand-navy">
                      {expert.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-brand-gold-ink">
                      {expert.title}
                    </p>
                    <ExpertContactLinks
                      expert={{
                        slug: expert.slug,
                        name: expert.name,
                        initials: expert.initials ?? expert.name.slice(0, 2),
                        title: expert.title,
                        portrait: expert.portrait ?? "male",
                        published: expert.published,
                        email: expert.email ?? undefined,
                        linkedin: expert.linkedin ?? undefined,
                      }}
                      className="mt-3"
                    />
                  </article>
                );
              })}
            </div>
            <div className="mt-12 flex justify-center">
              <Button href="/experts" variant="outline" size="md">
                View experts
              </Button>
            </div>
          </div>
        </section>
      );
    }

    case "newsletter":
      return (
        <section
          key={section.id}
          id="stay-informed"
          className="relative overflow-hidden bg-brand-navy text-white section-pad scroll-mt-24"
        >
          <div
            className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-brand-navy via-brand-orange to-brand-gold"
            aria-hidden
          />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
            <div>
              {section.heading ? (
                <h2 className="font-heading text-3xl font-bold leading-9 tracking-tight sm:text-[2.5rem] sm:leading-[3rem]">
                  {section.heading}
                </h2>
              ) : null}
              <div className="section-divider-duo mt-4" aria-hidden />
              {section.paragraph ? (
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
                  {section.paragraph}
                </p>
              ) : null}
            </div>
            <div className="rounded-2xl bg-warm-white p-6 text-heading sm:p-8">
              <NewsletterSignup />
            </div>
          </div>
        </section>
      );

    case "inquiry":
      return (
        <section
          key={section.id}
          id="get-started"
          className="border-t border-border-subtle bg-warm-cream section-pad"
        >
          <div className="content-shell">
            <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
              <div>
                {section.heading ? (
                  <h2 className="font-heading text-3xl font-bold leading-9 tracking-tight text-brand-navy sm:text-[2.5rem] sm:leading-[3rem]">
                    {section.heading}
                  </h2>
                ) : null}
                <div className="section-divider-duo mt-4" aria-hidden />
                {section.paragraph ? (
                  <p className="mt-6 text-lg leading-relaxed text-charcoal/80">
                    {section.paragraph}
                  </p>
                ) : null}
                <address className="mt-8 not-italic text-sm text-muted-foreground">
                  <p className="font-heading text-sm font-semibold text-heading">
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
                <h3 className="font-heading text-lg font-semibold text-heading">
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
      );

    default:
      return null;
  }
}

export function usesHomePresentation(section: Section): boolean {
  return (
    section.type === "richText" ||
    section.type === "cardGrid" ||
    section.type === "textImage" ||
    section.type === "photoCards" ||
    section.type === "academy" ||
    section.type === "insights" ||
    section.type === "experts" ||
    section.type === "newsletter" ||
    section.type === "inquiry"
  );
}
