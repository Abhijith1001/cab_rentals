/**
 * Read functions over the sample programme data (tours, riders' club,
 * subscription, leasing, carpool). Pages call these, never the data file.
 */
import {
  carpoolRoutes,
  carpoolSeatCounts,
  carpoolWeeks,
  clubPlans,
  leasingOptions,
  programmeFaqs,
  subscriptionPlans,
  tours,
  type Programme,
} from "@/data/programmes";
import type {
  CarpoolRoute,
  CarpoolSeatCount,
  ClubPlan,
  Faq,
  LeasingOptions,
  SubscriptionPlan,
  Tour,
  TourDeparture,
  TourDifficulty,
} from "@/types";

export type { Programme };

export const getTours = (): Tour[] => tours;
export const getTour = (slug: string): Tour | undefined => tours.find((t) => t.slug === slug);

export const getClubPlans = (): ClubPlan[] => clubPlans;

export const getSubscriptionPlans = (citySlug?: string): SubscriptionPlan[] =>
  citySlug ? subscriptionPlans.filter((p) => p.citySlug === citySlug) : subscriptionPlans;

export const getLeasingOptions = (): LeasingOptions => leasingOptions;

export const getCarpoolRoutes = (citySlug?: string): CarpoolRoute[] =>
  citySlug ? carpoolRoutes.filter((r) => r.citySlug === citySlug) : carpoolRoutes;

export const getCarpoolSeatCounts = (): CarpoolSeatCount[] => carpoolSeatCounts;

/** Weeks open for carpool booking in the demo (each starts on a Monday). */
export const getCarpoolWeeks = (): string[] => carpoolWeeks;

export const getProgrammeFaqs = (programme: Programme): Faq[] => programmeFaqs[programme];

/* Helpers shared by the tour pages */

export const seatsLeft = (d: Pick<TourDeparture, "seatsTotal" | "seatsTaken">) =>
  Math.max(0, d.seatsTotal - d.seatsTaken);

export const lowestTourPrice = (tour: Tour) => Math.min(...tour.departures.map((d) => d.pricePaise));

export const difficultyLabel: Record<TourDifficulty, string> = {
  easy: "Easy",
  moderate: "Moderate",
  challenging: "Challenging",
};
