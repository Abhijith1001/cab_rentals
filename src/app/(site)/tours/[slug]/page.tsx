import { Check, X } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { PhotoCredit } from "@/components/ui/photo-credit";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Fact } from "@/components/programmes/blocks";
import { DifficultyBadge, seasonLabel } from "@/components/programmes/tour-card";
import { TourPageSkeleton } from "@/components/programmes/tour-skeleton";
import { JsonLd } from "@/components/seo/json-ld";
import { TripTimeline } from "@/components/trip/trip-timeline";
import { ButtonLink } from "@/components/ui/button";
import { FaqList } from "@/components/ui/faq-list";
import { Badge, Container, SampleBadge, Section, SectionHeader } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { business } from "@/config/business";
import { getCity } from "@/lib/data/catalogue";
import { getProgrammeFaqs, getTour, getTours, lowestTourPrice, seatsLeft } from "@/lib/data/programmes";
import { formatDate, formatINR, pluralise } from "@/lib/format";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import type { Tour, TourDeparture } from "@/types";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getTours().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTour(slug);
  if (!tour) return {};
  return pageMetadata({
    title: `${tour.title}: ${tour.durationDays}-day motorcycle tour`,
    description: `${tour.summary} About ${tour.distanceKm.toLocaleString("en-IN")} km from ${getCity(tour.startCitySlug)?.name ?? tour.startCitySlug}.`,
    path: `/tours/${tour.slug}`,
  });
}

const statusText = (d: TourDeparture) => {
  const left = seatsLeft(d);
  if (d.status === "cancelled") return { label: "Cancelled", tone: "danger" as const };
  if (d.status === "full" || left === 0) return { label: "Full", tone: "danger" as const };
  if (d.status === "few-seats" || left <= 3) return { label: "Few seats", tone: "warning" as const };
  return { label: "Open", tone: "accent" as const };
};

