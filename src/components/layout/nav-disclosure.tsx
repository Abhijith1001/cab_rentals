"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useId, useRef, useState } from "react";
import type { NavLink } from "@/config/navigation";
import { cn } from "@/lib/format";

/**
 * A disclosure (button + panel of links), not an ARIA menu: links stay
 * plain links in tab order. Closes on Escape, outside click, focus leaving,
 * and navigation.
 */
type Props = {
  label: string;
  links: NavLink[];
  columns?: 1 | 2;
};

/** The current address is read inside Suspense; see NavLinks. */
export function NavDisclosure(props: Props) {
  return (
    <Suspense fallback={<Disclosure {...props} pathname="" />}>
      <CurrentDisclosure {...props} />
    </Suspense>
  );
}

function CurrentDisclosure(props: Props) {
  return <Disclosure {...props} pathname={usePathname()} />;
}

function Disclosure({ label, links, columns = 1, pathname }: Props & { pathname: string }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [lastPath, setLastPath] = useState(pathname);

  // Close after navigation (adjusting state during render, not in an effect).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const active = pathname !== "" && links.some((l) => pathname.startsWith(l.href));

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "inline-flex h-12 items-center gap-1 rounded-xl px-3 font-semibold transition-colors duration-200 hover:bg-primary-soft hover:text-primary",
          (open || active) && "text-primary",
        )}
      >
        {label}
        <ChevronDown aria-hidden className={cn("size-4 transition-transform duration-200", open && "rotate-180")} />
      </button>
      <div
        id={panelId}
        hidden={!open}
        className={cn(
          "absolute top-full right-0 z-50 mt-2 rounded-card border border-border bg-surface p-2 shadow-[0_16px_40px_-12px_rgba(27,31,59,0.25)]",
          columns === 2 ? "w-[34rem]" : "w-72",
        )}
      >
        <ul className={cn("grid gap-1", columns === 2 && "grid-cols-2")}>
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="block rounded-xl px-3 py-2.5 transition-colors duration-200 hover:bg-primary-soft"
              >
                <span className="block font-semibold">{link.label}</span>
                {link.description && <span className="block text-sm text-ink-muted">{link.description}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
