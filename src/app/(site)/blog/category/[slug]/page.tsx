import { Newspaper } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CategoryNav, PostGrid } from "@/components/content/post-card";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/feedback";
import { Container, Section } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { getBlogCategories, getBlogCategory, getPosts } from "@/lib/data/content";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { CardGridPageSkeleton } from "@/components/content/page-skeleton";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getBlogCategories().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const category = getBlogCategory(slug);
  if (!category) return {};
  return pageMetadata({ title: `${category.name} · Blog`, description: category.description, path: `/blog/category/${slug}` });
}

async function BlogCategoryDetails({ params }: Props) {
  const { slug } = await params;
  const category = getBlogCategory(slug);
  if (!category) notFound();
  const posts = getPosts({ category: slug });

  return (
    <>
      <PageHeader
        title={category.name}
        eyebrow="Blog"
        intro={category.description}
        crumbs={[
          { name: "Blog", href: "/blog" },
          { name: category.name, href: `/blog/category/${slug}` },
        ]}
      />
      <Section>
        <Container>
          <CategoryNav active={slug} />
          <div className="mt-8">
            {posts.length ? (
              <PostGrid posts={posts} />
            ) : (
              <EmptyState
                icon={Newspaper}
                title={`No ${category.name.toLowerCase()} articles yet`}
                action={<ButtonLink href="/blog" variant="secondary">See all articles</ButtonLink>}
              >
                We haven&apos;t published anything in this category yet.
              </EmptyState>
            )}
          </div>
        </Container>
      </Section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: category.name,
          description: category.description,
          url: absoluteUrl(`/blog/category/${slug}`),
        }}
      />
    </>
  );
}

/** The URL-independent shell; everything that reads `params` streams in. */
export default function BlogCategoryPage({ params }: Props) {
  return (
    <Suspense fallback={<CardGridPageSkeleton label="Loading articles" withChips />}>
      <BlogCategoryDetails params={params} />
    </Suspense>
  );
}
