import Image from "next/image";
import { Container, Section, SectionHeader } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { PhotoCredit } from "@/components/ui/photo-credit";
import { bannerPhotos, type BannerKey } from "@/data/photos";
import { fullName, getModels } from "@/lib/data/catalogue";
import { getPosts } from "@/lib/data/content";
import { getTours } from "@/lib/data/programmes";
import { pageMetadata } from "@/lib/seo";
import type { ImageAsset } from "@/types";

export const metadata = pageMetadata({
  title: "Image credits",
  description: "Who took the photos on this site, the licence each one is used under, and where to find the original.",
  path: "/image-credits",
});

const bannerPages: Record<BannerKey, string> = {
  home: "Home page",
  cars: "Cars",
  bikes: "Bikes",
  fleet: "Fleet",
  luxury: "Luxury",
  deals: "Deals",
  spot: "Spot booking",
  subscription: "Subscription",
  leasing: "Leasing",
  tours: "Tours",
  ridersClub: "Riders' club",
  locations: "Locations",
};

type Row = { usedOn: string; image: ImageAsset };

function CreditList({ rows }: { rows: Row[] }) {
  return (
    <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
      {rows.map(({ usedOn, image }) => (
        <li
          key={`${usedOn}-${image.src}`}
          className="grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-4 rounded-card border border-border bg-surface p-3"
        >
          <div className="aspect-[8/5] overflow-hidden rounded-lg bg-bg">
            <Image src={image.src} alt="" width={image.width} height={image.height} sizes="96px" className="size-full object-cover" />
          </div>
          <div className="min-w-0 text-sm">
            <p className="font-semibold">{usedOn}</p>
            <p className="mt-0.5 text-ink-muted">{image.alt}</p>
            <p className="mt-1 text-ink-muted">
              <PhotoCredit image={image} />
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function ImageCreditsPage() {
  const vehicles: Row[] = getModels().flatMap((m) => m.images.map((image) => ({ usedOn: fullName(m), image })));
  const banners: Row[] = (Object.keys(bannerPhotos) as BannerKey[]).map((key) => ({
    usedOn: `${bannerPages[key]} banner`,
    image: bannerPhotos[key],
  }));
  const covers: Row[] = [
    ...getTours().map((t) => ({ usedOn: `Tour: ${t.title}`, image: t.images[0] })),
    ...getPosts().map((p) => ({ usedOn: `Blog: ${p.title}`, image: p.cover })),
  ];

  return (
    <>
      <PageHeader
        crumbs={[{ name: "Image credits", href: "/image-credits" }]}
        title="Image credits"
        intro={
          <>
            <p>
              We use photos licensed from Pexels and Wikimedia Commons. Each entry names the photographer, links to the
              original, and links to its licence. Photos may be cropped or resized to fit the page.
            </p>
            <p className="mt-3">
              Vehicle photos show the make and model we list, not the exact vehicle you&apos;ll collect: colour, trim and
              model year can differ. Banner, tour and blog photos are illustrative.
            </p>
          </>
        }
      />
      <Section>
        <Container className="grid gap-14">
          <div>
            <SectionHeader title="Vehicles" intro={`${vehicles.length} photos across ${getModels().length} models.`} />
            <CreditList rows={vehicles} />
          </div>
          <div>
            <SectionHeader title="Page banners" />
            <CreditList rows={banners} />
          </div>
          <div>
            <SectionHeader title="Tours and blog" />
            <CreditList rows={covers} />
          </div>
        </Container>
      </Section>
    </>
  );
}
