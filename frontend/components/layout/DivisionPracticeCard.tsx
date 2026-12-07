import Image from "next/image";
import Link from "next/link";

export function DivisionPracticeCard({
  href,
  title,
  image,
  imageAlt,
  items,
}: {
  href?: string;
  title: string;
  image?: string;
  imageAlt?: string;
  items?: string[];
}) {
  const body = (
    <>
      <div className="relative aspect-[5/3] overflow-hidden bg-charcoal">
        {image ? (
          <Image
            src={image}
            alt={imageAlt || ""}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : null}
      </div>
      <div className="flex flex-1 flex-col px-5 py-5 sm:px-6">
        <h3 className="font-heading text-xl font-semibold leading-7 tracking-tight text-brand-navy sm:text-[1.35rem] sm:leading-8">
          {title}
        </h3>
        {items?.length ? (
          <ul className="mt-4 space-y-2.5">
            {items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-5 text-charcoal"
              >
                <span
                  className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-navy text-[8px] font-bold text-white"
                  aria-hidden
                >
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}
        {href ? (
          <span className="mt-auto pt-5 text-sm font-medium text-brand-gold-ink">
            View this division
          </span>
        ) : null}
      </div>
    </>
  );

  const className =
    "group flex h-full flex-col overflow-hidden rounded-lg bg-surface shadow-card ring-1 ring-black/[0.06] transition-shadow duration-300 hover:shadow-lg sm:rounded-xl";

  if (href) {
    return (
      <Link href={href} className={className}>
        {body}
      </Link>
    );
  }

  return <article className={className}>{body}</article>;
}
