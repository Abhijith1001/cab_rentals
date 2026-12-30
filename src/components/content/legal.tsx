import type { ReactNode } from "react";
import { Alert } from "@/components/ui/feedback";
import { Container, Section } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { formatDate } from "@/lib/format";

/**
 * Fixed date the drafts were last edited. Change it whenever the text changes;
 * it is deliberately not computed, so the page doesn't claim a fresh update on
 * every build.
 */
export const LEGAL_LAST_UPDATED = "2026-12-30";

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

export function LegalPage({
  title,
  path,
  intro,
  sections,
}: {
  title: string;
  path: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHeader
        title={title}
        eyebrow="Legal"
        intro={intro}
        crumbs={[{ name: title, href: path }]}
      >
        <p className="mt-4 text-sm text-ink-muted">
          Last updated <time dateTime={LEGAL_LAST_UPDATED}>{formatDate(LEGAL_LAST_UPDATED)}</time>
        </p>
      </PageHeader>
      <Section>
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
          <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="mb-3 text-sm font-semibold tracking-wide text-ink-muted uppercase">On this page</h2>
            <ol className="grid gap-1 text-[0.9375rem]">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="flex min-h-10 items-center gap-2 rounded-lg px-2 text-ink-muted transition-colors duration-200 hover:bg-primary-soft hover:text-primary"
                  >
                    <span className="w-5 shrink-0 text-right font-semibold tabular-nums">{i + 1}.</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="max-w-3xl">
            <Alert tone="warning" title="Draft, pending legal review">
              This is a working draft written for the demo site. It is not legal advice and is not in force. A
              qualified lawyer must review and approve it, and fill in the bracketed details, before launch.
            </Alert>
            <div className="prose-copy mt-8">
              {sections.map((s, i) => (
                <section
                  key={s.id}
                  id={s.id}
                  aria-labelledby={`${s.id}-heading`}
                  className="scroll-mt-28 [&>*+*]:mt-4"
                >
                  <h2 id={`${s.id}-heading`}>
                    {i + 1}. {s.title}
                  </h2>
                  {s.body}
                </section>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
