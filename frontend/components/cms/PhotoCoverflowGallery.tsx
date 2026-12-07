"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { resolveCmsAssetUrl } from "@/lib/cms/api";
import { cn } from "@/lib/utils";

export type GallerySlide = {
  id: string;
  image?: string;
  imageAlt?: string;
  title?: string;
  subtitle?: string;
  category?: string;
};

const FALLBACK_CATEGORIES = [
  "Investigations",
  "Training",
  "Compliance",
  "Field Operations",
] as const;

function slideCategory(slide: GallerySlide): string {
  if (slide.category?.trim()) return slide.category.trim();
  if (slide.subtitle?.trim()) return slide.subtitle.trim();

  const title = (slide.title ?? "").toLowerCase();
  if (title.includes("training") || title.includes("team") || title.includes("conference")) {
    return "Training";
  }
  if (title.includes("polygraph") || title.includes("compliance") || title.includes("integrity")) {
    return "Compliance";
  }
  if (title.includes("surveillance") || title.includes("forensic") || title.includes("field")) {
    return "Field Operations";
  }
  return "Investigations";
}

export function PhotoCoverflowGallery({
  heading,
  paragraph,
  slides,
}: {
  label?: string;
  heading?: string;
  paragraph?: string;
  slides: GallerySlide[];
}) {
  const items = useMemo(
    () =>
      slides
        .filter((slide) => Boolean(slide.image))
        .map((slide) => ({
          ...slide,
          category: slideCategory(slide),
          src: resolveCmsAssetUrl(slide.image) ?? slide.image!,
        })),
    [slides],
  );

  const categories = useMemo(() => {
    const found = new Set(items.map((item) => item.category));
    const ordered: string[] = FALLBACK_CATEGORIES.filter((category) =>
      found.has(category),
    );
    for (const category of found) {
      if (!ordered.includes(category)) ordered.push(category);
    }
    return ordered;
  }, [items]);

  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(0);

  const filtered = useMemo(() => {
    if (filter === "All") return items;
    return items.filter((item) => item.category === filter);
  }, [filter, items]);

  useEffect(() => {
    setActive(0);
  }, [filter]);

  useEffect(() => {
    if (active >= filtered.length) setActive(0);
  }, [active, filtered.length]);

  if (!items.length) return null;

  const count = filtered.length;
  if (!count) return null;

  const current = filtered[Math.min(active, count - 1)]!;
  const prevIndex = (active - 1 + count) % count;
  const nextIndex = (active + 1) % count;
  const prev = filtered[prevIndex]!;
  const next = filtered[nextIndex]!;

  function go(delta: number) {
    setActive((value) => (value + delta + count) % count);
  }

  return (
    <section className="relative overflow-hidden bg-warm-cream py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          {heading ? (
            <h2 className="font-heading text-3xl font-bold leading-9 tracking-tight text-brand-navy sm:text-[2.5rem] sm:leading-[3rem]">
              {heading}
            </h2>
          ) : null}
          {heading ? (
            <div className="section-divider-duo section-divider-center mt-4" aria-hidden />
          ) : null}
          {paragraph ? (
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {paragraph}
            </p>
          ) : null}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setFilter("All")}
            className={cn(
              "rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors",
              filter === "All"
                ? "bg-brand-gold text-brand-navy"
                : "border border-brand-navy/15 bg-surface text-brand-navy hover:border-brand-gold/50",
            )}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              className={cn(
                "rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors",
                filter === category
                  ? "bg-brand-gold text-brand-navy"
                  : "border border-brand-navy/15 bg-surface text-brand-navy hover:border-brand-gold/50",
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative mx-auto mt-10 max-w-6xl">
          <div className="relative flex h-[280px] items-center justify-center sm:h-[360px] lg:h-[440px]">
            {count > 1 ? (
              <button
                type="button"
                aria-label={`Show ${prev.title || "previous photo"}`}
                onClick={() => go(-1)}
                className="absolute left-0 z-10 hidden h-[78%] w-[18%] overflow-hidden rounded-xl opacity-70 transition hover:opacity-95 sm:block"
              >
                <Image
                  src={prev.src}
                  alt=""
                  fill
                  className="object-cover brightness-50 saturate-50"
                  sizes="18vw"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/90 to-transparent px-3 pb-3 pt-10 text-left text-xs font-medium text-white/90">
                  {prev.category}: {prev.title}
                </span>
              </button>
            ) : null}

            <div className="relative z-20 h-full w-full max-w-3xl overflow-hidden rounded-xl border-2 border-brand-gold shadow-xl sm:w-[64%]">
              <Image
                src={current.src}
                alt={current.imageAlt || current.title || ""}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 64vw"
                priority
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent"
                aria-hidden
              />
              <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-gold">
                  {current.category}
                </p>
                {current.title ? (
                  <h3 className="mt-1 font-heading text-xl font-bold text-white sm:text-2xl">
                    {current.title}
                  </h3>
                ) : null}
              </div>
              <p className="absolute bottom-4 right-4 z-10 rounded-md bg-charcoal/55 px-2 py-1 text-xs font-medium text-white/90 backdrop-blur-sm">
                {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </p>
            </div>

            {count > 1 ? (
              <button
                type="button"
                aria-label={`Show ${next.title || "next photo"}`}
                onClick={() => go(1)}
                className="absolute right-0 z-10 hidden h-[78%] w-[18%] overflow-hidden rounded-xl opacity-70 transition hover:opacity-95 sm:block"
              >
                <Image
                  src={next.src}
                  alt=""
                  fill
                  className="object-cover brightness-50 saturate-50"
                  sizes="18vw"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/90 to-transparent px-3 pb-3 pt-10 text-left text-xs font-medium text-white/90">
                  {next.category}: {next.title}
                </span>
              </button>
            ) : null}

            {count > 1 ? (
              <>
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() => go(-1)}
                  className="absolute left-2 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-surface text-brand-navy shadow-md sm:left-[19%]"
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() => go(1)}
                  className="absolute right-2 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-surface text-brand-navy shadow-md sm:right-[19%]"
                >
                  ›
                </button>
              </>
            ) : null}
          </div>

          {count > 1 ? (
            <div className="mt-5 flex items-center justify-center gap-2">
              {filtered.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Go to photo ${index + 1}`}
                  aria-current={index === active ? "true" : undefined}
                  onClick={() => setActive(index)}
                  className={cn(
                    "h-2.5 w-2.5 rounded-full transition-colors",
                    index === active ? "bg-brand-gold" : "bg-brand-navy/20 hover:bg-brand-navy/40",
                  )}
                />
              ))}
            </div>
          ) : null}

          <div className="mt-6 flex items-center justify-center gap-2 overflow-x-auto pb-1">
            {filtered.map((slide, index) => (
              <button
                key={`thumb-${slide.id}`}
                type="button"
                aria-label={slide.title || `Photo ${index + 1}`}
                onClick={() => setActive(index)}
                className={cn(
                  "relative h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 transition sm:h-16 sm:w-24",
                  index === active
                    ? "border-brand-gold"
                    : "border-transparent opacity-70 hover:opacity-100",
                )}
              >
                <Image
                  src={slide.src}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
