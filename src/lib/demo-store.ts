/**
 * Browser-only store for demo submissions (enquiries, applications,
 * registrations). Nothing leaves the browser. The demo admin (Phase 4)
 * reads these back. Call only from event handlers or effects.
 */

export type DemoRecordKind =
  | "enquiry"
  | "affiliate-application"
  | "club-registration"
  | "loyalty-enrolment"
  | "subscription-request"
  | "carpool-booking"
  | "tour-booking";

export interface DemoRecord<T = Record<string, unknown>> {
  id: string;
  kind: DemoRecordKind;
  createdAt: string;
  payload: T;
}

const key = (kind: DemoRecordKind) => `demo:${kind}`;

export function readDemoRecords<T = Record<string, unknown>>(kind: DemoRecordKind): DemoRecord<T>[] {
  try {
    return JSON.parse(localStorage.getItem(key(kind)) ?? "[]") as DemoRecord<T>[];
  } catch {
    return [];
  }
}

export function saveDemoRecord<T extends Record<string, unknown>>(kind: DemoRecordKind, payload: T): DemoRecord<T> {
  const record: DemoRecord<T> = {
    id: crypto.randomUUID().slice(0, 8).toUpperCase(),
    kind,
    createdAt: new Date().toISOString(),
    payload,
  };
  const existing = readDemoRecords<T>(kind);
  localStorage.setItem(key(kind), JSON.stringify([record, ...existing].slice(0, 50)));
  return record;
}

/** A short pause so forms show their submitting state, as they would with a real API. */
export const simulateNetwork = (ms = 700) => new Promise((resolve) => setTimeout(resolve, ms));
