import { Suspense } from "react";
import { BookingPanel } from "@/components/booking/booking-panel";
import { BookingPanelFromUrl } from "@/components/booking/booking-panel-from-url";
import { bookingPanelData } from "@/components/booking/panel-data";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { Breadcrumbs, PhotoBackdrop } from "@/components/ui/page-header";
import { bannerPhotos } from "@/data/photos";
import { categoryLabel, getModels, summarise } from "@/lib/data/catalogue";
import { absoluteUrl } from "@/lib/seo";
import type { VehicleCategory, VehicleType } from "@/types";
import { VehicleCard } from "./vehicle-card";

const ORDER: Record<VehicleType, VehicleCategory[]> = {
  car: ["hatchback", "sedan", "compact-suv", "suv", "muv"],
  bike: ["scooter", "commuter", "sport", "cruiser", "adventure"],
};

const categoryIntro: Record<VehicleCategory, string> = {
  hatchback: "Small, light and easy to park. Best for city driving and short trips.",
  sedan: "More boot space and a quieter ride for longer journeys.",
  "compact-suv": "Higher seating and ground clearance in a size that still suits the city.",
  suv: "Room, clearance and comfort for hill roads and long highway days.",
  muv: "Seven seats for families and groups.",
  scooter: "Automatic and simple. No gears, storage under the seat.",
  commuter: "Light, fuel-efficient motorcycles for everyday riding.",
  sport: "Sharper handling and more power for experienced riders.",
  cruiser: "Relaxed riding position for unhurried highway miles.",
  adventure: "Long-travel suspension and luggage mounts for touring.",
};

/** Shared layout for /cars and /bikes: hero with booking panel, then models by category. */
export function TypeLanding({
  type,
  title,
  intro,
}: {
  type: VehicleType;
  title: string;
  intro: string;
}) {
  const panel = bookingPanelData();
  const models = getModels({ type, luxury: false });
  const path = type === "car" ? "/cars" : "/bikes";
  const groups = ORDER[type]
    .map((category) => ({ category, vehicles: models.filter((m) => m.category === category).map((m) => summarise(m)) }))
    .filter((g) => g.vehicles.length > 0);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: title,
          itemListElement: models.map((m, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: absoluteUrl(`/fleet/${m.slug}`),
          })),
        }}
      />
      <div className="relative isolate overflow-hidden border-b border-border bg-ink">
        <PhotoBackdrop image={bannerPhotos[type === "car" ? "cars" : "bikes"]} />
        <Container className="grid grid-cols-1 items-start gap-10 py-10 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-16">
          <div className="text-white lg:mt-4 lg:photo-scrim">
            <Breadcrumbs crumbs={[{ name: type === "car" ? "Cars" : "Bikes", href: path }]} inverted />
            <h1 className="mt-6 text-4xl font-bold text-white sm:text-5xl">{title}</h1>
            <p className="mt-4 max-w-xl text-lg text-white/90">{intro}</p>
            <nav aria-label="Jump to a category" className="mt-8">
              <ul className="flex flex-wrap gap-2">
                {groups.map((g) => (
                  <li key={g.category}>
                    <a
                      href={`#${g.category}`}
                      className="inline-flex h-10 items-center rounded-full border border-white/40 bg-white/10 px-4 font-semibold text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white hover:text-primary"
                    >
                      {categoryLabel[g.category]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <Suspense fallback={<BookingPanel {...panel} defaultType={type} />}>
            <BookingPanelFromUrl {...panel} defaultType={type} />
          </Suspense>
        </Container>
      </div>

      {groups.map((g, i) => (
        <Section key={g.category} tone={i % 2 ? "surface" : "plain"} aria-labelledby={g.category}>
          <Container>
            <SectionHeader id={g.category} title={categoryLabel[g.category]} intro={categoryIntro[g.category]} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.vehicles.map((v) => (
                <VehicleCard key={v.slug} vehicle={v} />
              ))}
            </div>
          </Container>
        </Section>
      ))}

      <Section tone="ink">
        <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-semibold">Looking for something special?</h2>
            <p className="mt-2 text-white/80">Premium cars and big bikes are in the luxury collection.</p>
          </div>
          <ButtonLink href="/luxury" variant="inverse">
            View luxury {type === "car" ? "cars" : "bikes"}
          </ButtonLink>
        </Container>
      </Section>
    </>
  );
}
