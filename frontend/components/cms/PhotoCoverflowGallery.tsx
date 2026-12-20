"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { CmsImage } from "@/components/cms/CmsImage";
import { Button } from "@/components/ui/Button";
import { resolveCmsAssetUrl } from "@/lib/cms/api";
import { orderGallerySlides } from "@/lib/cms/gallery-order";
import { isLegacyAcademyName } from "@/lib/nav";
import { cn } from "@/lib/utils";

export type GallerySlide = {
  id: string;
  image?: string;
  imageAlt?: string;
  title?: string;
  subtitle?: string;
  category?: string;
  video?: string;
  featured?: boolean;
};

function academyCategory(label: string) {
  return isLegacyAcademyName(label) ? "LEAF-C Academy" : label;
}

function slideCategory(slide: GallerySlide): string {
  if (slide.category?.trim()) return academyCategory(slide.category.trim());
  if (slide.subtitle?.trim()) return academyCategory(slide.subtitle.trim());

  const title = (slide.title ?? "").toLowerCase();
  if (title.includes("training") || title.includes("team") || title.includes("conference")) {
    return "LEAF-C Academy";
  }
  if (title.includes("polygraph") || title.includes("compliance") || title.includes("integrity")) {
    return "Compliance";
  }
  if (title.includes("surveillance") || title.includes("forensic") || title.includes("field")) {
    return "Field Operations";
  }
  return "Investigations";
}

type ResolvedSlide = GallerySlide & {
  category: string;
  posterSrc?: string;
  videoSrc?: string;
};

function GalleryMedia({
  slide,
  className,
  sizes,
  priority,
  playVideo,
  controls,
}: {
  slide: ResolvedSlide;
  className?: string;
  sizes?: string;
  priority?: boolean;
  playVideo?: boolean;
  controls?: boolean;
}) {
  if (slide.videoSrc && (playVideo || controls || !slide.posterSrc)) {
    return (
      <video
        src={slide.videoSrc}
        poster={slide.posterSrc}
        className={cn("absolute inset-0 h-full w-full", className ?? "object-cover")}
        muted={!controls}
        playsInline
        loop={Boolean(playVideo) && !controls}
        autoPlay={Boolean(playVideo)}
        controls={Boolean(controls)}
        preload={playVideo || controls ? "auto" : "metadata"}
        aria-label={slide.imageAlt || slide.title || "Gallery video"}
      />
    );
  }

  if (slide.posterSrc) {
    return (
      <CmsImage
        src={slide.posterSrc}
        alt={slide.imageAlt || slide.title || ""}
        fill
        className={cn("object-cover", className)}
        sizes={sizes}
        priority={priority}
      />
    );
  }

  return <div className="absolute inset-0 bg-charcoal" />;
}

function GalleryLightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: ResolvedSlide[];
  index: number;
  onClose: () => void;
  onIndex: (index: number) => void;
}) {
  const titleId = useId();
  const current = items[index]!;
  const count = items.length;

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onIndex((index - 1 + count) % count);
      if (event.key === "ArrowRight") onIndex((index + 1) % count);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [count, index, onClose, onIndex]);

  return (
    <div
      className="fixed inset-0 z-[120] flex flex-col bg-charcoal/95 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <div
        className="mx-auto flex h-full w-full max-w-6xl flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 text-white">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-gold">
              {current.category}
              {current.videoSrc ? " · Video" : ""}
            </p>
            <h2 id={titleId} className="mt-1 font-heading text-xl font-semibold sm:text-2xl">
              {current.title || "Gallery"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/40 px-3 py-1.5 text-sm font-semibold text-white hover:bg-white/10"
          >
            Close
          </button>
        </div>

        <div className="relative mt-4 min-h-0 flex-1 overflow-hidden rounded-2xl bg-black">
          <GalleryMedia
            key={current.id}
            slide={current}
            controls={Boolean(current.videoSrc)}
            className="object-contain"
            sizes="100vw"
            priority
          />
          {count > 1 ? (
            <>
              <button
                type="button"
                aria-label="Previous item"
                onClick={() => onIndex((index - 1 + count) % count)}
                className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-surface text-brand-navy shadow-md"
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Next item"
                onClick={() => onIndex((index + 1) % count)}
                className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-surface text-brand-navy shadow-md"
              >
                ›
              </button>
            </>
          ) : null}
          <p className="absolute bottom-3 right-3 rounded-md bg-charcoal/70 px-2 py-1 text-xs font-medium text-white">
            {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </p>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {items.map((slide, itemIndex) => (
            <button
              key={slide.id}
              type="button"
              aria-label={slide.title || `Item ${itemIndex + 1}`}
              onClick={() => onIndex(itemIndex)}
              className={cn(
                "relative h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 sm:h-16 sm:w-24",
                itemIndex === index
                  ? "border-brand-gold"
                  : "border-transparent opacity-70 hover:opacity-100",
              )}
            >
              <GalleryMedia slide={slide} sizes="96px" />
              {slide.videoSrc ? (
                <span className="absolute inset-0 flex items-center justify-center bg-charcoal/35 text-xs font-semibold text-white">
                  ▶
                </span>
              ) : null}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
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
      orderGallerySlides(
        slides.filter((slide) => Boolean(slide.image || slide.video)),
      ).map((slide) => ({
        ...slide,
        category: slideCategory(slide),
        posterSrc: resolveCmsAssetUrl(slide.image) ?? slide.image,
        videoSrc: resolveCmsAssetUrl(slide.video) ?? slide.video,
      })),
    [slides],
  );

  const [active, setActive] = useState(0);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (active >= items.length) setActive(0);
  }, [active, items.length]);

  if (!items.length) return null;

  const count = items.length;
  const current = items[Math.min(active, count - 1)]!;
  const prevIndex = (active - 1 + count) % count;
  const nextIndex = (active + 1) % count;
  const prev = items[prevIndex]!;
  const next = items[nextIndex]!;

  function go(delta: number) {
    setActive((value) => (value + delta + count) % count);
  }

  function openGallery(index = active) {
    setActive(index);
    setGalleryOpen(true);
  }

  return (
    <section className="relative overflow-hidden bg-warm-cream section-pad">
      <div className="content-shell">
        <div className="mx-auto max-w-2xl text-center">
          {heading ? (
            <h2 className="type-h2 text-brand-navy">{heading}</h2>
          ) : null}
          {heading ? (
            <div className="section-divider-duo section-divider-center mt-5" aria-hidden />
          ) : null}
          {paragraph ? (
            <p className="type-lead mx-auto mt-5 max-w-2xl text-muted-foreground">
              {paragraph}
            </p>
          ) : null}
        </div>

        <div className="relative mx-auto mt-10 max-w-6xl">
          <div className="relative flex h-[280px] items-center justify-center sm:h-[360px] lg:h-[440px]">
            {count > 1 ? (
              <button
                type="button"
                aria-label={`Show ${prev.title || "previous item"}`}
                onClick={() => go(-1)}
                className="absolute left-0 z-10 hidden h-[78%] w-[18%] overflow-hidden rounded-xl opacity-70 transition hover:opacity-95 sm:block"
              >
                <GalleryMedia
                  slide={prev}
                  className="brightness-50 saturate-50"
                  sizes="18vw"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/90 to-transparent px-3 pb-3 pt-10 text-left text-xs font-medium text-white/90">
                  {prev.category}: {prev.title}
                </span>
              </button>
            ) : null}

            <button
              type="button"
              onClick={() => openGallery(active)}
              aria-label={`Open gallery${current.title ? `: ${current.title}` : ""}`}
              className="relative z-20 h-full w-full max-w-3xl overflow-hidden rounded-xl border-2 border-brand-gold shadow-xl sm:w-[64%]"
            >
              <GalleryMedia
                slide={current}
                playVideo={Boolean(current.videoSrc) && !galleryOpen}
                sizes="(max-width: 768px) 100vw, 64vw"
                priority
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent"
                aria-hidden
              />
              <div className="absolute inset-x-0 bottom-0 z-10 p-4 text-left sm:p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-gold">
                  {current.category}
                  {current.videoSrc ? " · Video" : ""}
                </p>
                {current.title ? (
                  <h3 className="type-h3-card mt-1 text-white sm:text-2xl">
                    {current.title}
                  </h3>
                ) : null}
              </div>
              {current.videoSrc ? (
                <span className="absolute left-4 top-4 z-10 rounded-md bg-charcoal/60 px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
                  Video
                </span>
              ) : null}
              <p className="absolute bottom-4 right-4 z-10 rounded-md bg-charcoal/55 px-2 py-1 text-xs font-medium text-white/90 backdrop-blur-sm">
                {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </p>
            </button>

            {count > 1 ? (
              <button
                type="button"
                aria-label={`Show ${next.title || "next item"}`}
                onClick={() => go(1)}
                className="absolute right-0 z-10 hidden h-[78%] w-[18%] overflow-hidden rounded-xl opacity-70 transition hover:opacity-95 sm:block"
              >
                <GalleryMedia
                  slide={next}
                  className="brightness-50 saturate-50"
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
                  aria-label="Previous item"
                  onClick={() => go(-1)}
                  className="absolute left-2 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-surface text-brand-navy shadow-md sm:left-[19%]"
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Next item"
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
              {items.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Go to item ${index + 1}`}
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
            {items.map((slide, index) => (
              <button
                key={`thumb-${slide.id}`}
                type="button"
                aria-label={slide.title || `Item ${index + 1}`}
                onClick={() => setActive(index)}
                className={cn(
                  "relative h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 transition sm:h-16 sm:w-24",
                  index === active
                    ? "border-brand-gold"
                    : "border-transparent opacity-70 hover:opacity-100",
                )}
              >
                <GalleryMedia slide={slide} sizes="96px" />
                {slide.videoSrc ? (
                  <span className="absolute inset-0 flex items-center justify-center bg-charcoal/30 text-[10px] font-semibold text-white">
                    ▶
                  </span>
                ) : null}
              </button>
            ))}
          </div>

          <div className="mt-6 flex justify-center">
            <Button type="button" variant="outline" size="md" onClick={() => openGallery(active)}>
              View gallery
            </Button>
          </div>
        </div>
      </div>

      {galleryOpen && mounted
        ? createPortal(
            <GalleryLightbox
              items={items}
              index={Math.min(active, count - 1)}
              onClose={() => setGalleryOpen(false)}
              onIndex={setActive}
            />,
            document.body,
          )
        : null}
    </section>
  );
}
