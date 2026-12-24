"use client";

import { useRef, useState } from "react";
import { CmsImage } from "@/components/cms/CmsImage";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { resolveCmsAssetUrl } from "@/lib/cms/api";
import {
  galleryOpenerId,
  markGalleryFeatured,
} from "@/lib/cms/gallery-order";
import {
  captureVideoPoster,
  cropGalleryImageFile,
  GALLERY_MEDIA_ACCEPT,
  GALLERY_VIDEO_MAX_BYTES,
  GALLERY_VIDEO_MAX_SECONDS,
  isGalleryImageFile,
  isGalleryVideoFile,
  readLocalVideoDuration,
} from "@/lib/cms/gallery-media";
import type { PhotoCard, Section } from "@/lib/cms/types";
import { cn } from "@/lib/utils";

function newId() {
  return crypto.randomUUID();
}

type UploadHandler = (file: File, onUrl: (url: string) => void) => Promise<void>;

export function CardGridEditor({
  section,
  onChange,
  onUpload,
}: {
  section: Extract<Section, { type: "cardGrid" }>;
  onChange: (section: Section) => void;
  onUpload: UploadHandler;
}) {
  return (
    <div className="space-y-4">
      <p className="text-sm font-medium text-brand-navy">
        Service cards, edit title, bullets, image, and link
      </p>
      {section.cards.map((card, index) => {
        const thumb = resolveCmsAssetUrl(card.image);
        return (
          <div
            key={card.id}
            className="space-y-3 rounded-lg border border-border-subtle p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="font-heading text-sm font-semibold text-brand-navy">
                Card {index + 1}
              </p>
              <div className="flex gap-1">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={index === 0}
                  onClick={() => {
                    if (index === 0) return;
                    const cards = [...section.cards];
                    const [item] = cards.splice(index, 1);
                    cards.splice(index - 1, 0, item);
                    onChange({ ...section, cards });
                  }}
                >
                  ↑
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={index >= section.cards.length - 1}
                  onClick={() => {
                    if (index >= section.cards.length - 1) return;
                    const cards = [...section.cards];
                    const [item] = cards.splice(index, 1);
                    cards.splice(index + 1, 0, item);
                    onChange({ ...section, cards });
                  }}
                >
                  ↓
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    onChange({
                      ...section,
                      cards: section.cards.filter((_, i) => i !== index),
                    })
                  }
                >
                  Remove
                </Button>
              </div>
            </div>
            <Input
              label="Title"
              value={card.title}
              onChange={(event) => {
                const cards = section.cards.map((item, i) =>
                  i === index ? { ...item, title: event.target.value } : item,
                );
                onChange({ ...section, cards });
              }}
            />
            <Textarea
              label="Short body (optional)"
              value={card.body ?? ""}
              onChange={(event) => {
                const cards = section.cards.map((item, i) =>
                  i === index ? { ...item, body: event.target.value } : item,
                );
                onChange({ ...section, cards });
              }}
            />
            <Textarea
              label="Service bullets (one per line)"
              value={(card.items ?? []).join("\n")}
              onChange={(event) => {
                const items = event.target.value
                  .split("\n")
                  .map((line) => line.trim())
                  .filter(Boolean);
                const cards = section.cards.map((item, i) =>
                  i === index ? { ...item, items } : item,
                );
                onChange({ ...section, cards });
              }}
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <Input
                label="Link href"
                value={card.href ?? ""}
                onChange={(event) => {
                  const cards = section.cards.map((item, i) =>
                    i === index ? { ...item, href: event.target.value } : item,
                  );
                  onChange({ ...section, cards });
                }}
              />
              <Select
                label="Accent"
                value={card.accent ?? "navy"}
                onChange={(event) => {
                  const cards = section.cards.map((item, i) =>
                    i === index ? { ...item, accent: event.target.value } : item,
                  );
                  onChange({ ...section, cards });
                }}
                options={[
                  { value: "navy", label: "Navy" },
                  { value: "orange", label: "Orange" },
                  { value: "bronze", label: "Bronze" },
                ]}
              />
            </div>
            <Input
              label="Image alt text"
              value={card.imageAlt ?? ""}
              onChange={(event) => {
                const cards = section.cards.map((item, i) =>
                  i === index ? { ...item, imageAlt: event.target.value } : item,
                );
                onChange({ ...section, cards });
              }}
            />
            {thumb ? (
              <div className="relative h-28 w-44 overflow-hidden rounded-lg border">
                <CmsImage src={thumb} alt="" fill className="object-cover" />
              </div>
            ) : null}
            <div>
              <p className="mb-1 text-sm font-medium">Card image</p>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (!file) return;
                  void onUpload(file, (url) => {
                    const cards = section.cards.map((item, i) =>
                      i === index ? { ...item, image: url } : item,
                    );
                    onChange({ ...section, cards });
                  });
                }}
              />
            </div>
          </div>
        );
      })}
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() =>
          onChange({
            ...section,
            cards: [
              ...section.cards,
              {
                id: newId(),
                title: "New service",
                body: "",
                items: ["New capability"],
                href: "/get-started",
                accent: "navy",
              },
            ],
          })
        }
      >
        Add card
      </Button>
    </div>
  );
}

