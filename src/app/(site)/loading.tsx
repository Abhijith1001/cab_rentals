import { Skeleton } from "@/components/ui/feedback";
import { Container, Section } from "@/components/ui/layout";

export default function Loading() {
  return (
    <Section aria-busy="true" aria-label="Loading page">
      <Container className="grid gap-6">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-12 w-full max-w-xl" />
        <Skeleton className="h-6 w-full max-w-2xl" />
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <Skeleton key={i} className="h-72" />
          ))}
        </div>
      </Container>
    </Section>
  );
}
