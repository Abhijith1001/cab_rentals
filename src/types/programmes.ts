import type {
  Faq,
  ImageAsset,
  ISODate,
  LatLng,
  LocalTime,
  Paise,
  SampleFlag,
  Weekday,
} from "./common";

/* ------------------------------------------------------------------ */
/* Motorcycle tours                                                    */
/* ------------------------------------------------------------------ */

export type TourDifficulty = "easy" | "moderate" | "challenging";

export interface TourDay {
  day: number;
  title: string;
  summary: string;
  distanceKm: number;
}

export type DepartureStatus = "open" | "few-seats" | "full" | "cancelled";

export interface TourDeparture {
  id: string;
  startDate: ISODate;
  endDate: ISODate;
  seatsTotal: number;
  seatsTaken: number;
  pricePaise: Paise;
  status: DepartureStatus;
}

export interface Tour extends SampleFlag {
  slug: string;
  title: string;
  destination: string;
  region: string;
  startCitySlug: string;
  summary: string;
  durationDays: number;
  distanceKm: number;
  difficulty: TourDifficulty;
  /** Months the tour runs, 1–12, used by the period filter. */
  seasonMonths: number[];
  itinerary: TourDay[];
  inclusions: string[];
  exclusions: string[];
  images: ImageAsset[];
  departures: TourDeparture[];
  faqs: Faq[];
}

/* ------------------------------------------------------------------ */
/* Riders' club                                                        */
/* ------------------------------------------------------------------ */

export interface ClubPlan extends SampleFlag {
  id: string;
  name: string;
  pricePaise: Paise;
  durationMonths: number;
  benefits: string[];
}

/* ------------------------------------------------------------------ */
/* Subscription                                                        */
/* ------------------------------------------------------------------ */

export interface SubscriptionPlan extends SampleFlag {
  id: string;
  modelSlug: string;
  citySlug: string;
  tenureMonths: number;
  monthlyPricePaise: Paise;
  kmPerMonth: number;
  depositPaise: Paise;
  includes: string[];
}

/* ------------------------------------------------------------------ */
/* Leasing                                                             */
/* ------------------------------------------------------------------ */

/** Choices offered by the leasing vehicle selector. No prices: enquiry only. */
export interface LeasingOptions {
  modelSlugs: string[];
  tenureMonths: number[];
  yearlyKm: number[];
}

/* ------------------------------------------------------------------ */
/* Weekday carpool                                                     */
/* ------------------------------------------------------------------ */

export interface CarpoolStop {
  id: string;
  name: string;
  location: LatLng;
  /** Position along the route, starting at 1. */
  order: number;
}

export type CarpoolDirection = "outbound" | "return";

/** A recurring weekday departure. Customers book it a week at a time. */
export interface CarpoolSlot {
  id: string;
  direction: CarpoolDirection;
  departs: LocalTime;
  days: Weekday[];
  seats: number;
  weeklyPricePaise: Paise;
}

export interface CarpoolRoute extends SampleFlag {
  id: string;
  citySlug: string;
  name: string;
  stops: CarpoolStop[];
  slots: CarpoolSlot[];
}

/** Seats already taken on a slot for a given week (week starts Monday). */
export interface CarpoolSeatCount {
  slotId: string;
  weekStart: ISODate;
  seatsTaken: number;
}
