import { Bike, HardHat, ShieldCheck, Truck } from "lucide-react";
import { Suspense } from "react";
import { BenefitGrid } from "@/components/programmes/blocks";
import { TourFilters, TourGrid } from "@/components/programmes/tour-filters";
import { ButtonLink } from "@/components/ui/button";
import { FaqList } from "@/components/ui/faq-list";
import { Container, SampleBadge, Section, SectionHeader } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { getCities } from "@/lib/data/catalogue";
import { getProgrammeFaqs, getTours } from "@/lib/data/programmes";
import { pageMetadata } from "@/lib/seo";

import { bannerPhotos } from "@/data/photos";
export const metadata = pageMetadata({
  title: "Guided motorcycle tours",
  description:
    "Small-group motorcycle tours from Bengaluru, Pune, Hyderabad and Jaipur, with a ride leader and back-up. Ride your own bike or rent one of ours.",
  path: "/tours",
});

export default function ToursPage() {
  const tours = getTours();
  const cityNames = Object.fromEntries(getCities().map((c) => [c.slug, c.name]));

  return (
    <>
      <PageHeader
        image={bannerPhotos.tours}
        crumbs={[{ name: "Tours", href: "/tours" }]}
        eyebrow="Motorcycle tours"
        title="Ride further, with a crew behind you"
        intro="Small-group tours from our cities, planned for the right season, with a ride leader up front. Bring your own motorcycle or rent one of ours."
        actions={<ButtonLink href="/riders-club" variant="secondary">Join the riders&apos; club</ButtonLink>}
      />

      <Section aria-labelledby="tours-list">
        <Container>
          <SectionHeader
            id="tours-list"
            title="Upcoming tours"
            intro={
              <span className="flex flex-wrap items-center gap-2">
                Filter by destination or the month you want to ride. <SampleBadge />
              </span>
            }
          />
          <Suspense fallback={<TourGrid tours={tours} cityNames={cityNames} />}>
            <TourFilters tours={tours} cityNames={cityNames} />
          </Suspense>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="tours-included">
        <Container>
          <SectionHeader id="tours-included" title="On every tour" />
          <BenefitGrid
            columns={4}
            items={[
              { icon: Bike, title: "A ride leader", body: "An experienced rider who knows the route sets the pace and briefs the group." },
              { icon: Truck, title: "Back-up on longer tours", body: "A support vehicle carries luggage and spares on tours of four days or more." },
              { icon: ShieldCheck, title: "Bike checks", body: "Every motorcycle, yours or ours, is checked before the group sets off." },
              { icon: HardHat, title: "Gear to rent", body: "Helmets, jackets and gloves are available if you don't have your own." },
            ]}
          />
        </Container>
      </Section>

      <Section aria-labelledby="tours-faq">
        <Container className="max-w-3xl">
          <SectionHeader id="tours-faq" title="Tour questions" />
          <FaqList faqs={getProgrammeFaqs("tours")} withSchema />
        </Container>
      </Section>
    </>
  );
}
