import { Suspense } from "react";
import { Container, Section } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { pageMetadata } from "@/lib/seo";
import { SearchSummary } from "./search-summary";

export const metadata = pageMetadata({
  title: "Search results",
  description: "Vehicles available for your trip.",
  path: "/search",
  noindex: true,
});

export default function SearchPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Search", href: "/search" }]} title="Available vehicles" />
      <Section>
        <Container>
          <Suspense fallback={null}>
            <SearchSummary />
          </Suspense>
        </Container>
      </Section>
    </>
  );
}
