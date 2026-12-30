/**
 * Booking timing rules. Admin settings will edit these in the demo; with a
 * backend they would be stored server-side.
 */
export const bookingConfig = {
  /** How long a vehicle is held once checkout starts. */
  holdMinutes: 15,
  /** Starting payment extends the hold once so the payment has this long. */
  paymentWindowMinutes: 10,
  /** A customer can hold at most this many vehicles at once. */
  maxActiveHoldsPerUser: 2,
  /** Cleaning and inspection time added after every return. */
  turnaroundBufferMinutes: 60,
  /** Earliest start for a normal booking, counted from now. */
  minLeadMinutes: 60,
  /** After this long past the start time, staff can mark a no-show. */
  noShowGraceMinutes: 120,
} as const;

export type BookingConfig = typeof bookingConfig;
