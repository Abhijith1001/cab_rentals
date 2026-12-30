/**
 * Booking states.
 *
 * Two layers:
 *  1. The booking lifecycle (`BookingStatus`), changed only through
 *     `applyBookingAction`, a pure function so it can be unit-tested and
 *     later moved to a server unchanged.
 *  2. The checkout steps, resolved by `resolveCheckoutStep`, which decides
 *     which step a customer may see given their session, documents and hold.
 *
 * See docs/03-booking-states.md for the diagram and the reasoning.
 */
import { bookingConfig } from "@/config/booking";
import type {
  ActorType,
  Booking,
  BookingStatus,
  CancellationRule,
  DepositDeduction,
  ISODateTime,
  Paise,
  PaymentMethod,
  Refund,
} from "@/types";

/* ------------------------------------------------------------------ */
/* Lifecycle                                                           */
/* ------------------------------------------------------------------ */

/** Every allowed status change. Anything not listed is rejected. */
export const BOOKING_TRANSITIONS: Readonly<Record<BookingStatus, readonly BookingStatus[]>> = {
  // Payment can succeed after the customer closed the payment window
  // (a UPI request approved later), hence held → confirmed.
  held: ["payment-pending", "confirmed", "expired", "cancelled"],
  "payment-pending": ["held", "confirmed", "expired", "cancelled"],
  confirmed: ["in-progress", "cancelled", "no-show"],
  "in-progress": ["returned"],
  returned: ["completed"],
  completed: [],
  cancelled: [],
  // Late payment only: confirmed if the vehicle is still free,
  // otherwise cancelled with a full refund.
  expired: ["confirmed", "cancelled"],
  "no-show": [],
};

export function canTransition(from: BookingStatus, to: BookingStatus): boolean {
  return BOOKING_TRANSITIONS[from].includes(to);
}

export type StatusTone = "neutral" | "info" | "success" | "warning" | "danger";

export interface StatusMeta {
  label: string;
  tone: StatusTone;
  /** One line for the customer, shown under the status badge. */
  customerHint: string;
  terminal: boolean;
}

export const BOOKING_STATUS_META: Readonly<Record<BookingStatus, StatusMeta>> = {
  held: {
    label: "On hold",
    tone: "info",
    customerHint: "We're holding this vehicle for you while you finish checkout.",
    terminal: false,
  },
  "payment-pending": {
    label: "Awaiting payment",
    tone: "info",
    customerHint: "Complete the payment to confirm your booking.",
    terminal: false,
  },
  confirmed: {
    label: "Confirmed",
    tone: "success",
    customerHint: "Your vehicle is booked. Bring your original licence at pickup.",
    terminal: false,
  },
  "in-progress": {
    label: "On trip",
    tone: "success",
    customerHint: "Enjoy the drive. Return by the time on your trip timeline.",
    terminal: false,
  },
  returned: {
    label: "Returned",
    tone: "neutral",
    customerHint: "Vehicle returned. We're inspecting it before refunding your deposit.",
    terminal: false,
  },
  completed: {
    label: "Completed",
    tone: "neutral",
    customerHint: "Trip complete and deposit settled.",
    terminal: true,
  },
  cancelled: {
    label: "Cancelled",
    tone: "danger",
    customerHint: "This booking was cancelled. Any refund is shown below.",
    terminal: true,
  },
  expired: {
    label: "Hold expired",
    tone: "warning",
    customerHint: "The hold ran out before payment. Search again to rebook.",
    terminal: true,
  },
  "no-show": {
    label: "No-show",
    tone: "danger",
    customerHint: "The vehicle wasn't collected. Your deposit is being refunded.",
    terminal: true,
  },
};

