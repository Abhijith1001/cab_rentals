import { AffiliateApplyForm } from "@/components/programmes/membership-forms";
import { Container, Section } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Apply to the affiliate programme",
  description: "Tell us about your audience and how you'd recommend us.",
  path: "/affiliate/apply",
  noindex: true,
});

export default function AffiliateApplyPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Affiliate", href: "/affiliate" },
          { name: "Apply", href: "/affiliate/apply" },
        ]}
        eyebrow="Affiliate programme"
        title="Apply to become an affiliate"
        intro="We review every application and reply within five working days."
      />
      <Section>
        <Container className="max-w-4xl">
          <AffiliateApplyForm />
        </Container>
      </Section>
    </>
  );
}
