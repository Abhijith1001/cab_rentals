"use client";

import { CalendarSearch } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/feedback";
import { SelectField } from "@/components/ui/form-fields";
import { monthName } from "@/lib/format";
import type { Tour } from "@/types";
import { TourCard } from "./tour-card";

export function TourGrid({ tours, cityNames }: { tours: Tour[]; cityNames: Record<string, string> }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {tours.map((tour) => (
        <li key={tour.slug}>
          <TourCard tour={tour} startCityName={cityNames[tour.startCitySlug] ?? tour.startCitySlug} />
        </li>
      ))}
    </ul>
  );
}

/**
 * Destination and period filters, kept in the URL (?region=&month=) so a
 * filtered list can be shared. Render inside <Suspense>.
 */
export function TourFilters({ tours, cityNames }: { tours: Tour[]; cityNames: Record<string, string> }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const region = params.get("region") ?? "";
  const monthParam = params.get("month") ?? "";
  const month = Number(monthParam);

  const regions = [...new Set(tours.map((t) => t.region))].sort();
  const filtered = tours.filter(
    (t) => (!region || t.region === region) && (!month || t.seasonMonths.includes(month)),
  );

  function update(key: "region" | "month", value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const query = next.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return (
    <div className="grid gap-6">
      <form
        role="search"
        aria-label="Filter tours"
        onSubmit={(e) => e.preventDefault()}
        className="grid gap-4 rounded-card border border-border bg-surface p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end sm:p-5"
      >
        <SelectField
          label="Destination"
          value={region}
          onChange={(e) => update("region", e.target.value)}
          placeholder="All destinations"
          options={regions.map((r) => ({ value: r, label: r }))}
        />
        <SelectField
          label="Travel month"
          value={monthParam}
          onChange={(e) => update("month", e.target.value)}
          placeholder="Any month"
          options={Array.from({ length: 12 }, (_, i) => ({ value: String(i + 1), label: monthName(i + 1) }))}
        />
        <Button
          variant="ghost"
          disabled={!region && !monthParam}
          onClick={() => router.replace(pathname, { scroll: false })}
        >
          Clear filters
        </Button>
      </form>

      <p role="status" className="text-ink-muted">
        {filtered.length === 1 ? "1 tour" : `${filtered.length} tours`}
        {region || month ? " match your filters." : " available."}
      </p>

      {filtered.length ? (
        <TourGrid tours={filtered} cityNames={cityNames} />
      ) : (
        <EmptyState
          icon={CalendarSearch}
          title="No tours match those filters"
          action={
            <Button variant="secondary" onClick={() => router.replace(pathname, { scroll: false })}>
              Show all tours
            </Button>
          }
        >
          Most of our tours run between October and March, when the weather is kinder for riding. Try another month or
          destination.
        </EmptyState>
      )}
    </div>
  );
}
