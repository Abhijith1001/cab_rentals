import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/layout";
import { getBlogCategories, getBlogCategory } from "@/lib/data/content";
import { cn, formatDate } from "@/lib/format";
import type { BlogPost } from "@/types";

export function PostMeta({ post, className }: { post: BlogPost; className?: string }) {
  return (
    <p className={cn("text-sm text-ink-muted", className)}>
      <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
      <span aria-hidden> · </span>
      {post.readingMinutes} min read
    </p>
  );
}

/** Blog card. The title link is stretched over the card: one tab stop. */
export function PostCard({ post, headingLevel: Heading = "h2" }: { post: BlogPost; headingLevel?: "h2" | "h3" }) {
  const category = getBlogCategory(post.categorySlug);
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-card border border-border bg-surface transition-[border-color,box-shadow] duration-200 focus-within:border-primary hover:border-primary hover:shadow-[0_12px_32px_-16px_rgba(55,48,163,0.45)]">
      <div className="aspect-[16/9] overflow-hidden bg-bg">
        <Image
          src={post.cover.src}
          alt=""
          width={post.cover.width}
          height={post.cover.height}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="size-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        {category && (
          <Badge tone="primary" className="self-start">
            {category.name}
          </Badge>
        )}
        <Heading className="mt-3 text-lg font-semibold">
          <Link
            href={`/blog/${post.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-hover:text-primary"
          >
            {post.title}
          </Link>
        </Heading>
        <p className="mt-2 flex-1 text-ink-muted">{post.excerpt}</p>
        <PostMeta post={post} className="mt-4" />
      </div>
    </article>
  );
}

export function PostGrid({ posts, headingLevel }: { posts: BlogPost[]; headingLevel?: "h2" | "h3" }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <li key={post.slug} className="flex [&>article]:flex-1">
          <PostCard post={post} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}

/** Previous / page numbers / next. Page 1 links to /blog itself. */
export function BlogPagination({ page, pageCount }: { page: number; pageCount: number }) {
  if (pageCount <= 1) return null;
  const href = (n: number) => (n === 1 ? "/blog" : `/blog/page/${n}`);
  const link =
    "inline-flex h-12 min-w-12 items-center justify-center gap-1 rounded-xl border border-border bg-surface px-4 font-semibold transition-colors duration-200 hover:border-primary hover:text-primary";
  return (
    <nav aria-label="Blog pages" className="mt-10 flex flex-wrap items-center justify-center gap-2">
      {page > 1 && (
        <Link href={href(page - 1)} className={link} rel="prev">
          <ChevronLeft aria-hidden className="size-4" /> Newer
        </Link>
      )}
      {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
        <Link
          key={n}
          href={href(n)}
          aria-current={n === page ? "page" : undefined}
          aria-label={`Page ${n}`}
          className={cn(link, n === page && "border-primary bg-primary text-white hover:text-white")}
        >
          {n}
        </Link>
      ))}
      {page < pageCount && (
        <Link href={href(page + 1)} className={link} rel="next">
          Older <ChevronRight aria-hidden className="size-4" />
        </Link>
      )}
    </nav>
  );
}

export function CategoryNav({ active }: { active?: string }) {
  const categories = [{ slug: "", name: "All posts" }, ...getBlogCategories().map((c) => ({ slug: c.slug, name: c.name }))];
  return (
    <nav aria-label="Blog categories">
      <ul className="flex flex-wrap gap-2">
        {categories.map((c) => {
          const current = (active ?? "") === c.slug;
          return (
            <li key={c.slug || "all"}>
              <Link
                href={c.slug ? `/blog/category/${c.slug}` : "/blog"}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "inline-flex h-10 items-center rounded-full border px-4 text-[0.9375rem] font-semibold transition-colors duration-200",
                  current
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-surface text-ink hover:border-primary hover:text-primary",
                )}
              >
                {c.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
