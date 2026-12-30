# 01 · Sitemap

Status: **draft for review** · Phase 0 (foundation) · Frontend only

This is a frontend-only build. There is no backend or database: listings, prices, availability and accounts come from typed sample data in `src/data`, and sign-in, vehicle holds, payments and uploads are simulated in the browser. Every page reads data through `src/lib/data`, so a real API can replace the sample data later without changing the pages.

## Conventions

| Term | Meaning |
| --- | --- |
| **Static** | Generated at build time from sample data. |
| **Static + client** | Static page; one part (filters, seats left, price for chosen dates) runs in the browser. |
| **Client** | Rendered in the browser from URL parameters or browser storage (demo session, checkout draft, demo bookings). |
| **Index** | `index` = in `sitemap.xml` and crawlable. `noindex` = `robots` meta `noindex, follow` and left out of the sitemap. |
| **Trip timeline** | The signature motif: a horizontal line from pickup (time, place) to return (time, place). Reused in the booking panel, search results header, checkout header and booking details. |

Every page works as a static export, so nothing here needs a server.

Route groups in `src/app`:

```
(site)       public marketing and catalogue pages, shared header and footer
(checkout)   booking flow, slim header with the trip timeline and hold timer
(auth)       sign in, sign up, password reset (demo)
(account)    customer area (demo session)
admin        staff area (demo, sample data, role switcher)
```

## 1. Public pages

| # | Route | Purpose | Render | Index | Schema.org |
| --- | --- | --- | --- | --- | --- |
| 1 | `/` | Split hero (headline left, booking panel right), benefits, offers, featured vehicles, city links, reviews, blog highlights | Static | index | `Organization`, `WebSite` |
| 2 | `/cars` | Car landing: booking panel preset to cars, segments (hatchback, sedan, SUV…), model listing | Static | index | `BreadcrumbList`, `ItemList` |
| 2 | `/bikes` | Bike landing: same layout, preset to bikes and scooters | Static | index | `BreadcrumbList`, `ItemList` |
| 2 | `/search` | Results for a trip (`type`, `city`, `pickup`, `start`, `end`, `return`): available vehicles with the price for those dates | Client | noindex | none |
| 3 | `/fleet` | Full catalogue. Filters: city, brand, fuel, transmission, seats, price. Filters live in the URL so results can be shared | Static + client | index (canonical without params) | `BreadcrumbList`, `ItemList` |
| 4 | `/fleet/[model]` | Vehicle detail: gallery, specs, packages, deposit, availability calendar. With trip params it becomes the "vehicle → package" booking step | Static + client | index | `Car` or `Motorcycle` with `Offer` and `UnitPriceSpecification`. No ratings |
| 5 | `/spot` | Spot booking: vehicles ready for pickup within the city's configurable window (default 60 min) | Client | index | `BreadcrumbList` |
| 6 | `/deals` | Rental deals and weekly packs. Each offer has an anchor and its full terms | Static | index | `ItemList` of `Offer` (active offers only) |
| 7 | `/subscription` | Subscription: city, start date, duration, plan comparison table, request form | Static + client | index | `BreadcrumbList`, `FAQPage` |
| 8 | `/carpool` | Weekday carpool: routes per city, weekly slots, pickup and drop-off stops, seats left | Static + client | index | `BreadcrumbList` |
| 9 | `/leasing` | Leasing: vehicle selector (model, tenure, yearly km) and enquiry form | Static + client | index | `BreadcrumbList`, `FAQPage` |
| 10 | `/luxury` | Luxury cars and bikes (`?type=car\|bike`) | Static + client | index | `ItemList` |
| 11 | `/tours` | Motorcycle tours. Filters: destination, period (month or season) | Static + client | index | `ItemList` of `TouristTrip` |
| 11 | `/tours/[slug]` | Tour detail: itinerary, inclusions, departures, seats left | Static | index | `TouristTrip` with `Offer` per departure |
| 11 | `/tours/[slug]/book` | Choose departure and riders, then pay (simulated) | Client, demo sign-in | noindex | none |
| 12 | `/riders-club` | Riders' club: benefits, plans, FAQs | Static | index | `FAQPage` |
| 12 | `/riders-club/join` | Registration form and payment (simulated) | Client, demo sign-in | noindex | none |
| 13 | `/loyalty` | Loyalty programme: benefits, how points work, FAQs, join | Static | index | `FAQPage` |
| 13 | `/affiliate` | Affiliate programme: benefits, commission, FAQs | Static | index | `FAQPage` |
| 13 | `/affiliate/apply` | Affiliate application form | Client | noindex | none |
| 14 | `/locations` | All cities | Static | index | `ItemList` |
| 14 | `/locations/[city]` | City page with **unique** content: intro, branches and pickup points on a map, local driving notes, popular vehicles, city FAQs | Static | index | `AutoRental` per branch, `FAQPage`, `BreadcrumbList` |
| 15 | `/blog` | Blog list, paginated (`/blog/page/[n]`) | Static | index | `Blog` |
| 15 | `/blog/category/[slug]` | Category list | Static | index | `CollectionPage` |
| 15 | `/blog/[slug]` | Article | Static | index | `BlogPosting`, `BreadcrumbList` |
| 16 | `/about` | About | Static | index | `AboutPage`, `Organization` |
| 16 | `/faq` | FAQ grouped by topic | Static | index | `FAQPage` |
| 16 | `/contact` | Contact form, branches with hours and map, grievance officer contacts and grievance form | Static + client | index | `AutoRental` per branch, `Organization.contactPoint` |
| 17 | `/legal/privacy` | Privacy policy, **draft for legal review** | Static | index | none |
| 17 | `/legal/terms` | Terms of use and rental terms, **draft for legal review** | Static | index | none |
| 17 | `/legal/cancellation-and-refunds` | Cancellation and refund policy, **draft for legal review** | Static | index | none |