export type BookingAction =
  | { type: "START_PAYMENT"; at: ISODateTime }
  | {
      type: "PAYMENT_SUCCEEDED";
      at: ISODateTime;
      attemptId: string;
      method?: PaymentMethod;
      /** Only for late payments on an expired hold. */
      vehicleStillFree?: boolean;
    }
  | {
      type: "PAYMENT_FAILED";
      at: ISODateTime;
      attemptId: string;
      method?: PaymentMethod;
      reason: string;
    }
  | { type: "PAYMENT_CANCELLED"; at: ISODateTime; attemptId: string }
  | { type: "EXPIRE_HOLD"; at: ISODateTime }
  | {
      type: "CANCEL";
      at: ISODateTime;
      by: ActorType;
      reason: string;
      rules: readonly CancellationRule[];
      /** Staff only: refund in full regardless of the policy. */
      waivePolicy?: boolean;
    }
  | { type: "PICK_UP"; at: ISODateTime; documentsApproved: boolean }
  | { type: "MARK_NO_SHOW"; at: ISODateTime }
  | { type: "RETURN"; at: ISODateTime }
  | { type: "SETTLE"; at: ISODateTime; deductions: readonly DepositDeduction[] };

export type TransitionErrorCode =
  | "not-allowed"
  | "hold-expired"
  | "hold-active"
  | "trip-started"
  | "documents-not-approved"
  | "too-early"
  | "deductions-exceed-deposit";

export type ActionResult =
  | { ok: true; booking: Booking; changed: boolean }
  | { ok: false; code: TransitionErrorCode; message: string };

const MINUTE = 60_000;

const ms = (iso: ISODateTime) => Date.parse(iso);
const addMinutes = (iso: ISODateTime, minutes: number) =>
  new Date(ms(iso) + minutes * MINUTE).toISOString();

function fail(code: TransitionErrorCode, message: string): ActionResult {
  return { ok: false, code, message };
}

function notAllowed(booking: Booking, action: BookingAction): ActionResult {
  return fail(
    "not-allowed",
    `${action.type} is not allowed while the booking is ${BOOKING_STATUS_META[booking.status].label.toLowerCase()}.`,
  );
}

function moveTo(
  booking: Booking,
  to: BookingStatus,
  at: ISODateTime,
  by: ActorType,
  note?: string,
): Booking {
  if (!canTransition(booking.status, to)) {
    // Guarded by the callers; reaching this is a programming error.
    throw new Error(`Illegal transition ${booking.status} → ${to}`);
  }
  return {
    ...booking,
    status: to,
    events: [...booking.events, { at, from: booking.status, to, by, note }],
  };
}

function holdActive(booking: Booking, at: ISODateTime): boolean {
  return booking.holdExpiresAt !== undefined && ms(at) < ms(booking.holdExpiresAt);
}

/**
 * Refund owed when a booking is cancelled. The rental share follows the
 * cancellation rules (highest `minHoursBeforeStart` that applies wins);
 * the deposit is always returned in full. Nothing is owed if unpaid.
 */
export function cancellationRefund(
  booking: Pick<Booking, "trip" | "quote" | "payment">,
  at: ISODateTime,
  rules: readonly CancellationRule[],
  waivePolicy = false,
): { chargesRefundPaise: Paise; depositRefundPaise: Paise; totalPaise: Paise } {
  if (booking.payment.state === "unpaid") {
    return { chargesRefundPaise: 0, depositRefundPaise: 0, totalPaise: 0 };
  }
  const hoursBeforeStart = (ms(booking.trip.start) - ms(at)) / (60 * MINUTE);
  const rule = [...rules]
    .sort((a, b) => b.minHoursBeforeStart - a.minHoursBeforeStart)
    .find((r) => hoursBeforeStart >= r.minHoursBeforeStart);
  const bps = waivePolicy ? 10_000 : (rule?.refundRentalBps ?? 0);
  const chargesRefundPaise = Math.round((booking.quote.chargesTotalPaise * bps) / 10_000);
  const depositRefundPaise = booking.quote.depositPaise;
  return {
    chargesRefundPaise,
    depositRefundPaise,
    totalPaise: chargesRefundPaise + depositRefundPaise,
  };
}

