import { CalendarClock, Gift, Receipt, Sparkles } from "lucide-react";
import { BenefitGrid, Steps } from "@/components/programmes/blocks";
import { LoyaltyJoinForm } from "@/components/programmes/membership-forms";
import { FaqList } from "@/components/ui/faq-list";
import { Card, Container, SampleBadge, Section, SectionHeader } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { getProgrammeFaqs } from "@/lib/data/programmes";
import { formatINR } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Loyalty points",
  description:
    "Earn points on every completed car and bike rental and use them to pay for part of your next trip. Free to join.",
  path: "/loyalty",
});

/* SAMPLE rules for the demo; confirm before launch. */
const POINTS_PER_100 = 5;
const PAISE_PER_POINT = 100;
const example = { rentalPaise: 480000, depositPaise: 500000 };

export default function LoyaltyPage() {
  const earned = Math.floor(example.rentalPaise / 10000) * POINTS_PER_100;
  const worth = earned * PAISE_PER_POINT;

  return (
    <>
      <PageHeader
        crumbs={[{ name: "Loyalty", href: "/loyalty" }]}
        eyebrow="Loyalty"
        title="Points on every trip"
        intro="Earn points each time you complete a rental, then use them to pay for part of your next one. Joining is free."
      />

      <Section aria-labelledby="loyalty-benefits">
        <Container>
          <SectionHeader id="loyalty-benefits" title="Why join" />
          <BenefitGrid
            columns={4}
            items={[
              { icon: Receipt, title: "Points on rentals", body: "Earn on the rental charges of every completed car or bike booking." },
              { icon: Gift, title: "Pay with points", body: "Use points at checkout to reduce the rental charges before tax." },
              { icon: CalendarClock, title: "A year to use them", body: "Points last 12 months, and we remind you before any expire." },
              { icon: Sparkles, title: "No catches", body: "No fee to join and no minimum spend to stay a member." },
            ]}
          />
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="loyalty-how">
        <Container>
          <SectionHeader
            id="loyalty-how"
            title="How points work"
            intro={
              <span className="flex flex-wrap items-center gap-2">
                The rates below are sample figures for this demo. <SampleBadge />
              </span>
            }
          />
          <Steps
            steps={[
              { title: "Earn", body: `${POINTS_PER_100} points for every ${formatINR(10000)} of rental charges, once the trip is completed.` },
              { title: "Collect", body: "Points show in your account the day after you return the vehicle." },
              { title: "Redeem", body: `Each point is worth ${formatINR(PAISE_PER_POINT)} off the rental charges of a future booking.` },
            ]}
          />
          <Card className="mt-10 p-6">
            <h3 className="text-xl font-semibold">A worked example</h3>
            <dl className="mt-4 grid gap-3 sm:max-w-lg">
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Rental charges for a weekend</dt>
                <dd className="font-semibold">{formatINR(example.rentalPaise)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Refundable deposit (earns no points)</dt>
                <dd className="font-semibold">{formatINR(example.depositPaise)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">
                  Points earned ({formatINR(example.rentalPaise)} ÷ {formatINR(10000)} × {POINTS_PER_100})
                </dt>
                <dd className="font-semibold">{earned} points</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-border pt-3">
                <dt className="font-semibold">Value on your next booking</dt>
                <dd className="font-heading text-xl font-bold text-primary">{formatINR(worth)} off</dd>
              </div>
            </dl>
            <p className="mt-4 text-sm text-ink-muted">
              Tax, deposits, fuel, fines and damage charges never earn points.
            </p>
          </Card>
        </Container>
      </Section>

      <Section aria-labelledby="loyalty-join">
        <Container className="max-w-4xl">
          <SectionHeader id="loyalty-join" title="Join for free" intro="Use the mobile number you book with, so your trips earn points." />
          <LoyaltyJoinForm />
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="loyalty-faq">
        <Container className="max-w-3xl">
          <SectionHeader id="loyalty-faq" title="Loyalty questions" />
          <FaqList faqs={getProgrammeFaqs("loyalty")} withSchema />
        </Container>
      </Section>
    </>
  );
}
