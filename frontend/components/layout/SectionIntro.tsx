import { cn } from "@/lib/utils";

export function SectionIntro({
  heading,
  children,
  tone = "navy",
  className,
}: {
  heading?: string;
  children?: React.ReactNode;
  tone?: "navy" | "light";
  className?: string;
}) {
  if (!heading && !children) return null;

  return (
    <div className={cn("mx-auto max-w-3xl text-center", className)}>
      {heading ? (
        <h2
          className={cn(
            "font-heading text-3xl font-bold leading-9 tracking-tight sm:text-[2.5rem] sm:leading-[3rem]",
            tone === "light" ? "text-white" : "text-brand-navy",
          )}
        >
          {heading}
        </h2>
      ) : null}
      {heading ? (
        <div className="section-divider-duo section-divider-center mt-4" aria-hidden />
      ) : null}
      {children ? (
        <div
          className={cn(
            "mx-auto mt-4 max-w-2xl text-base leading-relaxed sm:text-lg",
            tone === "light" ? "text-white/80" : "text-muted-foreground",
          )}
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}
