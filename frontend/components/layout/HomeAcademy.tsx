import Image from "next/image";
import { AcademyCourseGrid } from "@/components/academy/AcademyCourseGrid";
import { SectionIntro } from "@/components/layout/SectionIntro";
import { Button } from "@/components/ui/Button";

export const ACADEMY_MURAL_SRC = "/Leafc_academy_section_img.png";

export const DEFAULT_ACADEMY_HEADING = "LEAF-C Academy";
export const DEFAULT_ACADEMY_PARAGRAPH =
  "Structured programmes for professionals and institutions, investigations, integrity, and financial crime, with case work and a LEAF-C certificate.";

const ACADEMY_VALUES = [
  "Knowledge",
  "Integrity",
  "Safer societies",
] as const;

export function HomeAcademy({
  heading = DEFAULT_ACADEMY_HEADING,
  paragraph = DEFAULT_ACADEMY_PARAGRAPH,
  buttonLabel = "View upcoming programmes",
  buttonHref = "/training",
}: {
  heading?: string;
  paragraph?: string;
  buttonLabel?: string;
  buttonHref?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-charcoal text-white section-pad">
      <Image
        src={ACADEMY_MURAL_SRC}
        alt=""
        fill
        className="object-cover object-center"
        sizes="100vw"
        priority={false}
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-charcoal/55 via-charcoal/45 to-charcoal/65"
        aria-hidden
      />
      <div
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-navy via-brand-orange to-brand-gold"
        aria-hidden
      />
      <div className="content-shell relative">
        <SectionIntro eyebrow="LEAF-C Academy" heading={heading} tone="light">
          {paragraph ? <p>{paragraph}</p> : null}
        </SectionIntro>
        <p className="type-eyebrow mt-5 text-center text-brand-gold">
          {ACADEMY_VALUES.join(" · ")}
        </p>
        <div className="section-intro-gap">
          <AcademyCourseGrid />
        </div>
        {buttonLabel && buttonHref ? (
          <div className="mt-10 flex justify-center">
            <Button href={buttonHref} variant="accent" size="md">
              {buttonLabel}
            </Button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
