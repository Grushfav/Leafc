"use client";

import { useCmsFooterState } from "@/components/cms/usePublishedCms";
import { CyclingStrip } from "@/components/ui/CyclingStrip";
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
      <div className="py-4">
        <CyclingStrip
          items={badges}
          gapClassName="gap-x-10"
          durationSeconds={32}
          itemClassName="type-eyebrow flex items-center gap-2 text-brand-navy"
          renderItem={(badge) => (
            <>
              <span
                className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-navy text-[10px] text-white"
                aria-hidden
              >
                ✓
              </span>
              {badge}
            </>
          )}
        />
      </div>
    </section>
  );
}
