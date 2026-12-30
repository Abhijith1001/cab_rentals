import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { ContactForm, GrievanceForm } from "@/components/content/contact-forms";
import { HubCard } from "@/components/content/hub-card";
import { JsonLd } from "@/components/seo/json-ld";
import { Alert } from "@/components/ui/feedback";
import { Card, Container, SampleBadge, Section, SectionHeader } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { business } from "@/config/business";
import { getCities, getHubs } from "@/lib/data/catalogue";
import { absoluteUrl, organizationSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact us",
  description: "Call, email or write to us. Branch addresses and opening hours, and how to raise a grievance.",
  path: "/contact",
});

export default function ContactPage() {
  const cities = getCities();
  const officer = business.grievanceOfficer;

  return (
    <>
      <PageHeader
        title="Contact us"
        intro="For a booking that has already started, call us: it's the fastest way to reach the team. For everything else, write to us and we'll reply by email."
        crumbs={[{ name: "Contact", href: "/contact" }]}
      />

      <Section aria-labelledby="reach-heading">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <SectionHeader id="reach-heading" title="Reach us" />
            <ul className="grid gap-4">
              <li>
                <Card className="flex items-start gap-4 p-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                    <Phone aria-hidden className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold">Phone</h3>
                    <a href={`tel:${business.phone}`} className="text-lg font-semibold text-primary underline-offset-4 hover:underline">
                      {business.phone}
                    </a>
                    <p className="text-sm text-ink-muted">For trips in progress, breakdowns and accidents.</p>
                  </div>
                </Card>
              </li>
              <li>
                <Card className="flex items-start gap-4 p-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                    <Mail aria-hidden className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <a href={`mailto:${business.email}`} className="text-lg font-semibold text-primary underline-offset-4 hover:underline">
                      {business.email}
                    </a>
                    <p className="text-sm text-ink-muted">For bookings, invoices and general questions.</p>
                  </div>
                </Card>
              </li>
              <li>
                <Card className="flex items-start gap-4 p-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                    <ShieldCheck aria-hidden className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold">Complaints</h3>
                    <p className="text-ink-muted">
                      Not happy with how we handled something?{" "}
                      <a href="#grievance" className="font-semibold text-primary underline underline-offset-4">
                        Raise a grievance
                      </a>
                      .
                    </p>
                  </div>
                </Card>
              </li>
            </ul>
          </div>
          <div>
            <SectionHeader id="form-heading" title="Send us a message" />
            <Card className="p-6">
              <ContactForm cities={cities.map((c) => ({ value: c.slug, label: c.name }))} />
            </Card>
          </div>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="branches-heading">
        <Container>
          <SectionHeader
            id="branches-heading"
            title="Branches"
            intro={
              <span className="flex flex-wrap items-center gap-2">
                Staffed branches by city. Pickup points are listed on each city page. <SampleBadge />
              </span>
            }
          />
          <div className="grid gap-12">
            {cities.map((city) => {
              const branches = getHubs(city.slug).filter((h) => h.kind === "branch");
              if (!branches.length) return null;
              return (
                <section key={city.slug} aria-labelledby={`branches-${city.slug}`}>
                  <h3 id={`branches-${city.slug}`} className="mb-4 flex items-center gap-2 text-xl font-semibold">
                    <MapPin aria-hidden className="size-5 text-accent-strong" />
                    {city.name}
                  </h3>
                  <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {branches.map((hub) => (
                      <li key={hub.id}>
                        <HubCard hub={hub} headingLevel="h4" />
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section id="grievance" aria-labelledby="grievance-heading" className="scroll-mt-24">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <SectionHeader
              id="grievance-heading"
              eyebrow="Grievance redressal"
              title="Raise a grievance"
              intro="If we haven't resolved a complaint to your satisfaction, write to our grievance officer. Every grievance gets a ticket number."
            />
            <Card className="p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-strong">
                  <ShieldCheck aria-hidden className="size-5" />
                </span>
                <h3 className="text-lg font-semibold">Grievance officer</h3>
              </div>
              <dl className="mt-5 grid gap-4">
                <div>
                  <dt className="text-sm font-semibold text-ink-muted">Name</dt>
                  <dd>{officer.name}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-ink-muted">Email</dt>
                  <dd>
                    <a href={`mailto:${officer.email}`} className="font-semibold text-primary underline-offset-4 hover:underline">
                      {officer.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-ink-muted">Postal address</dt>
                  <dd>{officer.postalAddress}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-ink-muted">Response</dt>
                  <dd>
                    Acknowledged within {officer.acknowledgeWithinHours} hours, with a timeline for resolution.
                  </dd>
                </div>
              </dl>
            </Card>
            <Alert tone="warning" title="Draft for legal review" className="mt-4">
              The grievance process and response times must be confirmed by a lawyer before launch.
            </Alert>
          </div>
          <div>
            <h3 className="mb-4 text-2xl font-semibold">Grievance form</h3>
            <Card className="p-6">
              <GrievanceForm />
            </Card>
          </div>
        </Container>
      </Section>

      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "ContactPage", name: "Contact us", url: absoluteUrl("/contact") },
          organizationSchema(),
        ]}
      />
    </>
  );
}
