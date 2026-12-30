import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/content/legal";
import { bookingConfig } from "@/config/booking";
import { business } from "@/config/business";
import { getCancellationRules } from "@/lib/data/catalogue";
import { pluralise } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cancellation and refund policy (draft)",
  description: `Draft policy: how much ${business.name} refunds when a booking is cancelled, how deposits are returned and how long refunds take.`,
  path: "/legal/cancellation-and-refunds",
});

/** Rows built from the same rules the booking state machine uses. */
function refundRows() {
  const rules = [...getCancellationRules()].sort((a, b) => b.minHoursBeforeStart - a.minHoursBeforeStart);
  return rules.map((rule, i) => {
    const upper = rules[i - 1]?.minHoursBeforeStart;
    const when =
      upper === undefined
        ? `${rule.minHoursBeforeStart} hours or more before pickup`
        : rule.minHoursBeforeStart === 0
          ? `Less than ${upper} hours before pickup`
          : `${rule.minHoursBeforeStart} hours or more, but less than ${upper} hours, before pickup`;
    return { when, percent: rule.refundRentalBps / 100 };
  });
}

const graceHours = bookingConfig.noShowGraceMinutes / 60;

const sections: LegalSection[] = [
  {
    id: "how-to-cancel",
    title: "How to cancel",
    body: (
      <p>
        Sign in, open the booking in your account and choose Cancel. You&apos;ll see the exact refund before you
        confirm. You can cancel online until the start time; after that, call us on {business.phone}.
      </p>
    ),
  },
  {
    id: "refund-amount",
    title: "How much is refunded",
    body: (
      <>
        <p>
          The refund depends on how long before the pickup time you cancel. It applies to the charges (rental, delivery
          and add-ons, with tax). The security deposit is always refunded in full when you cancel.
        </p>
        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse overflow-hidden rounded-xl border border-border text-left">
            <caption className="sr-only">Refund of charges by time of cancellation</caption>
            <thead className="bg-primary-soft">
              <tr>
                <th scope="col" className="border-b border-border p-3 font-semibold">
                  When you cancel
                </th>
                <th scope="col" className="border-b border-border p-3 font-semibold">
                  Charges refunded
                </th>
                <th scope="col" className="border-b border-border p-3 font-semibold">
                  Deposit refunded
                </th>
              </tr>
            </thead>
            <tbody className="bg-surface">
              {refundRows().map((row) => (
                <tr key={row.when}>
                  <th scope="row" className="border-b border-border p-3 font-normal">
                    {row.when}
                  </th>
                  <td className="border-b border-border p-3 font-semibold tabular-nums">{row.percent}%</td>
                  <td className="border-b border-border p-3 font-semibold tabular-nums">100%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Discounts and loyalty points used on the booking are taken into account in the refund. [Lawyer to confirm.]</p>
      </>
    ),
  },
  {
    id: "cancelled-by-us",
    title: "If we cancel",
    body: (
      <p>
        If we have to cancel, for example because the vehicle has broken down or isn&apos;t available, you get a full
        refund of everything you paid, whatever the timing. Where we can, we&apos;ll first offer you a similar vehicle
        at no extra cost.
      </p>
    ),
  },
  {
    id: "late-payment",
    title: "Payments that arrive late",
    body: (
      <p>
        If your payment reaches us after the checkout hold has ended and the vehicle has been booked by someone else,
        your booking is cancelled and the full amount is refunded automatically.
      </p>
    ),
  },
  {
    id: "no-show",
    title: "No-shows",
    body: (
      <p>
        If you don&apos;t collect the vehicle within {pluralise(graceHours, "hour")} of the start time and haven&apos;t
        contacted us, the booking is marked as a no-show. The charges are not refunded; the deposit is refunded in full.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changing a booking",
    body: (
      <p>
        To change the dates or vehicle, contact us before the start time. If the new booking costs more, you pay the
        difference; if it costs less, the difference is refunded under this policy. [Confirm whether changes count as a
        cancellation.]
      </p>
    ),
  },
  {
    id: "early-return",
    title: "Returning early",
    body: (
      <p>
        If you return the vehicle before the end of your booking, the unused time is not refunded unless we agree
        otherwise in writing.
      </p>
    ),
  },
  {
    id: "deposit",
    title: "Security deposit after a trip",
    body: (
      <>
        <p>
          After you return the vehicle we inspect it. If there&apos;s nothing to deduct, the full deposit is refunded.
          If there are deductions, such as fuel below the pickup level, unpaid tolls, excess kilometres or damage, each
          one is itemised on your final bill with the reason, and the rest of the deposit is refunded.
        </p>
        <p>
          We start the deposit refund within [N] working days of the return. If a deduction is still being assessed,
          such as a damage repair estimate, we refund the undisputed part first.
        </p>
      </>
    ),
  },
  {
    id: "timing",
    title: "How long refunds take",
    body: (
      <p>
        Refunds go back to the original payment method. We start them within [N] working days of the cancellation or
        settlement; your bank or card issuer may then take [N] working days to show the money in your account.
      </p>
    ),
  },
  {
    id: "disputes",
    title: "Questions and disputes",
    body: (
      <p>
        If you think a refund or deduction is wrong, <Link href="/contact">contact us</Link> with your booking
        reference. If we can&apos;t resolve it, use the <Link href="/contact#grievance">grievance form</Link>; we
        acknowledge grievances within {business.grievanceOfficer.acknowledgeWithinHours} hours.
      </p>
    ),
  },
];

export default function CancellationPage() {
  return (
    <LegalPage
      title="Cancellation and refund policy"
      path="/legal/cancellation-and-refunds"
      intro="How much you get back when a booking is cancelled, what happens to your security deposit and how long refunds take."
      sections={sections}
    />
  );
}
