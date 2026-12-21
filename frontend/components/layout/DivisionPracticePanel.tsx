import Image from "next/image";
import Link from "next/link";

export function DivisionPracticePanel({
  href,
  title,
  body,
  image,
  imageAlt,
}: {
  href: string;
  title: string;
  body: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <Link
      href={href}
      className="group relative block min-h-[22rem] overflow-hidden rounded-2xl bg-charcoal sm:min-h-[26rem]"
    >
      {image ? (
        <Image
          src={image}
          alt={imageAlt || ""}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      ) : null}
      <div
        className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/10"
        aria-hidden
      />
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
        <h3 className="type-h3 text-white">{title}</h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
          {body}
        </p>
        <span className="type-eyebrow mt-5 inline-flex items-center gap-2 text-brand-gold transition-transform duration-300 group-hover:translate-x-1">
          Explore
          <span aria-hidden>→</span>
        </span>
      </div>
    </Link>
  );
}