function newRefund(
  booking: Booking,
  amountPaise: Paise,
  reason: Refund["reason"],
  at: ISODateTime,
): Refund {
  return {
    id: `${booking.ref}-R${booking.refunds.length + 1}`,
    amountPaise,
    reason,
    status: "pending",
    initiatedAt: at,
  };
}

function paymentStateAfterRefund(booking: Booking, refundedNow: Paise): Booking["payment"]["state"] {
  const refunded =
    booking.refunds.reduce((sum, r) => sum + r.amountPaise, 0) + refundedNow;
  if (refunded <= 0) return booking.payment.state;
  return refunded >= booking.quote.payNowPaise ? "refunded" : "partially-refunded";
}

/**
 * Apply one action to a booking. Pure: returns a new booking or an error,
 * never mutates. Repeating a payment action with the same `attemptId` is
 * a no-op (`changed: false`), the same way a payment webhook must be.
 */
export function applyBookingAction(booking: Booking, action: BookingAction): ActionResult {
  const { at } = action;

  switch (action.type) {
    case "START_PAYMENT": {
      if (booking.status !== "held") return notAllowed(booking, action);
      if (!holdActive(booking, at)) {
        return fail("hold-expired", "Your hold has expired. Search again to rebook.");
      }
      // Extend once, so the customer always has a full payment window.
      const minimumExpiry = addMinutes(at, bookingConfig.paymentWindowMinutes);
      const extend = !booking.holdExtended && ms(booking.holdExpiresAt!) < ms(minimumExpiry);
      const next = moveTo(booking, "payment-pending", at, "customer");
      return {
        ok: true,
        changed: true,
        booking: extend ? { ...next, holdExpiresAt: minimumExpiry, holdExtended: true } : next,
      };
    }

    case "PAYMENT_SUCCEEDED": {
      const seen = booking.payment.attempts.find((a) => a.id === action.attemptId);
      if (seen?.outcome === "succeeded") return { ok: true, booking, changed: false };
      if (booking.payment.state !== "unpaid") return notAllowed(booking, action);

      const attempts = [
        ...booking.payment.attempts.filter((a) => a.id !== action.attemptId),
        { id: action.attemptId, at, method: action.method, outcome: "succeeded" as const },
      ];
      const paid: Booking = {
        ...booking,
        payment: { state: "paid", attempts, paidAt: at },
        deposit: { ...booking.deposit, status: "held" },
      };

      if (booking.status === "held" || booking.status === "payment-pending") {
        return {
          ok: true,
          changed: true,
          booking: { ...moveTo(paid, "confirmed", at, "system"), holdExpiresAt: undefined },
        };
      }

      if (booking.status === "expired") {
        if (action.vehicleStillFree) {
          return {
            ok: true,
            changed: true,
            booking: moveTo(paid, "confirmed", at, "system", "Late payment; vehicle still free."),
          };
        }
        const refund = newRefund(paid, paid.quote.payNowPaise, "unavailable", at);
        const cancelled = moveTo(paid, "cancelled", at, "system", "Late payment; vehicle no longer free.");
        return {
          ok: true,
          changed: true,
          booking: {
            ...cancelled,
            refunds: [...paid.refunds, refund],
            payment: { ...paid.payment, state: "refunded" },
            deposit: { ...paid.deposit, status: "refunded" },
            cancellation: {
              at,
              by: "system",
              reason: "Vehicle no longer available when the payment arrived.",
              refundPaise: refund.amountPaise,
            },
          },
        };
      }

      return notAllowed(booking, action);
    }

    case "PAYMENT_FAILED":
    case "PAYMENT_CANCELLED": {
      const seen = booking.payment.attempts.find((a) => a.id === action.attemptId);
      if (seen) return { ok: true, booking, changed: false };
      if (booking.status !== "payment-pending") return notAllowed(booking, action);
      const attempt =
        action.type === "PAYMENT_FAILED"
          ? { id: action.attemptId, at, method: action.method, outcome: "failed" as const, failureReason: action.reason }
          : { id: action.attemptId, at, outcome: "cancelled" as const };
      const next = moveTo(
        booking,
        "held",
        at,
        "system",
        action.type === "PAYMENT_FAILED" ? `Payment failed: ${action.reason}` : "Payment window closed.",
      );
      return {
        ok: true,
        changed: true,
        booking: { ...next, payment: { ...next.payment, attempts: [...next.payment.attempts, attempt] } },
      };
    }

    case "EXPIRE_HOLD": {
      if (booking.status !== "held" && booking.status !== "payment-pending") {
        return notAllowed(booking, action);
      }
      if (holdActive(booking, at)) return fail("hold-active", "The hold has not expired yet.");
      return {
        ok: true,
        changed: true,
        booking: { ...moveTo(booking, "expired", at, "system"), holdExpiresAt: undefined },
      };
    }

    case "CANCEL": {
      if (!canTransition(booking.status, "cancelled") || booking.status === "expired") {
        return notAllowed(booking, action);
      }
      if (booking.status === "confirmed" && action.by === "customer" && ms(at) >= ms(booking.trip.start)) {
        return fail("trip-started", "This trip has started, so it can't be cancelled online. Please call us.");
      }
      const waive = action.by === "staff" && action.waivePolicy === true;
      const owed = cancellationRefund(booking, at, action.rules, waive);
      const refunds =
        owed.totalPaise > 0 ? [...booking.refunds, newRefund(booking, owed.totalPaise, "cancellation", at)] : booking.refunds;
      const next = moveTo(booking, "cancelled", at, action.by, action.reason);
      return {
        ok: true,
        changed: true,
        booking: {
          ...next,
          holdExpiresAt: undefined,
          refunds,
          payment: { ...next.payment, state: paymentStateAfterRefund(booking, owed.totalPaise) },
          deposit: {
            ...next.deposit,
            status: owed.depositRefundPaise > 0 ? "refunded" : next.deposit.status,
          },
          cancellation: { at, by: action.by, reason: action.reason, refundPaise: owed.totalPaise },
        },
      };
    }

    case "PICK_UP": {
      if (booking.status !== "confirmed") return notAllowed(booking, action);
      if (!action.documentsApproved) {
        return fail("documents-not-approved", "Licence and ID must be approved before handover.");
      }
      return {
        ok: true,
        changed: true,
        booking: { ...moveTo(booking, "in-progress", at, "staff"), pickedUpAt: at },
      };
    }

    case "MARK_NO_SHOW": {
      if (booking.status !== "confirmed") return notAllowed(booking, action);
      const earliest = addMinutes(booking.trip.start, bookingConfig.noShowGraceMinutes);
      if (ms(at) < ms(earliest)) {
        return fail("too-early", `A no-show can be recorded from ${earliest}.`);
      }
      const deposit = booking.quote.depositPaise;
      const refunds = deposit > 0 ? [...booking.refunds, newRefund(booking, deposit, "deposit", at)] : booking.refunds;
      const next = moveTo(booking, "no-show", at, "staff");
      return {
        ok: true,
        changed: true,
        booking: {
          ...next,
          refunds,
          payment: { ...next.payment, state: paymentStateAfterRefund(booking, deposit) },
          deposit: { ...next.deposit, status: deposit > 0 ? "refunded" : next.deposit.status },
        },
      };
    }

    case "RETURN": {
      if (booking.status !== "in-progress") return notAllowed(booking, action);
      const next = moveTo(booking, "returned", at, "staff");
      return {
        ok: true,
        changed: true,
        booking: { ...next, returnedAt: at, deposit: { ...next.deposit, status: "refund-pending" } },
      };
    }

    case "SETTLE": {
      if (booking.status !== "returned") return notAllowed(booking, action);
      const deposit = booking.quote.depositPaise;
      const deducted = action.deductions.reduce((sum, d) => sum + d.amountPaise, 0);
      if (deducted > deposit) {
        return fail("deductions-exceed-deposit", "Deductions are more than the deposit. Raise a separate charge.");
      }
      const refundPaise = deposit - deducted;
      const refunds = refundPaise > 0 ? [...booking.refunds, newRefund(booking, refundPaise, "deposit", at)] : booking.refunds;
      const depositStatus =
        refundPaise === deposit ? "refunded" : refundPaise > 0 ? "partially-refunded" : "withheld";
      const next = moveTo(booking, "completed", at, "staff");
      return {
        ok: true,
        changed: true,
        booking: {
          ...next,
          refunds,
          payment: { ...next.payment, state: paymentStateAfterRefund(booking, refundPaise) },
          deposit: { status: depositStatus, deductions: [...action.deductions] },
        },
      };
    }
  }
}

