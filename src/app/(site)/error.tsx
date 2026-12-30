"use client";

import { RotateCcw, TriangleAlert } from "lucide-react";
import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/layout";

export default function SiteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Section>
      <Container className="flex flex-col items-center py-10 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-danger-soft text-danger">
          <TriangleAlert aria-hidden className="size-8" />
        </span>
        <h1 className="mt-6 text-3xl font-bold">Something went wrong</h1>
        <p className="mt-3 max-w-md text-lg text-ink-muted">
          This page didn&apos;t load properly. Trying again usually fixes it.
          {error.digest && <span className="mt-2 block text-sm">Reference: {error.digest}</span>}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button onClick={reset}>
            <RotateCcw aria-hidden /> Try again
          </Button>
          <ButtonLink href="/" variant="secondary">
            Go to the home page
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
