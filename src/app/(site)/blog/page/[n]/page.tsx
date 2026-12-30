import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import { BlogPagination, CategoryNav, PostGrid } from "@/components/content/post-card";
import { Container, Section } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { blogPageCount, getPostsPage } from "@/lib/data/content";
import { pageMetadata } from "@/lib/seo";
import { CardGridPageSkeleton } from "@/components/content/page-skeleton";

type Props = { params: Promise<{ n: string }> };

export function generateStaticParams() {
  const pages = Array.from({ length: blogPageCount() - 1 }, (_, i) => ({ n: String(i + 2) }));
  // Cache Components needs at least one param; a lone placeholder 404s below.
  return pages.length ? pages : [{ n: "2" }];
}

function parsePage(n: string) {
  const page = Number(n);
  return Number.isInteger(page) && String(page) === n ? page : NaN;
}

export async function generateMetadata({ params }: Props) {
  const { n } = await params;
  return pageMetadata({
    title: `Blog, page ${n}`,
    description: "Older rental guides, road-trip ideas and riding advice.",
    path: `/blog/page/${n}`,
  });
}

async function BlogPageNDetails({ params }: Props) {
  const { n } = await params;
  const page = parsePage(n);
  if (page === 1) permanentRedirect("/blog");
  const pageCount = blogPageCount();
  if (!Number.isInteger(page) || page < 1 || page > pageCount) notFound();

  return (
    <>
      <PageHeader
        title={`Blog, page ${page}`}
        intro="Older guides and trip ideas."
        crumbs={[
          { name: "Blog", href: "/blog" },
          { name: `Page ${page}`, href: `/blog/page/${page}` },
        ]}
      />
      <Section>
        <Container>
          <CategoryNav />
          <div className="mt-8">
            <PostGrid posts={getPostsPage(page)} />
          </div>
          <BlogPagination page={page} pageCount={pageCount} />
        </Container>
      </Section>
    </>
  );
}

/** The URL-independent shell; everything that reads `params` streams in. */
export default function BlogPageN({ params }: Props) {
  return (
    <Suspense fallback={<CardGridPageSkeleton label="Loading articles" withChips />}>
      <BlogPageNDetails params={params} />
    </Suspense>
  );
}
