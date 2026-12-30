import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/content/legal";
import { bookingConfig } from "@/config/booking";
import { business } from "@/config/business";
import { pluralise } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of rental (draft)",
  description: `Draft terms for renting a self-drive car or bike from ${business.name}: eligibility, bookings, payments, use of the vehicle and liability.`,
  path: "/legal/terms",
});

const graceHours = bookingConfig.noShowGraceMinutes / 60;

const sections: LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    body: (
      <p>
        These terms apply when you use this website or rent a vehicle from {business.name}. By booking, you agree to
        them, to the <Link href="/legal/cancellation-and-refunds">cancellation and refund policy</Link> and to any
        vehicle-specific rules shown when you book. [Registered company name and address.]
      </p>
    ),
  },
  {
    id: "eligibility",
    title: "Who can rent",
    body: (
      <ul>
        <li>
          You must meet the minimum age and licence experience shown on the vehicle page. Most cars need drivers aged 21
          or over; luxury cars and high-powered bikes need drivers aged 25 or over.
        </li>
        <li>
          You must hold a valid, full driving licence for the vehicle class. Learner&apos;s licences are not accepted.
        </li>
        <li>Visitors from abroad need their home licence, an International Driving Permit and a passport.</li>
        <li>
          Only you and additional drivers named on the booking may drive. Each must pass the same document check.
        </li>
      </ul>
    ),
  },
  {
    id: "booking",
    title: "Bookings",
    body: (
      <>
        <p>
          When you start checkout, we hold the vehicle for {bookingConfig.holdMinutes} minutes. A booking is
          confirmed only when payment succeeds and we send you a booking reference.
        </p>
        <p>
          We may refuse handover if your documents are not approved, if the original licence isn&apos;t shown at
          pickup, or if the driver appears unfit to drive. If we refuse handover for these reasons, the cancellation
          policy applies.
        </p>
        <p>
          A booking not collected within {pluralise(graceHours, "hour")} of the start time, without contacting us, is
          treated as a no-show.
        </p>
      </>
    ),
  },
  {
    id: "prices",
    title: "Prices and payment",
    body: (
      <ul>
        <li>
          The review step shows every charge before you pay: rental, delivery, add-ons, discounts, tax and the
          refundable security deposit.
        </li>
        <li>
          Extra hours beyond your package are charged at the package&apos;s extra-hour rate, capped at the price of one
          more full unit. Kilometres beyond the allowance are charged at the rate shown on the package.
        </li>
        <li>Fuel, tolls, parking, state entry taxes and traffic fines during the rental are your responsibility.</li>
        <li>Payments are taken by our payment provider. We don&apos;t store your full card details.</li>
      </ul>
    ),
  },
  {
    id: "deposit",
    title: "Security deposit",
    body: (
      <p>
        The deposit is collected with your payment and held separately from the charges. After you return the vehicle
        we inspect it and refund the deposit, less any itemised deductions such as low fuel, unpaid tolls, excess
        kilometres, cleaning beyond normal use or damage. Deductions never exceed the actual cost, and you can dispute
        them through the <Link href="/contact#grievance">grievance process</Link>.
      </p>
    ),
  },
  {
    id: "use",
    title: "Using the vehicle",
    body: (
      <>
        <p>You must not:</p>
        <ul>
          <li>drive under the influence of alcohol or drugs, or let anyone not on the booking drive;</li>
          <li>use the vehicle for hire or reward, racing, towing, teaching someone to drive, or off-road driving;</li>
          <li>carry more people or load than the vehicle is registered for;</li>
          <li>smoke in cars, or carry anything illegal or dangerous;</li>
          <li>ride without a helmet, or let a pillion ride without one;</li>
          <li>take the vehicle outside India.</li>
        </ul>
        <p>
          Breaking these rules may end the rental straight away, and you may be liable for all resulting costs, even
          if you bought damage protection.
        </p>
      </>
    ),
  },
  {
    id: "return",
    title: "Returning the vehicle",
    body: (
      <ul>
        <li>Return it at the agreed time and place, with the fuel or charge level it had at pickup.</li>
        <li>
          To extend, contact us before the return time. Late returns without agreement are charged as extra hours, and
          you may be liable if the delay affects the next customer.
        </li>
        <li>Report any damage, warning light or fault as soon as you notice it.</li>
      </ul>
    ),
  },
  {
    id: "damage",
    title: "Damage, accidents and breakdowns",
    body: (
      <>
        <p>
          If there is an accident, make sure everyone is safe, call emergency services if needed, then call us on{" "}
          {business.phone}. Don&apos;t admit liability to third parties. A police report may be needed for insurance.
        </p>
        <p>
          Unless the damage is caused by a breach of these terms, your liability for accidental damage is limited to
          [amount] per incident, or to the lower amount shown if you buy damage protection. Mechanical breakdowns not
          caused by misuse are our responsibility.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    title: "Our liability",
    body: (
      <p>
        We provide vehicles that are roadworthy and checked before handover. [Limitation and exclusion of liability
        clauses, to be drafted by a lawyer under applicable consumer protection law.]
      </p>
    ),
  },
  {
    id: "complaints",
    title: "Complaints",
    body: (
      <p>
        Contact us first through the <Link href="/contact">contact page</Link>. If we haven&apos;t resolved it, write to
        our grievance officer using the <Link href="/contact#grievance">grievance form</Link>. We acknowledge
        grievances within {business.grievanceOfficer.acknowledgeWithinHours} hours.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of India. Courts at [city] have jurisdiction, without affecting your rights
        to approach a consumer commission.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of rental"
      path="/legal/terms"
      intro="The rules for renting a car or bike from us: who can rent, how bookings and deposits work, and what's expected on the road."
      sections={sections}
    />
  );
}
