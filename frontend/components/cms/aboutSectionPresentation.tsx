"use client";

/**
 * Fixed visual chrome for the About page CMS sections.
 * Mission band, process list, division links, and office strip are design-locked.
 * Editable CMS copy feeds hero, mission, who-we-are, how we work, divisions, and leadership.
 */

import Link from "next/link";
import { ExpertContactLinks } from "@/components/experts/ExpertContactLinks";
import { ExpertPhotoPlaceholder } from "@/components/experts/ExpertPhotoPlaceholder";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { resolveCmsAssetUrl } from "@/lib/cms/api";
import type { ExpertDraft, Section } from "@/lib/cms/types";
import { SITE_CONTACT, SITE_EXPANSION } from "@/lib/nav";

function mediaSrc(url?: string) {
  return resolveCmsAssetUrl(url);
}

function isHowWeWorkSection(section: Extract<Section, { type: "cardGrid" }>) {
  return String(section.heading ?? "")
    .toLowerCase()
    .includes("how we work");
}

function isDivisionsSection(section: Extract<Section, { type: "cardGrid" }>) {
  const heading = String(section.heading ?? "").toLowerCase();
  const label = String(section.label ?? "").toLowerCase();
  return heading.includes("division") || label.includes("practice");
}

function PublicOffice() {
  return (
    <section className="mt-16 border-t border-border-subtle pt-12">
      <p className="type-eyebrow text-brand-gold-ink">Contact</p>
      <h2 className="type-h3 mt-4 text-brand-navy">Public office</h2>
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
        Inquiries are handled confidentially. We respond within two business
        days.
      </p>
      <Button href="/get-started" variant="accent" size="md" className="mt-5">
        Start an inquiry
      </Button>
    </section>
  );
}

