import type {
  Address,
  BasisPoints,
  Faq,
  ImageAsset,
  ISODate,
  ISODateTime,
  LatLng,
  OpeningHours,
  Paise,
  SampleFlag,
  Weekday,
} from "./common";

/* ------------------------------------------------------------------ */
/* Places                                                              */
/* ------------------------------------------------------------------ */

export interface City extends SampleFlag {
  slug: string;
  name: string;
  state: string;
  timezone: "Asia/Kolkata";
  centre: LatLng;
  /** Spot booking shows vehicles ready for pickup within this many minutes. */
  spotWindowMinutes: number;
  /** Fee for returning to a different branch in the same city. */
  interHubReturnFeePaise: Paise;
  /** Unique copy for /locations/[city]. Never shared between cities. */
  content: {
    headline: string;
    intro: string;
    drivingNotes: string[];
    popularTrips: { name: string; distanceKm: number; summary: string }[];
    faqs: Faq[];
  };
}

export type HubKind = "branch" | "pickup-point";

/** A branch (staffed office) or a pickup point (collection spot). */
export interface Hub extends SampleFlag {
  id: string;
  citySlug: string;
  name: string;
  kind: HubKind;
  address: Address;
  location: LatLng;
  phone?: string;
  hours: OpeningHours[];
  /** Whether doorstep delivery is dispatched from here. */
  dispatchesDelivery: boolean;
}

/* ------------------------------------------------------------------ */
/* Vehicles                                                            */
/* ------------------------------------------------------------------ */

export type VehicleType = "car" | "bike";

export type CarCategory = "hatchback" | "sedan" | "compact-suv" | "suv" | "muv";
export type BikeCategory = "scooter" | "commuter" | "cruiser" | "sport" | "adventure";
export type VehicleCategory = CarCategory | BikeCategory;

export type FuelType = "petrol" | "diesel" | "cng" | "electric" | "hybrid";
export type Transmission = "manual" | "automatic";

export interface Brand extends SampleFlag {
  slug: string;
  name: string;
  types: VehicleType[];
}

/** What customers browse and book: a make, model and variant. */
export interface VehicleModel extends SampleFlag {
  slug: string;
  brandSlug: string;
  name: string;
  variant?: string;
  type: VehicleType;
  category: VehicleCategory;
  fuel: FuelType;
  transmission: Transmission;
  seats: number;
  engineCc?: number;
  /** Electric vehicles only. */
  batteryKwh?: number;
  /** Electric vehicles only; label it as the maker's claimed range. */
  claimedRangeKm?: number;
  luggageBags?: number;
  features: string[];
  luxury: boolean;
  /** Refundable security deposit taken with the booking. */
  depositPaise: Paise;
  minDriverAge: number;
  minLicenceYears: number;
  description: string;
  images: ImageAsset[];
  /** City slugs where this model is offered. */
  citySlugs: string[];
}

export type UnitStatus = "active" | "maintenance" | "retired";

/** A physical vehicle. Bookings are assigned to a unit. */
export interface VehicleUnit extends SampleFlag {
  id: string;
  modelSlug: string;
  citySlug: string;
  homeHubId: string;
  /** Sample registration numbers use a clearly fake series. */
  registration: string;
  colour: string;
  year: number;
  status: UnitStatus;
}

export type AllocationKind = "booking" | "hold" | "maintenance";

/**
 * A period when a unit is not available. Availability is computed from
 * these. `end` already includes the turnaround buffer.
 */
export interface Allocation {
  id: string;
  unitId: string;
  kind: AllocationKind;
  start: ISODateTime;
  end: ISODateTime;
  bookingRef?: string;
  /** Holds only: when the hold lapses. */
  expiresAt?: ISODateTime;
}

/* ------------------------------------------------------------------ */
/* Pricing                                                             */
/* ------------------------------------------------------------------ */

export type PackageUnit = "hour" | "day" | "week";

/**
 * A way to rent a model in a city: hourly, daily, daily unlimited km, or a
 * weekly pack.
 *
 * Billing rule: full units at `unitPricePaise`, then any remaining hours at
 * `extraHourPaise`, with the remainder capped at one more unit's price.
 */
export interface RentalPackage extends SampleFlag {
  id: string;
  modelSlug: string;
  citySlug: string;
  name: string;
  unit: PackageUnit;
  unitPricePaise: Paise;
  extraHourPaise: Paise;
  /** `null` means unlimited km. */
  includedKmPerUnit: number | null;
  excessKmPaise: Paise;
  minUnits: number;
  maxUnits?: number;
  /** Shown on /deals as a weekly pack. */
  weeklyPack: boolean;
}

export type AddOnPricing = "per-booking" | "per-day";

export interface AddOn extends SampleFlag {
  id: string;
  name: string;
  description: string;
  appliesTo: VehicleType[];
  pricing: AddOnPricing;
  pricePaise: Paise;
  maxQuantity: number;
}

/** Doorstep delivery fee by distance from the dispatching branch. */
export interface DeliveryFeeTier {
  citySlug: string;
  upToKm: number;
  feePaise: Paise;
}

/** Fee for returning in a different city. */
export interface OneWayFee {
  fromCitySlug: string;
  toCitySlug: string;
  feePaise: Paise;
}

/** Refund share by how early the customer cancels. Highest matching wins. */
export interface CancellationRule {
  minHoursBeforeStart: number;
  refundRentalBps: BasisPoints;
}

/**
 * Tax applied to taxable lines. The rate is a placeholder until a tax
 * adviser confirms it for self-drive rentals.
 */
export interface TaxConfig {
  label: string;
  rateBps: BasisPoints;
  confirmed: boolean;
}

/* ------------------------------------------------------------------ */
/* Offers                                                              */
/* ------------------------------------------------------------------ */

export type Discount =
  | { kind: "percent"; bps: BasisPoints; maxPaise?: Paise }
  | { kind: "flat"; paise: Paise };

export interface Offer extends SampleFlag {
  slug: string;
  title: string;
  summary: string;
  /** Coupon code; offers without one apply automatically when eligible. */
  code?: string;
  discount: Discount;
  minRentalPaise?: Paise;
  minDurationHours?: number;
  /** Only for trips that start on these days. */
  pickupDays?: Weekday[];
  appliesTo: VehicleType[];
  /** City slugs, or `"all"`. */
  cities: string[] | "all";
  validFrom: ISODate;
  validTo: ISODate;
  terms: string[];
}
