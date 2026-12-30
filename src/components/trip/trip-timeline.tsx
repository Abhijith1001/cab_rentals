import { cn } from "@/lib/format";

export interface TimelineEnd {
  /** "Sat, 2 Jan · 10:00 am", or a prompt such as "Choose a date". */
  when: string;
  /** Branch name or address. */
  where: string;
  /** Unset values render muted, for prompts before the customer chooses. */
  placeholder?: boolean;
}

/**
 * The signature motif: pickup on the left, return on the right, joined by a
 * route line with the trip length in the middle. Used in the booking panel,
 * search results, checkout and booking details.
 */
export function TripTimeline({
  pickup,
  dropoff,
  duration,
  tone = "light",
  size = "md",
  className,
}: {
  pickup: TimelineEnd;
  dropoff: TimelineEnd;
  duration?: string;
  tone?: "light" | "dark";
  size?: "sm" | "md";
  className?: string;
}) {
  const dark = tone === "dark";
  const end = (label: string, value: TimelineEnd, align: "start" | "end") => (
    <div className={cn("min-w-0", align === "end" && "text-right")}>
      <p className={cn("text-xs font-semibold tracking-wide uppercase", dark ? "text-primary-muted" : "text-ink-muted")}>
        {label}
      </p>
      <p
        className={cn(
          "font-heading font-semibold",
          size === "md" ? "text-base sm:text-lg" : "text-sm sm:text-base",
          value.placeholder && (dark ? "text-white/70" : "text-ink-muted"),
        )}
      >
        {value.when}
      </p>
      <p className={cn("truncate text-sm", dark ? "text-white/80" : "text-ink-muted")}>{value.where}</p>
    </div>
  );

  return (
    <div
      role="group"
      aria-label="Trip timeline"
      className={cn("grid grid-cols-[minmax(0,1fr)_minmax(56px,1.2fr)_minmax(0,1fr)] items-center gap-3", className)}
    >
      {end("Pickup", pickup, "start")}
      <div className="relative flex items-center">
        <span aria-hidden className="size-3 shrink-0 rounded-full bg-primary ring-4 ring-primary-soft" />
        <span aria-hidden className="h-0.5 flex-1 bg-accent" />
        <span aria-hidden className="size-3 shrink-0 rounded-full border-2 border-primary bg-surface ring-4 ring-primary-soft" />
        {duration && (
          <div className="absolute inset-x-0 -top-7 text-center sm:-top-8">
            <p
              className={cn(
                "inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
                dark ? "bg-white/15 text-white" : "bg-accent-soft text-accent-strong",
              )}
            >
              <span className="sr-only">Trip length: </span>
              {duration}
            </p>
          </div>
        )}
      </div>
      {end("Return", dropoff, "end")}
    </div>
  );
}
