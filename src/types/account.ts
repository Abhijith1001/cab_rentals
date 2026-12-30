import type { BasisPoints, ISODate, ISODateTime, Paise, SampleFlag } from "./common";
import type { QuoteLine } from "./booking";

/* ------------------------------------------------------------------ */
/* Users and roles                                                     */
/* ------------------------------------------------------------------ */

export type StaffRole = "support" | "operations" | "finance" | "content" | "admin";
export type Role = "customer" | StaffRole;

/**
 * The demo session. Holds no password. Real sign-in needs a backend.
 */
export interface DemoUser extends SampleFlag {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: Role;
  /** Staff only: city slugs this person works in. Empty means all cities. */
  cityScope: string[];
  loyaltyMember: boolean;
  marketingOptIn: boolean;
  createdAt: ISODateTime;
}

/* ------------------------------------------------------------------ */
/* Licence and ID                                                      */
/* ------------------------------------------------------------------ */

export type DocumentKind = "driving-licence" | "id-proof";

export type IdProofKind = "passport" | "voter-id" | "masked-aadhaar" | "pan";

export type LicenceClass = "MCWG" | "LMV";

export type DocumentStatus =
  | "not-uploaded"
  | "pending-review"
  | "approved"
  | "rejected"
  | "expired";

/**
 * Status only. No document numbers or file contents are kept; in this build
 * uploaded files stay in the browser tab and are discarded.
 */
export interface CustomerDocument {
  id: string;
  userId: string;
  kind: DocumentKind;
  idProofKind?: IdProofKind;
  licenceClasses?: LicenceClass[];
  status: DocumentStatus;
  expiresOn?: ISODate;
  uploadedAt?: ISODateTime;
  reviewedAt?: ISODateTime;
  rejectionReason?: string;
}

/* ------------------------------------------------------------------ */
/* Money records                                                       */
/* ------------------------------------------------------------------ */

export interface Invoice {
  number: string;
  bookingRef: string;
  kind: "invoice" | "credit-note";
  issuedOn: ISODate;
  lines: QuoteLine[];
  totalPaise: Paise;
}

export type LoyaltyReason = "booking" | "redeemed" | "expired" | "adjustment" | "reversal";

export interface LoyaltyEntry {
  id: string;
  userId: string;
  at: ISODateTime;
  /** Negative when points are spent or expire. */
  points: number;
  reason: LoyaltyReason;
  bookingRef?: string;
  expiresOn?: ISODate;
}

/* ------------------------------------------------------------------ */
/* Programme bookings                                                  */
/* ------------------------------------------------------------------ */

export type ProgrammeStatus = "pending-payment" | "active" | "completed" | "cancelled";

export interface ClubMembership {
  id: string;
  userId: string;
  planId: string;
  status: ProgrammeStatus;
  startsOn?: ISODate;
  endsOn?: ISODate;
}

export interface TourBooking {
  id: string;
  userId: string;
  tourSlug: string;
  departureId: string;
  riders: number;
  /** Rent a bike for the tour, or bring your own. */
  rentalModelSlug?: string;
  amountPaise: Paise;
  status: ProgrammeStatus;
}

export interface CarpoolBooking {
  id: string;
  userId: string;
  routeId: string;
  slotId: string;
  weekStart: ISODate;
  pickupStopId: string;
  dropStopId: string;
  amountPaise: Paise;
  status: ProgrammeStatus;
}

/* ------------------------------------------------------------------ */
/* Enquiries and applications                                          */
/* ------------------------------------------------------------------ */

export type EnquiryKind =
  | "contact"
  | "leasing"
  | "subscription"
  | "grievance"
  | "luxury"
  | "corporate";

export type EnquiryStatus = "new" | "in-progress" | "closed";

export interface Enquiry extends SampleFlag {
  id: string;
  kind: EnquiryKind;
  name: string;
  email: string;
  phone?: string;
  citySlug?: string;
  modelSlug?: string;
  message: string;
  /** Form-specific answers, such as tenure or yearly km for leasing. */
  details: Record<string, string | number>;
  status: EnquiryStatus;
  createdAt: ISODateTime;
}

export type ApplicationStatus = "pending" | "approved" | "rejected";

export interface AffiliateApplication extends SampleFlag {
  id: string;
  name: string;
  email: string;
  phone: string;
  website?: string;
  audience: string;
  status: ApplicationStatus;
  code?: string;
  commissionBps?: BasisPoints;
}
