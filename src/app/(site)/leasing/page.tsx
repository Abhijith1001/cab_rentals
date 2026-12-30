import { Briefcase, CalendarRange, FileText, Wrench } from "lucide-react";
import { BenefitGrid, Steps } from "@/components/programmes/blocks";
import { type LeaseModel, LeasingForm } from "@/components/programmes/leasing-form";
import { FaqList } from "@/components/ui/faq-list";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { categoryLabel, fuelLabel, fullName, getCities, getModels, transmissionLabel } from "@/lib/data/catalogue";
import { getLeasingOptions, getProgrammeFaqs } from "@/lib/data/programmes";
import { pageMetadata } from "@/lib/seo";

import { bannerPhotos } from "@/data/photos";
export const metadata = pageMetadata({
  title: "Car leasing for people and businesses",
  description:
    "Lease a car for one to four years with servicing and insurance options. Choose a model, lease length and yearly kilometres, and we send a written quote.",
  path: "/leasing",
});

export default function LeasingPage() {
  const options = getLeasingOptions();
  const allowed = new Set(options.modelSlugs);
  const models: LeaseModel[] = getModels({ type: "car" })
    .filter((m) => allowed.has(m.slug))
    .map((m) => ({
      slug: m.slug,
      label: fullName(m),
      category: categoryLabel[m.category],
      specs: `${m.seats} seats · ${fuelLabel[m.fuel]} · ${transmissionLabel[m.transmission]}`,
      image: m.images[0],
    }));
  const cities = getCities().map((c) => ({ slug: c.slug, name: c.name }));

  return (
    <>
      <PageHeader
        image={bannerPhotos.leasing}
        crumbs={[{ name: "Leasing", href: "/leasing" }]}
        eyebrow="Leasing"
        title="Lease a car for one to four years"
        intro="For people who want a new car without buying one, and for businesses that need cars for their teams. Tell us what you need and we'll send a written quote."
      />

      <Section aria-labelledby="lease-why">
        <Container>
          <SectionHeader id="lease-why" title="What a lease can include" />
          <BenefitGrid
            columns={4}
            items={[
              { icon: CalendarRange, title: "Fixed monthly cost", body: "One payment a month for the whole lease, agreed before you sign." },
              { icon: Wrench, title: "Servicing options", body: "Add scheduled servicing, repairs and roadside help to the lease." },
              { icon: Briefcase, title: "For teams", body: "One agreement for several cars, with one monthly invoice." },
              { icon: FileText, title: "Clear end of lease", body: "Return the car, extend the lease or ask about buying it." },
            ]}
          />
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="lease-how">
        <Container>
          <SectionHeader id="lease-how" title="How to get a quote" />
          <Steps
            steps={[
              { title: "Tell us what you need", body: "Choose a car, how long you need it and how far you drive in a year." },
              { title: "Get a written quote", body: "We reply within two working days with the monthly cost and what's included." },
              { title: "Sign and drive", body: "Once you accept and we check your documents, we arrange delivery." },
            ]}
          />
        </Container>
      </Section>

      <Section aria-labelledby="lease-form">
        <Container>
          <SectionHeader
            id="lease-form"
            title="Ask for a leasing quote"
            intro="There are no prices on this page because each quote depends on the car, the terms and your profile."
          />
          <LeasingForm models={models} tenures={options.tenureMonths} yearlyKm={options.yearlyKm} cities={cities} />
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="lease-faq">
        <Container className="max-w-3xl">
          <SectionHeader id="lease-faq" title="Leasing questions" />
          <FaqList faqs={getProgrammeFaqs("leasing")} withSchema />
        </Container>
      </Section>
    </>
  );
}
