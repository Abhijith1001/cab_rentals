import Link from "next/link";
import { Wordmark } from "@/components/brand/wordmark";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { business } from "@/config/business";
import { moreNav, primaryNav } from "@/config/navigation";
import { getCities } from "@/lib/data/catalogue";
import { MobileNav } from "./mobile-nav";
import { NavDisclosure } from "./nav-disclosure";
import { NavLinks } from "./nav-links";

export function SiteHeader() {
  const cityLinks = [
    ...getCities().map((c) => ({ href: `/locations/${c.slug}`, label: c.name })),
    { href: "/locations", label: "All locations" },
  ];

  return (
    <>
      <p className="bg-ink px-4 py-2 text-center text-sm text-white">
        Demo site: vehicles, prices and availability are sample data.
      </p>
      <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/85">
        <Container className="flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          <Link href="/" className="rounded-lg" aria-label={`${business.name}, home`}>
            <Wordmark />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            <NavLinks links={primaryNav} />
            <NavDisclosure label="Locations" links={cityLinks} />
            <NavDisclosure label="More" links={moreNav} columns={2} />
          </nav>
          <div className="flex items-center gap-2">
            <ButtonLink href="/login" variant="secondary" size="sm" className="hidden lg:inline-flex">
              Sign in
            </ButtonLink>
            <MobileNav primary={primaryNav} more={moreNav} cities={cityLinks} />
          </div>
        </Container>
      </header>
    </>
  );
}
