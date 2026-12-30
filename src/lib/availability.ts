/**
 * Availability over sample allocations. Pure functions: pass "now" in.
 *
 * The demo has no real bookings, so `sampleAllocations` generates a
 * repeatable pattern of busy periods around today: the same unit is always
 * busy on the same days, which keeps the demo stable between visits.
 */
import { bookingConfig } from "@/config/booking";
import type { Allocation, ISODate, VehicleType, VehicleUnit } from "@/types";
import { addDays, istDateTime } from "./dates";

const HOUR = 3_600_000;

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Busy periods for each unit from 3 days before `today` to 45 days after. */
export function sampleAllocations(units: VehicleUnit[], today: ISODate): Allocation[] {
  const allocations: Allocation[] = [];
  for (const unit of units) {
    const h = hash(unit.id);
    const every = 4 + (h % 4); // a booking every 4–7 days
    const length = 1 + ((h >> 3) % 3); // lasting 1–3 days
    const startHour = 8 + ((h >> 5) % 6); // starting 08:00–13:00
    for (let day = -3 + ((h >> 7) % every); day < 45; day += every + length) {
      const startDate = addDays(today, day);
      const endDate = addDays(startDate, length);
      const hh = String(startHour).padStart(2, "0");
      allocations.push({
        id: `${unit.id}-${startDate}`,
        unitId: unit.id,
        kind: "booking",
        start: istDateTime(startDate, `${hh}:00`),
        // The end includes the turnaround buffer.
        end: new Date(Date.parse(istDateTime(endDate, `${hh}:00`)) + bookingConfig.turnaroundBufferMinutes * 60_000).toISOString(),
      });
    }
  }
  return allocations;
}

const overlaps = (aStart: number, aEnd: number, bStart: number, bEnd: number) => aStart < bEnd && bStart < aEnd;

/** True when the unit is active and nothing overlaps [start, end + buffer). */
export function isUnitFree(
  unit: VehicleUnit,
  start: number,
  end: number,
  allocations: Allocation[],
  now: number,
): boolean {
  if (unit.status !== "active") return false;
  const endWithBuffer = end + bookingConfig.turnaroundBufferMinutes * 60_000;
  return !allocations.some(
    (a) =>
      a.unitId === unit.id &&
      !(a.kind === "hold" && a.expiresAt && Date.parse(a.expiresAt) <= now) &&
      overlaps(start, endWithBuffer, Date.parse(a.start), Date.parse(a.end)),
  );
}

export function freeUnits(
  units: VehicleUnit[],
  start: number,
  end: number,
  allocations: Allocation[],
  now: number,
): VehicleUnit[] {
  return units.filter((u) => isUnitFree(u, start, end, allocations, now));
}

export type DayStatus = "available" | "limited" | "unavailable";

/** How bookable a model is on one day, checked across 10:00–18:00. */
export function dayStatus(units: VehicleUnit[], date: ISODate, allocations: Allocation[], now: number): DayStatus {
  const active = units.filter((u) => u.status === "active");
  if (!active.length) return "unavailable";
  const start = Date.parse(istDateTime(date, "10:00"));
  const end = Date.parse(istDateTime(date, "18:00"));
  const free = freeUnits(active, start, end, allocations, now).length;
  if (free === 0) return "unavailable";
  return free === 1 && active.length > 1 ? "limited" : "available";
}

export interface SpotOption {
  unit: VehicleUnit;
  readyAt: number;
}

/**
 * Units of a type that can be collected within `windowMinutes` and kept for
 * the minimum rental length. `readyAt` is the earliest half hour after
 * `now` plus a 15-minute preparation time.
 */
export function spotOptions(
  units: VehicleUnit[],
  modelType: (unit: VehicleUnit) => VehicleType | undefined,
  type: VehicleType,
  windowMinutes: number,
  allocations: Allocation[],
  now: number,
): SpotOption[] {
  const minHours = type === "car" ? 4 : 2;
  const firstSlot = Math.ceil((now + 15 * 60_000) / (30 * 60_000)) * 30 * 60_000;
  const options: SpotOption[] = [];
  for (const unit of units) {
    if (modelType(unit) !== type) continue;
    for (let readyAt = firstSlot; readyAt <= now + windowMinutes * 60_000; readyAt += 30 * 60_000) {
      if (isUnitFree(unit, readyAt, readyAt + minHours * HOUR, allocations, now)) {
        options.push({ unit, readyAt });
        break;
      }
    }
  }
  return options.sort((a, b) => a.readyAt - b.readyAt);
}
