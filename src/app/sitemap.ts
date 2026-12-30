import type { MetadataRoute } from "next";
import { getCities, getModels } from "@/lib/data/catalogue";
import { blogPageCount, getBlogCategories, getPosts } from "@/lib/data/content";
import { getTours } from "@/lib/data/programmes";
import { absoluteUrl } from "@/lib/seo";

type Entry = MetadataRoute.Sitemap[number];

const page = (path: string, priority = 0.6, changeFrequency: Entry["changeFrequency"] = "monthly"): Entry => ({
  url: absoluteUrl(path),
  changeFrequency,
  priority,
});

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    page("/", 1, "weekly"),
    page("/cars", 0.9, "weekly"),
    page("/bikes", 0.9, "weekly"),
    page("/fleet", 0.9, "weekly"),
    page("/spot", 0.7, "weekly"),
    page("/deals", 0.8, "weekly"),
    page("/luxury", 0.7),
    ...getModels().map((m) => page(`/fleet/${m.slug}`, 0.8, "weekly")),
    page("/subscription", 0.7),
    page("/carpool", 0.6),
    page("/leasing", 0.6),
    page("/tours", 0.7),
    ...getTours().map((t) => page(`/tours/${t.slug}`, 0.7)),
    page("/riders-club", 0.6),
    page("/loyalty", 0.5),
    page("/affiliate", 0.4),
    page("/locations", 0.7),
    ...getCities().map((c) => page(`/locations/${c.slug}`, 0.8)),
    page("/blog", 0.6, "weekly"),
    ...Array.from({ length: blogPageCount() - 1 }, (_, i) => page(`/blog/page/${i + 2}`, 0.4, "weekly")),
    ...getBlogCategories().map((c) => page(`/blog/category/${c.slug}`, 0.5, "weekly")),
    ...getPosts().map((p) => ({ ...page(`/blog/${p.slug}`, 0.6), lastModified: p.updatedAt ?? p.publishedAt })),
    page("/about", 0.5),
    page("/faq", 0.6),
    page("/contact", 0.6),
    page("/legal/privacy", 0.3, "yearly"),
    page("/legal/terms", 0.3, "yearly"),
    page("/legal/cancellation-and-refunds", 0.4, "yearly"),
    page("/image-credits", 0.2, "yearly"),
  ];
}
