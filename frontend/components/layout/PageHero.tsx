import Image from "next/image";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";

type PageHeroProps = {
  badge?: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt?: string;
  imageClassName?: string;
  actions?: ReactNode;
  children?: ReactNode;
  priority?: boolean;
};

export function PageHero({
  badge,
  title,
  description,
  imageSrc,
  imageAlt = "",
  imageClassName = "object-cover object-center",
  actions,
  children,
  priority = true,
}: PageHeroProps) {
  return (
    <section className="relative min-h-[442px] overflow-hidden bg-charcoal sm:min-h-[493px]">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority={priority}
        className={imageClassName}
        sizes="100vw"
      />
      <div className="content-shell relative pt-[5.1rem] pb-[4.25rem] sm:pt-[6.8rem] sm:pb-[5.1rem]">
        <div className="max-w-2xl animate-fade-in-up rounded-2xl bg-charcoal/55 p-5 shadow-lg backdrop-blur-sm sm:p-7 lg:max-w-xl">
          {badge ? (
            <Badge variant="accent" className="mb-5">
              {badge}
            </Badge>
          ) : null}
          <h1 className="hero-heading type-h2">{title}</h1>
          <p className="type-lead measure mt-5 text-white/80">{description}</p>
          {actions ? (
            <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>
          ) : null}
          {children}
        </div>
      </div>
    </section>
  );
}
