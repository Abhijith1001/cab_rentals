"use client";

import { Bike, Car, Clock, MapPin, TimerOff } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { buttonClasses } from "@/components/ui/button";
import { EmptyState, Skeleton } from "@/components/ui/feedback";
import { spotOptions, sampleAllocations } from "@/lib/availability";
import { todayInIndia, useNowMinute } from "@/lib/dates";
import type { ModelSummary } from "@/lib/data/catalogue";
import { cn, formatINR, formatTime } from "@/lib/format";
import type { VehicleType, VehicleUnit } from "@/types";

export interface SpotCity {
  slug: string;
  name: string;
  spotWindowMinutes: number;
}

const toLocalParam = (ms: number) => {
  const ist = new Date(ms + 5.5 * 3_600_000).toISOString();
  return ist.slice(0, 16);
};

/**
 * Vehicles ready to collect within the city's spot window, computed in the
 * browser from the current time and sample bookings.
 */
export function SpotFinder({
  cities,
  units,
  models,
  hubNames,
  cityPrices,
}: {
  cities: SpotCity[];
  units: VehicleUnit[];
  models: Record<string, ModelSummary>;
  hubNames: Record<string, string>;
  cityPrices: Record<string, number>;
}) {
  const now = useNowMinute();
  const [citySlug, setCitySlug] = useState(cities[0].slug);
  const [type, setType] = useState<VehicleType>("car");
  const city = cities.find((c) => c.slug === citySlug)!;

  const results = useMemo(() => {
    if (now === null) return null;
    const cityUnits = units.filter((u) => u.citySlug === citySlug);
    const allocations = sampleAllocations(cityUnits, todayInIndia(now));
    const options = spotOptions(cityUnits, (u) => models[u.modelSlug]?.type, type, city.spotWindowMinutes, allocations, now);
    // One row per model: its earliest-ready unit.
    const seen = new Set<string>();
    return options.filter((o) => (seen.has(o.unit.modelSlug) ? false : (seen.add(o.unit.modelSlug), true)));
  }, [now, units, citySlug, type, models, city.spotWindowMinutes]);

  const chip = (active: boolean) =>
    cn(
      "inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-4 font-semibold transition-colors duration-200 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary",
      active ? "border-primary bg-primary text-white" : "border-border bg-surface hover:border-primary",
    );

  return (
    <div className="grid gap-6">
      <div className="flex flex-col gap-4 rounded-card border border-border bg-surface p-4 sm:flex-row sm:items-end sm:justify-between sm:p-5">
        <fieldset>
          <legend className="mb-2 font-semibold">City</legend>
          <div className="flex flex-wrap gap-2">
            {cities.map((c) => (
              <label key={c.slug} className={chip(c.slug === citySlug)}>
                <input
                  type="radio"
                  name="spot-city"
                  className="sr-only"
                  checked={c.slug === citySlug}
                  onChange={() => setCitySlug(c.slug)}
                />
                {c.name}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 font-semibold">Vehicle</legend>
          <div className="flex gap-2">
            {(
              [
                ["car", "Cars", Car],
                ["bike", "Bikes", Bike],
              ] as const
            ).map(([value, label, Icon]) => (
              <label key={value} className={chip(type === value)}>
                <input type="radio" name="spot-type" className="sr-only" checked={type === value} onChange={() => setType(value)} />
                <Icon aria-hidden className="size-5" />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <p aria-live="polite" className="font-semibold">
        {results === null
          ? "Checking what's ready…"
          : `${results.length} ${results.length === 1 ? "vehicle" : "vehicles"} ready within ${city.spotWindowMinutes} minutes in ${city.name}`}
      </p>

      {results === null ? (
        <div className="grid gap-4 md:grid-cols-2">
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-36" />
          ))}
        </div>
      ) : results.length === 0 ? (
        <EmptyState
          icon={TimerOff}
          title="Nothing ready in this window"
          action={
            <Link href={`/${type === "car" ? "cars" : "bikes"}?city=${citySlug}`} className={buttonClasses("secondary")}>
              Book for later today
            </Link>
          }
        >
          Branches open from 7 am to 10 pm. Outside those hours, or when everything is out, book ahead instead.
        </EmptyState>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {results.map(({ unit, readyAt }) => {
            const model = models[unit.modelSlug];
            const start = toLocalParam(readyAt);
            return (
              <li key={unit.id} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 rounded-card border border-border bg-surface p-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
                <div className="aspect-[8/5] self-center overflow-hidden rounded-xl bg-bg">
                  <Image src={model.image.src} alt="" width={model.image.width} height={model.image.height} sizes="144px" className="size-full object-cover" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold">
                    <span className="block text-sm font-normal text-ink-muted">{model.brandName}</span>
                    {model.name}
                  </h3>
                  <p className="mt-2 flex items-center gap-1.5 text-sm">
                    <Clock aria-hidden className="size-4 text-accent-strong" />
                    Ready from <strong className="font-semibold">{formatTime(new Date(readyAt).toISOString())}</strong>
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-muted">
                    <MapPin aria-hidden className="size-4" />
                    {hubNames[unit.homeHubId]}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm">
                      From <strong className="font-heading text-primary">{formatINR(cityPrices[`${unit.modelSlug}:${citySlug}`])}</strong>/day
                    </span>
                    <Link
                      href={`/fleet/${unit.modelSlug}?city=${citySlug}&pickup=${unit.homeHubId}&start=${start}`}
                      className={buttonClasses("primary", "sm")}
                      aria-label={`Book the ${model.brandName} ${model.name}, ready from ${formatTime(new Date(readyAt).toISOString())}`}
                    >
                      Book
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
