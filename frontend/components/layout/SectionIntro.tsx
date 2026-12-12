import { cn } from "@/lib/utils";

export function SectionIntro({
  eyebrow,
  heading,
  children,
  tone = "navy",
  align = "center",
  className,
}: {
  eyebrow?: string;
  heading?: string;
  children?: React.ReactNode;
  tone?: "navy" | "light";
  align?: "center" | "left";
  className?: string;
}) {
  if (!eyebrow && !heading && !children) return null;

  const centered = align === "center";

  return (
    <div
      className={cn(
        centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl text-left",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "type-eyebrow",
            tone === "light" ? "text-brand-gold" : "text-brand-gold-ink",
            centered && "justify-center",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      {heading ? (
        <h2
          className={cn(
            "type-h2",
            eyebrow ? "mt-4" : null,
            tone === "light" ? "text-white" : "text-brand-navy",
          )}
        >
          {heading}
        </h2>
      ) : null}
      {heading && !eyebrow ? (
        <div
          className={cn(
            "section-divider-duo mt-5",
            centered && "section-divider-center",
          )}
          aria-hidden
        />
      ) : null}
      {children ? (
        <div
          className={cn(
            "type-body mt-5",
            centered ? "mx-auto max-w-2xl" : "measure",
            tone === "light" ? "text-white/80" : "text-muted-foreground",
          )}
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}
