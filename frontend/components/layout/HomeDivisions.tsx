import { DivisionPracticePanel } from "@/components/layout/DivisionPracticePanel";
import { SectionIntro } from "@/components/layout/SectionIntro";
import { publicDivisionLabel } from "@/lib/nav";

export const DEFAULT_HOME_DIVISIONS = [
  {
    href: "/consultancy",
    title: "Consultancy",
    body: "Advisory, compliance frameworks, risk assessment, and governance support.",
    image: "/services-consulting.png",
    imageAlt: "Professional consultants in a partnership meeting",
  },
  {
    href: "/operations",
    title: "Operations",
    body: "Investigations, intelligence, digital forensics, and verification.",
    image: "/services-investigation.jpeg",
    imageAlt: "Investigator reviewing evidence and intelligence in an operations center",
  },
  {
    href: "/training",
    title: "LEAF-C Academy",
    body: "Structured programmes with case work and a LEAF-C certificate.",
    image: "/services-training.png",
    imageAlt: "Professional training session with instructors and participants",
  },
  {
    href: "/polygraph",
    title: "Polygraph & Integrity",
    body: "Certified examiners, documented protocol, and confidential reporting.",
    image: "/polygraph-lie-detector.jpeg",
    imageAlt: "Certified polygraph lie detector examination equipment",
  },
] as const;

export const DEFAULT_DIVISIONS_INTRO =
  "Four practices. Engagements are led by the unit that fits the matter.";

type DivisionCard = {
  href?: string;
  title?: string;
  body?: string;
  image?: string;
  imageAlt?: string;
};

function resolveDivisions(cards?: DivisionCard[]) {
  if (!cards?.length) return [...DEFAULT_HOME_DIVISIONS];

  const byHref = new Map(
    cards
      .filter((card) => card.href)
      .map((card) => [card.href as string, card]),
  );

  const ordered = DEFAULT_HOME_DIVISIONS.map((fallback) => {
    const cms = byHref.get(fallback.href);
    return {
      href: fallback.href,
      title: publicDivisionLabel(
        fallback.href,
        cms?.title?.trim() || fallback.title,
      ),
      body: cms?.body?.trim() || fallback.body,
      image: cms?.image || fallback.image,
      imageAlt: cms?.imageAlt || fallback.imageAlt,
    };
  });

  const known = new Set<string>(
    DEFAULT_HOME_DIVISIONS.map((item) => item.href),
  );
  const extras = cards
    .filter((card) => card.href && !known.has(card.href) && card.title)
    .map((card) => ({
      href: card.href as string,
      title: card.title as string,
      body: card.body?.trim() || "",
      image: card.image,
      imageAlt: card.imageAlt,
    }));

  return [...ordered, ...extras];
}

export function HomeDivisions({
  heading = "Our Divisions",
  paragraph = DEFAULT_DIVISIONS_INTRO,
  cards,
}: {
  heading?: string;
  paragraph?: string;
  cards?: DivisionCard[];
}) {
  const divisions = resolveDivisions(cards);

  return (
    <section className="bg-warm-cream section-pad">
      <div className="content-shell">
        <SectionIntro eyebrow="Practices" heading={heading}>
          {paragraph ? <p>{paragraph}</p> : null}
        </SectionIntro>
        <div className="section-intro-gap grid gap-[var(--gap-cards)] md:grid-cols-2">
          {divisions.map((division) => (
            <DivisionPracticePanel
              key={division.href}
              href={division.href}
              title={division.title}
              body={division.body}
              image={division.image}
              imageAlt={division.imageAlt}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
