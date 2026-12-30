import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { Card, Container, SampleBadge, Section } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { getCities, getHubs } from "@/lib/data/catalogue";
import { pluralise } from "@/lib/format";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

import { bannerPhotos } from "@/data/photos";
export const metadata = pageMetadata({
  title: "Locations",
  description: "Cities where you can rent a self-drive car or bike, with branches, pickup points and local driving notes.",
  path: "/locations",
});

export default function LocationsPage() {
  const cities = getCities();
  return (
    <>
      <PageHeader
        image={bannerPhotos.locations}
        title="Locations"
        intro="Collect from a branch or pickup point, or have the vehicle delivered. Each city page has local driving notes and trip ideas."
        crumbs={[{ name: "Locations", href: "/locations" }]}
      />
      <Section>
        <Container>
          <p className="mb-6 flex items-center gap-2 text-sm text-ink-muted">
            <SampleBadge /> The city list and branch addresses are sample data.
          </p>
          <ul className="grid gap-6 sm:grid-cols-2">
            {cities.map((city) => {
              const hubs = getHubs(city.slug);
              const branches = hubs.filter((h) => h.kind === "branch").length;
              const points = hubs.length - branches;
              return (
                <li key={city.slug} className="flex">
                  <Card className="group relative flex flex-1 flex-col p-6 transition-colors duration-200 focus-within:border-primary hover:border-primary">
                    <p className="text-sm font-semibold tracking-wide text-accent-strong uppercase">{city.state}</p>
                    <h2 className="mt-1 text-2xl font-semibold">
                      <Link
                        href={`/locations/${city.slug}`}
                        className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-hover:text-primary"
                      >
                        {city.name}
                      </Link>
                    </h2>
                    <p className="mt-3 flex-1 text-ink-muted">{city.content.headline}</p>
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                      <p className="flex items-center gap-2 text-sm text-ink-muted">
                        <MapPin aria-hidden className="size-4 text-accent-strong" />
                        {pluralise(branches, "branch", "branches")}
                        {points > 0 && `, ${pluralise(points, "pickup point")}`}
                      </p>
                      <ArrowRight aria-hidden className="size-5 text-primary transition-transform duration-200 group-hover:translate-x-0.5" />
                    </div>
                  </Card>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: cities.map((city, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: city.name,
            url: absoluteUrl(`/locations/${city.slug}`),
          })),
        }}
      />
    </>
  );
}
