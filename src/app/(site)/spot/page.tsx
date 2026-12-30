import { Clock, FileCheck2, MapPin } from "lucide-react";
import { Container, Section } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { SpotFinder } from "@/components/vehicles/spot-finder";
import { fromDailyPrice, getAllUnits, getCities, getHubs, getModels, summarise } from "@/lib/data/catalogue";
import { pageMetadata } from "@/lib/seo";

import { bannerPhotos } from "@/data/photos";
export const metadata = pageMetadata({
  title: "Spot booking: vehicles ready now",
  description: "Cars and bikes ready to collect within the hour at a branch near you. Pick one, upload your documents and go.",
  path: "/spot",
});

export default function SpotPage() {
  const cities = getCities().map((c) => ({ slug: c.slug, name: c.name, spotWindowMinutes: c.spotWindowMinutes }));
  const models = Object.fromEntries(getModels().map((m) => [m.slug, summarise(m)]));
  const units = getAllUnits().filter((u) => u.status === "active");
  const hubNames = Object.fromEntries(getHubs().map((h) => [h.id, h.name]));
  const cityPrices = Object.fromEntries(
    getModels().flatMap((m) => m.citySlugs.map((c) => [`${m.slug}:${c}`, fromDailyPrice(m.slug, c)])),
  );

  return (
    <>
      <PageHeader
        image={bannerPhotos.spot}
        crumbs={[{ name: "Spot booking", href: "/spot" }]}
        eyebrow="Spot booking"
        title="Ready to drive within the hour"
        intro="These vehicles are free right now and can be prepared at a branch near you within each city's spot window. Documents already approved? You could be on the road in minutes."
      />
      <Section>
        <Container className="grid gap-10">
          <ul className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: Clock, title: "Ready soon", body: "Each listing shows the earliest time it can be collected." },
              { icon: MapPin, title: "Nearest branch", body: "Collect from the branch or pickup point shown." },
              { icon: FileCheck2, title: "Documents first", body: "Licence and ID need approval before handover." },
            ].map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-3 rounded-card border border-border bg-surface p-5">
                <Icon aria-hidden className="size-6 shrink-0 text-primary" />
                <span>
                  <span className="block font-semibold">{title}</span>
                  <span className="text-ink-muted">{body}</span>
                </span>
              </li>
            ))}
          </ul>
          <SpotFinder cities={cities} units={units} models={models} hubNames={hubNames} cityPrices={cityPrices} />
        </Container>
      </Section>
    </>
  );
}
