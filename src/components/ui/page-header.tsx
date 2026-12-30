import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, type Crumb } from "@/lib/seo";
import { cn } from "@/lib/format";
import type { ImageAsset } from "@/types";
import { Container } from "./layout";
import { BannerCredit } from "./photo-credit";

export function Breadcrumbs({
  crumbs,
  className,
  inverted = false,
}: {
  crumbs: Crumb[];
  className?: string;
  /** Light text, for use over a dark photo banner. */
  inverted?: boolean;
}) {
  const all = [{ name: "Home", href: "/" }, ...crumbs];
  return (
    <>
      <nav aria-label="Breadcrumb" className={cn("text-sm", inverted ? "text-white/85" : "text-ink-muted", className)}>
        <ol className="flex flex-wrap items-center gap-1">
          {all.map((crumb, i) => {
            const last = i === all.length - 1;
            return (
              <li key={crumb.href} className="flex items-center gap-1">
                {last ? (
                  <span aria-current="page" className={cn("font-semibold", inverted ? "text-white" : "text-ink")}>
                    {crumb.name}
                  </span>
                ) : (
                  <>
                    <Link
                      href={crumb.href}
                      className={cn("underline-offset-4 hover:underline", inverted ? "hover:text-white" : "hover:text-primary")}
                    >
                      {crumb.name}
                    </Link>
                    <ChevronRight aria-hidden className="size-4" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(all)} />
    </>
  );
}

/**
 * A full-bleed photo behind a page's opening section. On small screens, where
 * text spans the width, an 80% ink overlay keeps white text above 7:1 on any
 * photo. On large screens the overlay is light and the text block carries its
 * own scrim (lg:photo-scrim), so the photo stays visible around it.
 */
export function PhotoBackdrop({ image }: { image: ImageAsset }) {
  return (
    <>
      <Image
        src={image.src}
        alt=""
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-ink/80 lg:bg-transparent lg:bg-linear-to-r lg:from-ink/45 lg:to-ink/15"
      />
      <BannerCredit image={image} />
    </>
  );
}

/** Top of every inner page: breadcrumbs, h1, intro and optional actions. */
export function PageHeader({
  title,
  intro,
  crumbs,
  eyebrow,
  actions,
  image,
  children,
}: {
  title: string;
  intro?: ReactNode;
  crumbs: Crumb[];
  eyebrow?: string;
  actions?: ReactNode;
  /** A banner photo. The header turns dark with light text over it. */
  image?: ImageAsset;
  children?: ReactNode;
}) {
  if (image) {
    return (
      <div className="relative isolate overflow-hidden border-b border-border bg-ink text-white">
        <PhotoBackdrop image={image} />
        <Container className="py-12 sm:py-20 lg:py-24">
          <div className="max-w-3xl lg:photo-scrim">
            <Breadcrumbs crumbs={crumbs} inverted />
            <div className="mt-8">
              {eyebrow && (
                <p className="mb-2 text-sm font-semibold tracking-wide text-accent-on-dark uppercase">{eyebrow}</p>
              )}
              <h1 className="text-3xl font-semibold text-white sm:text-5xl">{title}</h1>
              {intro && <div className="mt-4 text-lg text-white/90">{intro}</div>}
              {actions && <div className="mt-6 flex flex-wrap gap-3">{actions}</div>}
            </div>
          </div>
          {children}
        </Container>
      </div>
    );
  }
  return (
    <div className="border-b border-border bg-surface">
      <Container className="py-8 sm:py-12">
        <Breadcrumbs crumbs={crumbs} />
        <div className="mt-6 max-w-3xl">
          {eyebrow && (
            <p className="mb-2 text-sm font-semibold tracking-wide text-accent-strong uppercase">{eyebrow}</p>
          )}
          <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
          {intro && <div className="mt-4 text-lg text-ink-muted">{intro}</div>}
          {actions && <div className="mt-6 flex flex-wrap gap-3">{actions}</div>}
        </div>
        {children}
      </Container>
    </div>
  );
}
