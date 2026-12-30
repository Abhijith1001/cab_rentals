/**
 * Read functions over the sample content. Pages call these, never the data
 * file directly, so a CMS or API can replace it later.
 */
import { aboutCopy, blogCategories, blogPosts, faqs, faqTopics } from "@/data/content";
import type { BlogCategory, BlogPost, FaqTopic, Review, TopicFaq } from "@/types";

export const BLOG_PAGE_SIZE = 6;

export const getBlogCategories = (): BlogCategory[] => blogCategories;

export const getBlogCategory = (slug: string): BlogCategory | undefined =>
  blogCategories.find((c) => c.slug === slug);

/** Newest first. */
export function getPosts(opts: { category?: string } = {}): BlogPost[] {
  return blogPosts
    .filter((p) => !opts.category || p.categorySlug === opts.category)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export const getPost = (slug: string): BlogPost | undefined => blogPosts.find((p) => p.slug === slug);

/** Up to `limit` posts: same category first, then the newest others. */
export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  const others = getPosts().filter((p) => p.slug !== post.slug);
  const same = others.filter((p) => p.categorySlug === post.categorySlug);
  const rest = others.filter((p) => p.categorySlug !== post.categorySlug);
  return [...same, ...rest].slice(0, limit);
}

export const blogPageCount = (): number => Math.max(1, Math.ceil(getPosts().length / BLOG_PAGE_SIZE));

export const getPostsPage = (page: number): BlogPost[] =>
  getPosts().slice((page - 1) * BLOG_PAGE_SIZE, page * BLOG_PAGE_SIZE);

export const getFaqs = (topic?: FaqTopic): TopicFaq[] =>
  topic ? faqs.filter((f) => f.topic === topic) : faqs;

export const getFaqTopics = () => faqTopics;

/** Only real reviews from completed bookings belong here. None yet. */
export const getReviews = (): Review[] => [];

export const getAboutCopy = () => aboutCopy;
