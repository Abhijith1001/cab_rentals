import type { Hub, OpeningHours } from "@/types";

/*
 * SAMPLE DATA. Area names are real; building and street details are
 * deliberately fake ("Sample address") so nobody turns up at a stranger's
 * door. Map positions point at the area, not a building.
 */

const everyDay: OpeningHours[] = [
  { days: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"], opens: "07:00", closes: "22:00" },
];
const weekdaysLong: OpeningHours[] = [
  { days: ["mon", "tue", "wed", "thu", "fri"], opens: "08:00", closes: "21:00" },
  { days: ["sat", "sun"], opens: "07:00", closes: "22:00" },
];

const sampleLine = "Sample address, replace before launch";

export const hubs: Hub[] = [
  // Bengaluru
  {
    sample: true,
    id: "blr-indiranagar",
    citySlug: "bengaluru",
    name: "Indiranagar branch",
    kind: "branch",
    address: { line1: sampleLine, area: "Indiranagar", city: "Bengaluru", state: "Karnataka", pincode: "560038" },
    location: { lat: 12.9784, lng: 77.6408 },
    hours: everyDay,
    dispatchesDelivery: true,
  },
  {
    sample: true,
    id: "blr-koramangala",
    citySlug: "bengaluru",
    name: "Koramangala branch",
    kind: "branch",
    address: { line1: sampleLine, area: "Koramangala", city: "Bengaluru", state: "Karnataka", pincode: "560034" },
    location: { lat: 12.9352, lng: 77.6245 },
    hours: everyDay,
    dispatchesDelivery: true,
  },
  {
    sample: true,
    id: "blr-whitefield",
    citySlug: "bengaluru",
    name: "Whitefield pickup point",
    kind: "pickup-point",
    address: { line1: sampleLine, area: "Whitefield", city: "Bengaluru", state: "Karnataka", pincode: "560066" },
    location: { lat: 12.9698, lng: 77.75 },
    hours: weekdaysLong,
    dispatchesDelivery: false,
  },
  // Pune
  {
    sample: true,
    id: "pnq-shivajinagar",
    citySlug: "pune",
    name: "Shivajinagar branch",
    kind: "branch",
    address: { line1: sampleLine, area: "Shivajinagar", city: "Pune", state: "Maharashtra", pincode: "411005" },
    location: { lat: 18.5308, lng: 73.8475 },
    hours: everyDay,
    dispatchesDelivery: true,
  },
  {
    sample: true,
    id: "pnq-hinjewadi",
    citySlug: "pune",
    name: "Hinjewadi pickup point",
    kind: "pickup-point",
    address: { line1: sampleLine, area: "Hinjewadi", city: "Pune", state: "Maharashtra", pincode: "411057" },
    location: { lat: 18.5913, lng: 73.7389 },
    hours: weekdaysLong,
    dispatchesDelivery: false,
  },
  // Hyderabad
  {
    sample: true,
    id: "hyd-gachibowli",
    citySlug: "hyderabad",
    name: "Gachibowli branch",
    kind: "branch",
    address: { line1: sampleLine, area: "Gachibowli", city: "Hyderabad", state: "Telangana", pincode: "500032" },
    location: { lat: 17.4401, lng: 78.3489 },
    hours: everyDay,
    dispatchesDelivery: true,
  },
  {
    sample: true,
    id: "hyd-begumpet",
    citySlug: "hyderabad",
    name: "Begumpet branch",
    kind: "branch",
    address: { line1: sampleLine, area: "Begumpet", city: "Hyderabad", state: "Telangana", pincode: "500016" },
    location: { lat: 17.4447, lng: 78.4664 },
    hours: everyDay,
    dispatchesDelivery: true,
  },
  // Jaipur
  {
    sample: true,
    id: "jai-c-scheme",
    citySlug: "jaipur",
    name: "C-Scheme branch",
    kind: "branch",
    address: { line1: sampleLine, area: "C-Scheme", city: "Jaipur", state: "Rajasthan", pincode: "302001" },
    location: { lat: 26.9111, lng: 75.8016 },
    hours: everyDay,
    dispatchesDelivery: true,
  },
  {
    sample: true,
    id: "jai-railway-station",
    citySlug: "jaipur",
    name: "Railway station pickup point",
    kind: "pickup-point",
    address: { line1: sampleLine, area: "Station Road", city: "Jaipur", state: "Rajasthan", pincode: "302006" },
    location: { lat: 26.9196, lng: 75.7878 },
    hours: everyDay,
    dispatchesDelivery: false,
  },
];