/** Milliseconds left on a hold, never negative. Drives the hold timer. */
export function holdRemainingMs(booking: Pick<Booking, "holdExpiresAt">, now: ISODateTime): number {
  if (!booking.holdExpiresAt) return 0;
  return Math.max(0, ms(booking.holdExpiresAt) - ms(now));
}

/* ------------------------------------------------------------------ */
/* Checkout steps                                                      */
/* ------------------------------------------------------------------ */

export const CHECKOUT_STEPS = [
  "extras",
  "sign-in",
  "documents",
  "review",
  "payment",
  "confirmation",
] as const;

export type CheckoutStep = (typeof CHECKOUT_STEPS)[number];

export const CHECKOUT_STEP_LABELS: Readonly<Record<CheckoutStep, string>> = {
  extras: "Add-ons",
  "sign-in": "Sign in",
  documents: "Documents",
  review: "Review",
  payment: "Payment",
  confirmation: "Confirmed",
};

export interface CheckoutContext {
  signedIn: boolean;
  /** Licence and ID approved and valid past the return date. */
  documentsReady: boolean;
  /** Absent until the hold is created after sign-in. */
  booking?: Pick<Booking, "status" | "holdExpiresAt">;
  now: ISODateTime;
}

export type CheckoutRedirectReason =
  | "sign-in-required"
  | "no-hold"
  | "hold-expired"
  | "documents-required"
  | "already-confirmed"
  | "not-paid";

