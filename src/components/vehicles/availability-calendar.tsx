"use client";

import { Check, Minus, X } from "lucide-react";
import { useMemo } from "react";
import { Skeleton } from "@/components/ui/feedback";
import { dayStatus, sampleAllocations, type DayStatus } from "@/lib/availability";
import { addDays, istDateTime, parseISODate, useTodayInIndia } from "@/lib/dates";
import { cn } from "@/lib/format";
import type { VehicleUnit } from "@/types";

const statusMeta: Record<DayStatus, { label: string; icon: typeof Check; className: string }> = {
  available: { label: "Available", icon: Check, className: "border-[#a8e0d8] bg-accent-soft text-accent-strong" },
  limited: { label: "Few left", icon: Minus, className: "border-[#f3d29a] bg-warning-soft text-warning" },
  unavailable: { label: "Booked", icon: X, className: "border-border bg-bg text-ink-muted line-through" },
};

const weekday = new Intl.DateTimeFormat("en-IN", { weekday: "short", timeZone: "UTC" });
const dayMonth = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });

/**
 * Two-week availability for one model in one city, from sample bookings.
 * Status is shown with an icon and a word, never colour alone.
 */
export function AvailabilityCalendar({ units, cityName }: { units: VehicleUnit[]; cityName: string }) {
  const today = useTodayInIndia();
  const days = useMemo(() => {
    if (!today) return null;
    const allocations = sampleAllocations(units, today);
    const now = Date.parse(istDateTime(today, "09:00"));
    return Array.from({ length: 14 }, (_, i) => {
      const date = addDays(today, i);
      return { date, status: dayStatus(units, date, allocations, now) };
    });
  }, [today, units]);

  if (!days) {
    return (
      <div className="grid grid-cols-7 gap-2" aria-busy="true" aria-label="Loading availability">
        {Array.from({ length: 14 }, (_, i) => (
          <Skeleton key={i} className="h-20" />
        ))}
      </div>
    );
  }

  return (
    <div>
      <ul className="grid grid-cols-4 gap-2 sm:grid-cols-7" aria-label={`Availability in ${cityName} for the next 14 days`}>
        {days.map(({ date, status }) => {
          const meta = statusMeta[status];
          const d = parseISODate(date);
          return (
            <li
              key={date}
              className={cn("flex flex-col items-center rounded-xl border px-1 py-2 text-center", meta.className)}
            >
              <span className="text-xs font-semibold uppercase">{weekday.format(d)}</span>
              <span className="text-sm font-semibold text-ink">{dayMonth.format(d)}</span>
              <span className="mt-1 inline-flex items-center gap-0.5 text-xs font-semibold">
                <meta.icon aria-hidden className="size-3.5" />
                {meta.label}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-sm text-ink-muted">
        Based on daytime availability (10 am to 6 pm). Choose exact times in the booking panel to check your trip.
      </p>
    </div>
  );
}
