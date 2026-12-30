import type { AddOn, CancellationRule, DeliveryFeeTier, Offer, OneWayFee, TaxConfig } from "@/types";

/* SAMPLE DATA. Fees, rules and offers are invented for the demo. */

export const addOns: AddOn[] = [
  {
    sample: true, id: "damage-protection-car", name: "Damage protection",
    description: "Lowers what you pay towards accidental damage to a fixed, smaller amount. Terms apply.",
    appliesTo: ["car"], pricing: "per-day", pricePaise: 29900, maxQuantity: 1,
  },
  {
    sample: true, id: "damage-protection-bike", name: "Damage protection",
    description: "Lowers what you pay towards accidental damage to a fixed, smaller amount. Terms apply.",
    appliesTo: ["bike"], pricing: "per-day", pricePaise: 9900, maxQuantity: 1,
  },
  {
    sample: true, id: "extra-driver", name: "Additional driver",
    description: "Add a second licensed driver aged 21 or over. They upload their documents too.",
    appliesTo: ["car"], pricing: "per-booking", pricePaise: 29900, maxQuantity: 2,
  },
  {
    sample: true, id: "child-seat", name: "Child seat",
    description: "Forward-facing seat for children roughly 9 to 18 kg, fitted before handover.",
    appliesTo: ["car"], pricing: "per-day", pricePaise: 19900, maxQuantity: 2,
  },
  {
    sample: true, id: "pillion-helmet", name: "Pillion helmet",
    description: "A second ISI-certified helmet. One rider helmet is always included.",
    appliesTo: ["bike"], pricing: "per-booking", pricePaise: 9900, maxQuantity: 1,
  },
  {
    sample: true, id: "phone-mount", name: "Phone mount",
    description: "Handlebar mount for navigation.",
    appliesTo: ["bike"], pricing: "per-booking", pricePaise: 4900, maxQuantity: 1,
  },
  {
    sample: true, id: "saddle-bags", name: "Saddle bags",
    description: "Pair of soft panniers for weekend trips, about 40 litres in total.",
    appliesTo: ["bike"], pricing: "per-day", pricePaise: 14900, maxQuantity: 1,
  },
];

export const deliveryFeeTiers: DeliveryFeeTier[] = ["bengaluru", "pune", "hyderabad", "jaipur"].flatMap((citySlug) => [
  { citySlug, upToKm: 5, feePaise: 19900 },
  { citySlug, upToKm: 10, feePaise: 34900 },
  { citySlug, upToKm: 20, feePaise: 59900 },
]);

export const oneWayFees: OneWayFee[] = [
  { fromCitySlug: "bengaluru", toCitySlug: "hyderabad", feePaise: 699900 },
  { fromCitySlug: "hyderabad", toCitySlug: "bengaluru", feePaise: 699900 },
  { fromCitySlug: "pune", toCitySlug: "hyderabad", feePaise: 699900 },
  { fromCitySlug: "hyderabad", toCitySlug: "pune", feePaise: 699900 },
];

/** Proposal pending legal review; mirrored on /legal/cancellation-and-refunds. */
export const cancellationRules: CancellationRule[] = [
  { minHoursBeforeStart: 48, refundRentalBps: 10000 },
  { minHoursBeforeStart: 24, refundRentalBps: 5000 },
  { minHoursBeforeStart: 0, refundRentalBps: 0 },
];

export const taxConfig: TaxConfig = { label: "GST", rateBps: 1800, confirmed: false };

export const offers: Offer[] = [
  {
    sample: true, slug: "weekday-saver", title: "Weekday saver",
    summary: "15% off trips that start Monday to Thursday.",
    discount: { kind: "percent", bps: 1500, maxPaise: 75000 },
    pickupDays: ["mon", "tue", "wed", "thu"], minDurationHours: 8,
    appliesTo: ["car", "bike"], cities: "all", validFrom: "2026-12-01", validTo: "2027-06-30",
    terms: [
      "Applies automatically when pickup is Monday to Thursday and the trip is at least 8 hours.",
      "Maximum discount ₹750 per booking.",
      "Not combined with other offers; the best eligible offer is applied.",
    ],
  },
  {
    sample: true, slug: "first-trip", title: "First trip",
    summary: "₹500 off your first booking with us.",
    code: "FIRSTTRIP",
    discount: { kind: "flat", paise: 50000 }, minRentalPaise: 200000,
    appliesTo: ["car", "bike"], cities: "all", validFrom: "2026-12-01", validTo: "2027-06-30",
    terms: [
      "For a customer's first completed booking only.",
      "Rental charges must be ₹2,000 or more before tax.",
      "One use per customer and per licence.",
    ],
  },
  {
    sample: true, slug: "long-trip", title: "Long trip",
    summary: "10% off trips of five days or more.",
    discount: { kind: "percent", bps: 1000, maxPaise: 200000 }, minDurationHours: 120,
    appliesTo: ["car", "bike"], cities: "all", validFrom: "2026-12-01", validTo: "2027-06-30",
    terms: [
      "Applies automatically to daily packages for trips of 120 hours or more.",
      "Maximum discount ₹2,000 per booking. Weekly packs are already discounted and don't qualify.",
    ],
  },
  {
    sample: true, slug: "ride-out", title: "Weekend ride-out",
    summary: "12% off bikes collected Friday to Sunday for 24 hours or more.",
    code: "RIDEOUT",
    discount: { kind: "percent", bps: 1200, maxPaise: 60000 }, minDurationHours: 24,
    pickupDays: ["fri", "sat", "sun"],
    appliesTo: ["bike"], cities: ["bengaluru", "pune", "hyderabad"], validFrom: "2026-12-01", validTo: "2027-03-31",
    terms: [
      "Bikes and scooters only, in Bengaluru, Pune and Hyderabad.",
      "Pickup between Friday and Sunday; minimum 24 hours.",
      "Maximum discount ₹600 per booking.",
    ],
  },
];
