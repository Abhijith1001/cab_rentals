import { Suspense } from "react";
import { JsonLd } from "@/components/seo/json-ld";
import { Container, Section } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { FleetBrowser, FleetGrid, type FleetVehicle } from "@/components/vehicles/fleet-browser";
import { fromDailyPrice, getBrands, getCities, getModels, summarise } from "@/lib/data/catalogue";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

import { bannerPhotos } from "@/data/photos";
export const metadata = pageMetadata({
  title: "Our fleet",
  description: "Every car, bike and scooter we rent. Filter by city, brand, fuel, transmission, seats and daily price.",
  path: "/fleet",
});

export default function FleetPage() {
  const vehicles: FleetVehicle[] = getModels()
    .map((m) => ({
      ...summarise(m),
      cityPrices: Object.fromEntries(m.citySlugs.map((c) => [c, fromDailyPrice(m.slug, c)])),
    }))
    .sort((a, b) => a.fromPricePaise - b.fromPricePaise);
  const cities = getCities().map((c) => ({ value: c.slug, label: c.name }));
  const brands = getBrands()
    .map((b) => ({ value: b.slug, label: b.name }))
    .sort((a, b) => a.label.localeCompare(b.label));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Fleet",
          itemListElement: vehicles.map((v, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: absoluteUrl(`/fleet/${v.slug}`),
          })),
        }}
      />
      <PageHeader
        image={bannerPhotos.fleet}
        crumbs={[{ name: "Fleet", href: "/fleet" }]}
        title="Our fleet"
        intro="Every vehicle we rent, with its lowest daily price. Pick a city to see local prices; choose dates on a vehicle to see the exact cost of your trip."
      />
      <Section>
        <Container>
          <Suspense fallback={<FleetGrid vehicles={vehicles} />}>
            <FleetBrowser vehicles={vehicles} cities={cities} brands={brands} />
          </Suspense>
        </Container>
      </Section>
    </>
  );
}
