import { vehiclePhotos } from "./photos";
import type {
  Brand,
  ImageAsset,
  RentalPackage,
  VehicleModel,
  VehicleUnit,
} from "@/types";

/*
 * SAMPLE DATA. Makes and models are real vehicles commonly rented in India;
 * specs are kept to well-known figures and should be checked against the
 * actual fleet. Prices are invented for the demo. Photos are licensed stock
 * and Wikimedia Commons images of each model; see src/data/photos.ts.
 */

export const brands: Brand[] = [
  { sample: true, slug: "maruti-suzuki", name: "Maruti Suzuki", types: ["car"] },
  { sample: true, slug: "hyundai", name: "Hyundai", types: ["car"] },
  { sample: true, slug: "honda", name: "Honda", types: ["car", "bike"] },
  { sample: true, slug: "tata", name: "Tata", types: ["car"] },
  { sample: true, slug: "mahindra", name: "Mahindra", types: ["car"] },
  { sample: true, slug: "toyota", name: "Toyota", types: ["car"] },
  { sample: true, slug: "bmw", name: "BMW", types: ["car"] },
  { sample: true, slug: "mercedes-benz", name: "Mercedes-Benz", types: ["car"] },
  { sample: true, slug: "tvs", name: "TVS", types: ["bike"] },
  { sample: true, slug: "ather", name: "Ather", types: ["bike"] },
  { sample: true, slug: "bajaj", name: "Bajaj", types: ["bike"] },
  { sample: true, slug: "royal-enfield", name: "Royal Enfield", types: ["bike"] },
  { sample: true, slug: "ktm", name: "KTM", types: ["bike"] },
  { sample: true, slug: "kawasaki", name: "Kawasaki", types: ["bike"] },
];

type Colour = "indigo" | "teal" | "silver" | "red" | "charcoal" | "sand";

type ModelInput = Omit<VehicleModel, "sample" | "images" | "luxury" | "minDriverAge" | "minLicenceYears"> & {
  colours: Colour[];
  luxury?: boolean;
  /** Daily price in Bengaluru; other cities and packages derive from it. */
  baseDailyPaise: number;
};

function photosFor(slug: string): ImageAsset[] {
  const photos = vehiclePhotos[slug];
  if (!photos?.length) throw new Error(`No photos for vehicle model "${slug}"`);
  return photos;
}

const ALL = ["bengaluru", "pune", "hyderabad", "jaipur"];

