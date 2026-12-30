import { Skeleton } from "@/components/ui/feedback";
import { Container, Section } from "@/components/ui/layout";

/*
 * Suspense fallbacks for the dynamic content routes. They match the layout of
 * PageHeader and the section below it, so the page doesn't jump when the
 * URL-dependent part streams in.
 */

export function PageHeaderSkeleton({ withActions = false }: { withActions?: boolean }) {
  return (
    <div className="border-b border-border bg-surface">
      <Container className="py-8 sm:py-12">
        <Skeleton className="h-5 w-48" />
        <div className="mt-6 max-w-3xl">
          <Skeleton className="mb-3 h-4 w-28" />
          <Skeleton className="h-9 w-full max-w-xl sm:h-10" />
          <Skeleton className="mt-5 h-5 w-full" />
          <Skeleton className="mt-2 h-5 w-4/5" />
          {withActions && (
            <div className="mt-6 flex flex-wrap gap-3">
              <Skeleton className="h-12 w-48" />
              <Skeleton className="h-12 w-36" />
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}

function Loading({ label }: { label: string }) {
  return (
    <p role="status" className="sr-only">
      {label}
    </p>
  );
}

/** Header plus a grid of cards: blog lists and the city page. */
export function CardGridPageSkeleton({
  label = "Loading",
  cards = 6,
  withActions = false,
  withChips = false,
}: {
  label?: string;
  cards?: number;
  withActions?: boolean;
  withChips?: boolean;
}) {
  return (
    <>
      <Loading label={label} />
      <PageHeaderSkeleton withActions={withActions} />
      <Section>
        <Container>
          {withChips && (
            <div className="mb-8 flex flex-wrap gap-2">
              {Array.from({ length: 4 }, (_, i) => (
                <Skeleton key={i} className="h-10 w-28 rounded-full" />
              ))}
            </div>
          )}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: cards }, (_, i) => (
              <div key={i} className="overflow-hidden rounded-card border border-border bg-surface">
                <Skeleton className="aspect-[16/9] w-full rounded-none" />
                <div className="p-5">
                  <Skeleton className="h-5 w-24" />
                  <Skeleton className="mt-4 h-6 w-full" />
                  <Skeleton className="mt-2 h-4 w-5/6" />
                  <Skeleton className="mt-2 h-4 w-2/3" />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}

/** Header plus a single article column: blog posts. */
export function ArticlePageSkeleton({ label = "Loading article" }: { label?: string }) {
  return (
    <>
      <Loading label={label} />
      <PageHeaderSkeleton />
      <Section>
        <Container>
          <div className="mx-auto max-w-3xl">
            <Skeleton className="aspect-[16/9] w-full rounded-card" />
            <div className="mt-10 grid gap-3">
              <Skeleton className="h-7 w-2/3" />
              {Array.from({ length: 6 }, (_, i) => (
                <Skeleton key={i} className={i % 3 === 2 ? "h-4 w-3/4" : "h-4 w-full"} />
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