function PhotoCardMediaField({
  card,
  onChange,
  onUpload,
}: {
  card: PhotoCard;
  onChange: (card: PhotoCard) => void;
  onUpload: UploadHandler;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const poster = resolveCmsAssetUrl(card.image);
  const videoSrc = resolveCmsAssetUrl(card.video);
  const hasMedia = Boolean(poster || videoSrc);

  async function applyFile(file: File | undefined) {
    if (!file) return;
    setError(null);

    if (isGalleryVideoFile(file)) {
      if (file.size > GALLERY_VIDEO_MAX_BYTES) {
        setError("Videos must be 80MB or smaller.");
        return;
      }
      setBusy(true);
      try {
        const duration = await readLocalVideoDuration(file);
        if (duration > GALLERY_VIDEO_MAX_SECONDS + 0.5) {
          setError("Videos must be 3 minutes or shorter.");
          return;
        }
        const posterFile = await captureVideoPoster(file);
        let nextImage = card.image;
        if (posterFile) {
          await onUpload(posterFile, (url) => {
            nextImage = url;
          });
        }
        await onUpload(file, (url) => {
          onChange({ ...card, video: url, image: nextImage });
        });
      } catch (caught) {
        setError(
          caught instanceof Error ? caught.message : "Unable to add that video.",
        );
      } finally {
        setBusy(false);
      }
      return;
    }

    if (!isGalleryImageFile(file)) {
      setError("Use a JPEG, PNG, WebP image, or an MP4/WebM video.");
      return;
    }

    setBusy(true);
    try {
      const cropped = await cropGalleryImageFile(file);
      await onUpload(cropped, (url) => {
        onChange({ ...card, image: url, video: undefined });
      });
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Unable to add that image.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">Photo or video</p>
      <p className="text-xs text-muted-foreground">
        Photos are cropped to 16:9 for the homepage carousel. Videos must be 3
        minutes or shorter. MP4 or WebM, up to 80MB.
      </p>
      <input
        ref={inputRef}
        type="file"
        accept={GALLERY_MEDIA_ACCEPT}
        className="sr-only"
        onChange={(event) => {
          void applyFile(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
      {hasMedia ? (
        <div className="flex flex-wrap items-start gap-3">
          <div className="relative aspect-video w-44 overflow-hidden rounded-lg border border-border-subtle bg-charcoal">
            {videoSrc ? (
              <video
                src={videoSrc}
                poster={poster}
                className="h-full w-full object-cover"
                muted
                playsInline
                preload="metadata"
              />
            ) : poster ? (
              <CmsImage src={poster} alt="" fill className="object-cover" />
            ) : null}
            {videoSrc ? (
              <span className="absolute left-2 top-2 rounded bg-charcoal/70 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                Video
              </span>
            ) : null}
          </div>
          <div className="flex flex-col gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={busy}
              onClick={() => inputRef.current?.click()}
            >
              Replace
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={busy}
              onClick={() =>
                onChange({ ...card, image: undefined, video: undefined })
              }
            >
              Remove media
            </Button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
          onDragEnter={(event) => {
            event.preventDefault();
            event.stopPropagation();
            setDragOver(true);
          }}
          onDragOver={(event) => {
            event.preventDefault();
            event.stopPropagation();
            setDragOver(true);
          }}
          onDragLeave={(event) => {
            event.preventDefault();
            event.stopPropagation();
            setDragOver(false);
          }}
          onDrop={(event) => {
            event.preventDefault();
            event.stopPropagation();
            setDragOver(false);
            void applyFile(event.dataTransfer.files?.[0]);
          }}
          className={cn(
            "flex h-28 w-full max-w-sm flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed px-4 text-center transition-colors",
            dragOver
              ? "border-brand-orange bg-brand-orange/10 text-brand-navy"
              : "border-border-subtle bg-surface text-muted-foreground hover:border-brand-navy/40 hover:bg-warm-white",
            busy && "pointer-events-none opacity-60",
          )}
        >
          <span className="text-sm font-medium text-charcoal">
            {busy ? "Uploading…" : "Drop photo or video here"}
          </span>
          <span className="text-xs">
            or click to browse · images or videos up to 3 min
          </span>
        </button>
      )}
      {error ? (
        <p className="text-sm text-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function PhotoCardsEditor({
  section,
  onChange,
  onUpload,
}: {
  section: Extract<Section, { type: "photoCards" }>;
  onChange: (section: Section) => void;
  onUpload: UploadHandler;
}) {
  const openerId = galleryOpenerId(
    section.cards.filter((card) => Boolean(card.image || card.video)),
  );

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm font-medium text-brand-navy">Gallery cards</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Show first chooses which photo or video opens the homepage carousel.
        </p>
      </div>
      {section.cards.map((card, index) => {
        const isOpener = card.id === openerId;
        const hasMedia = Boolean(card.image || card.video);
        return (
          <div
            key={card.id}
            className="space-y-3 rounded-lg border border-border-subtle p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-medium text-brand-navy">
                Card {index + 1}
                {isOpener ? (
                  <span className="ml-2 rounded-full bg-brand-gold/20 px-2 py-0.5 text-xs font-semibold text-brand-navy">
                    First
                  </span>
                ) : null}
              </p>
              {isOpener ? null : (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!hasMedia}
                  onClick={() =>
                    onChange({
                      ...section,
                      cards: markGalleryFeatured(section.cards, card.id),
                    })
                  }
                >
                  Show first
                </Button>
              )}
            </div>
            <Input
              label="Title"
              value={card.title}
              onChange={(event) => {
                const cards = section.cards.map((item, i) =>
                  i === index ? { ...item, title: event.target.value } : item,
                );
                onChange({ ...section, cards });
              }}
            />
            <Input
              label="Subtitle"
              value={card.subtitle ?? ""}
              onChange={(event) => {
                const cards = section.cards.map((item, i) =>
                  i === index ? { ...item, subtitle: event.target.value } : item,
                );
                onChange({ ...section, cards });
              }}
            />
            <PhotoCardMediaField
              card={card}
              onUpload={onUpload}
              onChange={(next) => {
                const cards = section.cards.map((item, i) =>
                  i === index ? next : item,
                );
                onChange({ ...section, cards });
              }}
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                onChange({
                  ...section,
                  cards: section.cards.filter((_, i) => i !== index),
                })
              }
            >
              Remove
            </Button>
          </div>
        );
      })}
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() =>
          onChange({
            ...section,
            cards: [
              ...section.cards,
              { id: newId(), title: "New card", subtitle: "" },
            ],
          })
        }
      >
        Add card
      </Button>
    </div>
  );
}