function tripSchema(tour: Tour, cityName: string) {
  const url = absoluteUrl(`/tours/${tour.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.title,
    description: tour.summary,
    url,
    touristType: "Motorcycle riders",
    provider: { "@type": "Organization", name: business.name, url: business.siteUrl },
    itinerary: {
      "@type": "ItemList",
      numberOfItems: tour.itinerary.length,
      itemListElement: tour.itinerary.map((day) => ({
        "@type": "ListItem",
        position: day.day,
        name: `Day ${day.day}: ${day.title}`,
        description: day.summary,
      })),
    },
    subjectOf: { "@type": "Place", name: `${tour.destination}, ${tour.region}`, description: `Starts and ends in ${cityName}` },
    offers: tour.departures.map((d) => ({
      "@type": "Offer",
      name: `Departure ${formatDate(d.startDate)} to ${formatDate(d.endDate)}`,
      price: (d.pricePaise / 100).toFixed(2),
      priceCurrency: "INR",
      availability:
        d.status === "cancelled"
          ? "https://schema.org/Discontinued"
          : seatsLeft(d) === 0 || d.status === "full"
            ? "https://schema.org/SoldOut"
            : seatsLeft(d) <= 3
              ? "https://schema.org/LimitedAvailability"
              : "https://schema.org/InStock",
      validThrough: d.startDate,
      url: absoluteUrl(`/tours/${tour.slug}/book`),
    })),
  };
}

export default function TourPage({ params }: Props) {
  return (
    <Suspense fallback={<TourPageSkeleton />}>
      <TourDetails params={params} />
    </Suspense>
  );
}

async function TourDetails({ params }: Props) {
  const { slug } = await params;
  const tour = getTour(slug);
  if (!tour) notFound();

  const cityName = getCity(tour.startCitySlug)?.name ?? tour.startCitySlug;
  const image = tour.images[0];
  const bookable = tour.departures.some((d) => d.status !== "cancelled" && d.status !== "full" && seatsLeft(d) > 0);
  const faqs = [...tour.faqs, ...getProgrammeFaqs("tours")];

  return (
    <>
      <JsonLd data={tripSchema(tour, cityName)} />
      <PageHeader
        crumbs={[
          { name: "Tours", href: "/tours" },
          { name: tour.title, href: `/tours/${tour.slug}` },
        ]}
        eyebrow={`${tour.region} · from ${cityName}`}
        title={tour.title}
        intro={tour.summary}
        actions={
          bookable ? (
            <ButtonLink href={`/tours/${tour.slug}/book`}>Book a seat</ButtonLink>
          ) : (
            <ButtonLink href="/contact" variant="secondary">Ask about new dates</ButtonLink>
          )
        }
      >
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-center">
          <figure>
            <div className="aspect-[16/10] overflow-hidden rounded-card border border-border bg-bg">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(min-width: 1024px) 760px, 100vw"
                preload
                fetchPriority="high"
                className="size-full object-cover"
              />
            </div>
            <figcaption className="mt-2 text-sm text-ink-muted">
              <PhotoCredit image={image} />. Scenery from the region; not a photo of this tour.
            </figcaption>
          </figure>
          <div className="grid gap-5">
            <div className="flex flex-wrap items-center gap-2">
              <DifficultyBadge difficulty={tour.difficulty} />
              <SampleBadge />
            </div>
            <dl className="grid grid-cols-2 gap-4">
              <Fact label="Duration" value={pluralise(tour.durationDays, "day")} />
              <Fact label="Distance" value={`About ${tour.distanceKm.toLocaleString("en-IN")} km`} />
              <Fact label="Season" value={seasonLabel(tour.seasonMonths)} />
              <Fact label="From" value={`${formatINR(lowestTourPrice(tour))} per rider`} />
            </dl>
            <TripTimeline
              size="sm"
              pickup={{ when: "Day 1", where: cityName }}
              dropoff={{ when: `Day ${tour.durationDays}`, where: cityName }}
              duration={`${tour.distanceKm.toLocaleString("en-IN")} km`}
            />
          </div>
        </div>
      </PageHeader>

      <Section aria-labelledby="tour-itinerary">
        <Container className="max-w-4xl">
          <SectionHeader
            id="tour-itinerary"
            title="Day by day"
            intro="Distances are approximate and can change with road conditions and weather."
          />
          <ol className="grid">
            {tour.itinerary.map((day, i) => {
              const last = i === tour.itinerary.length - 1;
              return (
                <li key={day.day} className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 pb-8 last:pb-0">
                  {!last && <span aria-hidden className="absolute top-10 bottom-0 left-5 w-0.5 -translate-x-1/2 bg-accent" />}
                  <span
                    aria-hidden
                    className={
                      i === 0
                        ? "z-10 grid size-10 place-items-center rounded-full bg-primary font-heading font-bold text-white ring-4 ring-primary-soft"
                        : last
                          ? "z-10 grid size-10 place-items-center rounded-full border-2 border-primary bg-surface font-heading font-bold text-primary ring-4 ring-primary-soft"
                          : "z-10 grid size-10 place-items-center rounded-full bg-accent-soft font-heading font-bold text-ink ring-4 ring-primary-soft"
                    }
                  >
                    {day.day}
                  </span>
                  <div className="rounded-card border border-border bg-surface p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-semibold">
                        <span className="sr-only">Day {day.day}: </span>
                        {day.title}
                      </h3>
                      <p className="text-sm font-semibold text-accent-strong">About {day.distanceKm} km</p>
                    </div>
                    <p className="mt-2 text-ink-muted">{day.summary}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="tour-inclusions">
        <Container>
          <h2 id="tour-inclusions" className="sr-only">
            What&apos;s included
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold">Included</h3>
              <ul className="mt-4 grid gap-3">
                {tour.inclusions.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-strong" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Not included</h3>
              <ul className="mt-4 grid gap-3">
                {tour.exclusions.map((item) => (
                  <li key={item} className="flex gap-3">
                    <X aria-hidden className="mt-0.5 size-5 shrink-0 text-ink-muted" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="tour-departures">
        <Container>
          <SectionHeader
            id="tour-departures"
            title="Departures"
            intro={
              <span className="flex flex-wrap items-center gap-2">
                Prices are per rider and include tax. <SampleBadge />
              </span>
            }
            action={bookable ? <ButtonLink href={`/tours/${tour.slug}/book`}>Book a seat</ButtonLink> : undefined}
          />
          <div role="region" aria-labelledby="dep-caption" tabIndex={0} className="relative overflow-x-auto rounded-card border border-border bg-surface">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <caption id="dep-caption" className="px-5 pt-4 pb-2 text-left text-ink-muted">
                {tour.title} departures, with sample seat counts
              </caption>
              <thead>
                <tr className="border-b border-border text-sm text-ink-muted">
                  <th scope="col" className="px-5 py-3 font-semibold">Dates</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Price per rider</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Seats left</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {tour.departures.map((d) => {
                  const status = statusText(d);
                  return (
                    <tr key={d.id} className="border-b border-border last:border-b-0">
                      <th scope="row" className="px-5 py-4 font-semibold">
                        {formatDate(d.startDate)} to {formatDate(d.endDate)}
                      </th>
                      <td className="px-5 py-4">{formatINR(d.pricePaise)}</td>
                      <td className="px-5 py-4">
                        {seatsLeft(d)} of {d.seatsTotal}
                      </td>
                      <td className="px-5 py-4">
                        <Badge tone={status.tone}>{status.label}</Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="tour-faq">
        <Container className="max-w-3xl">
          <SectionHeader id="tour-faq" title="Questions about this tour" />
          <FaqList faqs={faqs} withSchema />
        </Container>
      </Section>
    </>
  );
}
