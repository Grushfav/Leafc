"use client";

import { useCmsFooterState } from "@/components/cms/usePublishedCms";
import { TRUST_BADGES } from "@/lib/nav";

export function TrustStrip() {
  const { footer } = useCmsFooterState();
  const badges = footer?.trustBadges?.length
    ? footer.trustBadges
    : TRUST_BADGES;

  return (
    <section
      aria-label="Trust"
      className="border-b border-border-subtle bg-warm-cream"
    >
      <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-4 sm:px-6 lg:px-8">
        {badges.map((badge) => (
          <li
            key={badge}
            className="flex items-center gap-2 font-heading text-[13px] font-semibold uppercase tracking-wider text-brand-navy"
          >
            <span
              className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-navy text-[10px] text-white"
              aria-hidden
            >
              ✓
            </span>
            {badge}
          </li>
        ))}
      </ul>
    </section>
  );
}
