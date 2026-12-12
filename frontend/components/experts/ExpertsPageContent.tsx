"use client";

import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/layout/PageHero";
import {
  ExpertMemberGrid,
  expertFromProfile,
} from "@/components/experts/ExpertMemberCard";
import { CmsHold } from "@/components/cms/CmsHold";
import { useCmsExpertsState } from "@/components/cms/usePublishedCms";
import {
  EXPERTS,
  getPublishedExperts,
  mergeExperts,
} from "@/lib/experts";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://leafc.co";

export function ExpertsPageContent() {
  const { experts: remote, status } = useCmsExpertsState();
  // Hold until published experts arrive so the built-in list never flashes first.
  if (status === "loading") return <CmsHold />;
  // null = loading/error → local fallback; [] = CMS says none published → show none
  const published =
    remote == null
      ? getPublishedExperts()
      : mergeExperts(EXPERTS, remote).filter((expert) => expert.published);
  const featured = published[0];

  const jsonLd = featured
    ? {
        "@context": "https://schema.org",
        "@type": "Person",
        name: featured.name,
        jobTitle: featured.title,
        worksFor: {
          "@type": "Organization",
          name: "LEAF-C",
          url: siteUrl,
        },
        description: featured.summary,
        url: new URL("/experts", siteUrl).toString(),
        ...(featured.photoSrc
          ? { image: new URL(featured.photoSrc, siteUrl).toString() }
          : {}),
      }
    : null;

  return (
    <>
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}

      <PageHero
        badge="Leadership"
        title="Our Experts"
        description="The professionals who lead LEAF-C’s investigations, training, and integrity work."
        imageSrc="/consulting_backgroung.jpeg"
        actions={
          <Button href="/get-started" variant="accent" size="md">
            Request a consultation
          </Button>
        }
      />

      {published.length > 0 ? (
        <section className="bg-warm-cream section-pad">
          <div className="content-shell">
            <h2 className="font-heading text-2xl font-bold text-brand-navy sm:text-3xl">
              Leadership
            </h2>
            <div className="section-divider-duo mt-4" aria-hidden />
            <ExpertMemberGrid
              experts={published.map(expertFromProfile)}
              className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              cardClassName="rounded-2xl bg-surface px-6 py-8"
              photoClassName="h-32 w-32 sm:h-36 sm:w-36"
              showSummaryPreview
            />
          </div>
        </section>
      ) : null}
    </>
  );
}