Legal pages carry a visible "Draft, pending legal review" banner. Forms (contact, leasing, subscription, grievance, affiliate) validate with React Hook Form and Zod, then show a success state; they don't send anything until a backend or form service is connected.

## 2. Booking flow

Brief order: search > results > vehicle > package > add-ons > sign in > documents > review > payment > confirmation.

| Step | Route | Sign-in | Hold (simulated) | Notes |
| --- | --- | --- | --- | --- |
| Search | booking panel on `/`, `/cars`, `/bikes`, `/locations/[city]`, `/spot` | no | no | City, pickup point or doorstep address (map picker with manual fallback), start, end, optional different return point |
| Results | `/search?…` | no | no | Trip timeline header; price for the trip per vehicle; empty state suggests nearby times and other cities |
| Vehicle + package | `/fleet/[model]?…` | no | no | Availability for the trip; package cards (hourly, daily, unlimited km, weekly pack) |
| Add-ons | `/checkout/extras` | no | no | Selection kept in a checkout draft in `sessionStorage` |
| Sign in | `/login?next=/checkout/start` | demo | no | Skipped when already signed in |
| Start hold | `/checkout/start` | yes | **starts** | Re-checks sample availability and re-prices. If the vehicle is taken, returns to results with alternatives |
| Documents | `/checkout/documents` | yes | held | Skipped if the demo profile already has approved documents valid past the return date |
| Review | `/checkout/review` | yes | held | Itemised: rental, delivery, one-way fee, add-ons, discount, tax, refundable deposit. Policy acceptance |
| Payment | `/checkout/payment` | yes | held, extended once for payment | Simulated payment with success, failure and cancel outcomes. Failure keeps the hold and allows retry |
| Confirmation | `/checkout/confirmation` | yes | confirmed | Booking reference, trip timeline, next steps; the booking appears under `/account/bookings` |

States and transitions are in [03-booking-states.md](03-booking-states.md).

## 3. Accounts (demo)

A demo session in `localStorage` holds a name, email and role. No passwords are stored.

| Route | Purpose |
| --- | --- |
| `/login`, `/register` | Validated forms; any valid input signs in to the demo session |
| `/forgot-password`, `/reset-password` | Request screen, "check your email" state, and reset form with all states |
| `/account` | Overview: next trip (trip timeline), points, document status |
| `/account/profile` | Name, phone, emergency contact, marketing consent |
| `/account/bookings` | Upcoming, ongoing, past, cancelled |
| `/account/bookings/[ref]` | Trip timeline, itemised charges, cancel with refund preview, refund status, invoice |
| `/account/documents` | Licence and ID upload with preview and status. Files stay in the browser and are not kept |
| `/account/invoices` | Invoices and credit notes (printable page) |
| `/account/loyalty` | Balance, history, expiring points |
| `/account/memberships` | Riders' club membership |
| `/account/tours`, `/account/carpool`, `/account/subscriptions` | Programme bookings |
| `/account/affiliate` | Affiliate dashboard |

