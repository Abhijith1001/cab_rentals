import { business } from "@/config/business";
import { cn } from "@/lib/format";

/**
 * Original wordmark: the trip-timeline glyph (pickup dot, route, return
 * ring) beside the name set in Sora. Works with any name in
 * src/config/business.ts.
 */
export function TimelineGlyph({ className, inverse = false }: { className?: string; inverse?: boolean }) {
  return (
    <svg viewBox="0 0 40 16" aria-hidden className={cn("h-4 w-10", className)}>
      <circle cx="5" cy="8" r="4.5" fill={inverse ? "#ffffff" : "var(--color-primary)"} />
      <rect x="11" y="6.75" width="18" height="2.5" rx="1.25" fill="var(--color-accent)" />
      <circle cx="35" cy="8" r="3.5" fill="none" stroke={inverse ? "#ffffff" : "var(--color-primary)"} strokeWidth="2" />
    </svg>
  );
}

export function Wordmark({ inverse = false, className }: { inverse?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <TimelineGlyph inverse={inverse} />
      <span
        className={cn(
          "font-heading text-xl font-bold tracking-tight",
          inverse ? "text-white" : "text-ink",
        )}
      >
        {business.name}
      </span>
    </span>
  );
}
