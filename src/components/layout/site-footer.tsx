import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import { Wordmark } from "@/components/brand/wordmark";
import { Container } from "@/components/ui/layout";
import { business } from "@/config/business";
import { footerNav } from "@/config/navigation";
import { getCities } from "@/lib/data/catalogue";

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  const columns = [
    ...footerNav.slice(0, 2),
    { title: "Cities", links: getCities().map((c) => ({ href: `/locations/${c.slug}`, label: c.name })) },
    ...footerNav.slice(2),
  ];

  return (
    <footer className="mt-auto bg-ink text-white">
      <Container className="py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_3fr]">
          <div>
            <Wordmark inverse />
            <p className="mt-4 max-w-xs text-white/80">{business.tagline}</p>
            <ul className="mt-6 grid gap-2 text-white/90">
              <li>
                <a href={`tel:${business.phone}`} className="inline-flex min-h-6 items-center gap-2 hover:underline">
                  <Phone aria-hidden className="size-4" /> {business.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${business.email}`} className="inline-flex min-h-6 items-center gap-2 hover:underline">
                  <Mail aria-hidden className="size-4" /> {business.email}
                </a>
              </li>
            </ul>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="font-heading text-sm font-semibold tracking-wide text-primary-muted uppercase">
                  {col.title}
                </h2>
                <ul className="mt-3 grid gap-1">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-8 items-center text-white/85 transition-colors duration-200 hover:text-white hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-white/70 sm:flex-row sm:justify-between">
          <p>
            © <CopyrightYear /> {business.name}. All rights reserved.
          </p>
          <p>Every charge is itemised before you pay.</p>
        </div>
      </Container>
    </footer>
  );
}
