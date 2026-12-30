import { Car, Info, Navigation } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { HubCard } from "@/components/content/hub-card";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/feedback";
import { FaqList } from "@/components/ui/faq-list";
import { Card, Container, SampleBadge, Section, SectionHeader } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { VehicleCard } from "@/components/vehicles/vehicle-card";
import { getCities, getCity, getHubs, getModels, summarise } from "@/lib/data/catalogue";
import { hubSchema, pageMetadata } from "@/lib/seo";
import { CardGridPageSkeleton } from "@/components/content/page-skeleton";

type Props = { params: Promise<{ city: string }> };

export function generateStaticParams() {
  return getCities().map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) return {};
  return pageMetadata({
    title: `Self-drive car and bike rental in ${city.name}`,
    description: `${city.content.headline}. Branches, pickup points, local driving notes and trip ideas for ${city.name}.`,
    path: `/locations/${slug}`,
  });
}

async function CityDetails({ params }: Props) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();

  const hubs = getHubs(slug);
  const branches = hubs.filter((h) => h.kind === "branch");
  const points = hubs.filter((h) => h.kind === "pickup-point");
  const models = getModels({ citySlug: slug, luxury: false });
  // A mix of cars and bikes: up to three of each.
  const featured = [
    ...models.filter((m) => m.type === "car").slice(0, 3),
    ...models.filter((m) => m.type === "bike").slice(0, 3),
  ].map((m) => summarise(m, slug));

  return (
    <>
      <PageHeader
        title={city.content.headline}
        eyebrow={`${city.name}, ${city.state}`}
        intro={city.content.intro}
        crumbs={[
          { name: "Locations", href: "/locations" },
          { name: city.name, href: `/locations/${slug}` },
        ]}
        actions={
          <>
            <ButtonLink href={`/cars?city=${slug}`}>Find a car in {city.name}</ButtonLink>
            <ButtonLink href={`/bikes?city=${slug}`} variant="secondary">
              Find a bike
            </ButtonLink>
          </>
        }
      />

      <Section aria-labelledby="notes-heading">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader id="notes-heading" title={`Driving in ${city.name}`} eyebrow="Before you set off" />
            <ul className="grid gap-3">
              {city.content.drivingNotes.map((note) => (
                <li key={note} className="flex gap-3 rounded-xl border border-border bg-surface p-4">
                  <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-strong" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeader title="Popular trips" eyebrow="Ideas" />
            <ul className="grid gap-3">
              {city.content.popularTrips.map((trip) => (
                <li key={trip.name}>
                  <Card className="flex items-start gap-4 p-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                      <Navigation aria-hidden className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-semibold">
                        {trip.name}{" "}
                        <span className="font-normal text-ink-muted">· about {trip.distanceKm} km</span>
                      </h3>
                      <p className="text-ink-muted">{trip.summary}</p>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-ink-muted">Distances are approximate, by road from the city centre.</p>
          </div>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="hubs-heading">
        <Container>
          <SectionHeader
            id="hubs-heading"
            title="Branches and pickup points"
            intro={
              <span className="flex flex-wrap items-center gap-2">
                Collect from any of these, or choose doorstep delivery when you book. <SampleBadge />
              </span>
            }
          />
          {hubs.length ? (
            <>
              {branches.length > 0 && (
                <>
                  <h3 className="mb-4 text-lg font-semibold">Branches</h3>
                  <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {branches.map((hub) => (
                      <li key={hub.id}>
                        <HubCard hub={hub} headingLevel="h4" />
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {points.length > 0 && (
                <>
                  <h3 className="mt-10 mb-4 text-lg font-semibold">Pickup points</h3>
                  <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {points.map((hub) => (
                      <li key={hub.id}>
                        <HubCard hub={hub} headingLevel="h4" />
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </>
          ) : (
            <EmptyState icon={Navigation} title="No branches listed yet">
              We&apos;re setting up pickup points in {city.name}. Doorstep delivery may still be available when you book.
            </EmptyState>
          )}
        </Container>
      </Section>

      <Section aria-labelledby="vehicles-heading">
        <Container>
          <SectionHeader
            id="vehicles-heading"
            title={`Popular in ${city.name}`}
            intro="Prices from, per day, for this city."
            action={
              <ButtonLink href={`/fleet?city=${slug}`} variant="secondary">
                See the full fleet
              </ButtonLink>
            }
          />
          {featured.length ? (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((vehicle) => (
                <li key={vehicle.slug} className="flex [&>article]:flex-1">
                  <VehicleCard vehicle={vehicle} href={`/fleet/${vehicle.slug}?city=${slug}`} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon={Car} title={`No vehicles listed in ${city.name} yet`}>
              Check back soon, or see vehicles in another city.
            </EmptyState>
          )}
        </Container>
      </Section>

      {city.content.faqs.length > 0 && (
        <Section tone="surface" aria-labelledby="faq-heading">
          <Container>
            <div className="max-w-3xl">
              <SectionHeader id="faq-heading" title={`${city.name} questions`} />
              <FaqList faqs={city.content.faqs} withSchema />
            </div>
          </Container>
        </Section>
      )}

      <JsonLd data={hubs.map((hub) => hubSchema(hub, city.name))} />
    </>
  );
}

/** The URL-independent shell; everything that reads `params` streams in. */
export default function CityPage({ params }: Props) {
  return (
    <Suspense fallback={<CardGridPageSkeleton label="Loading city" withActions />}>
      <CityDetails params={params} />
    </Suspense>
  );
}
