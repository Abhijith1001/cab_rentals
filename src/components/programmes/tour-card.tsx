import { ArrowRight, CalendarDays, Gauge, MapPin, Route } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge, type BadgeTone } from "@/components/ui/layout";
import { cn, formatDate, formatINR, monthName } from "@/lib/format";
import type { Tour, TourDifficulty } from "@/types";

const difficultyTone: Record<TourDifficulty, BadgeTone> = {
  easy: "accent",
  moderate: "primary",
  challenging: "warning",
};

const difficultyText: Record<TourDifficulty, string> = {
  easy: "Easy",
  moderate: "Moderate",
  challenging: "Challenging",
};

/** "October to March", from the tour's season months in order. */
export function seasonLabel(months: number[]): string {
  if (!months.length) return "";
  return months.length === 1 ? monthName(months[0]) : `${monthName(months[0])} to ${monthName(months[months.length - 1])}`;
}

export function DifficultyBadge({ difficulty }: { difficulty: TourDifficulty }) {
  return <Badge tone={difficultyTone[difficulty]}>{difficultyText[difficulty]}</Badge>;
}

export function TourCard({ tour, startCityName }: { tour: Tour; startCityName: string }) {
  const from = Math.min(...tour.departures.map((d) => d.pricePaise));
  const next =
    tour.departures.find((d) => d.status !== "full" && d.status !== "cancelled" && d.seatsTotal > d.seatsTaken) ??
    tour.departures[0];
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface transition-[border-color,box-shadow] duration-200 focus-within:border-primary hover:border-primary hover:shadow-[0_12px_32px_-16px_rgba(55,48,163,0.45)]">
      <div className="aspect-[2/1] overflow-hidden bg-bg">
        <Image
          src={tour.images[0].src}
          alt=""
          width={tour.images[0].width}
          height={tour.images[0].height}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="size-full object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-1.5">
          <DifficultyBadge difficulty={tour.difficulty} />
          <Badge>{tour.region}</Badge>
        </div>
        <h3 className="mt-3 text-xl font-semibold">
          <Link href={`/tours/${tour.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {tour.title}
          </Link>
        </h3>
        <p className="mt-2 text-ink-muted">{tour.summary}</p>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <MapPin aria-hidden className="size-4 shrink-0 text-accent-strong" />
            <dt className="sr-only">Starts in</dt>
            <dd>From {startCityName}</dd>
          </div>
          <div className="flex items-center gap-2">
            <CalendarDays aria-hidden className="size-4 shrink-0 text-accent-strong" />
            <dt className="sr-only">Duration</dt>
            <dd>{tour.durationDays} days</dd>
          </div>
          <div className="flex items-center gap-2">
            <Route aria-hidden className="size-4 shrink-0 text-accent-strong" />
            <dt className="sr-only">Distance</dt>
            <dd>About {tour.distanceKm.toLocaleString("en-IN")} km</dd>
          </div>
          <div className="flex items-center gap-2">
            <Gauge aria-hidden className="size-4 shrink-0 text-accent-strong" />
            <dt className="sr-only">Season</dt>
            <dd>{seasonLabel(tour.seasonMonths)}</dd>
          </div>
        </dl>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-border bg-primary-soft px-5 py-3">
        <p>
          <span className="text-sm text-ink-muted">From </span>
          <span className="font-heading text-lg font-bold text-primary">{formatINR(from)}</span>
          <span className="text-sm text-ink-muted"> per rider</span>
        </p>
        <span className={cn("inline-flex items-center gap-1 text-sm font-semibold text-primary")}>
          {next ? `Next: ${formatDate(next.startDate)}` : "Details"}
          <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
