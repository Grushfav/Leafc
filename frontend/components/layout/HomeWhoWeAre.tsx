import { Button } from "@/components/ui/Button";
import { CyclingStrip } from "@/components/ui/CyclingStrip";
import { FadeIn } from "@/components/ui/FadeIn";

export const HOME_DISCIPLINES = [
  "Investigations",
  "Financial crime",
  "Compliance",
  "Intelligence",
  "Polygraph",
  "Digital forensics",
  "Education",
] as const;

export const DEFAULT_WHO_WE_ARE_PARAGRAPHS = [
  "We help organisations strengthen prevention, improve investigative readiness, and decide with reliable information.",
  "We serve organisations that need specialist capability without maintaining every discipline internally, defining the scope, assigning the right expertise, and reporting through clear findings, briefings, or training outcomes.",
] as const;

export type WhoWeAreSidePanel = {
  stats: Array<{ value: string; label: string; body?: string }>;
  footerTitle?: string;
  footerItems?: string[];
};

const DEFAULT_SIDE_PANEL: WhoWeAreSidePanel = {
  stats: [
    {
      value: "1,000+",
      label: "Polygraph examinations",
      body: "Screening, investigation, and integrity assignments.",
    },
    {
      value: "25+",
      label: "Combined years of experience",
    },
  ],
  footerTitle: "Examination standards",
  footerItems: [
    "UK Polygraph Association",
    "American Polygraph Association (APA)",
    "Canadian Polygraph Association (CPA)",
  ],
};

type HomeWhoWeAreProps = {
  paragraphs?: string[];
  sidePanel?: WhoWeAreSidePanel | null;
};

export function HomeWhoWeAre({
  paragraphs = [...DEFAULT_WHO_WE_ARE_PARAGRAPHS],
  sidePanel,
}: HomeWhoWeAreProps) {
  const panel: WhoWeAreSidePanel = {
    ...DEFAULT_SIDE_PANEL,
    ...(sidePanel?.stats?.length
      ? {
          stats: sidePanel.stats,
          footerItems: sidePanel.footerItems?.length
            ? sidePanel.footerItems
            : DEFAULT_SIDE_PANEL.footerItems,
        }
      : null),
    footerTitle: DEFAULT_SIDE_PANEL.footerTitle,
  };
  const [primaryStat, secondaryStat] = panel.stats;
  const body =
    paragraphs.filter(Boolean).length > 0
      ? paragraphs
      : [...DEFAULT_WHO_WE_ARE_PARAGRAPHS];

  return (
    <section className="relative overflow-hidden bg-warm-cream section-pad">
      <div className="pattern-grid-warm absolute inset-0 opacity-30" aria-hidden />
      <div className="content-shell relative">
        <div className="grid items-start gap-[var(--gap-split)] lg:grid-cols-12 lg:gap-[var(--gap-split-lg)]">
          <div className="lg:col-span-7">
            <p className="type-eyebrow flex items-center gap-3 text-brand-gold-ink">
              <span
                className="inline-block h-px w-8 bg-brand-gold"
                aria-hidden
              />
              Who we are
            </p>
            <h2 className="type-h2 mt-5 max-w-xl text-brand-navy">
              Investigative depth.
              <span className="mt-1 block italic text-brand-gold-ink">
                Defensible decisions.
              </span>
            </h2>
            <div className="measure mt-8 space-y-4 type-body text-muted-foreground">
              {body.map((paragraph, index) => (
                <p
                  key={`who-p-${index}`}
                  className={index === 0 ? "text-heading/85" : undefined}
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-9">
              <Button
                href="/about"
                variant="outline"
                size="md"
                className="!border-brand-gold !text-brand-gold-ink hover:!border-brand-gold hover:!bg-brand-gold hover:!text-brand-navy"
              >
                About us
                <span aria-hidden>→</span>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="type-eyebrow text-brand-gold-ink">Our disciplines</p>
            <ol className="mt-5 divide-y divide-border-subtle border-y border-border-subtle">
              {HOME_DISCIPLINES.map((discipline, index) => (
                <li
                  key={discipline}
                  className="grid grid-cols-[3rem_1fr] items-baseline gap-4 py-3.5"
                >
                  <span className="font-heading text-lg tabular-nums text-brand-gold-ink">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="type-h3-card text-brand-navy">{discipline}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-14 border-t border-border-subtle pt-10">
          <FadeIn className="grid gap-8 sm:grid-cols-2 sm:gap-16 lg:max-w-3xl">
            <div>
              <p
                className="type-stat text-brand-navy"
                aria-label={`${(primaryStat?.value ?? "0").replace(/\+$/, "")}+`}
              >
                <span className="tabular-nums">
                  {(primaryStat?.value ?? "0").replace(/\+$/, "")}
                </span>
                <span className="text-brand-gold-ink" aria-hidden>
                  +
                </span>
              </p>
              <p className="type-eyebrow mt-3 text-brand-gold-ink">
                {primaryStat?.label}
              </p>
              {primaryStat?.body ? (
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {primaryStat.body}
                </p>
              ) : null}
            </div>
            <div>
              <p
                className="type-stat text-brand-navy"
                aria-label={`${(secondaryStat?.value ?? "0").replace(/\+$/, "")}+`}
              >
                <span className="tabular-nums">
                  {(secondaryStat?.value ?? "0").replace(/\+$/, "")}
                </span>
                <span className="text-brand-gold-ink" aria-hidden>
                  +
                </span>
              </p>
              <p className="type-eyebrow mt-3 text-brand-gold-ink">
                {secondaryStat?.label}
              </p>
              {secondaryStat?.body ? (
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {secondaryStat.body}
                </p>
              ) : null}
            </div>
          </FadeIn>
        </div>
      </div>

      {panel.footerTitle || panel.footerItems?.length ? (
        <div className="mt-12 bg-charcoal">
          <div className="content-shell flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:gap-8">
            {panel.footerTitle ? (
              <p className="type-eyebrow shrink-0 text-brand-gold">
                {panel.footerTitle}
              </p>
            ) : null}
            {panel.footerItems?.length ? (
              <CyclingStrip
                items={panel.footerItems}
                className="min-w-0 flex-1"
                gapClassName="gap-x-8"
                durationSeconds={26}
                itemClassName="text-sm font-medium text-white/85"
              />
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
