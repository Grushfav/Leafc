"use client";

/**
 * Fixed visual chrome for the About page CMS sections.
 * Mission band, identity copy, process list, division links, and office strip are design-locked.
 * Editable CMS copy feeds hero, mission, About LEAF-C, vision, aim, objectives, who-we-are, how we work, divisions, and leadership.
 */

import Link from "next/link";
import {
  ExpertMemberGrid,
  expertFromDraft,
} from "@/components/experts/ExpertMemberCard";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { resolveCmsAssetUrl } from "@/lib/cms/api";
import type { ExpertDraft, Section } from "@/lib/cms/types";
import { isPublicDivisionHref, publicDivisionLabel, SITE_CONTACT, SITE_EXPANSION } from "@/lib/nav";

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

function isObjectivesSection(section: Extract<Section, { type: "cardGrid" }>) {
  return String(section.heading ?? "")
    .toLowerCase()
    .includes("objective");
}

function isAboutIntroSection(section: Extract<Section, { type: "richText" }>) {
  const heading = String(section.heading ?? "").toLowerCase();
  const label = String(section.label ?? "").toLowerCase();
  return heading.includes("integrity by design") || label === "about leaf-c";
}

function isVisionSection(section: Section) {
  return (
    section.type === "richText" &&
    String(section.heading ?? "")
      .toLowerCase()
      .includes("vision")
  );
}

function isAimSection(section: Section) {
  if (section.type !== "richText") return false;
  const heading = String(section.heading ?? "").toLowerCase();
  return heading === "our aim" || heading === "aim" || heading.includes("our aim");
}

function AboutLabel({ children }: { children: string }) {
  return (
    <div>
      <p className="type-eyebrow text-brand-gold-ink">{children}</p>
      <span className="about-rule mt-3" aria-hidden />
    </div>
  );
}

