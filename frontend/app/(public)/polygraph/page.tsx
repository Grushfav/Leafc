"use client";

import type { ReactNode } from "react";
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

const ASSOCIATION_HREF: Record<string, string> = {
  UKPA: "https://polygraphassociation.co.uk/",
  "UK Polygraph Association": "https://polygraphassociation.co.uk/",
  APA: "https://www.polygraph.org/",
  "American Polygraph Association": "https://www.polygraph.org/",
  CPA: "https://canadapolygraph.ca/",
  "Canadian Polygraph Association": "https://canadapolygraph.ca/",
};

const ASSOCIATION_PATTERN =
  /UK Polygraph Association|American Polygraph Association|Canadian Polygraph Association|\bUKPA\b|\bAPA\b|\bCPA\b/g;

function AssociationCopy({
  text,
  className,
  onDark = false,
}: {
  text: string;
  className?: string;
  onDark?: boolean;
}) {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const pattern = new RegExp(ASSOCIATION_PATTERN.source, "g");
  const linkClassName = onDark
    ? "font-medium text-brand-gold underline decoration-brand-gold/80 underline-offset-4 hover:text-white"
    : "font-medium text-brand-navy underline decoration-brand-gold/70 underline-offset-2 hover:text-brand-gold-ink";
  while ((match = pattern.exec(text))) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const label = match[0];
    const href = ASSOCIATION_HREF[label];
    nodes.push(
      href ? (
        <a
          key={`${label}-${match.index}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
        >
          {label}
        </a>
      ) : (
        label
      ),
    );
    lastIndex = match.index + label.length;
  }
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return <span className={className}>{nodes}</span>;
}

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

export default function PolygraphPage() {
  const { content, status } = useDivisionPageState("polygraph");
  if (status === "loading") return <CmsHold />;

  return (
    <>
      <section className="relative overflow-hidden bg-charcoal text-white">
        <Image
          src="/polygraph_background.jpeg"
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
            <p className="mt-6 text-sm text-white/75">
              <span className="font-heading font-semibold text-brand-gold">
                {content.certifiedTitle}
              </span>
              <span aria-hidden> · </span>
              {content.certifiedBody}
            </p>
            <div className="mt-8">
              <Button href="#request-examination" variant="accent" size="md">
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
              <p key={paragraph}>
                <AssociationCopy text={paragraph} />
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background about-section">
        <div className="content-shell">
          <SectionLabel>Process</SectionLabel>
          <h2 className="type-h2 mt-4 text-brand-navy">How an examination proceeds</h2>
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
                  <p className="type-body mt-2 text-muted-foreground">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border-subtle bg-warm-cream about-section">
        <div className="content-shell">
          <SectionLabel>Services</SectionLabel>
          <h2 className="type-h2 mt-4 text-brand-navy">{content.listTitle}</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 md:gap-8">
            {content.items.map((item) => (
              <li key={item.title} className="border-t-2 border-brand-gold pt-4">
                <h3 className="type-h3-card text-brand-navy">{item.title}</h3>
                <p className="type-body mt-2 text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-background about-section">
        <div className="content-shell grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[16/10] overflow-hidden bg-charcoal">
            <Image
              src="/polygraph-lie-detector.jpeg"
              alt="Certified polygraph lie detector examination equipment"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <SectionLabel>Reporting</SectionLabel>
            <h2 className="type-h2 mt-4 text-brand-navy">{content.witnessTitle}</h2>
            <div className="mt-4 space-y-4 type-body text-muted-foreground">
              {content.witnessParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              {content.photoCaption}
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border-subtle bg-warm-cream about-section">
        <div className="content-shell">
          <SectionLabel>Use</SectionLabel>
          <h2 className="type-h2 mt-4 text-brand-navy">{content.suitableTitle}</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
            {content.suitable.map((item, index) => (
              <li key={item.title} className="border-t-2 border-brand-gold pt-4">
                <p className="font-heading text-sm font-semibold text-brand-gold-ink">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="type-h3-card mt-3 text-brand-navy">{item.title}</h3>
                <p className="type-body mt-2 text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border-subtle bg-background about-section">
        <div className="content-shell grid items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <SectionLabel>Limits</SectionLabel>
            <h2 className="type-h2 mt-4 text-brand-navy">{content.cautionTitle}</h2>
          </div>
          <div className="lg:pt-8">
            <p className="type-body text-muted-foreground">{content.cautionIntro}</p>
            <ul className="mt-6 space-y-3 type-body text-muted-foreground">
              {content.cautionItems.map((item) => (
                <li key={item} className="border-l-2 border-brand-gold pl-4">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-brand-navy text-white about-section">
        <div className="content-shell grid items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <SectionLabel gold>{content.protocolTitle}</SectionLabel>
            <p className="mt-6 text-sm text-white/70">
              Examiner credentials:{" "}
              <AssociationCopy text={content.credentials} onDark />
              .
            </p>
          </div>
          <ol className="divide-y divide-white/15 border-y border-white/15">
            {content.protocols.map((item, index) => (
              <li
                key={item}
                className="grid gap-3 py-5 sm:grid-cols-[4.5rem_1fr] sm:gap-8"
              >
                <p className="font-heading text-lg font-semibold text-brand-gold">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="type-body text-white/85">{item}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border-subtle bg-background about-section">
        <div className="content-shell flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <SectionLabel>Guidance</SectionLabel>
            <h2 className="type-h2 mt-4 text-brand-navy">{content.guideTitle}</h2>
            <p className="type-body mt-3 text-muted-foreground">{content.guideBody}</p>
          </div>
          <Button
            href="/insights/when-an-organization-should-consider-a-polygraph-examination"
            variant="outline"
            size="md"
            className="shrink-0"
          >
            {content.guideLabel}
          </Button>
        </div>
      </section>

      <section id="request-examination" className="border-t border-border-subtle bg-warm-cream about-section">
        <div className="content-shell grid items-start gap-10 lg:grid-cols-12">
          <CollapsibleInquiry
            title={content.inquiryTitle}
            description={content.inquiryDescription}
            className="lg:col-span-8"
          >
            <ServiceInquiryForm initialServiceInterest="polygraph" />
          </CollapsibleInquiry>
          <div className="lg:col-span-4 lg:pt-2">
            <SectionLabel>{content.asideTitle}</SectionLabel>
            <p className="type-body mt-4 text-muted-foreground">{content.asideBody}</p>
            <Button
              href="/get-started"
              variant="outline"
              size="sm"
              className="mt-6"
            >
              {content.linkLabel}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