export interface ResolvedStep {
  step: CheckoutStep;
  /** Present when the customer was sent somewhere other than requested. */
  reason?: CheckoutRedirectReason;
}

/**
 * Which step the customer may see. Pages call this on load and redirect
 * when the answer differs from the requested step.
 */
export function resolveCheckoutStep(requested: CheckoutStep, ctx: CheckoutContext): ResolvedStep {
  const { booking } = ctx;

  if (booking?.status === "confirmed") {
    return requested === "confirmation" ? { step: requested } : { step: "confirmation", reason: "already-confirmed" };
  }
  if (requested === "extras") return { step: "extras" };

  if (!ctx.signedIn) {
    return requested === "sign-in" ? { step: "sign-in" } : { step: "sign-in", reason: "sign-in-required" };
  }

  const firstStepAfterSignIn: CheckoutStep = ctx.documentsReady ? "review" : "documents";
  if (requested === "sign-in") return { step: firstStepAfterSignIn };

  if (!booking) return { step: "extras", reason: "no-hold" };
  const holdLive =
    (booking.status === "held" || booking.status === "payment-pending") &&
    holdRemainingMs(booking, ctx.now) > 0;
  if (!holdLive) return { step: "extras", reason: "hold-expired" };

  if (requested === "confirmation") return { step: "payment", reason: "not-paid" };
  if (requested === "documents") return { step: "documents" };
  if (!ctx.documentsReady) return { step: "documents", reason: "documents-required" };
  return { step: requested };
}
