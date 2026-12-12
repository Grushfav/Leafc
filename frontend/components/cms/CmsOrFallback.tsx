"use client";

import type { ReactNode } from "react";
import { CmsFadeIn, CmsHold } from "@/components/cms/CmsHold";
import { SectionRenderer } from "@/components/cms/SectionRenderer";
import {
  useCmsExpertsState,
  usePublishedCmsPage,
} from "@/components/cms/usePublishedCms";
import type { CmsPageSlug } from "@/lib/cms/types";

export function CmsOrFallback({
  slug,
  children,
}: {
  slug: CmsPageSlug;
  children: ReactNode;
}) {
  const { content, status, preview } = usePublishedCmsPage(slug);
  const { experts } = useCmsExpertsState();

  // Hold while loading so built-in static copy never flashes before CMS.
  // Cached CMS is applied in useLayoutEffect before paint on return visits.
  if (status === "loading") {
    return <CmsHold />;
  }

  // Only use the built-in page if the API failed/timed out or returned nothing.
  if (status === "timeout" || status === "failed" || !content) {
    return <>{children}</>;
  }

  const hasRenderable = content.sections.some(
    (section) => section.type !== "divisionLayout",
  );
  if (!hasRenderable) {
    return <>{children}</>;
  }

  return (
    <CmsFadeIn>
      {preview ? (
        <div className="bg-brand-navy px-4 py-2 text-center text-sm text-white">
          Previewing unpublished draft, visitors still see the live published version.
        </div>
      ) : null}
      <SectionRenderer content={content} experts={experts ?? []} slug={slug} />
    </CmsFadeIn>
  );
}
