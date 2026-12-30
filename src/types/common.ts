/**
 * Shared primitives for the sample data.
 *
 * Money is always an integer number of paise (₹1 = 100 paise) so sums never
 * pick up floating-point errors. Format it only at the edge, in the UI.
 */

/** Integer amount in paise. ₹1,499 is 149900. */
export type Paise = number;

/** Basis points: 1800 = 18%. Used for tax and percentage discounts. */
export type BasisPoints = number;

/** Calendar date, `YYYY-MM-DD`. */
export type ISODate = string;

/** Date and time with offset, `YYYY-MM-DDTHH:mm:ss+05:30`. */
export type ISODateTime = string;

/** Local wall-clock time, `HH:mm`. */
export type LocalTime = string;

export type Weekday = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

export interface LatLng {
  lat: number;
  lng: number;
}

export interface Address {
  line1: string;
  line2?: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
}

export interface OpeningHours {
  days: Weekday[];
  opens: LocalTime;
  closes: LocalTime;
}

/**
 * Every image records who made it and under what licence, so only licensed
 * images ship. `src` is a path under /public or an allowed remote host.
 */
export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  credit: string;
  licence: string;
  /** Link to the licence text, for licences that require one. */
  licenceUrl?: string;
  /** The original photo page. */
  sourceUrl?: string;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
}

/**
 * Sample records carry `sample: true`. The UI labels sample content, and a
 * build check can refuse to ship sample data to production when required.
 */
export interface SampleFlag {
  sample: boolean;
}
