import { BadgeIndianRupee, Link2, LineChart, Megaphone } from "lucide-react";
import { BenefitGrid, Steps } from "@/components/programmes/blocks";
import { ButtonLink } from "@/components/ui/button";
import { FaqList } from "@/components/ui/faq-list";
import { Card, Container, SampleBadge, Section, SectionHeader } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { getProgrammeFaqs } from "@/lib/data/programmes";
import { formatINR } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Affiliate programme",
  description:
    "Earn a commission when people you refer complete a car or bike rental. For travel writers, creators, communities and travel businesses.",
  path: "/affiliate",
});

/* SAMPLE commission for the demo; confirm before launch. */
const RATE_BPS = 600;
const PAYOUT_MIN_PAISE = 100000;
const example = { rentalPaise: 640000 };

export default function AffiliatePage() {
  const commission = Math.round((example.rentalPaise * RATE_BPS) / 10000);

  return (
    <>
      <PageHeader
        crumbs={[{ name: "Affiliate", href: "/affiliate" }]}
        eyebrow="Affiliate programme"
        title="Recommend us, earn on every trip"
        intro="If your readers, followers or members rent cars and bikes, share your link and earn a commission on every completed trip they book."
        actions={<ButtonLink href="/affiliate/apply">Apply to join</ButtonLink>}
      />

      <Section aria-labelledby="aff-benefits">
        <Container>
          <SectionHeader id="aff-benefits" title="Why partner with us" />
          <BenefitGrid
            columns={4}
            items={[
              { icon: Link2, title: "Your own link and code", body: "Share a personal link or a code your audience types at checkout." },
              { icon: BadgeIndianRupee, title: "Commission on trips", body: "Earn a share of the rental charges on every completed booking." },
              { icon: LineChart, title: "Clear reporting", body: "See clicks, bookings and confirmed commission in one place." },
              { icon: Megaphone, title: "Ready-made material", body: "Use our route guides and city pages in what you share." },
            ]}
          />
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="aff-commission">
        <Container>
          <SectionHeader
            id="aff-commission"
            title="How commission works"
            intro={
              <span className="flex flex-wrap items-center gap-2">
                The rate below is a sample figure for this demo. <SampleBadge />
              </span>
            }
          />
          <Steps
            steps={[
              { title: "Share your link", body: "A referral counts if the customer books within 30 days of clicking it." },
              { title: "The trip is completed", body: `You earn ${RATE_BPS / 100}% of the rental charges, before tax. Deposits and fees don't count.` },
              { title: "Get paid monthly", body: `We pay by bank transfer once your confirmed balance reaches ${formatINR(PAYOUT_MIN_PAISE)}.` },
            ]}
          />
          <Card className="mt-10 p-6">
            <h3 className="text-xl font-semibold">An example</h3>
            <p className="mt-3 max-w-2xl text-ink-muted">
              A reader clicks your link and rents an SUV for a long weekend. The rental charges are{" "}
              <strong className="text-ink">{formatINR(example.rentalPaise)}</strong> before tax. When they return the car,{" "}
              <strong className="text-ink">{formatINR(commission)}</strong> ({RATE_BPS / 100}%) is added to your confirmed
              balance. If they cancel, no commission is due.
            </p>
          </Card>
        </Container>
      </Section>

      <Section aria-labelledby="aff-rules">
        <Container className="max-w-3xl">
          <SectionHeader id="aff-rules" title="Promotion rules" />
          <ul className="grid gap-3 text-ink-muted">
            <li>Say clearly, wherever you share your link, that you earn a commission.</li>
            <li>Don&apos;t bid on our brand name in paid search ads.</li>
            <li>Don&apos;t make claims about prices, availability or offers that aren&apos;t on our site.</li>
            <li>Don&apos;t share codes on coupon sites unless we&apos;ve agreed it in writing.</li>
          </ul>
          <div className="mt-8">
            <ButtonLink href="/affiliate/apply">Apply to join</ButtonLink>
          </div>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="aff-faq">
        <Container className="max-w-3xl">
          <SectionHeader id="aff-faq" title="Affiliate questions" />
          <FaqList faqs={getProgrammeFaqs("affiliate")} withSchema />
        </Container>
      </Section>
    </>
  );
}