All account routes are `noindex`.

## 4. Admin (demo)

All under `/admin`, `noindex`. Uses the sample data; edits last for the browser session. A role switcher shows what each role can see and do. Role checks in a frontend are for the interface only; real access control needs a backend.

| Route | Purpose | Roles |
| --- | --- | --- |
| `/admin` | Today's pickups and returns, active holds, documents to review, failed payments | all staff |
| `/admin/bookings`, `/admin/bookings/[ref]` | Search, handover, return, extra charges, cancel, refund | operations, support (read), finance (refunds), admin |
| `/admin/availability` | Per-vehicle calendar, maintenance blocks | operations, admin |
| `/admin/vehicles`, `/admin/vehicles/[slug]` | Models, specs, images (with licence and credit), units | operations, admin |
| `/admin/pricing` | Packages, add-ons, delivery and one-way fees, tax rate, cancellation rules | finance, admin |
| `/admin/documents` | Review queue: approve or reject with reason | operations, admin |
| `/admin/offers` | Offers and coupon codes | content, finance, admin |
| `/admin/tours` | Tours, departures, tour bookings | operations, content, admin |
| `/admin/programmes` | Subscription plans, carpool routes and slots, riders' club plans | operations, admin |
| `/admin/blog` | Posts and categories | content, admin |
| `/admin/reviews` | Moderate customer reviews | content, admin |
| `/admin/enquiries` | Contact, leasing, subscription, grievance and luxury enquiries | support, operations, admin |
| `/admin/affiliates` | Applications, codes, commissions | finance, admin |
| `/admin/locations` | Cities, branches, pickup points, city page content | content, operations, admin |
| `/admin/users` | Users and staff roles | admin |
| `/admin/settings` | Hold time, spot window, buffers, legal banner | admin |

## 5. Crawling and metadata

- `sitemap.xml` from `app/sitemap.ts`: static pages, cities, vehicle models, tours, blog posts and categories.
- `robots.txt` disallows `/search`, `/checkout`, `/account`, `/admin`.
- Every indexable page has a unique title (`%s · {brand}`), description, canonical URL and Open Graph image.
- Filter and sort parameters canonicalise to the bare route.
- **No `AggregateRating` or `Review` markup.** The sample data has no reviews, and invented reviews are not allowed. The reviews section shows an honest empty state until real reviews are added.
- `404` and error pages share the site layout and offer a way back.

## 6. Navigation

**Header:** wordmark · Cars · Bikes · Fleet · Deals · Locations ▾ · More ▾ (Spot booking, Subscription, Weekday carpool, Leasing, Luxury, Motorcycle tours, Riders' club, Loyalty, Affiliates) · Sign in / Account. Below 1024px it becomes a drawer with a focus trap.

**Footer:** Rent (Cars, Bikes, Fleet, Spot booking, Deals, Luxury) · Programmes (Subscription, Carpool, Leasing, Tours, Riders' club, Loyalty, Affiliates) · Cities · Company (About, Blog, FAQ, Contact) · Legal (Privacy, Terms, Cancellation and refunds, Grievance officer).

## 7. What a backend would add later

Not built in this project, listed so the frontend leaves room for it: server-side pricing, real holds with double-booking protection, Razorpay orders and verified webhooks, real sign-in and password reset email, private document storage with signed URLs and retention, invoices, and enforced role-based access.

## Open questions

1. **Business details.** Name, cities, phone and email are still `[NAME]`, `[LIST]`, `[PHONE]`, `[EMAIL]` in the brief. They live in one file, `src/config/business.ts`. Phase 1 needs at least the name (wordmark) and the city list (each city page needs its own content).
2. **Payment step.** Proposed: a simulated payment screen with success, failure and cancel outcomes. Razorpay test-mode Checkout can be added, but a proper integration needs a server to create orders and verify payments.
3. **Google Maps key.** The map picker needs a browser key restricted to your domains. Without one it falls back to manual address entry.
4. **Grievance officer.** Name, email and postal address are needed for the contact page and legal drafts.
