import type { Faq, ImageAsset, ISODate, SampleFlag } from "./common";

export interface BlogCategory extends SampleFlag {
  slug: string;
  name: string;
  description: string;
}

export interface BlogPost extends SampleFlag {
  slug: string;
  title: string;
  excerpt: string;
  categorySlug: string;
  author: string;
  publishedAt: ISODate;
  updatedAt?: ISODate;
  readingMinutes: number;
  cover: ImageAsset;
  /** Markdown. */
  body: string;
}

export type FaqTopic =
  | "booking"
  | "documents"
  | "payments"
  | "cancellation"
  | "on-the-road"
  | "programmes";

export interface TopicFaq extends Faq {
  topic: FaqTopic;
}

/**
 * A customer review. Only real reviews from completed bookings belong here;
 * the sample data ships with none and the UI shows an empty state.
 */
export interface Review {
  id: string;
  displayName: string;
  rating: 1 | 2 | 3 | 4 | 5;
  body: string;
  citySlug: string;
  modelSlug: string;
  tripDate: ISODate;
  bookingRef: string;
}

export interface Benefit {
  id: string;
  title: string;
  body: string;
  /** Name of an icon in the design system's icon set. */
  icon: string;
}
