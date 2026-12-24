"use client";

import Image from "next/image";
import { CmsHold } from "@/components/cms/CmsHold";
import { useDivisionPageState } from "@/components/divisions/useDivisionPage";
import { Button } from "@/components/ui/Button";
import { CollapsibleInquiry } from "@/components/forms/CollapsibleInquiry";
import { ServiceInquiryForm } from "@/components/forms/ServiceInquiryForm";
import {
  HERO_IMAGE_WASH_CLASS,
  HeroImageWash,
} from "@/components/layout/HeroImageWash";

function SectionLabel({
  children,
  gold = false,
}: {
  children: string;
  gold?: boolean;
}) {
  return (
    <div>
      <p className={gold ? "type-eyebrow text-brand-gold" : "type-eyebrow text-brand-gold-ink"}>
        {children}
      </p>
      <span className="about-rule mt-3" aria-hidden />
    </div>
  );
}

function titleKey(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function editDistance(left: string, right: string) {
  if (left === right) return 0;
  const rows = left.length;
  const cols = right.length;
  if (!rows) return cols;
  if (!cols) return rows;
  const previous = Array.from({ length: cols + 1 }, (_, index) => index);
  for (let i = 1; i <= rows; i += 1) {
    let diagonal = previous[0];
    previous[0] = i;
    for (let j = 1; j <= cols; j += 1) {
      const next = previous[j];
      previous[j] =
        left[i - 1] === right[j - 1]
          ? diagonal
          : 1 + Math.min(diagonal, previous[j], previous[j - 1]);
      diagonal = next;
    }
  }
  return previous[cols];
}

function similarTitle(left: string, right: string) {
  const a = titleKey(left);
  const b = titleKey(right);
  if (a === b) return true;
  const distance = editDistance(a, b);
  const longest = Math.max(a.length, b.length);
  return distance <= 2 || (longest > 0 && distance / longest <= 0.12);
}

function titlesOverlap(
  left: { title: string }[],
  right: { title: string }[],
) {
  if (!left.length || !right.length) return false;
  const matches = left.filter((item) =>
    right.some((other) => similarTitle(item.title, other.title)),
  );
  return matches.length >= Math.min(left.length, right.length) - 1;
}

export default function OperationsPage() {
  const { content, status } = useDivisionPageState("operations");
  if (status === "loading") return <CmsHold />;

  const showProcess =
    content.steps.length > 0 &&
    !titlesOverlap(content.steps, content.items);

  return (
    <>
      <section className="relative overflow-hidden bg-charcoal text-white">
        <Image
          src="/operations_background.jpeg"
          alt=""
          fill
          priority
          className={HERO_IMAGE_WASH_CLASS}
          sizes="100vw"
        />
        <HeroImageWash />
        <div className="content-shell relative pt-[5.1rem] pb-[4.25rem] sm:pt-[6.8rem] sm:pb-[5.1rem]">
          <div className="hero-card max-w-2xl">
            <p className="type-eyebrow text-brand-gold">{content.heroBadge}</p>
            <span className="about-rule mt-3" aria-hidden />
            <h1 className="hero-heading type-h1 mt-4">{content.heroTitle}</h1>
            <p className="type-body mt-6 max-w-2xl text-white/90">
              {content.heroIntro}
            </p>
            <div className="mt-8">
              <Button href="#request-investigation" variant="accent" size="md">
                {content.inquiryTitle}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-warm-cream about-section">
        <div className="content-shell grid items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <SectionLabel>The practice</SectionLabel>
            <h2 className="type-h2 mt-4 text-brand-navy">{content.introTitle}</h2>
          </div>
          <div className="space-y-4 type-body text-muted-foreground lg:pt-8">
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {showProcess ? (
        <section className="bg-background about-section">
          <div className="content-shell">
            <SectionLabel>Process</SectionLabel>
            <h2 className="type-h2 mt-4 text-brand-navy">How an assignment proceeds</h2>
            <ol className="mt-8 divide-y divide-border-subtle border-y border-border-subtle">
              {content.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="grid gap-3 py-5 sm:grid-cols-[4.5rem_1fr] sm:gap-8"
                >
                  <p className="font-heading text-lg font-semibold text-brand-gold-ink">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div>
                    <h3 className="type-h3-card text-brand-navy">{step.title}</h3>
                    {step.body ? (
                      <p className="type-body mt-2 text-muted-foreground">
                        {step.body}
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {content.items.length > 0 ? (
        <section className="border-t border-border-subtle bg-warm-cream about-section">
          <div className="content-shell">
            <SectionLabel>Services</SectionLabel>
            <h2 className="type-h2 mt-4 text-brand-navy">
              {content.listTitle || "How we can help"}
            </h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 md:gap-8">
              {content.items.map((item, index) => (
                <li key={item.title} className="border-t-2 border-brand-gold pt-4">
                  <p className="font-heading text-sm font-semibold text-brand-gold-ink">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="type-h3-card mt-3 text-brand-navy">{item.title}</h3>
                  {item.body ? (
                    <p className="type-body mt-2 text-muted-foreground">{item.body}</p>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {content.witnessTitle || content.witnessParagraphs.length > 0 ? (
        <section className="bg-background about-section">
          <div className="content-shell grid items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              <SectionLabel>Reporting</SectionLabel>
              {content.witnessTitle ? (
                <h2 className="type-h2 mt-4 text-brand-navy">
                  {content.witnessTitle.replace(/\?$/, "")}
                </h2>
              ) : null}
            </div>
            <div className="space-y-4 type-body text-muted-foreground lg:pt-8">
              {content.witnessParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section
        id="request-investigation"
        className="border-t border-border-subtle bg-warm-cream about-section"
      >
        <div className="content-shell grid items-start gap-10 lg:grid-cols-12">
          <CollapsibleInquiry
            title={content.inquiryTitle}
            description={content.inquiryDescription}
            className="lg:col-span-8"
          >
            <ServiceInquiryForm initialServiceInterest="operations" />
          </CollapsibleInquiry>
          <div className="lg:col-span-4 lg:pt-2">
            <SectionLabel>{content.asideTitle}</SectionLabel>
            <p className="type-body mt-4 text-muted-foreground">{content.asideBody}</p>
            <Button href="/get-started" variant="outline" size="sm" className="mt-6">
              {content.linkLabel}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
