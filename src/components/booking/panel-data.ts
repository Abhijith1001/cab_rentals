import { getCities, getHubs } from "@/lib/data/catalogue";
import type { PanelCity, PanelHub } from "./booking-panel";

/** The small, serializable slice of data the booking panel needs. */
export function bookingPanelData(): { cities: PanelCity[]; hubs: PanelHub[] } {
  return {
    cities: getCities().map((c) => ({ slug: c.slug, name: c.name })),
    hubs: getHubs().map((h) => ({ id: h.id, citySlug: h.citySlug, name: h.name })),
  };
}
