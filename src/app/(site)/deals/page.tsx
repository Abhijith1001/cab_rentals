import { CalendarRange } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge, Container, SampleBadge, Section, SectionHeader } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { offerHeadline } from "@/components/vehicles/offer-card";
import { business } from "@/config/business";
import { fromDailyPrice, fullName, getCities, getCity, getModel, getOffers, getWeeklyPacks } from "@/lib/data/catalogue";
import { formatDate, formatINR } from "@/lib/format";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import type { Offer } from "@/types";

import { bannerPhotos } from "@/data/photos";
export const metadata = pageMetadata({
  title: "Deals and weekly packs",
  description: "Current rental offers, coupon codes and weekly packs. Terms for every offer are listed in full.",
  path: "/deals",
});

const dayNames = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" } as const;

function eligibility(offer: Offer): string[] {
  const lines: string[] = [];
  lines.push(offer.appliesTo.length === 2 ? "Cars and bikes" : offer.appliesTo[0] === "car" ? "Cars only" : "Bikes only");
  if (offer.pickupDays) lines.push(`Pickup on ${offer.pickupDays.map((d) => dayNames[d]).join(", ")}`);
  if (offer.minDurationHours) lines.push(`Trips of ${offer.minDurationHours} hours or more`);
  if (offer.minRentalPaise) lines.push(`Rental of ${formatINR(offer.minRentalPaise)} or more`);
  if (offer.discount.kind === "percent" && offer.discount.maxPaise) lines.push(`Up to ${formatINR(offer.discount.maxPaise)} off`);
  lines.push(
    offer.cities === "all"
      ? "All cities"
      : offer.cities.map((c) => getCity(c)?.name ?? c).join(", "),
  );
  return lines;
}

export default function DealsPage() {
  const offers = getOffers();
  const cities = getCities();
  const packs = getWeeklyPacks();

  return (
    <>
      <JsonLd
        data={offers.map((o) => ({
          "@context": "https://schema.org",
          "@type": "Offer",
          name: o.title,
          description: o.summary,
          url: absoluteUrl(`/deals#${o.slug}`),
          validFrom: o.validFrom,
          validThrough: o.validTo,
          seller: { "@type": "Organization", name: business.name },
        }))}
      />
      <PageHeader
        image={bannerPhotos.deals}
        crumbs={[{ name: "Deals", href: "/deals" }]}
        title="Deals and weekly packs"
        intro="Offers without a code apply automatically at checkout when your trip qualifies. If more than one fits, you get the one that saves you most."
      />

      <Section aria-labelledby="offers-title">
        <Container>
          <SectionHeader id="offers-title" title="Current offers" />
          <ul className="grid gap-4 lg:grid-cols-2">
            {offers.map((offer) => (
              <li key={offer.slug} id={offer.slug} className="scroll-mt-28 rounded-card border border-border bg-surface p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-heading text-3xl font-bold text-primary">{offerHeadline(offer)}</p>
                    <h3 className="mt-1 text-xl font-semibold">{offer.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {offer.code ? <Badge tone="primary">Code {offer.code}</Badge> : <Badge tone="accent">Applied automatically</Badge>}
                    {offer.sample && <SampleBadge />}
                  </div>
                </div>
                <p className="mt-2 text-ink-muted">{offer.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Who it's for">
                  {eligibility(offer).map((line) => (
                    <li key={line} className="rounded-full bg-bg px-3 py-1 text-sm font-semibold">
                      {line}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex items-center gap-1.5 text-sm text-ink-muted">
                  <CalendarRange aria-hidden className="size-4" />
                  {formatDate(offer.validFrom)} to {formatDate(offer.validTo)}
                </p>
                <details className="mt-3">
                  <summary className="cursor-pointer font-semibold text-primary">Terms</summary>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-muted">
                    {offer.terms.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </details>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="packs-title" id="weekly-packs">
        <Container>
          <SectionHeader
            id="packs-title"
            eyebrow="Weekly packs"
            title="Seven days for less"
            intro="A weekly pack costs less than seven single days and includes a set distance. Extra hours after the week are charged at the hourly rate."
          />
          <div className="grid grid-cols-1 gap-8">
            {cities.map((city) => {
              const cityPacks = packs
                .filter((p) => p.citySlug === city.slug)
                .map((p) => ({ pack: p, model: getModel(p.modelSlug)! }))
                .filter((x) => x.model && !x.model.luxury)
                .sort((a, b) => a.pack.unitPricePaise - b.pack.unitPricePaise);
              if (!cityPacks.length) return null;
              return (
                <section key={city.slug} aria-labelledby={`packs-${city.slug}`}>
                  <div className="mb-3 flex items-center gap-2">
                    <h3 id={`packs-${city.slug}`} className="text-lg font-semibold">
                      {city.name}
                    </h3>
                    <SampleBadge />
                  </div>
                  <div className="relative overflow-x-auto rounded-card border border-border">
                    <table className="w-full min-w-[36rem] text-left">
                      <caption className="sr-only">Weekly packs in {city.name}</caption>
                      <thead className="border-b border-border bg-bg text-sm">
                        <tr>
                          <th scope="col" className="px-4 py-3 font-semibold">Vehicle</th>
                          <th scope="col" className="px-4 py-3 font-semibold">Weekly pack</th>
                          <th scope="col" className="px-4 py-3 font-semibold">7 single days</th>
                          <th scope="col" className="px-4 py-3 font-semibold">Distance included</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {cityPacks.map(({ pack, model }) => {
                          const seven = fromDailyPrice(model.slug, city.slug) * 7;
                          return (
                            <tr key={pack.id}>
                              <th scope="row" className="px-4 py-3 font-semibold">
                                <Link href={`/fleet/${model.slug}?city=${city.slug}`} className="underline-offset-4 hover:text-primary hover:underline">
                                  {fullName(model)}
                                </Link>
                              </th>
                              <td className="px-4 py-3 font-heading font-bold text-primary">{formatINR(pack.unitPricePaise)}</td>
                              <td className="px-4 py-3 text-ink-muted">
                                <s aria-label={`was ${formatINR(seven)}`}>{formatINR(seven)}</s>
                                <span className="ml-2 text-sm font-semibold text-accent-strong">
                                  save {formatINR(seven - pack.unitPricePaise)}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-sm">
                                {pack.includedKmPerUnit === null ? "Unlimited" : `${pack.includedKmPerUnit.toLocaleString("en-IN")} km`}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </section>
              );
            })}
          </div>
          <p className="mt-4 text-sm text-ink-muted">“7 single days” compares against the cheapest daily package for that vehicle in that city.</p>
        </Container>
      </Section>
    </>
  );
}
