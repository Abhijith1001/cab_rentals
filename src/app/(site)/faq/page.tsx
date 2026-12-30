import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { FaqList } from "@/components/ui/faq-list";
import { Card, Container, Section } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { getFaqs, getFaqTopics } from "@/lib/data/content";
import { faqSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Frequently asked questions",
  description: "Answers about booking, documents, payments, deposits, cancellations and driving a rented car or bike.",
  path: "/faq",
});

export default function FaqPage() {
  const topics = getFaqTopics()
    .map((t) => ({ ...t, faqs: getFaqs(t.topic) }))
    .filter((t) => t.faqs.length > 0);

  return (
    <>
      <PageHeader
        title="Frequently asked questions"
        intro="Quick answers about renting with us. If yours isn't here, get in touch."
        crumbs={[{ name: "FAQ", href: "/faq" }]}
      />
      <Section>
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
          <nav aria-label="FAQ topics" className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="mb-3 text-sm font-semibold tracking-wide text-ink-muted uppercase">Topics</h2>
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {topics.map((t) => (
                <li key={t.topic}>
                  <a
                    href={`#${t.topic}`}
                    className="inline-flex min-h-10 items-center rounded-xl border border-border bg-surface px-4 font-semibold transition-colors duration-200 hover:border-primary hover:text-primary lg:w-full lg:border-transparent lg:bg-transparent lg:px-3"
                  >
                    {t.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid gap-12">
            {topics.map((t) => (
              <section key={t.topic} id={t.topic} aria-labelledby={`${t.topic}-heading`} className="scroll-mt-28">
                <h2 id={`${t.topic}-heading`} className="mb-4 text-2xl font-semibold">
                  {t.title}
                </h2>
                <FaqList faqs={t.faqs} />
              </section>
            ))}
            <Card className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold">Still have a question?</h2>
                <p className="text-ink-muted">Write to us and we&apos;ll reply by email.</p>
              </div>
              <ButtonLink href="/contact">Contact us</ButtonLink>
            </Card>
          </div>
        </Container>
      </Section>
      <JsonLd data={faqSchema(getFaqs())} />
    </>
  );
}
