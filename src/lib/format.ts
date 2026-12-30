import { business } from "@/config/business";
import type { ISODate, ISODateTime, Paise } from "@/types";

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

const inrWhole = new Intl.NumberFormat(business.locale, {
  style: "currency",
  currency: business.currency,
  maximumFractionDigits: 0,
});

const inrExact = new Intl.NumberFormat(business.locale, {
  style: "currency",
  currency: business.currency,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** ₹1,499 from 149900. Pass `exact` for paise precision (invoices, totals). */
export function formatINR(paise: Paise, opts: { exact?: boolean } = {}): string {
  const rupees = paise / 100;
  if (opts.exact && !Number.isInteger(rupees)) return inrExact.format(rupees);
  return inrWhole.format(rupees);
}

const dateFmt = new Intl.DateTimeFormat(business.locale, {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: business.timezone,
});

const shortDateFmt = new Intl.DateTimeFormat(business.locale, {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: business.timezone,
});

const timeFmt = new Intl.DateTimeFormat(business.locale, {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: business.timezone,
});

const monthFmt = new Intl.DateTimeFormat(business.locale, {
  month: "long",
  timeZone: business.timezone,
});

/** Calendar dates are read as midday IST so they never shift a day. */
const toDate = (value: ISODate | ISODateTime) =>
  new Date(value.length === 10 ? `${value}T12:00:00+05:30` : value);

export const formatDate = (value: ISODate | ISODateTime) => dateFmt.format(toDate(value));
export const formatShortDate = (value: ISODate | ISODateTime) => shortDateFmt.format(toDate(value));
export const formatTime = (value: ISODateTime) => timeFmt.format(toDate(value)).toLowerCase();
export const monthName = (month: number) => monthFmt.format(new Date(Date.UTC(2027, month - 1, 15)));

/** "2 days 4 hours", "5 hours". */
export function formatDuration(totalHours: number): string {
  const days = Math.floor(totalHours / 24);
  const hours = Math.round(totalHours - days * 24);
  const parts: string[] = [];
  if (days) parts.push(`${days} ${days === 1 ? "day" : "days"}`);
  if (hours || !days) parts.push(`${hours} ${hours === 1 ? "hour" : "hours"}`);
  return parts.join(" ");
}

export const pluralise = (count: number, one: string, many = `${one}s`) =>
  `${count} ${count === 1 ? one : many}`;
