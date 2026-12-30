import { BadgeCheck, FileText, IdCard, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BookingPanel } from "@/components/booking/booking-panel";
import { BookingPanelFromUrl } from "@/components/booking/booking-panel-from-url";
import { bookingPanelData } from "@/components/booking/panel-data";
import { JsonLd } from "@/components/seo/json-ld";
import { Skeleton } from "@/components/ui/feedback";
import { Badge, Container, SampleBadge, Section } from "@/components/ui/layout";
import { Breadcrumbs } from "@/components/ui/page-header";
import { Gallery } from "@/components/vehicles/gallery";
import { ModelCityPanel, ModelCityPanelFromUrl, type CityOffer } from "@/components/vehicles/model-city-panel";
import { VehicleCard } from "@/components/vehicles/vehicle-card";
import {
  brandName,
  categoryLabel,
  fromDailyPrice,
  fuelLabel,
  fullName,
  getCity,
  getModel,
  getModels,
  getPackages,
  getUnits,
  summarise,
  transmissionLabel,
} from "@/lib/data/catalogue";
import { formatINR } from "@/lib/format";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { vehicleModels } from "@/data/vehicles";

type Props = { params: Promise<{ model: string }> };

export function generateStaticParams() {
  return vehicleModels.map((m) => ({ model: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const model = getModel((await params).model);
  if (!model) return {};
  const name = fullName(model);
  return pageMetadata({
    title: `${name} on rent`,
    description: `Rent a self-drive ${name} (${categoryLabel[model.category].toLowerCase()}, ${fuelLabel[model.fuel].toLowerCase()}, ${transmissionLabel[model.transmission].toLowerCase()}) from ${formatINR(fromDailyPrice(model.slug))} a day. See packages, deposit and availability.`,
    path: `/fleet/${model.slug}`,
  });
}

/** The slug is URL data, so it is read inside Suspense to keep the shared shell instant. */
export default function VehiclePage({ params }: Props) {
  return (
    <Suspense fallback={<VehicleSkeleton />}>
      <VehicleDetails params={params} />
    </Suspense>
  );
}

function VehicleSkeleton() {
  return (
    <>
      <div className="border-b border-border bg-surface">
        <Container className="py-6">
          <Skeleton className="h-5 w-56" />
        </Container>
      </div>
      <Section className="pt-8 sm:pt-10" aria-busy="true" aria-label="Loading vehicle">
        <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
          <div className="grid gap-6">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-12 w-72" />
            <Skeleton className="aspect-[8/5] w-full" />
          </div>
          <Skeleton className="h-[36rem]" />
        </Container>
      </Section>
    </>
  );
}

async function VehicleDetails({ params }: Props) {
  const model = getModel((await params).model);
  if (!model) notFound();

  const name = fullName(model);
  const panel = bookingPanelData();
  const cityOffers: CityOffer[] = model.citySlugs.map((slug) => ({
    slug,
    name: getCity(slug)?.name ?? slug,
    packages: getPackages(model.slug, slug),
    units: getUnits(model.slug, slug),
  }));
  const similar = getModels({ type: model.type })
    .filter((m) => m.slug !== model.slug && (m.category === model.category || m.luxury === model.luxury))
    .slice(0, 3)
    .map((m) => summarise(m));

  const specs: [string, string][] = [
    ["Type", categoryLabel[model.category]],
    ["Seats", String(model.seats)],
    ["Fuel", fuelLabel[model.fuel]],
    ["Transmission", transmissionLabel[model.transmission]],
    ...(model.engineCc ? [["Engine", `${model.engineCc} cc`] as [string, string]] : []),
    ...(model.luggageBags !== undefined ? [["Luggage", `${model.luggageBags} medium bags`] as [string, string]] : []),
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": model.type === "car" ? "Car" : "Motorcycle",
          name,
          brand: { "@type": "Brand", name: brandName(model.brandSlug) },
          model: model.name,
          description: model.description,
          image: absoluteUrl(model.images[0].src),
          fuelType: fuelLabel[model.fuel],
          vehicleTransmission: transmissionLabel[model.transmission],
          seatingCapacity: model.seats,
          ...(model.engineCc && {
            vehicleEngine: {
              "@type": "EngineSpecification",
              engineDisplacement: { "@type": "QuantitativeValue", value: model.engineCc, unitCode: "CMQ" },
            },
          }),
          offers: {
            "@type": "Offer",
            url: absoluteUrl(`/fleet/${model.slug}`),
            priceCurrency: "INR",
            price: fromDailyPrice(model.slug) / 100,
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: fromDailyPrice(model.slug) / 100,
              priceCurrency: "INR",
              unitCode: "DAY",
              referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "DAY" },
            },
            availability: "https://schema.org/InStock",
          },
        }}
      />

      <div className="border-b border-border bg-surface">
        <Container className="py-6">
          <Breadcrumbs
            crumbs={[
              { name: "Fleet", href: "/fleet" },
              { name, href: `/fleet/${model.slug}` },
            ]}
          />
        </Container>
      </div>

      <Section className="pt-8 sm:pt-10">
        <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
          <div className="grid min-w-0 gap-10">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="primary">{categoryLabel[model.category]}</Badge>
                {model.luxury && <Badge tone="accent">Luxury</Badge>}
                <SampleBadge />
              </div>
              <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
                <span className="block text-lg font-semibold text-ink-muted">{brandName(model.brandSlug)}</span>
                {model.name}
                {model.variant && <span className="text-ink-muted"> {model.variant}</span>}
              </h1>
              <p className="mt-2 text-lg">
                From <span className="font-heading font-bold text-primary">{formatINR(fromDailyPrice(model.slug))}</span>
                <span className="text-ink-muted"> a day</span>
              </p>
            </div>

            <Gallery images={model.images} />

            <section aria-labelledby="about-title" className="grid gap-6 md:grid-cols-[minmax(0,1fr)_16rem]">
              <div>
                <h2 id="about-title" className="text-xl font-semibold">
                  About this {model.type === "car" ? "car" : "bike"}
                </h2>
                <p className="mt-2 text-ink-muted">{model.description}</p>
                <h3 className="mt-6 font-semibold">Features</h3>
                <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                  {model.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <BadgeCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-strong" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-card border border-border bg-surface p-5">
                <h3 className="font-semibold">Specifications</h3>
                <dl className="mt-3 divide-y divide-border">
                  {specs.map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4 py-2">
                      <dt className="text-ink-muted">{label}</dt>
                      <dd className="text-right font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>

            <Suspense fallback={<ModelCityPanel cities={cityOffers} />}>
              <ModelCityPanelFromUrl cities={cityOffers} />
            </Suspense>

            <section aria-labelledby="deposit-title" className="rounded-card border border-border bg-surface p-6">
              <h2 id="deposit-title" className="text-xl font-semibold">
                Deposit and requirements
              </h2>
              <ul className="mt-4 grid gap-4 sm:grid-cols-3">
                <li className="flex gap-3">
                  <ShieldCheck aria-hidden className="size-6 shrink-0 text-primary" />
                  <span>
                    <span className="block font-semibold">{formatINR(model.depositPaise)} refundable deposit</span>
                    <span className="text-sm text-ink-muted">Paid with the booking, refunded after the return inspection.</span>
                  </span>
                </li>
                <li className="flex gap-3">
                  <IdCard aria-hidden className="size-6 shrink-0 text-primary" />
                  <span>
                    <span className="block font-semibold">Age {model.minDriverAge}+</span>
                    <span className="text-sm text-ink-muted">
                      {model.type === "car" ? "Driving" : "Motorcycle"} licence held for at least{" "}
                      {model.minLicenceYears === 1 ? "1 year" : `${model.minLicenceYears} years`}.
                    </span>
                  </span>
                </li>
                <li className="flex gap-3">
                  <FileText aria-hidden className="size-6 shrink-0 text-primary" />
                  <span>
                    <span className="block font-semibold">Licence and ID</span>
                    <span className="text-sm text-ink-muted">Upload before pickup; bring the original licence to handover.</span>
                  </span>
                </li>
              </ul>
            </section>
          </div>

          <aside aria-label="Check availability">
            <Suspense fallback={<BookingPanel {...panel} defaultType={model.type} />}>
              <BookingPanelFromUrl {...panel} defaultType={model.type} />
            </Suspense>
          </aside>
        </Container>
      </Section>

      {similar.length > 0 && (
        <Section tone="surface" aria-labelledby="similar-title">
          <Container>
            <h2 id="similar-title" className="mb-6 text-2xl font-semibold">
              Similar vehicles
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((v) => (
                <VehicleCard key={v.slug} vehicle={v} />
              ))}
            </div>
          </Container>
        </Section>
      )}
    </>
  );
}
