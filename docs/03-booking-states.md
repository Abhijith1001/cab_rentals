# 03 · Booking states

Status: **draft for review** · Phase 0 (foundation) · Frontend only

Code: `src/lib/booking/states.ts`. Timing values: `src/config/booking.ts`.

There are two layers:

1. **Booking lifecycle**: the status a booking is in. It changes only through `applyBookingAction(booking, action)`, a pure function that returns the new booking or an error. Because it's pure, it can move to a server unchanged when a backend exists.
2. **Checkout steps**: which checkout page the customer may see. `resolveCheckoutStep(requested, context)` answers that, and each page redirects when the answer differs.

In this build, holds, payments and handovers are simulated in the browser. The rules are the same ones a backend would enforce.

## 1. Lifecycle

```mermaid
stateDiagram-v2
  [*] --> held: checkout starts (after sign-in)
  held --> payment_pending: START_PAYMENT
  payment_pending --> held: PAYMENT_FAILED / PAYMENT_CANCELLED
  held --> confirmed: PAYMENT_SUCCEEDED (late UPI approval)
  payment_pending --> confirmed: PAYMENT_SUCCEEDED
  held --> expired: EXPIRE_HOLD
  payment_pending --> expired: EXPIRE_HOLD
  expired --> confirmed: late payment, vehicle still free
  expired --> cancelled: late payment, vehicle taken (full refund)
  held --> cancelled: CANCEL
  payment_pending --> cancelled: CANCEL
  confirmed --> cancelled: CANCEL
  confirmed --> in_progress: PICK_UP (documents approved)
  confirmed --> no_show: MARK_NO_SHOW
  in_progress --> returned: RETURN
  returned --> completed: SETTLE (deposit)
  completed --> [*]
  cancelled --> [*]
  expired --> [*]
  no_show --> [*]
```

| Status | Customer sees | Hold | Money |
| --- | --- | --- | --- |
| `held` | On hold, with countdown | Active, 15 min | Nothing paid |
| `payment-pending` | Awaiting payment | Extended once to give a full 10-minute payment window | Payment in progress |
| `confirmed` | Confirmed | Becomes the booking | Charges and deposit paid |
| `in-progress` | On trip | — | — |
| `returned` | Returned, deposit being checked | — | Deposit refund pending |
| `completed` | Completed | — | Deposit refunded, part-refunded or withheld |
| `cancelled` | Cancelled, with refund amount and status | Released | Refund per policy |
| `expired` | Hold expired | Released | Nothing paid |
| `no-show` | No-show | Released | Charges kept, deposit refunded |

### Actions

| Action | Allowed from | Guard | Effect |
| --- | --- | --- | --- |
| `START_PAYMENT` | held | Hold still active | → payment-pending. If less than 10 minutes remain, extend the hold to now + 10 min, **once** |
| `PAYMENT_SUCCEEDED` | held, payment-pending, expired | Not already paid. Same attempt id again = no-op | → confirmed, deposit held. From expired: confirmed if the vehicle is still free, otherwise cancelled with a full refund |
| `PAYMENT_FAILED` | payment-pending | Same attempt id again = no-op | → held, attempt logged with reason; customer can retry while the hold lasts |
| `PAYMENT_CANCELLED` | payment-pending | Same attempt id again = no-op | → held, attempt logged |
| `EXPIRE_HOLD` | held, payment-pending | Hold time has passed | → expired, vehicle released |
| `CANCEL` | held, payment-pending, confirmed | Customers can't cancel after the start time | → cancelled. Refund = policy share of charges + full deposit. Staff can waive the policy for a full refund |
| `PICK_UP` | confirmed | Licence and ID approved | → in-progress |
| `MARK_NO_SHOW` | confirmed | At least 2 hours past start | → no-show, deposit refunded |
| `RETURN` | in-progress | — | → returned, deposit refund pending |
| `SETTLE` | returned | Deductions ≤ deposit | → completed, deposit refunded, part-refunded or withheld |

Every status change appends to the booking's event log (time, from, to, who, note), which the account and admin booking pages show as a history.

## 2. Timing

| Setting | Default | Notes |
| --- | --- | --- |
| Hold | 15 min | Starts after sign-in, so anonymous visitors can't lock vehicles |
| Payment window | 10 min | Hold extended once when payment starts, if needed |
| Holds per customer | 2 | A third checkout asks to release one |
| Turnaround buffer | 60 min | Added after each return before the unit is free again |
| Minimum lead time | 60 min | Spot booking uses each city's own window instead |
| No-show grace | 120 min | After start time |

The checkout header shows the hold countdown. At 2 minutes left it announces the time politely to screen readers; at zero it shows the expired state.

## 3. Checkout steps

Order: **Add-ons → Sign in → Documents → Review → Payment → Confirmed.**

| Situation | Customer is sent to | Message |
| --- | --- | --- |
| Not signed in, opens a later step | Sign in | "Sign in to continue your booking" |
| Signed in, opens Sign in | Documents, or Review if documents are ready | — |
| No hold yet | Add-ons | Start checkout |
| Hold expired | Add-ons | "Your hold expired. Check availability again" |
| Documents not ready, opens Review or Payment | Documents | "Add your licence and ID first" |
| Not paid, opens Confirmed | Payment | — |
| Already confirmed, opens any step | Confirmed | — |

## 4. Failure handling

| What happens | Handling |
| --- | --- |
| **Payment fails** | Back to `held` with the bank's reason. Retry while the hold lasts; the countdown stays visible |
| **Customer closes the payment window** | Back to `held`. If the payment still goes through later (a UPI request approved on the phone), the booking confirms |
| **Hold expires during checkout** | `expired`. Show the expired state with "Check availability again", keeping their trip and choices |
| **Vehicle taken before the hold is made** | Back to results with a message and alternatives: other units of the same model, similar models, nearby times |
| **Payment arrives after the hold expired** | Confirmed if the vehicle is still free; otherwise cancelled with a full automatic refund and an apology message |
| **Same payment reported twice** | No-op. Payment actions carry an attempt id and repeats change nothing (the frontend version of an idempotent webhook) |
| **Documents rejected after booking** | Booking stays confirmed; the customer is asked to re-upload. Handover is blocked until approved |
| **Customer doesn't turn up** | Staff mark no-show after the grace period; deposit refunded |

## 5. Cancellation refunds (proposal, needs legal review)

Sample rules used by the demo:

| Cancelled | Refund of charges | Deposit |
| --- | --- | --- |
| 48 hours or more before start | 100% | Full |
| 24 to 48 hours before | 50% | Full |
| Less than 24 hours before | 0% | Full |
| Cancelled by staff (breakdown, unavailable) | 100% | Full |

The cancel dialog shows the exact refund before the customer confirms.

## 6. What a backend would have to own

Simulated here, but must move server-side for real use: creating and expiring holds with a database constraint against double booking, price calculation, Razorpay orders, payment signature and webhook verification, refunds, and the document checks that gate handover.

## Checked

A scratch script ran 24 scenarios against `states.ts` (payment retry and window extension, duplicate payment, late payment both ways, expiry guards, cancellation refunds, customer cancel after start, document gate, deposit settlement, no-show timing, illegal transitions, event log, checkout redirects). All passed. Proper unit tests come in Phase 5.
