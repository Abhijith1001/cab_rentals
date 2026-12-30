import { Container, Section } from "@/components/ui/layout";
import { Skeleton } from "@/components/ui/feedback";

/** Placeholder for the tour pages while the slug resolves; mirrors PageHeader + first section. */
export function TourPageSkeleton({ withMedia = true }: { withMedia?: boolean }) {
  return (
    <div role="status" aria-label="Loading tour">
      <div className="border-b border-border bg-surface">
        <Container className="py-8 sm:py-12">
          <Skeleton className="h-4 w-48" />
          <div className="mt-6 max-w-3xl">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="mt-3 h-10 w-3/4" />
            <Skeleton className="mt-4 h-5 w-full" />
            <Skeleton className="mt-2 h-5 w-2/3" />
            <Skeleton className="mt-6 h-12 w-40" />
          </div>
          {withMedia && (
            <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
              <Skeleton className="aspect-[2/1] w-full rounded-card" />
              <div className="grid content-center gap-4">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-16 w-full" />
              </div>
            </div>
          )}
        </Container>
      </div>
      <Section>
        <Container className="grid gap-4">
          <Skeleton className="h-8 w-56" />
          <Skeleton className="h-32 w-full rounded-card" />
          <Skeleton className="h-32 w-full rounded-card" />
        </Container>
      </Section>
    </div>
  );
}
