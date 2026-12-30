/**
 * Business details. The brief left these as placeholders; every page reads
 * them from here, so filling this file in updates the whole site.
 *
 * TODO(client): replace every "[...]" value before launch.
 */
export const business = {
  name: "[NAME]",
  /** Short line used in metadata and the footer. */
  tagline: "Self-drive cars and bikes, booked by the hour, day or week.",
  /**
   * City slugs in display order. Each needs a record in src/data/cities.ts.
   * TODO(client): the brief says "[LIST]"; these four are sample cities.
   */
  cities: ["bengaluru", "pune", "hyderabad", "jaipur"] as string[],
  phone: "[PHONE]",
  email: "[EMAIL]",
  /** Absolute site URL, used for canonical links, sitemap and Open Graph. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  grievanceOfficer: {
    name: "[GRIEVANCE OFFICER NAME]",
    email: "[GRIEVANCE EMAIL]",
    postalAddress: "[GRIEVANCE POSTAL ADDRESS]",
    /** Response commitment shown on the contact page; confirm with legal. */
    acknowledgeWithinHours: 48,
  },
  currency: "INR",
  locale: "en-IN",
  timezone: "Asia/Kolkata",
} as const;

/** True while any "[...]" placeholder is still in place. */
export const hasPlaceholders = JSON.stringify(business).includes("[");
