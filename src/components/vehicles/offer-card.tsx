import { Tag } from "lucide-react";
import Link from "next/link";
import { Badge, SampleBadge } from "@/components/ui/layout";
import { formatDate } from "@/lib/format";
import type { Offer } from "@/types";

export function offerHeadline(offer: Offer): string {
  return offer.discount.kind === "percent"
    ? `${offer.discount.bps / 100}% off`
    : `₹${(offer.discount.paise / 100).toLocaleString("en-IN")} off`;
}

export function OfferCard({ offer, headingLevel: Heading = "h3" }: { offer: Offer; headingLevel?: "h2" | "h3" }) {
  return (
    <article className="group relative flex flex-col rounded-card border border-border bg-surface p-5 transition-colors duration-200 hover:border-primary">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-heading text-2xl font-bold text-primary">
          <Tag aria-hidden className="size-5 text-accent" />
          {offerHeadline(offer)}
        </span>
        {offer.sample && <SampleBadge />}
      </div>
      <Heading className="mt-3 text-lg font-semibold">
        <Link href={`/deals#${offer.slug}`} className="after:absolute after:inset-0 after:content-['']">
          {offer.title}
        </Link>
      </Heading>
      <p className="mt-1 flex-1 text-ink-muted">{offer.summary}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
        {offer.code ? <Badge tone="primary">Code {offer.code}</Badge> : <Badge tone="accent">Applied automatically</Badge>}
        <span className="text-ink-muted">Until {formatDate(offer.validTo)}</span>
      </div>
    </article>
  );
}
