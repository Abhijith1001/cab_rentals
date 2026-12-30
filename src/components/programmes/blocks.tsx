import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Card } from "@/components/ui/layout";
import { cn } from "@/lib/format";

/** Numbered "how it works" steps joined by the trip-timeline line. */
export function Steps({ steps }: { steps: { title: string; body: ReactNode }[] }) {
  return (
    <ol className="grid gap-6 md:grid-cols-3 md:gap-4">
      {steps.map((step, i) => (
        <li key={step.title} className="relative flex gap-4 md:block">
          <div className="flex items-center md:mb-4" aria-hidden>
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary font-heading font-bold text-white ring-4 ring-primary-soft">
              {i + 1}
            </span>
            {i < steps.length - 1 && <span className="ml-3 hidden h-0.5 flex-1 bg-accent md:block" />}
          </div>
          <div>
            <h3 className="text-lg font-semibold">
              <span className="sr-only">Step {i + 1}: </span>
              {step.title}
            </h3>
            <div className="mt-1 text-ink-muted">{step.body}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function BenefitGrid({
  items,
  columns = 3,
}: {
  items: { icon: LucideIcon; title: string; body: ReactNode }[];
  columns?: 2 | 3 | 4;
}) {
  return (
    <ul
      className={cn(
        "grid gap-4 sm:grid-cols-2",
        columns === 3 && "lg:grid-cols-3",
        columns === 4 && "lg:grid-cols-4",
      )}
    >
      {items.map(({ icon: Icon, title, body }) => (
        <li key={title}>
          <Card className="h-full p-5 sm:p-6">
            <span className="mb-4 grid size-11 place-items-center rounded-xl bg-accent-soft text-accent-strong">
              <Icon aria-hidden className="size-6" />
            </span>
            <h3 className="text-lg font-semibold">{title}</h3>
            <div className="mt-2 text-ink-muted">{body}</div>
          </Card>
        </li>
      ))}
    </ul>
  );
}

/**
 * Ordered stops on a route, drawn with the trip-timeline motif: a filled
 * start dot, teal line, hollow end ring. Vertical on phones, horizontal
 * from tablet up.
 */
export function StopTimeline({ stops, label }: { stops: { id: string; name: string; note?: string }[]; label: string }) {
  return (
    <ol aria-label={label} className="grid gap-0 sm:flex sm:items-start">
      {stops.map((stop, i) => {
        const first = i === 0;
        const last = i === stops.length - 1;
        return (
          <li key={stop.id} className="relative flex gap-3 pb-5 last:pb-0 sm:flex-1 sm:flex-col sm:gap-2 sm:pb-0">
            <div className="relative flex flex-col items-center sm:w-full sm:flex-row" aria-hidden>
              <span className={cn("hidden h-0.5 flex-1 sm:block", first ? "bg-transparent" : "bg-accent")} />
              <span
                className={cn(
                  "z-10 size-3.5 shrink-0 rounded-full ring-4 ring-primary-soft",
                  first ? "bg-primary" : last ? "border-2 border-primary bg-surface" : "bg-accent",
                )}
              />
              <span className={cn("hidden h-0.5 flex-1 sm:block", last ? "bg-transparent" : "bg-accent")} />
            </div>
            {!last && (
              <span aria-hidden className="absolute top-3.5 bottom-0 left-[7px] w-0.5 -translate-x-1/2 bg-accent sm:hidden" />
            )}
            <div className="sm:px-1 sm:text-center">
              <p className="font-semibold">{stop.name}</p>
              {stop.note && <p className="text-sm text-ink-muted">{stop.note}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Small label/value fact used in tour and plan summaries. */
export function Fact({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div>
      <dt className="text-sm text-ink-muted">{label}</dt>
      <dd className="font-heading text-lg font-semibold">{value}</dd>
    </div>
  );
}