const inputs: ModelInput[] = [
  // Cars
  {
    slug: "maruti-suzuki-swift", brandSlug: "maruti-suzuki", name: "Swift", type: "car", category: "hatchback",
    fuel: "petrol", transmission: "manual", seats: 5, engineCc: 1197, luggageBags: 2, depositPaise: 500000,
    features: ["Air conditioning", "Bluetooth audio", "Rear parking sensors", "Dual airbags"],
    description: "A light, easy hatchback for city errands and short highway runs. Small enough to park anywhere, with room for two cabin bags.",
    citySlugs: ALL, colours: ["red", "silver", "indigo"], baseDailyPaise: 149900,
  },
  {
    slug: "hyundai-i20", brandSlug: "hyundai", name: "i20", type: "car", category: "hatchback",
    fuel: "petrol", transmission: "manual", seats: 5, engineCc: 1197, luggageBags: 2, depositPaise: 500000,
    features: ["Touchscreen with Android Auto and Apple CarPlay", "Rear AC vents", "Six airbags", "Cruise control"],
    description: "A roomier premium hatchback with a quiet cabin, good for weekend trips for two to four people.",
    citySlugs: ["bengaluru", "pune", "hyderabad"], colours: ["teal", "silver", "charcoal"], baseDailyPaise: 169900,
  },
  {
    slug: "honda-city", brandSlug: "honda", name: "City", type: "car", category: "sedan",
    fuel: "petrol", transmission: "automatic", seats: 5, engineCc: 1498, luggageBags: 3, depositPaise: 700000,
    features: ["CVT automatic", "Large boot", "Rear-view camera", "Cruise control"],
    description: "A comfortable automatic sedan with a big boot. Smooth in traffic and settled on the highway.",
    citySlugs: ALL, colours: ["silver", "charcoal", "indigo"], baseDailyPaise: 229900,
  },
  {
    slug: "hyundai-creta", brandSlug: "hyundai", name: "Creta", type: "car", category: "compact-suv",
    fuel: "petrol", transmission: "automatic", seats: 5, engineCc: 1497, luggageBags: 3, depositPaise: 800000,
    features: ["Automatic", "Higher seating position", "Six airbags", "Connected touchscreen"],
    description: "A popular automatic SUV with good ground clearance, comfortable on broken roads and long days.",
    citySlugs: ALL, colours: ["indigo", "silver", "sand"], baseDailyPaise: 279900,
  },
  {
    slug: "tata-nexon-ev", brandSlug: "tata", name: "Nexon EV", type: "car", category: "compact-suv",
    fuel: "electric", transmission: "automatic", seats: 5, luggageBags: 2, depositPaise: 800000,
    features: ["Electric, single-speed automatic", "Regenerative braking", "Portable charging cable", "Connected app"],
    description: "A quiet electric SUV for city driving and planned trips between chargers. Handed over with at least 80% charge.",
    citySlugs: ["bengaluru", "pune", "hyderabad"], colours: ["teal", "charcoal", "silver"], baseDailyPaise: 259900,
  },
  {
    slug: "maruti-suzuki-ertiga", brandSlug: "maruti-suzuki", name: "Ertiga", type: "car", category: "muv",
    fuel: "petrol", transmission: "manual", seats: 7, engineCc: 1462, luggageBags: 2, depositPaise: 700000,
    features: ["Seven seats", "Third-row AC vents", "Foldable rear seats", "Dual airbags"],
    description: "Seven seats at a sensible price. With all rows up, boot space is small; fold the third row for luggage.",
    citySlugs: ALL, colours: ["silver", "red", "charcoal"], baseDailyPaise: 249900,
  },
  {
    slug: "toyota-innova-crysta", brandSlug: "toyota", name: "Innova Crysta", type: "car", category: "muv",
    fuel: "diesel", transmission: "manual", seats: 7, engineCc: 2393, luggageBags: 4, depositPaise: 1000000,
    features: ["Seven seats", "Captain chairs in the middle row", "Strong diesel engine", "Rear AC"],
    description: "The family road-trip favourite: space for seven, their bags, and long days in comfort.",
    citySlugs: ALL, colours: ["silver", "charcoal", "sand"], baseDailyPaise: 399900,
  },
  {
    slug: "mahindra-thar", brandSlug: "mahindra", name: "Thar", type: "car", category: "suv",
    fuel: "diesel", transmission: "manual", seats: 4, engineCc: 2184, luggageBags: 1, depositPaise: 1000000,
    features: ["Four-wheel drive", "Hard top", "High ground clearance", "Touchscreen"],
    description: "A four-wheel-drive SUV for hill roads and adventure trips. Rear seats suit short journeys; luggage space is small.",
    citySlugs: ["bengaluru", "pune", "jaipur"], colours: ["red", "charcoal", "sand"], baseDailyPaise: 329900,
  },
  {
    slug: "mahindra-xuv700", brandSlug: "mahindra", name: "XUV700", type: "car", category: "suv",
    fuel: "diesel", transmission: "automatic", seats: 7, engineCc: 2184, luggageBags: 3, depositPaise: 1200000,
    features: ["Seven seats", "Automatic", "Driver assistance features", "Panoramic sunroof (some units)"],
    description: "A large automatic SUV with seven seats and modern driver aids, built for long highway days.",
    citySlugs: ALL, colours: ["indigo", "charcoal", "silver"], baseDailyPaise: 379900,
  },
  {
    slug: "bmw-3-series-gran-limousine", brandSlug: "bmw", name: "3 Series Gran Limousine", type: "car", category: "sedan",
    fuel: "petrol", transmission: "automatic", seats: 5, engineCc: 1998, luggageBags: 3, depositPaise: 2500000,
    features: ["Long-wheelbase rear cabin", "Automatic", "Premium audio", "Leather seats"],
    description: "A long-wheelbase luxury sedan with a spacious rear seat, for occasions and business travel.",
    citySlugs: ["bengaluru", "hyderabad"], colours: ["charcoal", "silver", "indigo"], baseDailyPaise: 999900, luxury: true,
  },
  {
    slug: "mercedes-benz-c-class", brandSlug: "mercedes-benz", name: "C-Class", type: "car", category: "sedan",
    fuel: "petrol", transmission: "automatic", seats: 5, engineCc: 1496, luggageBags: 3, depositPaise: 3000000,
    features: ["Automatic", "Ambient lighting", "Large touchscreen", "Driver assistance features"],
    description: "A refined compact executive sedan. Quiet, quick and well equipped for city and highway.",
    citySlugs: ["bengaluru", "pune", "jaipur"], colours: ["silver", "charcoal", "sand"], baseDailyPaise: 1199900, luxury: true,
  },
  // Bikes and scooters
  {
    slug: "honda-activa", brandSlug: "honda", name: "Activa", type: "bike", category: "scooter",
    fuel: "petrol", transmission: "automatic", seats: 2, engineCc: 109, depositPaise: 200000,
    features: ["Automatic", "Under-seat storage", "One helmet included"],
    description: "An easy automatic scooter for getting around town. No gears, light steering, and storage under the seat.",
    citySlugs: ALL, colours: ["silver", "red", "indigo"], baseDailyPaise: 44900,
  },
  {
    slug: "tvs-jupiter", brandSlug: "tvs", name: "Jupiter 110", type: "bike", category: "scooter",
    fuel: "petrol", transmission: "automatic", seats: 2, engineCc: 113, depositPaise: 200000,
    features: ["Automatic", "Large under-seat storage", "USB charger", "One helmet included"],
    description: "A comfortable family scooter with a wide seat and useful storage.",
    citySlugs: ["bengaluru", "hyderabad", "jaipur"], colours: ["teal", "silver", "charcoal"], baseDailyPaise: 44900,
  },
  {
    slug: "ather-450x", brandSlug: "ather", name: "450X", type: "bike", category: "scooter",
    fuel: "electric", transmission: "automatic", seats: 2, depositPaise: 300000,
    features: ["Electric", "Navigation on the dashboard", "Ride modes", "One helmet included"],
    description: "A quick electric scooter with on-screen navigation. Ideal for city commutes; handed over fully charged.",
    citySlugs: ["bengaluru", "pune", "hyderabad"], colours: ["teal", "charcoal", "silver"], baseDailyPaise: 59900,
  },
  {
    slug: "honda-shine-125", brandSlug: "honda", name: "Shine 125", type: "bike", category: "commuter",
    fuel: "petrol", transmission: "manual", seats: 2, engineCc: 124, depositPaise: 200000,
    features: ["Fuel efficient", "Light clutch", "One helmet included"],
    description: "A dependable commuter motorcycle: light, frugal and easy to ride in traffic.",
    citySlugs: ALL, colours: ["red", "charcoal", "indigo"], baseDailyPaise: 39900,
  },
  {
    slug: "bajaj-pulsar-ns200", brandSlug: "bajaj", name: "Pulsar NS200", type: "bike", category: "sport",
    fuel: "petrol", transmission: "manual", seats: 2, engineCc: 199, depositPaise: 300000,
    features: ["Six-speed gearbox", "Dual-channel ABS", "One helmet included"],
    description: "A sharp-handling streetfighter with enough power for highway runs and weekend rides.",
    citySlugs: ALL, colours: ["red", "indigo", "charcoal"], baseDailyPaise: 79900,
  },
  {
    slug: "royal-enfield-classic-350", brandSlug: "royal-enfield", name: "Classic 350", type: "bike", category: "cruiser",
    fuel: "petrol", transmission: "manual", seats: 2, engineCc: 349, depositPaise: 500000,
    features: ["Relaxed riding position", "Dual-channel ABS", "Pillion backrest", "One helmet included"],
    description: "A relaxed retro motorcycle for unhurried highway miles and weekend rides with a pillion.",
    citySlugs: ALL, colours: ["sand", "charcoal", "red"], baseDailyPaise: 99900,
  },
  {
    slug: "royal-enfield-himalayan-450", brandSlug: "royal-enfield", name: "Himalayan 450", type: "bike", category: "adventure",
    fuel: "petrol", transmission: "manual", seats: 2, engineCc: 452, depositPaise: 800000,
    features: ["Long-travel suspension", "Switchable rear ABS", "Luggage mounts", "One helmet included"],
    description: "An adventure tourer for long trips and rough roads. Our tour bike of choice.",
    citySlugs: ALL, colours: ["sand", "silver", "charcoal"], baseDailyPaise: 149900,
  },
  {
    slug: "ktm-390-duke", brandSlug: "ktm", name: "390 Duke", type: "bike", category: "sport",
    fuel: "petrol", transmission: "manual", seats: 2, engineCc: 399, depositPaise: 800000,
    features: ["Quick-shifter (some units)", "Cornering ABS", "TFT display", "One helmet included"],
    description: "A light, powerful naked bike for experienced riders. Licence of at least three years required.",
    citySlugs: ["bengaluru", "pune", "hyderabad"], colours: ["charcoal", "indigo", "silver"], baseDailyPaise: 159900,
  },
  {
    slug: "royal-enfield-super-meteor-650", brandSlug: "royal-enfield", name: "Super Meteor 650", type: "bike", category: "cruiser",
    fuel: "petrol", transmission: "manual", seats: 2, engineCc: 648, depositPaise: 1500000,
    features: ["Twin-cylinder engine", "Forward-set foot controls", "Navigation pod", "One helmet included"],
    description: "A big twin cruiser for long, easy highway days. Riders must be 25 or over.",
    citySlugs: ["bengaluru", "pune", "jaipur"], colours: ["indigo", "charcoal", "red"], baseDailyPaise: 229900, luxury: true,
  },
  {
    slug: "kawasaki-z900", brandSlug: "kawasaki", name: "Z900", type: "bike", category: "sport",
    fuel: "petrol", transmission: "manual", seats: 2, engineCc: 948, depositPaise: 2500000,
    features: ["Four-cylinder engine", "Traction control", "Ride modes", "One helmet included"],
    description: "A four-cylinder naked superbike for very experienced riders. Riders must be 25 or over with three years' licence.",
    citySlugs: ["bengaluru", "hyderabad"], colours: ["teal", "charcoal", "red"], baseDailyPaise: 399900, luxury: true,
  },
];

