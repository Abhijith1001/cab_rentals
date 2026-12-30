"use client";

import { SearchX, SlidersHorizontal } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/feedback";
import type { ModelSummary } from "@/lib/data/catalogue";
import { cn } from "@/lib/format";
import { VehicleCard } from "./vehicle-card";

export type FleetVehicle = ModelSummary & { cityPrices: Record<string, number> };

interface Option {
  value: string;
  label: string;
}

const FILTER_KEYS = ["type", "city", "brand", "fuel", "transmission", "seats", "price", "sort"] as const;
type FilterKey = (typeof FILTER_KEYS)[number];

const PRICE_OPTIONS: Option[] = [
  { value: "100000", label: "Up to ₹1,000 a day" },
  { value: "200000", label: "Up to ₹2,000 a day" },
  { value: "300000", label: "Up to ₹3,000 a day" },
  { value: "500000", label: "Up to ₹5,000 a day" },
];
const SEAT_OPTIONS: Option[] = [
  { value: "2", label: "2 or more" },
  { value: "4", label: "4 or more" },
  { value: "5", label: "5 or more" },
  { value: "7", label: "7 or more" },
];
const SORT_OPTIONS: Option[] = [
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name: A to Z" },
];

function FilterSelect({
  label,
  name,
  value,
  options,
  anyLabel,
  onChange,
}: {
  label: string;
  name: FilterKey;
  value: string;
  options: Option[];
  anyLabel?: string;
  onChange: (key: FilterKey, value: string) => void;
}) {
  const id = `fleet-${name}`;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        className="h-12 w-full rounded-xl border border-border-strong bg-surface px-3 transition-colors duration-200 hover:border-ink-muted"
      >
        {anyLabel !== undefined && <option value="">{anyLabel}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/**
 * Filterable catalogue. Filters live in the URL, so a filtered view can be
 * shared and the back button works. Render inside <Suspense>.
 */
export function FleetBrowser({
  vehicles,
  cities,
  brands,
}: {
  vehicles: FleetVehicle[];
  cities: Option[];
  brands: Option[];
}) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const get = (key: FilterKey) => params.get(key) ?? "";

  const setFilter = (key: FilterKey, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const query = next.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };
  const clearAll = () => router.replace(pathname, { scroll: false });

  const filters = Object.fromEntries(FILTER_KEYS.map((k) => [k, get(k)])) as Record<FilterKey, string>;
  const activeCount = FILTER_KEYS.filter((k) => k !== "sort" && filters[k]).length;

  const results = useMemo(() => {
    const price = (v: FleetVehicle) => (filters.city ? v.cityPrices[filters.city] : v.fromPricePaise);
    const list = vehicles.filter(
      (v) =>
        (!filters.type || v.type === filters.type) &&
        (!filters.city || v.citySlugs.includes(filters.city)) &&
        (!filters.brand || v.brandSlug === filters.brand) &&
        (!filters.fuel || v.fuel === filters.fuel) &&
        (!filters.transmission || v.transmission === filters.transmission) &&
        (!filters.seats || v.seats >= Number(filters.seats)) &&
        (!filters.price || price(v) <= Number(filters.price)),
    );
    const sorted = [...list].sort((a, b) => {
      if (filters.sort === "price-desc") return price(b) - price(a);
      if (filters.sort === "name") return `${a.brandName} ${a.name}`.localeCompare(`${b.brandName} ${b.name}`);
      return price(a) - price(b);
    });
    return sorted.map((v) => ({ ...v, fromPricePaise: price(v) }));
  }, [vehicles, filters.type, filters.city, filters.brand, filters.fuel, filters.transmission, filters.seats, filters.price, filters.sort]);

  const panel = (
    <div className="grid gap-4">
      <fieldset>
        <legend className="mb-1.5 text-sm font-semibold">Type</legend>
        <div className="flex gap-1 rounded-xl bg-bg p-1">
          {[
            ["", "All"],
            ["car", "Cars"],
            ["bike", "Bikes"],
          ].map(([value, label]) => (
            <label
              key={label}
              className={cn(
                "flex h-10 flex-1 cursor-pointer items-center justify-center rounded-lg text-sm font-semibold transition-colors duration-200 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-primary",
                filters.type === value ? "bg-primary text-white" : "hover:bg-primary-soft",
              )}
            >
              <input
                type="radio"
                name="fleet-type"
                value={value}
                checked={filters.type === value}
                onChange={() => setFilter("type", value)}
                className="sr-only"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <FilterSelect label="City" name="city" value={filters.city} options={cities} anyLabel="All cities" onChange={setFilter} />
      <FilterSelect label="Brand" name="brand" value={filters.brand} options={brands} anyLabel="All brands" onChange={setFilter} />
      <FilterSelect
        label="Fuel"
        name="fuel"
        value={filters.fuel}
        anyLabel="Any fuel"
        options={[
          { value: "petrol", label: "Petrol" },
          { value: "diesel", label: "Diesel" },
          { value: "electric", label: "Electric" },
        ]}
        onChange={setFilter}
      />
      <FilterSelect
        label="Transmission"
        name="transmission"
        value={filters.transmission}
        anyLabel="Any"
        options={[
          { value: "manual", label: "Manual" },
          { value: "automatic", label: "Automatic" },
        ]}
        onChange={setFilter}
      />
      <FilterSelect label="Seats" name="seats" value={filters.seats} options={SEAT_OPTIONS} anyLabel="Any" onChange={setFilter} />
      <FilterSelect label="Daily price" name="price" value={filters.price} options={PRICE_OPTIONS} anyLabel="Any price" onChange={setFilter} />
      {activeCount > 0 && (
        <Button variant="ghost" size="sm" onClick={clearAll}>
          Clear all filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
      <aside aria-label="Filters">
        <details className="group rounded-card border border-border bg-surface lg:hidden">
          <summary className="flex h-12 cursor-pointer list-none items-center gap-2 px-4 font-semibold [&::-webkit-details-marker]:hidden">
            <SlidersHorizontal aria-hidden className="size-5" />
            Filters{activeCount > 0 && ` (${activeCount})`}
          </summary>
          <div className="border-t border-border p-4">{panel}</div>
        </details>
        <div className="hidden rounded-card border border-border bg-surface p-5 lg:sticky lg:top-24 lg:block">
          <h2 className="mb-4 flex items-center gap-2 font-semibold">
            <SlidersHorizontal aria-hidden className="size-5" /> Filters
          </h2>
          {panel}
        </div>
      </aside>

      <div>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <p aria-live="polite" className="font-semibold">
            {results.length} {results.length === 1 ? "vehicle" : "vehicles"}
            {filters.city && ` in ${cities.find((c) => c.value === filters.city)?.label ?? filters.city}`}
          </p>
          <div className="w-56">
            <FilterSelect label="Sort by" name="sort" value={filters.sort || "price-asc"} options={SORT_OPTIONS} onChange={setFilter} />
          </div>
        </div>
        {results.length ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((v) => (
              <VehicleCard
                key={v.slug}
                vehicle={v}
                href={filters.city ? `/fleet/${v.slug}?city=${filters.city}` : undefined}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={SearchX}
            title="No vehicles match these filters"
            action={
              <Button variant="secondary" onClick={clearAll}>
                Clear all filters
              </Button>
            }
          >
            Try a different city or a higher price limit.
          </EmptyState>
        )}
      </div>
    </div>
  );
}

/** Server-rendered fallback: the full list, unfiltered, for the first paint. */
export function FleetGrid({ vehicles }: { vehicles: FleetVehicle[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {vehicles.map((v) => (
        <VehicleCard key={v.slug} vehicle={v} />
      ))}
    </div>
  );
}
