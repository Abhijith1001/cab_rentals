# 02 · Data model

Status: **draft for review** · Phase 0 (foundation) · Frontend only

This replaces the database schema in the brief. The data model is defined as TypeScript types in `src/types`, sample records will live in `src/data`, and pages read them through `src/lib/data`. If a backend is added later, it implements the same functions and the pages don't change.

## Conventions

| Rule | Why |
| --- | --- |
| Money is an integer number of **paise** (`Paise`). ₹1,499 is `149900`. | No floating-point errors in totals. Formatting happens only in the UI. |
| Percentages are **basis points** (`1800` = 18%). | Same reason. |
| Dates are ISO strings: `ISODate` (`2027-01-15`), `ISODateTime` with offset. | Works in static data and survives JSON. |
| Every record that is sample content has `sample: true`. | The brief asks for labelled sample data; the UI can show a "Sample" label and a build check can block sample data in production. |
| Every image records `credit`, `licence` and `sourceUrl`. | Only licensed images ship, and the credit is shown. |
| No reviews in the sample data. | The brief forbids invented reviews and ratings. The reviews section shows an honest empty state. |
| No document numbers, file contents or passwords anywhere. | Uploaded licence and ID files stay in the browser tab and are discarded. |

## Entities

```mermaid
erDiagram
  City ||--o{ Hub : has
  City ||--o{ DeliveryFeeTier : prices
  Brand ||--o{ VehicleModel : makes
  VehicleModel ||--o{ VehicleUnit : "physical vehicles"
  VehicleModel ||--o{ RentalPackage : "priced by"
  City ||--o{ RentalPackage : "priced in"
  VehicleUnit ||--o{ Allocation : "busy during"
  Booking ||--|| Allocation : "holds or books"
  Booking }o--|| VehicleModel : for
  Booking }o--|| RentalPackage : uses
  Booking }o--o{ AddOn : adds
  Booking ||--|| Quote : "priced as"
  Booking ||--o{ Refund : has
  Booking ||--o{ Invoice : has
  DemoUser ||--o{ Booking : makes
  DemoUser ||--o{ CustomerDocument : uploads
  DemoUser ||--o{ LoyaltyEntry : earns
  Tour ||--o{ TourDeparture : runs
  CarpoolRoute ||--o{ CarpoolStop : stops
  CarpoolRoute ||--o{ CarpoolSlot : departs
  BlogCategory ||--o{ BlogPost : groups
```

### Places · `src/types/catalogue.ts`

| Type | What it is | Used by |
| --- | --- | --- |
| `City` | A city with its own page copy (headline, intro, driving notes, popular trips, FAQs), spot booking window and inter-branch return fee | `/locations/[city]`, booking panel, filters |
| `Hub` | A branch (staffed) or pickup point, with address, map position, hours, and whether it dispatches doorstep delivery | City pages, contact page, map picker |

### Vehicles and availability

| Type | What it is | Used by |
| --- | --- | --- |
| `Brand` | Make, for the brand filter | `/fleet` |
| `VehicleModel` | What customers browse: specs, features, deposit, age and licence rules, images, cities offered | Listings, `/fleet/[model]`, `/luxury` |
| `VehicleUnit` | A physical vehicle with a clearly fake sample registration, home branch and status | Availability, admin |
| `Allocation` | A period a unit is busy (booking, hold, maintenance); end time includes the turnaround buffer | Search, availability calendar, spot booking |

A model is available for a trip when at least one active unit in that city has no allocation overlapping `[start, end + buffer)`. Expired holds don't count.

### Pricing

| Type | What it is |
| --- | --- |
| `RentalPackage` | Per model and city: hourly, daily, daily unlimited km, or weekly pack. Full units at the unit price; leftover hours at the extra-hour rate, capped at one more unit |
| `AddOn` | Helmet, child seat, extra driver and so on, per booking or per day |
| `DeliveryFeeTier` | Doorstep delivery fee by distance from the branch |
| `OneWayFee` | Fee for returning in another city |
| `CancellationRule` | Refund share by hours before start |
| `TaxConfig` | Tax label and rate, flagged `confirmed: false` until a tax adviser confirms it |
| `Offer` | Percentage or flat discount, optional code, eligibility, validity and terms |

`Quote` (in `src/types/booking.ts`) is the itemised result: rental, extra hours, delivery, collection, one-way, add-ons, discount, tax and the refundable deposit, with `payNowPaise` as the total due.

### Programmes · `src/types/programmes.ts`

| Type | Page |
| --- | --- |
| `Tour`, `TourDay`, `TourDeparture` | `/tours`, `/tours/[slug]` (period filter uses `seasonMonths`) |
| `ClubPlan` | `/riders-club` |
| `SubscriptionPlan` | `/subscription` plan comparison |
| `LeasingOptions` | `/leasing` selector (enquiry only, no prices) |
| `CarpoolRoute`, `CarpoolStop`, `CarpoolSlot`, `CarpoolSeatCount` | `/carpool` weekly slots |

### Content · `src/types/content.ts`

`BlogCategory`, `BlogPost` (Markdown body), `TopicFaq`, `Review` (empty in sample data), `Benefit`.

### Accounts and bookings · `src/types/account.ts`, `src/types/booking.ts`

| Type | What it is |
| --- | --- |
| `DemoUser` | Demo session: name, email, role, staff city scope. No password |
| `Role` | `customer`, `support`, `operations`, `finance`, `content`, `admin` |
| `CustomerDocument` | Licence or ID **status only**: kind, licence classes, expiry, review result |
| `Trip`, `TripPoint` | What the booking panel produces and the trip timeline shows: pickup and return as a branch or an address (map or typed by hand) |
| `Booking` | Status, hold expiry, payment attempts, deposit, refunds, cancellation, handover and return times, and an event log |
| `Invoice`, `LoyaltyEntry` | Account pages |
| `ClubMembership`, `TourBooking`, `CarpoolBooking` | Programme bookings |
| `Enquiry`, `AffiliateApplication` | Form submissions shown in the demo admin |

## Where demo data is kept

| Data | Where | Lifetime |
| --- | --- | --- |
| Catalogue, content, programmes | `src/data/*.ts` | Shipped with the build |
| Demo session | `localStorage` | Until sign-out |
| Checkout draft (trip, package, add-ons) | `sessionStorage` | Browser tab |
| Demo bookings, documents status, enquiries | `localStorage` | Until "Reset demo data" |
| Admin edits | `localStorage` | Until "Reset demo data" |

## Files

- `src/types/*.ts` · types (done, type-checked)
- `src/config/business.ts` · name, cities, phone, email, grievance officer (placeholders)
- `src/config/booking.ts` · hold time, payment window, buffers
- `src/data/*.ts` · sample records (Phase 1)
- `src/lib/data/*.ts` · read functions over the sample data (Phase 1)
