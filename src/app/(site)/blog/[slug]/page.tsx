import Image from "next/image";
import { PhotoCredit } from "@/components/ui/photo-credit";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Markdown } from "@/components/content/markdown";
import { PostGrid } from "@/components/content/post-card";
import { JsonLd } from "@/components/seo/json-ld";
import { Container, SampleBadge, Section, SectionHeader } from "@/components/ui/layout";
import { PageHeader } from "@/components/ui/page-header";
import { business } from "@/config/business";
import { getBlogCategory, getPost, getPosts, getRelatedPosts } from "@/lib/data/content";
import { formatDate } from "@/lib/format";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { ArticlePageSkeleton } from "@/components/content/page-skeleton";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({ title: post.title, description: post.excerpt, path: `/blog/${slug}`, type: "article" });
}

async function BlogPostDetails({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const category = getBlogCategory(post.categorySlug);
  const related = getRelatedPosts(post);
  const path = `/blog/${slug}`;

  return (
    <>
      <PageHeader
        title={post.title}
        eyebrow={category?.name}
        intro={post.excerpt}
        crumbs={[
          { name: "Blog", href: "/blog" },
          ...(category ? [{ name: category.name, href: `/blog/category/${category.slug}` }] : []),
          { name: post.title, href: path },
        ]}
      >
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-muted">
          <span>
            By <span className="font-semibold text-ink">{post.author}</span>
          </span>
          <span>
            Published <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          </span>
          {post.updatedAt && (
            <span>
              Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
            </span>
          )}
          <span>{post.readingMinutes} min read</span>
          {post.sample && <SampleBadge />}
        </div>
      </PageHeader>

      <Section>
        <Container>
          <article className="mx-auto max-w-3xl">
            <figure>
              <Image
                src={post.cover.src}
                alt={post.cover.alt}
                width={post.cover.width}
                height={post.cover.height}
                sizes="(min-width: 768px) 768px, 100vw"
                preload
                fetchPriority="high"
                className="aspect-[16/9] w-full rounded-card border border-border object-cover"
              />
              <figcaption className="mt-2 text-sm text-ink-muted">
                <PhotoCredit image={post.cover} />
              </figcaption>
            </figure>
            <Markdown source={post.body} className="mt-10" />
          </article>
        </Container>
      </Section>

      {related.length > 0 && (
        <Section tone="surface" aria-labelledby="related-heading">
          <Container>
            <SectionHeader id="related-heading" title="Keep reading" />
            <PostGrid posts={related} headingLevel="h3" />
          </Container>
        </Section>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt ?? post.publishedAt,
          image: absoluteUrl(post.cover.src),
          author: { "@type": "Organization", name: `${business.name} ${post.author.toLowerCase()}` },
          publisher: { "@type": "Organization", name: business.name, logo: absoluteUrl("/icon.svg") },
          mainEntityOfPage: absoluteUrl(path),
          articleSection: category?.name,
        }}
      />
    </>
  );
}

/** The URL-independent shell; everything that reads `params` streams in. */
export default function BlogPostPage({ params }: Props) {
  return (
    <Suspense fallback={<ArticlePageSkeleton />}>
      <BlogPostDetails params={params} />
    </Suspense>
  );
}
