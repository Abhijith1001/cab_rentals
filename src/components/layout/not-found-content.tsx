import { Compass } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/layout";

export function NotFoundContent() {
  return (
    <Section>
      <Container className="flex flex-col items-center py-10 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-primary-soft text-primary">
          <Compass aria-hidden className="size-8" />
        </span>
        <h1 className="mt-6 text-3xl font-bold sm:text-4xl">This page took a wrong turn</h1>
        <p className="mt-3 max-w-md text-lg text-ink-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Try one of these instead.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Go to the home page</ButtonLink>
          <ButtonLink href="/fleet" variant="secondary">
            Browse the fleet
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
