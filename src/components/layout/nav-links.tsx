"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavLink } from "@/config/navigation";
import { cn } from "@/lib/format";

export function NavLinks({ links }: { links: NavLink[] }) {
  const pathname = usePathname();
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
