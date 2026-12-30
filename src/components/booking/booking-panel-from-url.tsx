"use client";

import { useSearchParams } from "next/navigation";
import type { VehicleType } from "@/types";
import { BookingPanel, type PanelCity, type PanelHub } from "./booking-panel";

/**
 * Booking panel that preselects the city from `?city=` (city pages link to
 * /cars?city=pune). Render inside <Suspense> with a plain BookingPanel as
 * the fallback, so the panel is in the prerendered HTML.
 */
export function BookingPanelFromUrl(props: {
  cities: PanelCity[];
  hubs: PanelHub[];
  defaultType?: VehicleType;
  className?: string;
}) {
  const params = useSearchParams();
  const city = params.get("city") ?? undefined;
  const known = props.cities.some((c) => c.slug === city);
  return <BookingPanel key={city} {...props} defaultCity={known ? city : undefined} />;
}
