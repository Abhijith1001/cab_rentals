import type {
  CarpoolRoute,
  CarpoolSeatCount,
  ClubPlan,
  Faq,
  ImageAsset,
  LeasingOptions,
  SubscriptionPlan,
  Tour,
} from "@/types";
import { tourPhotos } from "./photos";
import { rentalPackages, vehicleModels } from "./vehicles";

/*
 * SAMPLE DATA for the programme pages. Tour distances are approximate road
 * distances and must be checked before launch; prices, seats and plans are
 * invented for the demo.
 */

const tourPhoto = (slug: string): ImageAsset => {
  const photo = tourPhotos[slug];
  if (!photo) throw new Error(`No photo for tour "${slug}"`);
  return photo;
};

/* ------------------------------------------------------------------ */
/* Motorcycle tours                                                    */
/* ------------------------------------------------------------------ */

export const tours: Tour[] = [
  {
    sample: true,
    slug: "coffee-country-loop",
    title: "Coffee country loop",
    destination: "Chikkamagaluru and Coorg",
    region: "Karnataka",
    startCitySlug: "bengaluru",
    summary:
      "Four days through the coffee estates of the Western Ghats: hill roads above Chikkamagaluru, a ride across to Coorg, and an easy run home.",
    durationDays: 4,
    distanceKm: 710,
    difficulty: "moderate",
    seasonMonths: [10, 11, 12, 1, 2, 3],
    itinerary: [
      { day: 1, title: "Bengaluru to Chikkamagaluru", summary: "Leave early to clear the city, then a steady highway ride west with a lunch stop on the way.", distanceKm: 245 },
      { day: 2, title: "Chikkamagaluru hills", summary: "A short day on the hill roads towards Mullayanagiri, with time at a coffee estate. Narrow, steep sections; we ride them slowly.", distanceKm: 60 },
      { day: 3, title: "Chikkamagaluru to Madikeri", summary: "A day of winding roads through plantation country into Coorg.", distanceKm: 155 },
      { day: 4, title: "Madikeri to Bengaluru", summary: "Down from the hills and back to the city by evening.", distanceKm: 250 },
    ],
    inclusions: [
      "Ride leader on a motorcycle",
      "Back-up vehicle for luggage and breakdowns",
      "Three nights in twin-share rooms",
      "Breakfast and dinner each day",
      "Pre-ride briefing and bike check",
    ],
    exclusions: ["Fuel", "Lunch and snacks", "Riding gear (available to rent)", "Motorcycle, unless you add a rental"],
    images: [tourPhoto("coffee-country-loop")],
    departures: [
      { id: "ccl-2027-01-15", startDate: "2027-01-15", endDate: "2027-01-18", seatsTotal: 12, seatsTaken: 9, pricePaise: 1850000, status: "few-seats" },
      { id: "ccl-2027-02-12", startDate: "2027-02-12", endDate: "2027-02-15", seatsTotal: 12, seatsTaken: 4, pricePaise: 1850000, status: "open" },
      { id: "ccl-2027-03-05", startDate: "2027-03-05", endDate: "2027-03-08", seatsTotal: 12, seatsTaken: 1, pricePaise: 1750000, status: "open" },
    ],
    faqs: [
      { id: "ccl-pillion", question: "Can I bring a pillion?", answer: "Yes, if your bike is suitable for two-up riding on hill roads. Pillion riders pay a reduced fare and share your room." },
      { id: "ccl-experience", question: "How much riding experience do I need?", answer: "You should be comfortable riding 250 km a day and on narrow, winding roads. We'll ask about your experience when you book." },
    ],
  },
  {
    sample: true,
    slug: "konkan-coast-ride",
    title: "Konkan coast ride",
    destination: "Diveagar and Harihareshwar",
    region: "Maharashtra",
    startCitySlug: "pune",
    summary:
      "A relaxed three-day ride from Pune over the Tamhini ghat to quiet beach towns on the Konkan coast. A good first tour.",
    durationDays: 3,
    distanceKm: 400,
    difficulty: "easy",
    seasonMonths: [10, 11, 12, 1, 2],
    itinerary: [
      { day: 1, title: "Pune to Diveagar", summary: "Out of Pune and down the Tamhini ghat to the coast, with stops at viewpoints along the way.", distanceKm: 170 },
      { day: 2, title: "Coastal villages", summary: "A short loop to Shrivardhan and Harihareshwar on quiet coastal roads, with the afternoon free.", distanceKm: 60 },
      { day: 3, title: "Diveagar to Pune", summary: "Back up the ghat in the cool of the morning, home by mid-afternoon.", distanceKm: 170 },
    ],
    inclusions: [
      "Ride leader on a motorcycle",
      "Two nights in twin-share rooms",
      "Breakfast and dinner each day",
      "Pre-ride briefing and bike check",
    ],
    exclusions: ["Fuel", "Lunch and snacks", "Riding gear (available to rent)", "Motorcycle, unless you add a rental"],
    images: [tourPhoto("konkan-coast-ride")],
    departures: [
      { id: "kcr-2027-01-22", startDate: "2027-01-22", endDate: "2027-01-24", seatsTotal: 10, seatsTaken: 10, pricePaise: 1150000, status: "full" },
      { id: "kcr-2027-02-19", startDate: "2027-02-19", endDate: "2027-02-21", seatsTotal: 10, seatsTaken: 3, pricePaise: 1150000, status: "open" },
    ],
    faqs: [
      { id: "kcr-first-tour", question: "Is this suitable for a first tour?", answer: "Yes. Days are short, the pace is relaxed, and the ride leader briefs the group before each ghat section." },
      { id: "kcr-scooter", question: "Can I ride a scooter?", answer: "We don't recommend it for the ghat sections. Choose a motorcycle of 150 cc or more, or rent one of ours." },
    ],
  },
  {
    sample: true,
    slug: "thar-desert-loop",
    title: "Thar desert loop",
    destination: "Pushkar, Jodhpur and Jaisalmer",
    region: "Rajasthan",
    startCitySlug: "jaipur",
    summary:
      "Six days of long, straight desert highways from Jaipur to the golden fort of Jaisalmer and back, with nights in Pushkar and Jodhpur.",
    durationDays: 6,
    distanceKm: 1280,
    difficulty: "challenging",
    seasonMonths: [11, 12, 1, 2],
    itinerary: [
      { day: 1, title: "Jaipur to Pushkar", summary: "A gentle first day to the lakeside town of Pushkar.", distanceKm: 145 },
      { day: 2, title: "Pushkar to Jodhpur", summary: "Into the drier west, arriving below Jodhpur's fort by late afternoon.", distanceKm: 190 },
      { day: 3, title: "Jodhpur to Jaisalmer", summary: "The longest day: open desert highway with planned fuel and water stops.", distanceKm: 285 },
      { day: 4, title: "Jaisalmer rest day", summary: "Explore the fort town, or take a short ride out to the dunes at sunset.", distanceKm: 40 },
      { day: 5, title: "Jaisalmer to Jodhpur", summary: "Back east across the desert with an early start to beat the heat.", distanceKm: 285 },
      { day: 6, title: "Jodhpur to Jaipur", summary: "A long highway day home, with a support vehicle close behind.", distanceKm: 335 },
    ],
    inclusions: [
      "Ride leader on a motorcycle",
      "Back-up vehicle with a mechanic",
      "Five nights in twin-share rooms",
      "Breakfast and dinner each day",
      "Hydration packs on loan",
    ],
    exclusions: ["Fuel", "Lunch and snacks", "Monument and safari tickets", "Motorcycle, unless you add a rental"],
    images: [tourPhoto("thar-desert-loop")],
    departures: [
      { id: "tdl-2027-01-09", startDate: "2027-01-09", endDate: "2027-01-14", seatsTotal: 12, seatsTaken: 7, pricePaise: 3450000, status: "open" },
      { id: "tdl-2027-02-06", startDate: "2027-02-06", endDate: "2027-02-11", seatsTotal: 12, seatsTaken: 10, pricePaise: 3450000, status: "few-seats" },
      { id: "tdl-2027-11-13", startDate: "2027-11-13", endDate: "2027-11-18", seatsTotal: 12, seatsTaken: 0, pricePaise: 3550000, status: "open" },
    ],
    faqs: [
      { id: "tdl-heat", question: "How hot does it get?", answer: "Winter days in the desert are usually pleasant, but midday sun is strong and nights can be cold. Pack layers and drink often; we stop every hour." },
      { id: "tdl-long-days", question: "Are 300 km days hard?", answer: "On straight desert roads they're long rather than difficult, but they're tiring. You should have ridden several 250 km days before." },
    ],
  },
  {
    sample: true,
    slug: "deccan-heritage-ride",
    title: "Deccan heritage ride",
    destination: "Warangal and Ramappa",
    region: "Telangana",
    startCitySlug: "hyderabad",
    summary:
      "Three easy days from Hyderabad to the Kakatiya-era fort at Warangal and the carved temple at Ramappa, a UNESCO World Heritage Site.",
    durationDays: 3,
    distanceKm: 420,
    difficulty: "easy",
    seasonMonths: [11, 12, 1, 2],
    itinerary: [
      { day: 1, title: "Hyderabad to Warangal", summary: "An easy highway ride east, with the afternoon at Warangal fort.", distanceKm: 145 },
      { day: 2, title: "Ramappa and back", summary: "Out to Ramappa temple and its lake on country roads, returning to Warangal.", distanceKm: 130 },
      { day: 3, title: "Warangal to Hyderabad", summary: "Morning at the Thousand Pillar Temple, then home.", distanceKm: 145 },
    ],
    inclusions: [
      "Ride leader on a motorcycle",
      "Two nights in twin-share rooms",
      "Breakfast and dinner each day",
      "Pre-ride briefing and bike check",
    ],
    exclusions: ["Fuel", "Lunch and snacks", "Monument entry tickets", "Motorcycle, unless you add a rental"],
    images: [tourPhoto("deccan-heritage-ride")],
    departures: [
      { id: "dhr-2027-01-29", startDate: "2027-01-29", endDate: "2027-01-31", seatsTotal: 10, seatsTaken: 2, pricePaise: 1050000, status: "open" },
      { id: "dhr-2027-02-26", startDate: "2027-02-26", endDate: "2027-02-28", seatsTotal: 10, seatsTaken: 0, pricePaise: 1050000, status: "open" },
    ],
    faqs: [
      { id: "dhr-tickets", question: "Are monument tickets included?", answer: "No. Entry fees are paid on the day; the ride leader will tell you the current prices at the briefing." },
      { id: "dhr-family", question: "Can a family member join in a car?", answer: "Not on this departure. Ask us about a private tour if your group includes people travelling by car." },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Riders' club                                                        */
/* ------------------------------------------------------------------ */

export const clubPlans: ClubPlan[] = [
  {
    sample: true,
    id: "club-rider",
    name: "Rider",
    pricePaise: 149900,
    durationMonths: 12,
    benefits: [
      "A monthly group ride from each city",
      "10% off bike and scooter rentals",
      "A free pillion helmet on every bike booking",
      "Members' newsletter with new routes",
    ],
  },
  {
    sample: true,
    id: "club-rider-plus",
    name: "Rider Plus",
    pricePaise: 399900,
    durationMonths: 12,
    benefits: [
      "Everything in Rider",
      "15% off bike and scooter rentals",
      "First access to new tour departures, 7 days before everyone else",
      "Two basic maintenance workshops a year",
      "One free saddle-bag hire a month",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Subscription                                                        */
/* ------------------------------------------------------------------ */

const subscriptionModels = ["maruti-suzuki-swift", "honda-city", "hyundai-creta", "tata-nexon-ev", "maruti-suzuki-ertiga"];
const tenureFactor: Record<number, number> = { 3: 0.48, 6: 0.43, 12: 0.38 };
const nicePrice = (paise: number) => Math.round(paise / 10000) * 10000 - 100;

export const subscriptionPlans: SubscriptionPlan[] = vehicleModels
  .filter((m) => subscriptionModels.includes(m.slug))
  .flatMap((model) =>
    model.citySlugs.flatMap((citySlug) => {
      const daily = rentalPackages.find((p) => p.modelSlug === model.slug && p.citySlug === citySlug && p.id.endsWith("-daily"));
      if (!daily) return [];
      return [3, 6, 12].map(
        (tenureMonths): SubscriptionPlan => ({
          sample: true,
          id: `${model.slug}-${citySlug}-${tenureMonths}m`,
          modelSlug: model.slug,
          citySlug,
          tenureMonths,
          monthlyPricePaise: nicePrice(daily.unitPricePaise * 30 * tenureFactor[tenureMonths]),
          kmPerMonth: 1500,
          depositPaise: model.depositPaise * 2,
          includes: [
            "Scheduled servicing and repairs",
            "Insurance, on the policy's terms",
            "24×7 roadside assistance",
            "A replacement car if yours is off the road for more than 48 hours",
          ],
        }),
      );
    }),
  );

/* ------------------------------------------------------------------ */
/* Leasing                                                             */
/* ------------------------------------------------------------------ */

export const leasingOptions: LeasingOptions = {
  modelSlugs: vehicleModels.filter((m) => m.type === "car").map((m) => m.slug),
  tenureMonths: [12, 24, 36, 48],
  yearlyKm: [10000, 15000, 20000, 25000],
};

/* ------------------------------------------------------------------ */
/* Weekday carpool                                                     */
/* ------------------------------------------------------------------ */

const weekdays = ["mon", "tue", "wed", "thu", "fri"] as const;

export const carpoolRoutes: CarpoolRoute[] = [
  {
    sample: true,
    id: "blr-indiranagar-whitefield",
    citySlug: "bengaluru",
    name: "Indiranagar to Whitefield",
    stops: [
      { id: "blr-cp-indiranagar", name: "Indiranagar", location: { lat: 12.9784, lng: 77.6408 }, order: 1 },
      { id: "blr-cp-marathahalli", name: "Marathahalli", location: { lat: 12.9569, lng: 77.7011 }, order: 2 },
      { id: "blr-cp-brookefield", name: "Brookefield", location: { lat: 12.9667, lng: 77.7167 }, order: 3 },
      { id: "blr-cp-whitefield", name: "Whitefield", location: { lat: 12.9698, lng: 77.75 }, order: 4 },
    ],
    slots: [
      { id: "blr-out-0800", direction: "outbound", departs: "08:00", days: [...weekdays], seats: 6, weeklyPricePaise: 89900 },
      { id: "blr-out-0845", direction: "outbound", departs: "08:45", days: [...weekdays], seats: 6, weeklyPricePaise: 89900 },
      { id: "blr-ret-1800", direction: "return", departs: "18:00", days: [...weekdays], seats: 6, weeklyPricePaise: 89900 },
      { id: "blr-ret-1900", direction: "return", departs: "19:00", days: [...weekdays], seats: 6, weeklyPricePaise: 89900 },
    ],
  },
  {
    sample: true,
    id: "pnq-kothrud-hinjewadi",
    citySlug: "pune",
    name: "Kothrud to Hinjewadi",
    stops: [
      { id: "pnq-cp-kothrud", name: "Kothrud", location: { lat: 18.5074, lng: 73.8077 }, order: 1 },
      { id: "pnq-cp-bavdhan", name: "Bavdhan", location: { lat: 18.5155, lng: 73.7818 }, order: 2 },
      { id: "pnq-cp-baner", name: "Baner", location: { lat: 18.559, lng: 73.7868 }, order: 3 },
      { id: "pnq-cp-hinjewadi", name: "Hinjewadi Phase 1", location: { lat: 18.5913, lng: 73.7389 }, order: 4 },
    ],
    slots: [
      { id: "pnq-out-0815", direction: "outbound", departs: "08:15", days: [...weekdays], seats: 6, weeklyPricePaise: 79900 },
      { id: "pnq-ret-1830", direction: "return", departs: "18:30", days: [...weekdays], seats: 6, weeklyPricePaise: 79900 },
    ],
  },
  {
    sample: true,
    id: "hyd-kukatpally-hitec-city",
    citySlug: "hyderabad",
    name: "Kukatpally to HITEC City",
    stops: [
      { id: "hyd-cp-jntu", name: "JNTU", location: { lat: 17.4933, lng: 78.3914 }, order: 1 },
      { id: "hyd-cp-kphb", name: "KPHB Colony", location: { lat: 17.4849, lng: 78.39 }, order: 2 },
      { id: "hyd-cp-kondapur", name: "Kondapur", location: { lat: 17.4616, lng: 78.3637 }, order: 3 },
      { id: "hyd-cp-hitec", name: "HITEC City", location: { lat: 17.4474, lng: 78.3762 }, order: 4 },
    ],
    slots: [
      { id: "hyd-out-0830", direction: "outbound", departs: "08:30", days: [...weekdays], seats: 6, weeklyPricePaise: 74900 },
      { id: "hyd-out-0915", direction: "outbound", departs: "09:15", days: [...weekdays], seats: 6, weeklyPricePaise: 74900 },
      { id: "hyd-ret-1815", direction: "return", departs: "18:15", days: [...weekdays], seats: 6, weeklyPricePaise: 74900 },
    ],
  },
  {
    sample: true,
    id: "jai-mansarovar-sitapura",
    citySlug: "jaipur",
    name: "Mansarovar to Sitapura",
    stops: [
      { id: "jai-cp-mansarovar", name: "Mansarovar", location: { lat: 26.8505, lng: 75.7628 }, order: 1 },
      { id: "jai-cp-durgapura", name: "Durgapura", location: { lat: 26.8486, lng: 75.7939 }, order: 2 },
      { id: "jai-cp-sanganer", name: "Sanganer", location: { lat: 26.8178, lng: 75.7866 }, order: 3 },
      { id: "jai-cp-sitapura", name: "Sitapura", location: { lat: 26.7811, lng: 75.8465 }, order: 4 },
    ],
    slots: [
      { id: "jai-out-0830", direction: "outbound", departs: "08:30", days: [...weekdays], seats: 6, weeklyPricePaise: 59900 },
      { id: "jai-ret-1800", direction: "return", departs: "18:00", days: [...weekdays], seats: 6, weeklyPricePaise: 59900 },
    ],
  },
];

/** Bookable weeks in the demo, each starting on a Monday. */
export const carpoolWeeks = ["2027-01-04", "2027-01-11", "2027-01-18", "2027-01-25"];

export const carpoolSeatCounts: CarpoolSeatCount[] = [
  { slotId: "blr-out-0800", weekStart: "2027-01-04", seatsTaken: 6 },
  { slotId: "blr-out-0800", weekStart: "2027-01-11", seatsTaken: 4 },
  { slotId: "blr-out-0845", weekStart: "2027-01-04", seatsTaken: 3 },
  { slotId: "blr-ret-1800", weekStart: "2027-01-04", seatsTaken: 5 },
  { slotId: "blr-ret-1900", weekStart: "2027-01-04", seatsTaken: 2 },
  { slotId: "pnq-out-0815", weekStart: "2027-01-04", seatsTaken: 4 },
  { slotId: "pnq-ret-1830", weekStart: "2027-01-04", seatsTaken: 6 },
  { slotId: "hyd-out-0830", weekStart: "2027-01-04", seatsTaken: 5 },
  { slotId: "hyd-out-0915", weekStart: "2027-01-11", seatsTaken: 2 },
  { slotId: "hyd-ret-1815", weekStart: "2027-01-04", seatsTaken: 1 },
  { slotId: "jai-out-0830", weekStart: "2027-01-04", seatsTaken: 2 },
];

/* ------------------------------------------------------------------ */
/* FAQs                                                                */
/* ------------------------------------------------------------------ */

export type Programme = "subscription" | "leasing" | "carpool" | "tours" | "riders-club" | "loyalty" | "affiliate";

export const programmeFaqs: Record<Programme, Faq[]> = {
  subscription: [
    { id: "sub-vs-rental", question: "How is a subscription different from a long rental?", answer: "A subscription is a monthly fee for one car over three to twelve months, with servicing, insurance and roadside help included. It works out cheaper per month than renting day by day, and you keep the same car." },
    { id: "sub-km", question: "What happens if I drive more than the monthly kilometres?", answer: "Extra kilometres are charged at the rate shown in your plan, added to the next month's bill. Unused kilometres don't carry over." },
    { id: "sub-end-early", question: "Can I end a subscription early?", answer: "Yes, with 30 days' notice. An early-exit fee applies, which we show you before you sign." },
    { id: "sub-documents", question: "What documents do I need?", answer: "A valid driving licence, a proof of identity and a proof of address. We check them before the car is handed over." },
  ],
  leasing: [
    { id: "lease-who", question: "Who is leasing for?", answer: "Individuals who want a car for one to four years without buying one, and businesses that need cars for their teams." },
    { id: "lease-price", question: "Why isn't there a price on this page?", answer: "Lease prices depend on the vehicle, tenure, yearly kilometres and your profile. We send a written quote within two working days of your enquiry." },
    { id: "lease-maintenance", question: "Is maintenance included?", answer: "Our leases can include servicing, insurance and roadside assistance. The quote lists exactly what's included." },
  ],
  carpool: [
    { id: "cp-who-drives", question: "Who drives?", answer: "A trained driver from our team. You book a seat on a fixed route at a fixed time, Monday to Friday." },
    { id: "cp-miss", question: "What if I miss the ride?", answer: "The car waits two minutes at each stop and then leaves. Missed rides in a booked week aren't refunded." },
    { id: "cp-holidays", question: "Do rides run on public holidays?", answer: "No. Weeks with a public holiday are priced for the days we run, and the price is shown before you book." },
  ],
  tours: [
    { id: "tour-bike", question: "Do I need my own motorcycle?", answer: "No. You can ride your own or rent one of ours for the tour. Rental bikes are checked and serviced before every departure." },
    { id: "tour-gear", question: "What riding gear do I need?", answer: "A full-face helmet, riding jacket, gloves, riding boots and knee guards are required. You can rent helmets, jackets and gloves from us." },
    { id: "tour-cancel", question: "What if the tour is cancelled?", answer: "If we cancel a departure, you get a full refund or a seat on another date. Our cancellation policy explains what happens if you cancel." },
    { id: "tour-licence", question: "Which licence do I need?", answer: "A valid licence for motorcycles with gear (MCWG). We check it before the tour starts." },
  ],
  "riders-club": [
    { id: "club-who", question: "Who can join?", answer: "Anyone aged 18 or over with a valid motorcycle licence. You don't need to own a bike." },
    { id: "club-discount", question: "How does the rental discount work?", answer: "Your member discount is applied automatically when you book a bike or scooter while signed in. It doesn't combine with other offers; you get whichever saves more." },
    { id: "club-cancel", question: "Can I cancel my membership?", answer: "You can cancel within 14 days of joining for a full refund, as long as you haven't used a member benefit." },
  ],
  loyalty: [
    { id: "loyalty-earn", question: "How do I earn points?", answer: "You earn points on the rental charges of every completed booking. Deposits, fines and fuel charges don't earn points." },
    { id: "loyalty-expire", question: "Do points expire?", answer: "Yes, 12 months after you earn them. Your account shows points that will expire in the next 30 days." },
    { id: "loyalty-use", question: "How do I use my points?", answer: "At checkout, choose how many points to redeem. They reduce the rental charges before tax." },
    { id: "loyalty-cancel", question: "What happens to points if I cancel?", answer: "Points are only earned when a trip is completed. If you used points on a booking you cancel, they go back to your balance." },
  ],
  affiliate: [
    { id: "aff-who", question: "Who can become an affiliate?", answer: "Travel writers, creators, community groups and businesses whose audience rents cars or bikes. We review every application." },
    { id: "aff-paid", question: "When am I paid?", answer: "Commission is confirmed once the referred trip is completed, and paid monthly by bank transfer once your balance reaches ₹1,000." },
    { id: "aff-tracking", question: "How are referrals tracked?", answer: "Through your personal link and code. A referral counts if the customer books within 30 days of clicking your link." },
    { id: "aff-rules", question: "Are there rules for promotion?", answer: "Yes. No paid search ads on our brand name, no misleading claims, and you must say clearly that you earn a commission." },
  ],
};
