/**
 * Calendar maths on `YYYY-MM-DD` strings, done in UTC so the browser's own
 * time zone can never shift a date. Times are IST wall-clock (`HH:mm`).
 */
import { useSyncExternalStore } from "react";
import type { ISODate } from "@/types";

const pad = (n: number) => String(n).padStart(2, "0");

export const toISODate = (d: Date): ISODate => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;

export const parseISODate = (s: ISODate) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};

export const addDays = (s: ISODate, days: number): ISODate => {
  const d = parseISODate(s);
  d.setUTCDate(d.getUTCDate() + days);
  return toISODate(d);
};

export const addMonths = (s: ISODate, months: number): ISODate => {
  const d = parseISODate(s);
  const day = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() + months);
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(day, last));
  return toISODate(d);
};

export const startOfMonth = (s: ISODate): ISODate => `${s.slice(0, 7)}-01`;

/** Monday = 0 … Sunday = 6. */
export const weekdayIndex = (s: ISODate) => (parseISODate(s).getUTCDay() + 6) % 7;

export const compareDates = (a: ISODate, b: ISODate) => (a < b ? -1 : a > b ? 1 : 0);

/** IST date-time string for a date and wall-clock time. */
export const istDateTime = (date: ISODate, time: string) => `${date}T${time}:00+05:30`;

export const hoursBetween = (start: string, end: string) => (Date.parse(end) - Date.parse(start)) / 3_600_000;

/** Today's date in India. */
export function todayInIndia(now = Date.now()): ISODate {
  return toISODate(new Date(now + 5.5 * 3_600_000));
}

const subscribeToMinute = (onChange: () => void) => {
  const id = setInterval(onChange, 60_000);
  return () => clearInterval(id);
};

/**
 * Today's date in India, or `null` during server render and hydration.
 * Reading the clock this way keeps prerendered HTML stable, as Cache
 * Components requires.
 */
export function useTodayInIndia(): ISODate | null {
  return useSyncExternalStore(
    subscribeToMinute,
    () => todayInIndia(),
    () => null,
  );
}

const timeLabel = (h: number, m: number) => {
  const suffix = h < 12 ? "am" : "pm";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${pad(m)} ${suffix}`;
};

/** 30-minute slots between branch opening and closing times. */
export function timeSlots(from = "07:00", to = "22:00"): { value: string; label: string }[] {
  const [fh, fm] = from.split(":").map(Number);
  const [th, tm] = to.split(":").map(Number);
  const slots: { value: string; label: string }[] = [];
  for (let mins = fh * 60 + fm; mins <= th * 60 + tm; mins += 30) {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    slots.push({ value: `${pad(h)}:${pad(m)}`, label: timeLabel(h, m) });
  }
  return slots;
}

export const formatTimeValue = (value: string) => {
  const [h, m] = value.split(":").map(Number);
  return timeLabel(h, m);
};

/**
 * The current time rounded down to the minute, or `null` during server
 * render and hydration. For "ready within the hour" style displays.
 */
export function useNowMinute(): number | null {
  return useSyncExternalStore(
    subscribeToMinute,
    () => Math.floor(Date.now() / 60_000) * 60_000,
    () => null,
  );
}

/** Minutes from now until `ms`. Call from event handlers only, never during render. */
export const minutesUntil = (ms: number) => (ms - Date.now()) / 60_000;
