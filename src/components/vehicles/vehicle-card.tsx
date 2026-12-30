import { ArrowRight, Briefcase, Cog, Fuel, Gauge, Users, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/layout";
import { categoryLabel, fuelLabel, transmissionLabel, type ModelSummary } from "@/lib/data/catalogue";
import { cn, formatINR } from "@/lib/format";

export function VehicleSpecs({ vehicle, className }: { vehicle: ModelSummary; className?: string }) {
  const FuelIcon = vehicle.fuel === "electric" ? Zap : Fuel;
  const rows = [
    { icon: Users, label: "Seats", value: String(vehicle.seats) },
    { icon: FuelIcon, label: "Fuel", value: fuelLabel[vehicle.fuel] },
    { icon: Cog, label: "Gearbox", value: transmissionLabel[vehicle.transmission] },
    vehicle.type === "car" && vehicle.luggageBags !== undefined
      ? { icon: Briefcase, label: "Bags", value: String(vehicle.luggageBags) }
      : vehicle.engineCc
        ? { icon: Gauge, label: "Engine", value: `${vehicle.engineCc} cc` }
        : null,
  ].filter((r): r is NonNullable<typeof r> => r !== null);

  return (
    <dl className={cn("grid content-start gap-2.5 text-sm", className)}>
      {rows.map(({ icon: Icon, label, value }) => (
        <div key={label} className="flex items-center gap-2">
          <Icon aria-hidden className="size-4 shrink-0 text-accent-strong" />
          <dt className="sr-only">{label}</dt>
          <dd className="font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Vehicle card: photo and name in the main column, specs in a side
 * column, price in a footer strip. The name link is stretched over the
 * whole card, so the card has one tab stop.
 */
export function VehicleCard({
  vehicle,
  href,
  priceNote = "/day",
  headingLevel: Heading = "h3",
}: {
  vehicle: ModelSummary;
  href?: string;
  priceNote?: string;
  headingLevel?: "h2" | "h3";
}) {
  const link = href ?? `/fleet/${vehicle.slug}`;
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-card border border-border bg-surface transition-[border-color,box-shadow] duration-200 focus-within:border-primary hover:border-primary hover:shadow-[0_12px_32px_-16px_rgba(55,48,163,0.45)]">
      <div className="grid flex-1 grid-cols-[minmax(0,1fr)_7.5rem] gap-4 p-4 sm:p-5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge tone="primary">{categoryLabel[vehicle.category]}</Badge>
            {vehicle.luxury && <Badge tone="accent">Luxury</Badge>}
          </div>
          <Heading className="mt-2 text-lg font-semibold">
            <Link href={link} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
              <span className="block text-sm font-normal text-ink-muted">{vehicle.brandName}</span>
              {vehicle.name}
            </Link>
          </Heading>
          <div className="mt-3 aspect-[8/5] overflow-hidden rounded-xl bg-bg">
            <Image
              src={vehicle.image.src}
              alt=""
              width={vehicle.image.width}
              height={vehicle.image.height}
              sizes="(min-width: 1024px) 260px, (min-width: 640px) 40vw, 60vw"
              className="size-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
            />
          </div>
        </div>
        <VehicleSpecs vehicle={vehicle} className="border-l border-border pl-4" />
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-border bg-primary-soft px-4 py-3 sm:px-5">
        <p>
          <span className="text-sm text-ink-muted">From </span>
          <span className="font-heading text-lg font-bold text-primary">{formatINR(vehicle.fromPricePaise)}</span>
          <span className="text-sm text-ink-muted">{priceNote}</span>
        </p>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
          Details
          <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
