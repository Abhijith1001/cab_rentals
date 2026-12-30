import { LockKeyhole } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/feedback";
import { Container, Section } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Sign in",
  description: "Sign in to manage your bookings.",
  path: "/login",
  noindex: true,
});

export default function LoginPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Sign in", href: "/login" }]} title="Sign in" />
      <Section>
        <Container>
          <EmptyState icon={LockKeyhole} title="Accounts arrive in Phase 3" action={<ButtonLink href="/">Back to home</ButtonLink>}>
            Sign-in, demo accounts and your bookings are built in the accounts and payments phase.
          </EmptyState>
        </Container>
      </Section>
    </>
  );
}
