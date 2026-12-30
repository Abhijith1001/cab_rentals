import { Clock, Route, Users, Wallet } from "lucide-react";
import { BenefitGrid, Steps } from "@/components/programmes/blocks";
import { CarpoolBrowser } from "@/components/programmes/carpool-browser";
import { FaqList } from "@/components/ui/faq-list";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { getCities } from "@/lib/data/catalogue";
import { getCarpoolRoutes, getCarpoolSeatCounts, getCarpoolWeeks, getProgrammeFaqs } from "@/lib/data/programmes";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Weekday office carpool",
  description:
    "Book a seat for the week on a driven carpool between home and office areas, Monday to Friday, at fixed times. Routes in each of our cities.",
  path: "/carpool",
});

export default function CarpoolPage() {
  const routes = getCarpoolRoutes();
  const withRoutes = new Set(routes.map((r) => r.citySlug));
  const cities = getCities()
    .filter((c) => withRoutes.has(c.slug))
    .map((c) => ({ slug: c.slug, name: c.name }));

  return (
    <>
      <PageHeader
        crumbs={[{ name: "Carpool", href: "/carpool" }]}
        eyebrow="Weekday carpool"
        title="A seat to the office, booked by the week"
        intro="Fixed routes between home areas and office districts, with a driver from our team. Book a seat for the week and travel at the same time every weekday."
      />

      <Section aria-labelledby="cp-why">
        <Container>
          <SectionHeader id="cp-why" title="How the carpool works" />
          <BenefitGrid
            columns={4}
            items={[
              { icon: Route, title: "Fixed stops", body: "Each route has named pickup points, in order, so you always know where to wait." },
              { icon: Clock, title: "Fixed times", body: "Outbound in the morning, return in the evening, Monday to Friday." },
              { icon: Users, title: "Up to six riders", body: "A comfortable car with one seat per rider. No standing, no squeezing in." },
              { icon: Wallet, title: "One weekly price", body: "Pay for the week, whichever stops you use on the route." },
            ]}
          />
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="cp-steps">
        <Container>
          <SectionHeader id="cp-steps" title="Three steps to a seat" />
          <Steps
            steps={[
              { title: "Pick your route", body: "Choose a city and week, and check the stops on the route." },
              { title: "Choose a departure", body: "See how many seats are left on each morning and evening ride." },
              { title: "Reserve", body: "Tell us your pickup and drop-off stops. We confirm by message." },
            ]}
          />
        </Container>
      </Section>

      <Section aria-labelledby="cp-book">
        <Container>
          <SectionHeader
            id="cp-book"
            title="Reserve a weekly seat"
            intro="Online payment arrives in Phase 3. For now, reserving saves your seat request in this demo."
          />
          <CarpoolBrowser cities={cities} routes={routes} seatCounts={getCarpoolSeatCounts()} weeks={getCarpoolWeeks()} />
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="cp-faq">
        <Container className="max-w-3xl">
          <SectionHeader id="cp-faq" title="Carpool questions" />
          <FaqList faqs={getProgrammeFaqs("carpool")} withSchema />
        </Container>
      </Section>
    </>
  );
}
