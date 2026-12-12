"use client";

import {
  useCallback,
  useEffect,
  useId,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { CmsImage } from "@/components/cms/CmsImage";
import { useCmsResource } from "@/components/cms/useCmsResource";
import { Button } from "@/components/ui/Button";
import {
  FALLBACK_ACADEMY_COURSES,
  type AcademyCourse,
} from "@/lib/academy";
import { resolveCmsAssetUrl } from "@/lib/cms/api";
import { fetchPublishedAcademyCourses } from "@/lib/content";
import { cn } from "@/lib/utils";

export const ACADEMY_COURSE_IMAGE_FALLBACK = "/leafc-logo-mark.svg";

function CourseMeta({
  dates,
  duration,
  format,
  comingSoon = false,
}: {
  dates: string;
  duration: string;
  format: string;
  comingSoon?: boolean;
}) {
  const datesLabel = comingSoon
    ? dates.trim() || "Coming soon"
    : dates;
  const showDuration = Boolean(duration.trim());
  const showFormat = Boolean(format.trim());

  return (
    <dl className="grid gap-2 border-t border-brand-navy/10 pt-2.5">
      <div>
        <dt className="font-heading text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-navy/55">
          Dates
        </dt>
        <dd className="mt-0.5 text-xs font-medium leading-snug text-brand-navy">
          {datesLabel}
        </dd>
      </div>
      {showDuration || showFormat ? (
        <div className="grid grid-cols-2 gap-2">
          {showDuration ? (
            <div>
              <dt className="font-heading text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-navy/55">
                Duration
              </dt>
              <dd className="mt-0.5 text-xs font-medium leading-snug text-brand-navy">
                {duration}
              </dd>
            </div>
          ) : null}
          {showFormat ? (
            <div>
              <dt className="font-heading text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-navy/55">
                Format
              </dt>
              <dd className="mt-0.5 text-xs font-medium leading-snug text-brand-navy">
                {format}
              </dd>
            </div>
          ) : null}
        </div>
      ) : null}
    </dl>
  );
}

const HOME_COURSE_LIMIT = 6;

function limitCoursesForVariant(
  courses: AcademyCourse[],
  variant: "home" | "training",
): AcademyCourse[] {
  if (variant !== "home") return courses;
  return courses.slice(-HOME_COURSE_LIMIT);
}

function courseImageSrc(course: AcademyCourse) {
  return (
    resolveCmsAssetUrl(course.imageUrl) ?? ACADEMY_COURSE_IMAGE_FALLBACK
  );
}

function CourseCover({ course }: { course: AcademyCourse }) {
  const src = courseImageSrc(course);
  const isFallback = src === ACADEMY_COURSE_IMAGE_FALLBACK;

  return (
    <div
      className={
        isFallback
          ? "relative flex aspect-[5/2] items-center justify-center overflow-hidden bg-brand-navy/5"
          : "relative aspect-[5/2] overflow-hidden bg-charcoal"
      }
    >
      <CmsImage
        src={src}
        alt=""
        fill
        className={isFallback ? "object-contain p-3" : "object-cover"}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
      />
    </div>
  );
}

function CourseDetailDialog({
  course,
  onClose,
}: {
  course: AcademyCourse;
  onClose: () => void;
}) {
  const titleId = useId();
  const description = course.description?.trim();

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
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border-subtle bg-surface shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <CourseCover course={course} />
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[11px] font-semibold tracking-wide text-brand-gold-ink">
              {course.code}
            </p>
            <span className="rounded-full bg-brand-navy/8 px-2 py-0.5 font-heading text-[10px] font-semibold uppercase tracking-wide text-brand-navy">
              {course.level}
            </span>
          </div>
          <h2
            id={titleId}
            className="mt-2 font-heading text-xl font-semibold leading-snug text-brand-navy sm:text-2xl"
          >
            {course.title}
          </h2>
          {description ? (
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap">
              {description}
            </p>
          ) : (
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Full programme details are confirmed on registration. Register
              interest to receive the outline, dates, and next steps.
            </p>
          )}
          <div className="mt-5">
            <CourseMeta
              dates={course.dates}
              duration={course.duration}
              format={course.format}
              comingSoon={course.comingSoon === true}
            />
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Button href="/get-started" variant="accent" size="md">
              Register interest
            </Button>
            <Button type="button" variant="outline" size="md" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CourseCard({
  course,
  variant,
  onOpen,
}: {
  course: AcademyCourse;
  variant: "home" | "training";
  onOpen: (course: AcademyCourse) => void;
}) {
  const description = course.description?.trim();
  const home = variant === "home";

  function open() {
    onOpen(course);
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
      aria-label={`View details for ${course.title}`}
      onClick={open}
      onKeyDown={onKeyDown}
      className={cn(
        "group flex h-full cursor-pointer flex-col overflow-hidden rounded-lg border text-left transition-[transform,box-shadow,border-color] duration-200",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy",
        "hover:-translate-y-0.5 hover:shadow-lg",
        home
          ? "border-white/15 bg-warm-white text-brand-navy shadow-md hover:border-brand-gold/50"
          : "border-border-subtle bg-surface hover:border-brand-navy/25",
      )}
    >
      <div className="relative">
        <CourseCover course={course} />
        <div
          className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          aria-hidden
        >
          <span className="mb-2 rounded-full bg-warm-white/95 px-3 py-1 text-[11px] font-semibold text-brand-navy shadow-sm">
            View details
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-3">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[11px] font-semibold tracking-wide text-brand-gold-ink">
            {course.code}
          </p>
          <span
            className={cn(
              "rounded-full bg-brand-navy/8 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand-navy",
              home ? "font-sans" : "font-heading",
            )}
          >
            {course.level}
          </span>
        </div>
        <h3 className="mt-1.5 font-heading text-base font-semibold leading-snug text-brand-navy">
          {course.title}
        </h3>
        {description ? (
          <p
            className={cn(
              "mt-1 line-clamp-2 text-xs leading-relaxed",
              home ? "text-brand-navy/65" : "text-muted-foreground",
            )}
          >
            {description}
          </p>
        ) : null}
        <div className="mt-auto flex flex-col gap-2.5 pt-2.5">
          <CourseMeta
            dates={course.dates}
            duration={course.duration}
            format={course.format}
            comingSoon={course.comingSoon === true}
          />
          {home ? (
            <Button
              href="/get-started"
              variant="outline"
              size="sm"
              className="w-full"
              onClick={stopCardOpen}
            >
              Register interest
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function AcademyCourseGrid({
  variant = "home",
}: {
  variant?: "home" | "training";
}) {
  const { data, status } = useCmsResource<AcademyCourse[]>(
    "academy-courses",
    fetchPublishedAcademyCourses,
  );
  const [selected, setSelected] = useState<AcademyCourse | null>(null);
  const openCourse = useCallback((course: AcademyCourse) => {
    setSelected(course);
  }, []);
  const closeCourse = useCallback(() => {
    setSelected(null);
  }, []);

  // Hold (no built-in courses) until published courses arrive or the API is slow.
  if (status === "loading") {
    return (
      <div
        className={variant === "training" ? "mt-8 min-h-[240px]" : "min-h-[280px]"}
        role="status"
        aria-busy="true"
        aria-label="Loading courses"
      />
    );
  }

  const source = data && data.length > 0 ? data : FALLBACK_ACADEMY_COURSES;
  const courses = limitCoursesForVariant(source, variant);

  return (
    <>
      <div
        className={
          variant === "training"
            ? "mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            : "mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3"
        }
      >
        {courses.map((course) => (
          <CourseCard
            key={course.code}
            course={course}
            variant={variant}
            onOpen={openCourse}
          />
        ))}
      </div>
      {selected ? (
        <CourseDetailDialog course={selected} onClose={closeCourse} />
      ) : null}
    </>
  );
}
