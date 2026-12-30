"use client";

import { Construction } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { TripTimeline } from "@/components/trip/trip-timeline";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/feedback";
import { formatTimeValue } from "@/lib/dates";
import { formatShortDate } from "@/lib/format";

const when = (value: string | null) => {
  if (!value || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return null;
  const [date, time] = value.split("T");
  return `${formatShortDate(date)} · ${formatTimeValue(time)}`;
};

/** Placeholder until Phase 2: echoes the trip so the hand-off from the panel can be checked. */
export function SearchSummary() {
  const params = useSearchParams();
  const start = when(params.get("start"));
  const end = when(params.get("end"));
  const type = params.get("type") === "bike" ? "bikes" : "cars";

  return (
    <div className="grid gap-8">
      {start && end && (
        <div className="rounded-card border border-border bg-surface p-6 pt-12">
          <TripTimeline
            pickup={{ when: start, where: params.get("address") ?? "Selected pickup point" }}
            dropoff={{ when: end, where: params.get("return") ? "Selected return point" : "Same as pickup" }}
          />
        </div>
      )}
      <EmptyState
        icon={Construction}
        title="Search results arrive in the next phase"
        action={<ButtonLink href={`/${type}`}>Browse {type} instead</ButtonLink>}
      >
        Live availability, prices for your exact dates and the booking flow are built in Phase 2.
      </EmptyState>
    </div>
  );
}
