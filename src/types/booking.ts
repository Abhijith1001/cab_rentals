import type { ISODateTime, LatLng, Paise, SampleFlag } from "./common";
import type { VehicleType } from "./catalogue";

/* ------------------------------------------------------------------ */
/* Trip                                                                */
/* ------------------------------------------------------------------ */

/** Where the customer collects or returns the vehicle. */
export type TripPoint =
  | { kind: "hub"; hubId: string }
  | {
      kind: "address";
      address: string;
      /** Missing when the address was typed in by hand (map unavailable). */
      location?: LatLng;
      enteredManually: boolean;
    };

/** What the booking panel produces and the trip timeline displays. */
export interface Trip {
  type: VehicleType;
  citySlug: string;
  pickup: TripPoint;
  start: ISODateTime;
  /** Same as `citySlug` unless the customer returns in another city. */
  returnCitySlug: string;
  /** Same as `pickup` unless the customer chose a different return. */
  dropoff: TripPoint;
  end: ISODateTime;
}

/* ------------------------------------------------------------------ */
/* Quote                                                               */
/* ------------------------------------------------------------------ */

export type QuoteLineKind =
  | "rental"
  | "extra-hours"
  | "delivery"
  | "collection"
  | "inter-hub-return"
  | "one-way"
  | "add-on"
  | "discount"
  | "tax"
  | "deposit";

export interface QuoteLine {
  kind: QuoteLineKind;
  label: string;
  quantity?: number;
  unitPaise?: Paise;
  /** Negative for discounts. */
  amountPaise: Paise;
  taxable: boolean;
  refundable: boolean;
}

/**
 * An itemised price. In this frontend-only build it is calculated in the
 * browser from sample data; with a backend the server must calculate it.
 */
export interface Quote {
  lines: QuoteLine[];
  /** Taxable charges before discount. */
  chargesSubtotalPaise: Paise;
  /** Positive number. */
  discountPaise: Paise;
  taxablePaise: Paise;
  taxPaise: Paise;
  /** Non-refundable total: subtotal − discount + tax. */
  chargesTotalPaise: Paise;
  /** Refundable security deposit. */
  depositPaise: Paise;
  /** What the customer pays now: charges total + deposit. */
  payNowPaise: Paise;
  currency: "INR";
  offerSlug?: string;
}

/* ------------------------------------------------------------------ */
/* Booking lifecycle (see src/lib/booking/states.ts)                   */
/* ------------------------------------------------------------------ */

export type BookingStatus =
  | "held"
  | "payment-pending"
  | "confirmed"
  | "in-progress"
  | "returned"
  | "completed"
  | "cancelled"
  | "expired"
  | "no-show";

export type PaymentMethod = "upi" | "card" | "netbanking" | "wallet";

export type PaymentOutcome = "succeeded" | "failed" | "cancelled";

export interface PaymentAttempt {
  id: string;
  at: ISODateTime;
  method?: PaymentMethod;
  outcome: PaymentOutcome;
  /** Shown to the customer on failure. */
  failureReason?: string;
}

export type PaymentState =
  | "unpaid"
  | "paid"
  | "partially-refunded"
  | "refunded";

export type RefundStatus = "pending" | "processed" | "failed";

export interface Refund {
  id: string;
  amountPaise: Paise;
  reason: "cancellation" | "deposit" | "unavailable" | "goodwill";
  status: RefundStatus;
  initiatedAt: ISODateTime;
  processedAt?: ISODateTime;
}

export type DepositStatus =
  | "not-collected"
  | "held"
  | "refund-pending"
  | "refunded"
  | "partially-refunded"
  | "withheld";

export interface DepositDeduction {
  label: string;
  amountPaise: Paise;
}

export type ActorType = "customer" | "staff" | "system";

export interface BookingEvent {
  at: ISODateTime;
  from: BookingStatus | null;
  to: BookingStatus;
  by: ActorType;
  note?: string;
}

export interface Booking extends SampleFlag {
  ref: string;
  userId: string;
  modelSlug: string;
  unitId: string;
  packageId: string;
  addOns: { id: string; quantity: number }[];
  trip: Trip;
  quote: Quote;
  status: BookingStatus;
  /** Set while `held` or `payment-pending`. */
  holdExpiresAt?: ISODateTime;
  /** The hold may be extended once, to cover the payment step. */
  holdExtended: boolean;
  payment: {
    state: PaymentState;
    attempts: PaymentAttempt[];
    paidAt?: ISODateTime;
  };
  deposit: {
    status: DepositStatus;
    deductions: DepositDeduction[];
  };
  refunds: Refund[];
  cancellation?: {
    at: ISODateTime;
    by: ActorType;
    reason: string;
    refundPaise: Paise;
  };
  pickedUpAt?: ISODateTime;
  returnedAt?: ISODateTime;
  events: BookingEvent[];
  createdAt: ISODateTime;
}
