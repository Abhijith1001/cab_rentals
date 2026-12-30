import {
  ArrowRight,
  BadgeIndianRupee,
  CalendarClock,
  FileCheck2,
  MapPinned,
  MessageSquareText,
  ShieldCheck,
  Timer,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { BookingPanel } from "@/components/booking/booking-panel";
import { bookingPanelData } from "@/components/booking/panel-data";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { PhotoBackdrop } from "@/components/ui/page-header";
import { EmptyState } from "@/components/ui/feedback";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { OfferCard } from "@/components/vehicles/offer-card";
import { VehicleCard } from "@/components/vehicles/vehicle-card";
import { business } from "@/config/business";
import { bannerPhotos } from "@/data/photos";
import { getCities, getHubs, getModel, getOffers, summarise } from "@/lib/data/catalogue";
import { pluralise } from "@/lib/format";
import { absoluteUrl, organizationSchema } from "@/lib/seo";
import { HomeBlogHighlights } from "./home-blog-highlights";

export const metadata: Metadata = {
  title: { absolute: `${business.name} · Self-drive car and bike rental` },
  description:
    "Rent a self-drive car, bike or scooter by the hour, day or week. Choose your pickup and return, see every charge up front, and drive.",
  alternates: { canonical: "/" },
};

const FEATURED = [
  "hyundai-creta",
  "maruti-suzuki-swift",
  "toyota-innova-crysta",
  "royal-enfield-classic-350",
  "honda-activa",
  "royal-enfield-himalayan-450",
];

const benefits = [
  {
    icon: BadgeIndianRupee,
    title: "Every charge listed",
    body: "Rental, delivery, tax, discount and refundable deposit appear as separate lines before you pay.",
  },
  {
    icon: CalendarClock,
    title: "Hourly, daily or weekly",
    body: "Pick a package that fits the trip: a few hours in town, unlimited km for a road trip, or a weekly pack.",
  },
  {
    icon: MapPinned,
    title: "Branch or doorstep",
    body: "Collect from a branch or pickup point, or have the vehicle delivered for a fee based on distance.",
  },
  {
    icon: FileCheck2,
    title: "Documents checked once",
    body: "Upload your licence and ID once. When they're approved, later bookings skip that step.",
  },
];

const steps = [
  { title: "Choose your timeline", body: "City, pickup point, and when you collect and return." },
  { title: "Pick a vehicle and package", body: "See what's free for your dates and the full price." },
  { title: "Add documents and pay", body: "Upload your licence and ID, then pay online." },
  { title: "Collect and drive", body: "Show your original licence at handover and go." },
];

export default function HomePage() {
  const panel = bookingPanelData();
  const featured = FEATURED.map((slug) => getModel(slug)).filter((m) => m !== undefined).map((m) => summarise(m));
  const cities = getCities();
  const offers = getOffers().slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          { "@context": "https://schema.org", "@type": "WebSite", name: business.name, url: absoluteUrl("/") },
        ]}
      />

      {/* Split hero: headline left, booking panel right, over a photo. */}
      <div className="relative isolate overflow-hidden border-b border-border bg-ink">
        <PhotoBackdrop image={bannerPhotos.home} />
        <Container className="grid grid-cols-1 items-start gap-10 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-16 lg:py-24">
          <div className="text-white lg:mt-8 lg:photo-scrim">
            <p className="text-sm font-semibold tracking-wide text-accent-on-dark uppercase">Self-drive cars and bikes</p>
            <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Your vehicle, on your timeline.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/90">
              Tell us when you want to collect and when you&apos;ll be back. We show what&apos;s free for exactly
              that window, with every charge listed before you pay.
            </p>
            <ul className="mt-8 grid max-w-xl gap-3 sm:grid-cols-2">
              {[
                { icon: Timer, text: "From a few hours to several weeks" },
                { icon: ShieldCheck, text: "Refundable deposit, shown up front" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-4 py-3 font-semibold backdrop-blur-sm">
                  <Icon aria-hidden className="size-5 shrink-0 text-accent-on-dark" />
                  {text}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/fleet" variant="inverse">
                Browse the fleet
              </ButtonLink>
              <Link
                href="/spot"
                className="inline-flex h-12 items-center gap-2 rounded-xl px-6 font-semibold text-white transition-colors duration-200 hover:bg-white/10 [&_svg]:size-5"
              >
                Need it now? Spot booking <ArrowRight aria-hidden />
              </Link>
            </div>
          </div>
          <BookingPanel cities={panel.cities} hubs={panel.hubs} />
        </Container>
      </div>

      <Section aria-labelledby="benefits-title">
        <Container>
          <SectionHeader id="benefits-title" eyebrow="Why rent with us" title="Straightforward from booking to return" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map(({ icon: Icon, title, body }) => (
              <li key={title} className="rounded-card border border-border bg-surface p-6">
                <span className="grid size-12 place-items-center rounded-xl bg-primary-soft text-primary">
                  <Icon aria-hidden className="size-6" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-ink-muted">{body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="offers-title">
        <Container>
          <SectionHeader
            id="offers-title"
            eyebrow="Offers"
            title="Current deals"
            action={
              <ButtonLink href="/deals" variant="secondary" size="sm">
                All deals and weekly packs
              </ButtonLink>
            }
          />
          <div className="grid gap-4 md:grid-cols-3">
            {offers.map((offer) => (
              <OfferCard key={offer.slug} offer={offer} />
            ))}
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="featured-title">
        <Container>
          <SectionHeader
            id="featured-title"
            eyebrow="Featured"
            title="Popular with our customers"
            intro="A mix of city cars, family movers and bikes. Prices are the lowest daily rate across our cities."
            action={
              <ButtonLink href="/fleet" variant="secondary" size="sm">
                See the full fleet
              </ButtonLink>
            }
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((vehicle) => (
              <VehicleCard key={vehicle.slug} vehicle={vehicle} />
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="ink" aria-labelledby="how-title">
        <Container>
          <h2 id="how-title" className="text-2xl font-semibold sm:text-3xl">
            How it works
          </h2>
          <ol className="relative mt-10 grid gap-8 md:grid-cols-4 md:gap-6">
            <span aria-hidden className="absolute top-[11px] right-[12%] left-3 hidden h-0.5 bg-accent md:block" />
            {steps.map((step, i) => (
              <li key={step.title} className="relative pl-10 md:pl-0">
                <span
                  aria-hidden
                  className="absolute top-0 left-0 grid size-6 place-items-center rounded-full bg-white text-xs font-bold text-primary ring-4 ring-white/15 md:relative"
                >
                  {i + 1}
                </span>
                <h3 className="text-lg font-semibold md:mt-5">{step.title}</h3>
                <p className="mt-1 text-white/80">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section aria-labelledby="cities-title">
        <Container>
          <SectionHeader
            id="cities-title"
            eyebrow="Locations"
            title="Where you can rent"
            action={
              <ButtonLink href="/locations" variant="secondary" size="sm">
                All locations
              </ButtonLink>
            }
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cities.map((city) => {
              const hubCount = getHubs(city.slug).length;
              return (
                <li key={city.slug}>
                  <Link
                    href={`/locations/${city.slug}`}
                    className="group flex h-full flex-col rounded-card border border-border bg-surface p-5 transition-colors duration-200 hover:border-primary"
                  >
                    <span className="font-heading text-xl font-semibold group-hover:text-primary">{city.name}</span>
                    <span className="text-ink-muted">{city.state}</span>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      {pluralise(hubCount, "pickup location")}
                      <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="reviews-title">
        <Container>
          <SectionHeader
            id="reviews-title"
            eyebrow="Reviews"
            title="What customers say"
            intro="We only publish reviews written by customers after a completed trip."
          />
          <EmptyState icon={MessageSquareText} title="No reviews yet">
            Reviews appear here once customers complete trips and choose to share their experience.
          </EmptyState>
        </Container>
      </Section>

      <HomeBlogHighlights />
    </>
  );
}
