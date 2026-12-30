import type { Metadata } from "next";
import { business } from "@/config/business";
import type { Faq, Hub } from "@/types";

export const absoluteUrl = (path: string) => new URL(path, business.siteUrl).toString();

/**
 * Metadata for one page: title (the layout adds "· brand"), description,
 * canonical URL and Open Graph. Pass `noindex` for search, checkout and
 * account pages.
 */
export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  type?: "website" | "article";
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type, siteName: business.name, locale: "en_IN" },
    twitter: { card: "summary_large_image", title, description },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}

export interface Crumb {
  name: string;
  href: string;
}

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.href),
    })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: business.name,
    url: business.siteUrl,
    logo: absoluteUrl("/icon.svg"),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: business.phone,
        email: business.email,
        areaServed: "IN",
        availableLanguage: ["en", "hi"],
      },
    ],
  };
}

const dayNames = {
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
  sun: "Sunday",
} as const;

/** One AutoRental (a LocalBusiness type) per branch. No ratings, ever. */
export function hubSchema(hub: Hub, cityName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    name: `${business.name} · ${hub.name}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: [hub.address.line1, hub.address.line2].filter(Boolean).join(", "),
      addressLocality: cityName,
      addressRegion: hub.address.state,
      postalCode: hub.address.pincode,
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: hub.location.lat, longitude: hub.location.lng },
    telephone: hub.phone ?? business.phone,
    openingHoursSpecification: hub.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days.map((d) => dayNames[d]),
      opens: h.opens,
      closes: h.closes,
    })),
  };
}
