"use client";

import { CmsImage } from "@/components/cms/CmsImage";
import { useCmsResource } from "@/components/cms/useCmsResource";
import { Button } from "@/components/ui/Button";
import {
  FALLBACK_ACADEMY_COURSES,
  type AcademyCourse,
} from "@/lib/academy";
import { resolveCmsAssetUrl } from "@/lib/cms/api";
import { fetchPublishedAcademyCourses } from "@/lib/content";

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

export function AcademyCourseGrid({
  variant = "home",
}: {
  variant?: "home" | "training";
}) {
  const { data, status } = useCmsResource<AcademyCourse[]>(
    "academy-courses",
    fetchPublishedAcademyCourses,
  );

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

  if (variant === "training") {
    return (
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {courses.map((course) => (
          <article
            key={course.code}
            className="flex h-full flex-col overflow-hidden rounded-lg border border-border-subtle bg-surface"
          >
            <CourseCover course={course} />
            <div className="flex flex-1 flex-col p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[11px] font-semibold tracking-wide text-brand-gold-ink">
                  {course.code}
                </p>
                <span className="rounded-full bg-brand-navy/8 px-2 py-0.5 font-heading text-[10px] font-semibold uppercase tracking-wide text-brand-navy">
                  {course.level}
                </span>
              </div>
              <h3 className="mt-1.5 font-heading text-base font-semibold leading-snug text-brand-navy">
                {course.title}
              </h3>
              {course.description?.trim() ? (
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {course.description.trim()}
                </p>
              ) : null}
              <div className="mt-auto pt-2.5">
                <CourseMeta
                  dates={course.dates}
                  duration={course.duration}
                  format={course.format}
                  comingSoon={course.comingSoon === true}
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((course) => (
        <article
          key={course.code}
          className="flex h-full flex-col overflow-hidden rounded-lg border border-white/15 bg-warm-white text-brand-navy shadow-md"
        >
          <CourseCover course={course} />
          <div className="flex flex-1 flex-col p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[11px] font-semibold tracking-wide text-brand-gold-ink">
                {course.code}
              </p>
              <span className="rounded-full bg-brand-navy/8 px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-wide text-brand-navy">
                {course.level}
              </span>
            </div>

            <h3 className="mt-1.5 font-heading text-base font-semibold leading-snug text-brand-navy">
              {course.title}
            </h3>

            {course.description?.trim() ? (
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-brand-navy/65">
                {course.description.trim()}
              </p>
            ) : null}

            <div className="mt-auto flex flex-col gap-2.5 pt-2.5">
              <CourseMeta
                dates={course.dates}
                duration={course.duration}
                format={course.format}
                comingSoon={course.comingSoon === true}
              />
              <Button href="/get-started" variant="outline" size="sm" className="w-full">
                Register interest
              </Button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
