"use client";

import {
  useCallback,
  useEffect,
  useId,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import { ExpertContactLinks } from "@/components/experts/ExpertContactLinks";
import { ExpertPhotoPlaceholder } from "@/components/experts/ExpertPhotoPlaceholder";
import { Button } from "@/components/ui/Button";
import {
  type ExpertMember,
  expertFromDraft,
  expertFromProfile,
} from "@/lib/expert-member";
import { cn } from "@/lib/utils";

export type { ExpertMember };
export { expertFromDraft, expertFromProfile };

function DetailList({
  label,
  items,
}: {
  label: string;
  items?: string[];
}) {
  if (!items?.length) return null;
  return (
    <div className="mt-5">
      <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-brand-orange">
        {label}
      </h3>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function ExpertDetailDialog({
  expert,
  onClose,
}: {
  expert: ExpertMember;
  onClose: () => void;
}) {
  const titleId = useId();

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-charcoal/55 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border-subtle bg-surface p-5 shadow-xl sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex flex-col items-center text-center">
          <ExpertPhotoPlaceholder
            name={expert.name}
            portrait={expert.portrait}
            photoSrc={expert.photoSrc}
            fit="cover"
            className="h-28 w-28 sm:h-32 sm:w-32"
          />
          <h2
            id={titleId}
            className="mt-4 font-heading text-xl font-bold text-brand-navy sm:text-2xl"
          >
            {expert.name}
          </h2>
          <p className="mt-1 text-sm font-medium text-brand-gold-ink">
            {expert.title}
          </p>
          <ExpertContactLinks
            expert={expert}
            className="mt-4"
          />
        </div>

        {expert.summary ? (
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap">
            {expert.summary}
          </p>
        ) : null}

        {expert.specialistAreas && expert.specialistAreas.length > 0 ? (
          <div className="mt-5">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-brand-orange">
              Specialist areas
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {expert.specialistAreas.map((area) => (
                <li
                  key={area}
                  className="rounded-full border border-brand-navy/15 bg-warm-cream/80 px-3 py-1 text-xs font-medium text-brand-navy"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <DetailList label="Relevant experience" items={expert.experience} />
        <DetailList label="Qualifications" items={expert.qualifications} />
        <DetailList label="Professional credentials" items={expert.memberships} />

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Button href="/get-started" variant="accent" size="md">
            Request a consultation
          </Button>
          <Button type="button" variant="outline" size="md" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}

function ExpertMemberCard({
  expert,
  photoClassName,
  className,
  showSummaryPreview = false,
  onOpen,
}: {
  expert: ExpertMember;
  photoClassName?: string;
  className?: string;
  showSummaryPreview?: boolean;
  onOpen: (expert: ExpertMember) => void;
}) {
  function open() {
    onOpen(expert);
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  }

  function stopCardOpen(event: MouseEvent) {
    event.stopPropagation();
  }

  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`View details for ${expert.name}`}
      onClick={open}
      onKeyDown={onKeyDown}
      className={cn(
        "group flex h-full cursor-pointer flex-col items-center rounded-2xl px-5 py-5 text-center transition-[transform,box-shadow,border-color] duration-200",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy",
        "hover:-translate-y-0.5 hover:shadow-lg",
        className,
      )}
    >
      <div className="relative">
        <ExpertPhotoPlaceholder
          name={expert.name}
          portrait={expert.portrait}
          photoSrc={expert.photoSrc}
          fit="cover"
          className={photoClassName ?? "h-24 w-24 sm:h-28 sm:w-28"}
        />
        <div
          className="pointer-events-none absolute inset-0 flex items-end justify-center rounded-full bg-gradient-to-t from-charcoal/65 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          aria-hidden
        >
          <span className="mb-2 rounded-full bg-warm-white/95 px-2.5 py-0.5 text-[10px] font-semibold text-brand-navy shadow-sm">
            View details
          </span>
        </div>
      </div>
      <h3 className="type-h3-card mt-3 text-brand-navy">{expert.name}</h3>
      <p className="mt-1 text-sm font-medium text-brand-gold-ink">{expert.title}</p>
      {showSummaryPreview && expert.summary ? (
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {expert.summary}
        </p>
      ) : null}
      <div onClick={stopCardOpen} onKeyDown={(event) => event.stopPropagation()}>
        <ExpertContactLinks expert={expert} className="mt-3" />
      </div>
    </article>
  );
}

export function ExpertMemberGrid({
  experts,
  className,
  cardClassName,
  photoClassName,
  showSummaryPreview = false,
  empty,
}: {
  experts: ExpertMember[];
  className?: string;
  cardClassName?: string;
  photoClassName?: string;
  showSummaryPreview?: boolean;
  empty?: ReactNode;
}) {
  const [selected, setSelected] = useState<ExpertMember | null>(null);
  const openExpert = useCallback((expert: ExpertMember) => {
    setSelected(expert);
  }, []);
  const closeExpert = useCallback(() => {
    setSelected(null);
  }, []);

  if (experts.length === 0) {
    return empty ? <>{empty}</> : null;
  }

  return (
    <>
      <div className={className}>
        {experts.map((expert) => (
          <ExpertMemberCard
            key={expert.slug}
            expert={expert}
            photoClassName={photoClassName}
            className={cardClassName}
            showSummaryPreview={showSummaryPreview}
            onOpen={openExpert}
          />
        ))}
      </div>
      {selected ? (
        <ExpertDetailDialog expert={selected} onClose={closeExpert} />
      ) : null}
    </>
  );
}
