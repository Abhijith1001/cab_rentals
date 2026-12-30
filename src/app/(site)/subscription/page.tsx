import { CalendarClock, CarFront, ShieldCheck, Wrench } from "lucide-react";
import { BenefitGrid, Steps } from "@/components/programmes/blocks";
import { type PlanModel, SubscriptionPlanner } from "@/components/programmes/subscription-planner";
import { FaqList } from "@/components/ui/faq-list";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { fuelLabel, fullName, getCities, getModel, transmissionLabel } from "@/lib/data/catalogue";
import { getProgrammeFaqs, getSubscriptionPlans } from "@/lib/data/programmes";
import { pageMetadata } from "@/lib/seo";

import { bannerPhotos } from "@/data/photos";
export const metadata = pageMetadata({
  title: "Car subscription",
  description:
    "Keep one car for 3, 6 or 12 months for a single monthly fee that covers servicing, insurance and roadside help. Compare plans by city.",
  path: "/subscription",
});

export default function SubscriptionPage() {
  const plans = getSubscriptionPlans();
  const citySlugs = new Set(plans.map((p) => p.citySlug));
  const cities = getCities()
    .filter((c) => citySlugs.has(c.slug))
    .map((c) => ({ slug: c.slug, name: c.name }));

  const models: Record<string, PlanModel> = {};
  for (const slug of new Set(plans.map((p) => p.modelSlug))) {
    const model = getModel(slug);
    if (model) {
      models[slug] = {
        slug,
        label: fullName(model),
        seats: model.seats,
        fuel: fuelLabel[model.fuel],
        transmission: transmissionLabel[model.transmission],
      };
    }
  }

  return (
    <>
      <PageHeader
        image={bannerPhotos.subscription}
        crumbs={[{ name: "Subscription", href: "/subscription" }]}
        eyebrow="Car subscription"
        title="A car for the months you need it"
        intro="One monthly fee for one car, for three to twelve months. Servicing, insurance and roadside help are included, and there's no loan or resale to think about."
      />

      <Section aria-labelledby="sub-why">
        <Container>
          <SectionHeader id="sub-why" title="Why subscribe instead of buying" />
          <BenefitGrid
            columns={4}
            items={[
              { icon: CarFront, title: "No down payment", body: "A refundable deposit instead of a loan, returned after the final inspection." },
              { icon: Wrench, title: "Servicing included", body: "Scheduled servicing and repairs are booked and paid for by us." },
              { icon: ShieldCheck, title: "Insurance included", body: "Cover runs for the whole plan, on the policy's terms." },
              { icon: CalendarClock, title: "Short commitment", body: "Three months is the shortest plan. Longer plans have a lower monthly fee." },
            ]}
          />
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="sub-how">
        <Container>
          <SectionHeader id="sub-how" title="How it works" />
          <Steps
            steps={[
              { title: "Choose a plan", body: "Pick a city, start date, length and car below, then send your request." },
              { title: "We check your documents", body: "We call you to confirm the details and verify your licence, ID and address." },
              { title: "Drive for the whole plan", body: "We deliver the car. Pay monthly, and we look after servicing and repairs." },
            ]}
          />
        </Container>
      </Section>

      <Section aria-labelledby="sub-plan-title">
        <Container>
          <SectionHeader
            id="sub-plan-title"
            title="Build your plan"
            intro="Compare cars side by side, then send a request. Nothing is charged online."
          />
          <SubscriptionPlanner cities={cities} plans={plans} models={models} />
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="sub-faq">
        <Container className="max-w-3xl">
          <SectionHeader id="sub-faq" title="Subscription questions" />
          <FaqList faqs={getProgrammeFaqs("subscription")} withSchema />
        </Container>
      </Section>
    </>
  );
}
