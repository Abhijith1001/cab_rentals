"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useRef } from "react";
import { Wordmark } from "@/components/brand/wordmark";
import type { NavLink } from "@/config/navigation";
import { buttonClasses } from "@/components/ui/button";

/**
 * Below 1024px. Uses a modal <dialog>, which traps focus, closes on Escape
 * and returns focus to the menu button natively.
 */
type Props = {
  primary: NavLink[];
  more: NavLink[];
  cities: NavLink[];
};

/** The current address is read inside Suspense; see NavLinks. */
export function MobileNav(props: Props) {
  return (
    <Suspense fallback={<MobileNavView {...props} pathname="" />}>
      <CurrentMobileNav {...props} />
    </Suspense>
  );
}

function CurrentMobileNav(props: Props) {
  return <MobileNavView {...props} pathname={usePathname()} />;
}

function MobileNavView({ primary, more, cities, pathname }: Props & { pathname: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const close = () => dialogRef.current?.close();

  const group = (title: string, links: NavLink[]) => (
    <div>
      <h2 className="mb-2 text-sm font-semibold tracking-wide text-ink-muted uppercase">{title}</h2>
      <ul className="grid gap-1">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              onClick={close}
              aria-current={pathname === l.href ? "page" : undefined}
              className="flex min-h-12 items-center rounded-xl px-3 font-semibold hover:bg-primary-soft aria-[current=page]:text-primary"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="inline-flex size-12 items-center justify-center rounded-xl hover:bg-primary-soft lg:hidden"
        aria-label="Open menu"
        aria-haspopup="dialog"
      >
        <Menu aria-hidden className="size-6" />
      </button>
      <dialog
        ref={dialogRef}
        aria-label="Site menu"
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-sm bg-surface p-0 text-ink backdrop:bg-ink/50"
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
      >
        <div className="flex h-16 items-center justify-between border-b border-border px-4">
          <Wordmark />
          <button
            type="button"
            onClick={close}
            className="inline-flex size-12 items-center justify-center rounded-xl hover:bg-primary-soft"
            aria-label="Close menu"
          >
            <X aria-hidden className="size-6" />
          </button>
        </div>
        <div className="grid gap-6 overflow-y-auto p-4 pb-10">
          {group("Rent", primary)}
          {group("Cities", cities)}
          {group("More ways to ride", more)}
          <Link href="/login" onClick={close} className={buttonClasses("primary", "md", "w-full")}>
            Sign in
          </Link>
        </div>
      </dialog>
    </>
  );
}
