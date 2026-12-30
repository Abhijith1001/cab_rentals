import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { type RentalBikeOption, TourBookingForm } from "@/components/programmes/tour-booking-form";
import { TourPageSkeleton } from "@/components/programmes/tour-skeleton";
import { Container, Section } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { categoryLabel, fromDailyPrice, fullName, getCity, getModels } from "@/lib/data/catalogue";
import { getTour, getTours } from "@/lib/data/programmes";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getTours().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTour(slug);
  if (!tour) return {};
  return pageMetadata({
    title: `Book ${tour.title}`,
    description: `Choose a departure, riders and a motorcycle for ${tour.title}.`,
    path: `/tours/${tour.slug}/book`,
    noindex: true,
  });
}

export default function TourBookPage({ params }: Props) {
  return (
    <Suspense fallback={<TourPageSkeleton withMedia={false} />}>
      <TourBookDetails params={params} />
    </Suspense>
  );
}

async function TourBookDetails({ params }: Props) {
  const { slug } = await params;
  const tour = getTour(slug);
  if (!tour) notFound();

  const cityName = getCity(tour.startCitySlug)?.name ?? tour.startCitySlug;
  const touring = getModels({ type: "bike" }).filter((m) => m.category === "adventure" || m.category === "cruiser");
  const inCity = touring.filter((m) => m.citySlugs.includes(tour.startCitySlug));
  const rentalBikes: RentalBikeOption[] = (inCity.length ? inCity : touring)
    .map((m) => ({
      slug: m.slug,
      label: fullName(m),
      category: categoryLabel[m.category],
      dailyPaise: fromDailyPrice(m.slug, inCity.length ? tour.startCitySlug : undefined),
    }))
    .filter((b) => b.dailyPaise > 0);

  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Tours", href: "/tours" },
          { name: tour.title, href: `/tours/${tour.slug}` },
          { name: "Book", href: `/tours/${tour.slug}/book` },
        ]}
        eyebrow="Book a tour"
        title={`Book ${tour.title}`}
        intro={`${tour.durationDays} days from ${cityName}. Choose a departure, how many riders and which motorcycle you'll ride.`}
      />
      <Section>
        <Container>
          <TourBookingForm
            tour={{ slug: tour.slug, title: tour.title, durationDays: tour.durationDays }}
            departures={tour.departures}
            rentalBikes={rentalBikes}
            startCityName={cityName}
          />
        </Container>
      </Section>
    </>
  );
}
