import { Award, Gauge, KeyRound, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { VehicleCard } from "@/components/vehicles/vehicle-card";
import { getModels, summarise } from "@/lib/data/catalogue";
import { pageMetadata } from "@/lib/seo";

import { bannerPhotos } from "@/data/photos";
export const metadata = pageMetadata({
  title: "Luxury cars and superbikes",
  description: "Premium sedans and big-capacity motorcycles for special occasions and experienced riders. Higher deposit, stricter eligibility.",
  path: "/luxury",
});

const terms = [
  { icon: KeyRound, title: "Stricter eligibility", body: "Drivers 25 and over with at least 3 years of licence history. Big bikes need a motorcycle licence held for 3 years." },
  { icon: ShieldCheck, title: "Higher deposit", body: "A larger refundable deposit, shown on each vehicle, released after the return inspection." },
  { icon: Gauge, title: "Daily distance limits", body: "Luxury packages include a daily distance; extra kilometres are charged per km." },
  { icon: Award, title: "Prepared for you", body: "Every handover includes a walkaround of controls and features before you set off." },
];

export default function LuxuryPage() {
  const cars = getModels({ type: "car", luxury: true }).map((m) => summarise(m));
  const bikes = getModels({ type: "bike", luxury: true }).map((m) => summarise(m));

  return (
    <>
      <PageHeader
        image={bannerPhotos.luxury}
        crumbs={[{ name: "Luxury", href: "/luxury" }]}
        eyebrow="Luxury collection"
        title="For the drives that matter"
        intro="Premium sedans for a wedding, an anniversary or a client visit, and big motorcycles for riders who already know what they want."
      />
      <Section aria-labelledby="lux-terms">
        <Container>
          <h2 id="lux-terms" className="sr-only">How luxury rentals differ</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {terms.map(({ icon: Icon, title, body }) => (
              <li key={title} className="rounded-card border border-border bg-surface p-5">
                <Icon aria-hidden className="size-6 text-primary" />
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-1 text-ink-muted">{body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      {[
        { id: "lux-cars", title: "Luxury cars", list: cars },
        { id: "lux-bikes", title: "Superbikes", list: bikes },
      ].map((group, i) => (
        <Section key={group.id} tone={i === 0 ? "surface" : "plain"} aria-labelledby={group.id}>
          <Container>
            <SectionHeader id={group.id} title={group.title} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.list.map((v) => (
                <VehicleCard key={v.slug} vehicle={v} />
              ))}
            </div>
          </Container>
        </Section>
      ))}
      <Section tone="ink">
        <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-semibold">Planning an event or a group ride?</h2>
            <p className="mt-2 text-white/80">Tell us the dates and we&apos;ll check what we can arrange.</p>
          </div>
          <ButtonLink href="/contact" variant="inverse">
            Contact us
          </ButtonLink>
        </Container>
      </Section>
    </>
  );
}
