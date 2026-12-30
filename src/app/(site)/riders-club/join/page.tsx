import { Suspense } from "react";
import { ClubJoinForm, ClubJoinFromUrl } from "@/components/programmes/membership-forms";
import { Container, Section } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { getCities } from "@/lib/data/catalogue";
import { getClubPlans } from "@/lib/data/programmes";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Join the riders' club",
  description: "Register for the riders' club: choose a plan and tell us about your riding.",
  path: "/riders-club/join",
  noindex: true,
});

export default function ClubJoinPage() {
  const plans = getClubPlans().map((p) => ({
    id: p.id,
    name: p.name,
    pricePaise: p.pricePaise,
    durationMonths: p.durationMonths,
  }));
  const cities = getCities().map((c) => ({ slug: c.slug, name: c.name }));

  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Riders' club", href: "/riders-club" },
          { name: "Join", href: "/riders-club/join" },
        ]}
        eyebrow="Riders' club"
        title="Join the riders' club"
        intro="It takes about three minutes. We ask about your riding so ride leaders can plan group rides that suit everyone."
      />
      <Section>
        <Container className="max-w-4xl">
          <Suspense fallback={<ClubJoinForm plans={plans} cities={cities} />}>
            <ClubJoinFromUrl plans={plans} cities={cities} />
          </Suspense>
        </Container>
      </Section>
    </>
  );
}
