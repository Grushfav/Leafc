import { cn } from "@/lib/utils";

/**
 * Infinite horizontal marquee. Items are duplicated so the loop is seamless.
 * Pauses on hover; respects prefers-reduced-motion via CSS.
 */
export function CyclingStrip({
  items,
  className,
  trackClassName,
  itemClassName,
  renderItem,
  gapClassName = "gap-x-8",
  durationSeconds = 28,
}: {
  items: readonly string[];
  className?: string;
  trackClassName?: string;
  itemClassName?: string;
  renderItem?: (item: string) => React.ReactNode;
  gapClassName?: string;
  durationSeconds?: number;
}) {
  if (!items.length) return null;

  const loop = [...items, ...items];

  return (
    <div className={cn("cycling-strip", className)} aria-hidden={false}>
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