function PublicOffice() {
  return (
    <section className="mt-10 border-t border-border-subtle pt-8">
      <AboutLabel>Contact</AboutLabel>
      <h2 className="type-h2 mt-4 text-brand-navy">Public office</h2>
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

function VisionAimPair({
  vision,
  aim,
}: {
  vision: Extract<Section, { type: "richText" }>;
  aim: Extract<Section, { type: "richText" }>;
}) {
  return (
    <section className="border-y border-border-subtle bg-surface about-section">
      <div className="content-shell grid gap-8 lg:grid-cols-2 lg:gap-0">
        <div className="lg:pr-12">
          <AboutLabel>{vision.heading || "Our Vision"}</AboutLabel>
          <div className="mt-4 space-y-3 type-body text-muted-foreground">
            {vision.paragraphs.map((paragraph, index) => (
              <p key={`${vision.id}-p-${index}`}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="border-t border-border-subtle pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
          <AboutLabel>{aim.heading || "Our Aim"}</AboutLabel>
          <div className="mt-4 space-y-3 type-body text-muted-foreground">
            {aim.paragraphs.map((paragraph, index) => (
              <p key={`${aim.id}-p-${index}`}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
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
            className="bg-brand-navy text-white about-section"
          >
            <div className="content-shell grid gap-6 lg:grid-cols-[10rem_minmax(0,1fr)] lg:gap-12">
              <div>
                <p className="type-eyebrow text-brand-gold">Mission</p>
                <span className="about-rule mt-3" aria-hidden />
              </div>
              <p className="max-w-3xl font-heading text-xl font-medium leading-snug text-white/90 sm:text-[1.375rem] sm:leading-snug">
                {missionCopy}
              </p>
            </div>
          </section>
        );
      }

      if (isAboutIntroSection(section)) {
        return (
          <section
            key={section.id}
            className="bg-warm-cream about-section"
          >
            <div className="content-shell grid items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
              <div>
                <AboutLabel>{section.label || "About LEAF-C"}</AboutLabel>
                {heading ? (
                  <h2 className="type-h2 mt-4 text-brand-navy">{heading}</h2>
                ) : null}
              </div>
              <div className="space-y-4 type-body text-muted-foreground lg:pt-8">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={`${section.id}-p-${index}`}>{paragraph}</p>
                ))}
              </div>
            </div>
          </section>
        );
      }

      if (isVisionSection(section) || isAimSection(section)) {
        return (
          <section key={section.id} className="bg-surface about-section">
            <div className="content-shell max-w-3xl">
              <AboutLabel>{heading || "About"}</AboutLabel>
              <div className="mt-4 space-y-3 type-body text-muted-foreground">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={`${section.id}-p-${index}`}>{paragraph}</p>
                ))}
              </div>
            </div>
          </section>
        );
      }

      return (
        <section
          key={section.id}
          className="bg-background about-section"
        >
          <div className="content-shell grid items-start gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div>
              <AboutLabel>About</AboutLabel>
              {heading ? (
                <h2 className="type-h2 mt-4 text-brand-navy">
                  {heading}
                </h2>
              ) : null}
            </div>
            <div className="space-y-4 type-body text-muted-foreground lg:pt-8">
              {section.paragraphs.map((paragraph, index) => (
                <p key={`${section.id}-p-${index}`}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
      );
    }
    case "cardGrid": {
      if (isObjectivesSection(section)) {
        return (
          <section
            key={section.id}
            className="bg-warm-cream about-section"
          >
            <div className="content-shell">
              <AboutLabel>{section.label || "Objectives"}</AboutLabel>
              <h2 className="type-h2 mt-4 text-brand-navy">
                {section.heading || "Our Objectives"}
              </h2>
              <ol className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
                {section.cards.map((item, index) => (
                  <li
                    key={item.id}
                    className="border-t-2 border-brand-gold pt-4"
                  >
                    <p className="font-heading text-sm font-semibold text-brand-gold-ink">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="type-body mt-3 text-brand-navy">{item.title}</p>
                    {item.body ? (
                      <p className="type-body mt-2 text-muted-foreground">
                        {item.body}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          </section>
        );
      }

      if (isHowWeWorkSection(section)) {
        return (
          <section key={section.id} className="border-t border-border-subtle bg-background about-section">
            <div className="content-shell">
              <AboutLabel>{section.label || "Process"}</AboutLabel>
              <h2 className="type-h2 mt-4 text-brand-navy">
                {section.heading || "How we work"}
              </h2>
              {section.paragraph ? (
                <p className="type-lead mt-4 text-muted-foreground">
                  {section.paragraph}
                </p>
              ) : null}
              <ol className="mt-8 divide-y divide-border-subtle border-y border-border-subtle">
                {section.cards.map((item, index) => (
                  <li
                    key={item.id}
                    className="grid gap-3 py-5 sm:grid-cols-[4.5rem_1fr] sm:gap-8"
                  >
                    <p className="font-heading text-lg font-semibold text-brand-gold-ink">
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
          <section key={section.id} className="border-t border-border-subtle bg-warm-cream about-section">
            <div className="content-shell">
              <AboutLabel>{section.label || "Practice areas"}</AboutLabel>
              <h2 className="type-h2 mt-4 text-brand-navy">
                {section.heading || "Our divisions"}
              </h2>
              {section.paragraph ? (
                <p className="type-body mt-4 text-muted-foreground">
                  {section.paragraph.replace(/\bFour specialist units\b/g, "Three specialist units")}
                </p>
              ) : null}
              <ul className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
                {section.cards
                  .filter((item) => isPublicDivisionHref(item.href || ""))
                  .map((item) => {
                  const href = item.href || "#";
                  return (
                    <li key={item.id} className="border-t-2 border-brand-gold pt-4">
                      <Link
                        href={href}
                        className="group block transition-colors"
                      >
                        <span className="type-h3-card block text-brand-navy group-hover:text-brand-gold-ink">
                          {publicDivisionLabel(href, item.title)}
                        </span>
                        {item.body ? (
                          <span className="type-body mt-2 block text-muted-foreground">
                            {item.body}
                          </span>
                        ) : null}
                        <span className="mt-4 inline-block text-sm font-medium text-brand-gold-ink">
                          View division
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
        <div key={section.id} className="content-shell about-section">
          {visible.length > 0 ? (
            <>
              <AboutLabel>People</AboutLabel>
              <h2 className="type-h2 mt-4 text-brand-navy">
                {section.heading || "Leadership"}
              </h2>
              <ExpertMemberGrid
                experts={visible.map((expert) =>
                  expertFromDraft(expert, mediaSrc(expert.photoUrl ?? undefined)),
                )}
                className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                cardClassName="px-2 py-2"
                photoClassName="h-24 w-24 sm:h-28 sm:w-28"
                showSummaryPreview
              />
              <div className="mt-6">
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

export function renderAboutPage(sections: Section[], experts: ExpertDraft[]) {
  const nodes = [];
  for (let index = 0; index < sections.length; index += 1) {
    const section = sections[index];
    const next = sections[index + 1];
    if (isVisionSection(section) && next && isAimSection(next)) {
      nodes.push(
        <VisionAimPair
          key={`${section.id}-${next.id}`}
          vision={section as Extract<Section, { type: "richText" }>}
          aim={next as Extract<Section, { type: "richText" }>}
        />,
      );
      index += 1;
      continue;
    }
    if (usesAboutPresentation(section)) {
      nodes.push(renderAboutSection(section, experts));
    }
  }
  return <div>{nodes}</div>;
}

export function usesAboutPresentation(section: Section): boolean {
  return (
    section.type === "hero" ||
    section.type === "richText" ||
    section.type === "cardGrid" ||
    section.type === "experts"
  );
}
