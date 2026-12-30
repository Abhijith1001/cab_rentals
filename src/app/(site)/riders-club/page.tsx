import { CalendarDays, Check, Compass, Percent, Wrench } from "lucide-react";
import { BenefitGrid } from "@/components/programmes/blocks";
import { ButtonLink } from "@/components/ui/button";
import { FaqList } from "@/components/ui/faq-list";
import { Card, Container, SampleBadge, Section, SectionHeader } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { getClubPlans, getProgrammeFaqs } from "@/lib/data/programmes";
import { formatINR } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

import { bannerPhotos } from "@/data/photos";
export const metadata = pageMetadata({
  title: "Riders' club",
  description:
    "Monthly group rides, member discounts on bike rentals and early access to tour departures. Open to every rider with a motorcycle licence.",
  path: "/riders-club",
});

export default function RidersClubPage() {
  const plans = getClubPlans();

  return (
    <>
      <PageHeader
        image={bannerPhotos.ridersClub}
        crumbs={[{ name: "Riders' club", href: "/riders-club" }]}
        eyebrow="Riders' club"
        title="Ride with people who ride"
        intro="A club for motorcyclists in our cities: group rides every month, member prices on rentals, and first pick of tour dates. You don't need to own a bike."
        actions={<ButtonLink href="/riders-club/join">Join the club</ButtonLink>}
      />

      <Section aria-labelledby="club-benefits">
        <Container>
          <SectionHeader id="club-benefits" title="What members get" />
          <BenefitGrid
            columns={4}
            items={[
              { icon: CalendarDays, title: "Monthly group rides", body: "A planned ride from each city every month, with a ride leader and a briefing." },
              { icon: Percent, title: "Member prices", body: "A discount on every bike and scooter rental, applied when you book." },
              { icon: Compass, title: "Early tour access", body: "Rider Plus members see new tour departures a week before everyone else." },
              { icon: Wrench, title: "Workshops", body: "Hands-on sessions on chain care, tyre checks and roadside fixes." },
            ]}
          />
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="club-plans">
        <Container>
          <SectionHeader
            id="club-plans"
            title="Membership plans"
            intro={
              <span className="flex flex-wrap items-center gap-2">
                Prices include tax. <SampleBadge />
              </span>
            }
          />
          <ul className="grid gap-6 md:grid-cols-2">
            {plans.map((plan) => (
              <li key={plan.id}>
                <Card className="flex h-full flex-col overflow-hidden">
                  <div className="flex-1 p-6">
                    <h3 className="text-2xl font-semibold">{plan.name}</h3>
                    <ul className="mt-4 grid gap-3">
                      {plan.benefits.map((b) => (
                        <li key={b} className="flex gap-3">
                          <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-strong" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border bg-primary-soft px-6 py-4">
                    <p>
                      <span className="font-heading text-2xl font-bold text-primary">{formatINR(plan.pricePaise)}</span>
                      <span className="text-ink-muted"> for {plan.durationMonths} months</span>
                    </p>
                    <ButtonLink href={`/riders-club/join?plan=${plan.id}`} size="sm">
                      Join as {plan.name}
                    </ButtonLink>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section aria-labelledby="club-faq">
        <Container className="max-w-3xl">
          <SectionHeader id="club-faq" title="Club questions" />
          <FaqList faqs={getProgrammeFaqs("riders-club")} withSchema />
        </Container>
      </Section>
    </>
  );
}
