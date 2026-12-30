/**
 * Read functions over the sample catalogue. Pages call these, never the
 * data files directly, so a real API can replace the sample data later.
 */
import { business } from "@/config/business";
import { cities } from "@/data/cities";
import { hubs } from "@/data/hubs";
import { addOns, cancellationRules, deliveryFeeTiers, offers, oneWayFees, taxConfig } from "@/data/pricing";
import { brands, rentalPackages, vehicleModels, vehicleUnits } from "@/data/vehicles";
import type {
  AddOn,
  City,
  FuelType,
  Hub,
  Offer,
  Paise,
  RentalPackage,
  Transmission,
  VehicleCategory,
  VehicleModel,
  VehicleType,
} from "@/types";

/* Places */

export const getCities = (): City[] =>
  business.cities.map((slug) => cities.find((c) => c.slug === slug)).filter((c): c is City => Boolean(c));

export const getCity = (slug: string): City | undefined => cities.find((c) => c.slug === slug);

export const getHubs = (citySlug?: string): Hub[] =>
  citySlug ? hubs.filter((h) => h.citySlug === citySlug) : hubs;

export const getHub = (id: string): Hub | undefined => hubs.find((h) => h.id === id);

/* Vehicles */

export const getBrands = () => brands;
export const brandName = (slug: string) => brands.find((b) => b.slug === slug)?.name ?? slug;

export const getModels = (filter: { type?: VehicleType; luxury?: boolean; citySlug?: string } = {}): VehicleModel[] =>
  vehicleModels.filter(
    (m) =>
      (filter.type === undefined || m.type === filter.type) &&
      (filter.luxury === undefined || m.luxury === filter.luxury) &&
      (filter.citySlug === undefined || m.citySlugs.includes(filter.citySlug)),
  );

export const getModel = (slug: string): VehicleModel | undefined => vehicleModels.find((m) => m.slug === slug);

export const fullName = (m: Pick<VehicleModel, "brandSlug" | "name">) => `${brandName(m.brandSlug)} ${m.name}`;

export const getUnits = (modelSlug: string, citySlug?: string) =>
  vehicleUnits.filter((u) => u.modelSlug === modelSlug && (!citySlug || u.citySlug === citySlug));

export const getAllUnits = () => vehicleUnits;

export const getPackages = (modelSlug: string, citySlug: string): RentalPackage[] =>
  rentalPackages.filter((p) => p.modelSlug === modelSlug && p.citySlug === citySlug);

/** Lowest daily price for a model, in one city or across all its cities. */
export function fromDailyPrice(modelSlug: string, citySlug?: string): Paise {
  const prices = rentalPackages
    .filter((p) => p.modelSlug === modelSlug && p.unit === "day" && (!citySlug || p.citySlug === citySlug))
    .map((p) => p.unitPricePaise);
  return prices.length ? Math.min(...prices) : 0;
}

export const getWeeklyPacks = () => rentalPackages.filter((p) => p.weeklyPack);

/** Serializable listing data for cards and client-side filters. */
export interface ModelSummary {
  slug: string;
  name: string;
  brandSlug: string;
  brandName: string;
  type: VehicleType;
  category: VehicleCategory;
  fuel: FuelType;
  transmission: Transmission;
  seats: number;
  engineCc?: number;
  luggageBags?: number;
  luxury: boolean;
  depositPaise: Paise;
  fromPricePaise: Paise;
  citySlugs: string[];
  image: VehicleModel["images"][number];
}

export function summarise(model: VehicleModel, citySlug?: string): ModelSummary {
  return {
    slug: model.slug,
    name: model.name,
    brandSlug: model.brandSlug,
    brandName: brandName(model.brandSlug),
    type: model.type,
    category: model.category,
    fuel: model.fuel,
    transmission: model.transmission,
    seats: model.seats,
    engineCc: model.engineCc,
    luggageBags: model.luggageBags,
    luxury: model.luxury,
    depositPaise: model.depositPaise,
    fromPricePaise: fromDailyPrice(model.slug, citySlug),
    citySlugs: model.citySlugs,
    image: model.images[0],
  };
}

/* Pricing extras */

export const getAddOns = (type?: VehicleType): AddOn[] =>
  type ? addOns.filter((a) => a.appliesTo.includes(type)) : addOns;
export const getDeliveryTiers = (citySlug: string) => deliveryFeeTiers.filter((t) => t.citySlug === citySlug);
export const getOneWayFees = () => oneWayFees;
export const getCancellationRules = () => cancellationRules;
export const getTaxConfig = () => taxConfig;

export const getOffers = (): Offer[] => offers;
export const getOffer = (slug: string) => offers.find((o) => o.slug === slug);

/* Labels */

export const categoryLabel: Record<VehicleCategory, string> = {
  hatchback: "Hatchback",
  sedan: "Sedan",
  "compact-suv": "Compact SUV",
  suv: "SUV",
  muv: "MUV",
  scooter: "Scooter",
  commuter: "Commuter",
  cruiser: "Cruiser",
  sport: "Sport",
  adventure: "Adventure",
};

export const fuelLabel: Record<FuelType, string> = {
  petrol: "Petrol",
  diesel: "Diesel",
  cng: "CNG",
  electric: "Electric",
  hybrid: "Hybrid",
};

export const transmissionLabel: Record<Transmission, string> = {
  manual: "Manual",
  automatic: "Automatic",
};

export const packageUnitLabel = { hour: "hour", day: "day", week: "week" } as const;
