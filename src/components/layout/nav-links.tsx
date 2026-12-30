"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import type { NavLink } from "@/config/navigation";
import { cn } from "@/lib/format";

/**
 * The current address is URL data, so it is read inside Suspense: a page
 * rendered on request for a new address (a fallback shell) gets the links
 * without the current-page mark, and the mark streams in.
 */
export function NavLinks({ links }: { links: NavLink[] }) {
  return (
    <Suspense fallback={<NavLinksView links={links} pathname="" />}>
      <CurrentNavLinks links={links} />
    </Suspense>
  );
}

function CurrentNavLinks({ links }: { links: NavLink[] }) {
  return <NavLinksView links={links} pathname={usePathname()} />;
}

function NavLinksView({ links, pathname }: { links: NavLink[]; pathname: string }) {
  return (
    <>
      {links.map((link) => {
        const current = pathname === link.href || pathname.startsWith(`${link.href}/`);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={current ? "page" : undefined}
            className={cn(
              "inline-flex h-12 items-center rounded-xl px-3 font-semibold transition-colors duration-200 hover:bg-primary-soft hover:text-primary",
              current && "text-primary underline decoration-2 underline-offset-8",
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </>
  );
}