export const vehicleModels: VehicleModel[] = inputs.map(({ colours: _colours, baseDailyPaise: _price, luxury = false, ...m }) => {
  // Colours belong to units, and the price feeds rentalPackages below.
  void _colours;
  void _price;
  const experienced = luxury || m.slug === "ktm-390-duke";
  return {
    ...m,
    sample: true,
    luxury,
    minDriverAge: luxury ? 25 : m.type === "car" ? 21 : 18,
    minLicenceYears: experienced ? 3 : 1,
    images: photosFor(m.slug),
  };
});

/* ------------------------------------------------------------------ */
/* Units                                                               */
/* ------------------------------------------------------------------ */

const cityCode: Record<string, string> = { bengaluru: "BLR", pune: "PNQ", hyderabad: "HYD", jaipur: "JAI" };
const cityHubs: Record<string, string[]> = {
  bengaluru: ["blr-indiranagar", "blr-koramangala", "blr-whitefield"],
  pune: ["pnq-shivajinagar", "pnq-hinjewadi"],
  hyderabad: ["hyd-gachibowli", "hyd-begumpet"],
  jaipur: ["jai-c-scheme", "jai-railway-station"],
};

export const vehicleUnits: VehicleUnit[] = (() => {
  const units: VehicleUnit[] = [];
  const serial: Record<string, number> = {};
  inputs.forEach((model, modelIndex) => {
    model.citySlugs.forEach((city, cityIndex) => {
      const count = model.luxury ? 1 : 2 + ((modelIndex + cityIndex) % 2);
      for (let i = 0; i < count; i++) {
        serial[city] = (serial[city] ?? 0) + 1;
        const hubs = cityHubs[city];
        units.push({
          sample: true,
          id: `${model.slug}-${city}-${i + 1}`,
          modelSlug: model.slug,
          citySlug: city,
          homeHubId: hubs[(i + modelIndex) % hubs.length],
          // Deliberately not a real registration format.
          registration: `DEMO-${cityCode[city]}-${String(serial[city]).padStart(4, "0")}`,
          colour: model.colours[i % model.colours.length],
          year: 2023 + ((modelIndex + i) % 3),
          status: (modelIndex + cityIndex + i) % 11 === 0 ? "maintenance" : "active",
        });
      }
    });
  });
  return units;
})();

