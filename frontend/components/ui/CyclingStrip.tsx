import { cn } from "@/lib/utils";

/**
 * Infinite horizontal marquee. By default scrolls on mobile only;
 * desktop shows a static centered row. Pauses on hover; respects reduced-motion.
 */
export function CyclingStrip({
  items,
  className,
  trackClassName,
  itemClassName,
  renderItem,
  gapClassName = "gap-x-8",
  durationSeconds = 28,
  mobileOnly = true,
}: {
  items: readonly string[];
  className?: string;
  trackClassName?: string;
  itemClassName?: string;
  renderItem?: (item: string) => React.ReactNode;
  gapClassName?: string;
  durationSeconds?: number;
  /** When true (default), marquee runs below `sm` only. */
  mobileOnly?: boolean;
}) {
  if (!items.length) return null;

  const loop = [...items, ...items];

  return (
    <div
      className={cn(
        "cycling-strip",
        mobileOnly && "cycling-strip-mobile-only",
        className,
      )}
      aria-hidden={false}
    >
      <ul
        className={cn("cycling-strip-track", gapClassName, trackClassName)}
        style={{ animationDuration: `${durationSeconds}s` }}
      >
        {loop.map((item, index) => (
          <li
            key={`${item}-${index}`}
            className={cn("shrink-0", itemClassName)}
            aria-hidden={index >= items.length ? true : undefined}
          >
            {renderItem ? renderItem(item) : item}
          </li>
        ))}
      </ul>
    </div>
  );
}
