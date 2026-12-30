import { BadgeCheck, FileLock2, MessageSquareQuote, ReceiptText } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Card, Container, Section, SectionHeader } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { business } from "@/config/business";
import { getCities } from "@/lib/data/catalogue";
import { getAboutCopy } from "@/lib/data/content";
import { absoluteUrl, organizationSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About us",
  description: `How ${business.name} rents self-drive cars and bikes: itemised prices, checked vehicles and careful handling of your documents.`,
  path: "/about",
});

const principleIcons = [ReceiptText, BadgeCheck, FileLock2, MessageSquareQuote];

export default function AboutPage() {
  const copy = getAboutCopy();
  const cities = getCities();

  return (
    <>
      <PageHeader title={`About ${business.name}`} intro={copy.intro} crumbs={[{ name: "About", href: "/about" }]} />

      <Section aria-labelledby="principles-heading">
        <Container>
          <SectionHeader id="principles-heading" eyebrow="How we work" title="What you can expect from us" />
          <ul className="grid gap-6 sm:grid-cols-2">
            {copy.principles.map((p, i) => {
              const Icon = principleIcons[i % principleIcons.length];
              return (
                <li key={p.title} className="flex">
                  <Card className="flex-1 p-6">
                    <span className="grid size-12 place-items-center rounded-full bg-primary-soft text-primary">
                      <Icon aria-hidden className="size-6" />
                    </span>
                    <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
                    <p className="mt-2 text-ink-muted">{p.body}</p>
                  </Card>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="steps-heading">
        <Container>
          <SectionHeader id="steps-heading" eyebrow="From booking to return" title="How renting works" />
          <div className="relative">
            <span aria-hidden className="absolute top-6 right-[16%] left-[16%] hidden h-0.5 bg-accent md:block" />
            <ol className="relative grid gap-8 md:grid-cols-3">
            {copy.howItWorks.map((step, i) => (
              <li key={step.title} className="relative flex gap-4 md:flex-col md:items-center md:text-center">
                <span className="relative grid size-12 shrink-0 place-items-center rounded-full bg-primary font-heading text-lg font-bold text-white ring-8 ring-surface">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1 text-ink-muted">{step.body}</p>
                </div>
              </li>
            ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="cities-heading">
        <Container>
          <SectionHeader
            id="cities-heading"
            title="Where we operate"
            intro="Each city has its own branches, pickup points and local driving notes."
          />
          <ul className="flex flex-wrap gap-3">
            {cities.map((city) => (
              <li key={city.slug}>
                <Link
                  href={`/locations/${city.slug}`}
                  className="inline-flex h-12 items-center rounded-xl border border-border bg-surface px-5 font-semibold transition-colors duration-200 hover:border-primary hover:text-primary"
                >
                  {city.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="ink" aria-labelledby="cta-heading">
        <Container className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="cta-heading" className="text-2xl font-semibold">
              Have a question first?
            </h2>
            <p className="mt-2 text-white/80">Our FAQ covers documents, payments, deposits and cancellations.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/faq" variant="inverse">
              Read the FAQ
            </ButtonLink>
            <ButtonLink href="/contact" variant="accent">
              Contact us
            </ButtonLink>
          </div>
        </Container>
      </Section>

      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "AboutPage", name: `About ${business.name}`, url: absoluteUrl("/about") },
          organizationSchema(),
        ]}
      />
    </>
  );
}
