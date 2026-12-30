"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { SampleBadge } from "@/components/ui/layout";
import { cn, formatINR } from "@/lib/format";
import type { RentalPackage, VehicleUnit } from "@/types";
import { AvailabilityCalendar } from "./availability-calendar";

export interface CityOffer {
  slug: string;
  name: string;
  packages: RentalPackage[];
  units: VehicleUnit[];
}

const unitWord = { hour: "hour", day: "day", week: "week" } as const;

function describeKm(p: RentalPackage) {
  if (p.includedKmPerUnit === null) return "Unlimited km";
  return `${p.includedKmPerUnit.toLocaleString("en-IN")} km per ${unitWord[p.unit]}, then ${formatINR(p.excessKmPaise, { exact: true })}/km`;
}

function describeMinimum(p: RentalPackage) {
  if (p.unit === "hour") return `Minimum ${p.minUnits} hours`;
  if (p.unit === "week") return "Whole weeks; extra hours charged hourly";
  return "Extra hours charged hourly, capped at one day";
}

export function PackagesTable({ city }: { city: CityOffer }) {
  return (
    <div className="relative overflow-x-auto rounded-card border border-border bg-surface">
      <table className="w-full min-w-[34rem] text-left">
        <caption className="sr-only">Packages in {city.name}</caption>
        <thead className="border-b border-border bg-bg text-sm">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">Package</th>
            <th scope="col" className="px-4 py-3 font-semibold">Price</th>
            <th scope="col" className="px-4 py-3 font-semibold">Distance</th>
            <th scope="col" className="px-4 py-3 font-semibold">Good to know</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {city.packages.map((p) => (
            <tr key={p.id}>
              <th scope="row" className="px-4 py-3 font-semibold">
                {p.name}
                {p.weeklyPack && <span className="ml-2 align-middle text-sm font-semibold text-accent-strong">Best value</span>}
              </th>
              <td className="px-4 py-3 whitespace-nowrap">
                <span className="font-heading font-bold text-primary">{formatINR(p.unitPricePaise)}</span>
                <span className="text-sm text-ink-muted">/{unitWord[p.unit]}</span>
              </td>
              <td className="px-4 py-3 text-sm">{describeKm(p)}</td>
              <td className="px-4 py-3 text-sm text-ink-muted">{describeMinimum(p)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * City picker plus that city's packages and availability. The initial city
 * comes from `?city=` when present.
 */
export function ModelCityPanel({ cities, initialCity }: { cities: CityOffer[]; initialCity?: string }) {
  const [selected, setSelected] = useState(
    cities.some((c) => c.slug === initialCity) ? initialCity! : cities[0].slug,
  );
  const city = cities.find((c) => c.slug === selected)!;

  return (
    <div className="grid grid-cols-1 gap-8">
      <fieldset className="min-w-0">
        <legend className="mb-2 font-semibold">Show prices for</legend>
        <div className="flex flex-wrap gap-2">
          {cities.map((c) => (
            <label
              key={c.slug}
              className={cn(
                "inline-flex h-10 cursor-pointer items-center rounded-full border px-4 font-semibold transition-colors duration-200 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary",
                c.slug === selected ? "border-primary bg-primary text-white" : "border-border bg-surface hover:border-primary",
              )}
            >
              <input
                type="radio"
                name="model-city"
                value={c.slug}
                checked={c.slug === selected}
                onChange={() => setSelected(c.slug)}
                className="sr-only"
              />
              {c.name}
            </label>
          ))}
        </div>
      </fieldset>

      <section aria-labelledby="packages-title">
        <div className="mb-3 flex items-center gap-2">
          <h2 id="packages-title" className="text-xl font-semibold">
            Packages in {city.name}
          </h2>
          <SampleBadge />
        </div>
        <PackagesTable city={city} />
        <p className="mt-2 text-sm text-ink-muted">Prices exclude tax and the refundable deposit, which appear separately at checkout.</p>
      </section>

      <section aria-labelledby="availability-title">
        <h2 id="availability-title" className="mb-3 text-xl font-semibold">
          Availability in {city.name}
        </h2>
        <AvailabilityCalendar key={city.slug} units={city.units} cityName={city.name} />
      </section>
    </div>
  );
}

export function ModelCityPanelFromUrl({ cities }: { cities: CityOffer[] }) {
  const params = useSearchParams();
  const city = params.get("city") ?? undefined;
  return <ModelCityPanel key={city} cities={cities} initialCity={city} />;
}