/* ------------------------------------------------------------------ */
/* Packages                                                            */
/* ------------------------------------------------------------------ */

const cityPriceFactor: Record<string, number> = { bengaluru: 1, pune: 0.95, hyderabad: 0.95, jaipur: 0.9 };

/** Round to a price ending in 9 rupees, e.g. 142405 paise → ₹1,419. */
const nicePrice = (paise: number) => Math.max(9900, Math.round(paise / 1000) * 1000 - 100);

export const rentalPackages: RentalPackage[] = inputs.flatMap((model) =>
  model.citySlugs.flatMap((city): RentalPackage[] => {
    const daily = nicePrice(model.baseDailyPaise * cityPriceFactor[city]);
    const isCar = model.type === "car";
    const hourly = nicePrice(daily * 0.12);
    const excessKm = model.luxury ? (isCar ? 2500 : 1500) : isCar ? 900 : 400;
    const base = { sample: true, modelSlug: model.slug, citySlug: city, excessKmPaise: excessKm };
    const id = (code: string) => `${model.slug}-${city}-${code}`;

    const packages: RentalPackage[] = [
      {
        ...base, id: id("hourly"), name: "Hourly", unit: "hour", unitPricePaise: hourly, extraHourPaise: hourly,
        includedKmPerUnit: isCar ? 10 : 12, minUnits: model.luxury ? 6 : isCar ? 4 : 2, maxUnits: 23, weeklyPack: false,
      },
      {
        ...base, id: id("daily"), name: model.luxury ? "Daily, 200 km a day" : isCar ? "Daily, 250 km a day" : "Daily, 150 km a day",
        unit: "day", unitPricePaise: daily, extraHourPaise: hourly,
        includedKmPerUnit: model.luxury ? 200 : isCar ? 250 : 150, minUnits: 1, maxUnits: 30, weeklyPack: false,
      },
    ];
    if (!model.luxury) {
      packages.push(
        {
          ...base, id: id("unlimited"), name: "Daily, unlimited km", unit: "day", unitPricePaise: nicePrice(daily * 1.25),
          extraHourPaise: hourly, includedKmPerUnit: null, minUnits: 1, maxUnits: 30, weeklyPack: false,
        },
        {
          ...base, id: id("weekly"), name: "Weekly pack", unit: "week", unitPricePaise: nicePrice(daily * 7 * 0.8),
          extraHourPaise: hourly, includedKmPerUnit: isCar ? 1750 : 1050, minUnits: 1, maxUnits: 4, weeklyPack: true,
        },
      );
    }
    return packages;
  }),
);
