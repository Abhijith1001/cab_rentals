import { Newspaper } from "lucide-react";
import { BlogPagination, CategoryNav, PostGrid } from "@/components/content/post-card";
import { JsonLd } from "@/components/seo/json-ld";
import { EmptyState } from "@/components/ui/feedback";
import { Container, Section } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { business } from "@/config/business";
import { blogPageCount, getPostsPage } from "@/lib/data/content";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Blog",
  description: "Rental guides, road-trip ideas and riding advice for self-drive cars and bikes in India.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getPostsPage(1);
  return (
    <>
      <PageHeader
        title="Blog"
        intro="Practical guides to renting, road trips from our cities, and advice for riders."
        crumbs={[{ name: "Blog", href: "/blog" }]}
      />
      <Section>
        <Container>
          <CategoryNav />
          <div className="mt-8">
            {posts.length ? (
              <PostGrid posts={posts} />
            ) : (
              <EmptyState icon={Newspaper} title="No articles yet">
                New guides and trip ideas will appear here.
              </EmptyState>
            )}
          </div>
          <BlogPagination page={1} pageCount={blogPageCount()} />
        </Container>
      </Section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `${business.name} blog`,
          url: absoluteUrl("/blog"),
        }}
      />
    </>
  );
}