export function renderAboutSection(section: Section, experts: ExpertDraft[]) {
  switch (section.type) {
    case "hero": {
      const image =
        mediaSrc(section.mediaUrl) ?? "/consulting_backgroung.jpeg";
      return (
        <div key={section.id}>
          <PageHero
            title={section.heading}
            description={
              section.paragraph ??
              "Specialist investigative, compliance, training, and integrity services for organisations that need capability without maintaining every discipline internally."
            }
            imageSrc={image}
            actions={
              <>
                <Button
                  href={section.primaryCta?.href ?? "/get-started"}
                  variant="accent"
                  size="md"
                >
                  {section.primaryCta?.label ?? "Start an inquiry"}
                </Button>
                <Button
                  href={section.secondaryCta?.href ?? "/experts"}
                  variant="outline"
                  size="md"
                  className="border-white/70 text-white hover:bg-white hover:text-brand-navy"
                >
                  {section.secondaryCta?.label ?? "Our Experts"}
                </Button>
              </>
            }
          />
        </div>
      );
    }
    case "richText": {
      const heading = (section.heading ?? "").trim();
      const isMission = heading.toLowerCase() === "mission";
      if (isMission) {
        const missionCopy =
          section.paragraphs[0] ??
          "Our mission is to give governments, enterprises, and justice partners clear, defensible findings and capability, through disciplined investigation, compliance advice, professional training, and integrity testing, so they can decide and act with confidence.";
        return (
          <section
            key={section.id}
            className="bg-brand-navy text-white section-pad"
          >
            <div className="content-shell">
              <p className="type-eyebrow text-brand-gold">Mission</p>
              <h2 className="type-h2 mt-4 max-w-4xl">
                {missionCopy}
              </h2>
            </div>
          </section>
        );
      }

      return (
        <section
          key={section.id}
          className="border-b border-border-subtle bg-warm-cream section-pad"
        >
          <div className="content-shell">
            <p className="type-eyebrow text-brand-gold-ink">About</p>
            {heading ? (
              <h2 className="type-h2 mt-4 text-brand-navy">
                {heading}
              </h2>
            ) : null}
            <div className="measure mt-6 space-y-4 type-body text-muted-foreground">
              {section.paragraphs.map((paragraph, index) => (
                <p key={`${section.id}-p-${index}`}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
      );
    }
    case "cardGrid": {
      if (isHowWeWorkSection(section)) {
        return (
          <section key={section.id} className="bg-background section-pad">
            <div className="content-shell">
              <p className="type-eyebrow text-brand-gold-ink">
                {section.label || "Process"}
              </p>
              <h2 className="type-h2 mt-4 text-brand-navy">
                {section.heading || "How we work"}
              </h2>
              {section.paragraph ? (
                <p className="type-lead measure mt-6 text-muted-foreground">
                  {section.paragraph}
                </p>
              ) : null}
              <ol className="mt-10 max-w-3xl divide-y divide-border-subtle border-y border-border-subtle">
                {section.cards.map((item, index) => (
                  <li
                    key={item.id}
                    className="grid gap-3 py-6 sm:grid-cols-[4.5rem_1fr] sm:gap-8"
                  >
                    <p className="type-stat text-[2rem] text-brand-gold-ink sm:text-[2.5rem]">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <div>
                      <h3 className="type-h3-card text-brand-navy">
                        {item.title}
                      </h3>
                      {item.body ? (
                        <p className="type-body mt-2 text-muted-foreground">
                          {item.body}
                        </p>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        );
      }

      if (isDivisionsSection(section)) {
        return (
          <section key={section.id} className="bg-background section-pad">
            <div className="content-shell">
              <p className="type-eyebrow text-brand-gold-ink">
                {section.label || "Practice areas"}
              </p>
              <h2 className="type-h2 mt-4 text-brand-navy">
                {section.heading || "Our divisions"}
              </h2>
              {section.paragraph ? (
                <p className="type-body measure mt-4 text-muted-foreground">
                  {section.paragraph}
                </p>
              ) : null}
              <ul className="mt-8 max-w-3xl divide-y divide-border-subtle border-y border-border-subtle">
                {section.cards.map((item) => {
                  const href = item.href || "#";
                  return (
                    <li key={item.id}>
                      <Link
                        href={href}
                        className="group flex items-baseline justify-between gap-6 py-5 transition-colors"
                      >
                        <span className="min-w-0">
                          <span className="type-h3-card block text-brand-navy group-hover:text-brand-gold-ink">
                            {item.title}
                          </span>
                          {item.body ? (
                            <span className="type-body mt-1 block text-muted-foreground">
                              {item.body}
                            </span>
                          ) : null}
                        </span>
                        <span
                          aria-hidden
                          className="shrink-0 text-brand-gold-ink transition-transform group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        );
      }

      return null;
    }
    case "experts": {
      const visible = experts.filter((expert) => expert.published).slice(0, 6);
      return (
        <div key={section.id} className="content-shell section-pad">
          {visible.length > 0 ? (
            <>
              <p className="type-eyebrow text-brand-gold-ink">People</p>
              <h2 className="type-h2 mt-4 text-brand-navy">
                {section.heading || "Leadership"}
              </h2>
              <div className="section-intro-gap grid gap-[var(--gap-cards)] sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((expert) => {
                  const photo = mediaSrc(expert.photoUrl ?? undefined);
                  return (
                    <article
                      key={expert.slug}
                      className="flex h-full flex-col items-center px-2 py-4 text-center"
                    >
                      <ExpertPhotoPlaceholder
                        name={expert.name}
                        portrait={expert.portrait ?? "male"}
                        photoSrc={photo}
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
                        className="mt-4"
                      />
                    </article>
                  );
                })}
              </div>
              <div className="mt-8">
                <Button href="/experts" variant="outline" size="sm">
                  View experts
                </Button>
              </div>
            </>
          ) : null}
          <PublicOffice />
        </div>
      );
    }
    default:
      return null;
  }
}

export function usesAboutPresentation(section: Section): boolean {
  return (
    section.type === "hero" ||
    section.type === "richText" ||
    section.type === "cardGrid" ||
    section.type === "experts"
  );
}
