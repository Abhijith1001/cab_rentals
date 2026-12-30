import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/content/legal";
import { business } from "@/config/business";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy policy (draft)",
  description: `Draft privacy policy: what personal data ${business.name} collects, why, how long it is kept and your rights.`,
  path: "/legal/privacy",
});

const officer = business.grievanceOfficer;

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>
        {business.name} (&quot;we&quot;, &quot;us&quot;) rents self-drive cars and bikes. This policy explains how we
        handle personal data when you use this website, book a vehicle or contact us. [Registered company name,
        registered office address and company identification number.]
      </p>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <ul>
          <li>
            <strong>Account details:</strong> name, email address, mobile number and, if you choose, date of birth.
          </li>
          <li>
            <strong>Identity and licence documents:</strong> photos of your driving licence and one photo ID, with the
            details on them, used to check you can drive the vehicle you book.
          </li>
          <li>
            <strong>Booking details:</strong> vehicles, dates, pickup and return places, delivery addresses, add-ons,
            invoices, deposits and refunds.
          </li>
          <li>
            <strong>Payment details:</strong> payments are handled by our payment provider. We receive a payment
            reference and status, not your full card or bank details.
          </li>
          <li>
            <strong>Messages:</strong> what you send us through forms, email or phone, including grievances.
          </li>
          <li>
            <strong>Technical data:</strong> device and browser type, pages visited and basic logs needed to keep the
            site secure and working.
          </li>
          <li>
            <strong>Vehicle data:</strong> [if vehicles carry GPS or telematics: location and driving data during the
            rental, the purposes it is used for, and how long it is kept.]
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "why",
    title: "Why we use it",
    body: (
      <ul>
        <li>To create your account and take, manage and complete bookings.</li>
        <li>To check that you are allowed to drive the vehicle, as required before handing it over.</li>
        <li>To take payments, hold and refund deposits, and issue invoices.</li>
        <li>To contact you about your booking, and to answer messages and grievances.</li>
        <li>To prevent fraud and misuse, and to meet legal, tax and accounting obligations.</li>
        <li>
          To send offers, only if you opt in. You can opt out at any time from the link in each message or your
          account.
        </li>
      </ul>
    ),
  },
  {
    id: "legal-basis",
    title: "Consent and legal grounds",
    body: (
      <p>
        We process personal data with your consent, which you give when you create an account, book or submit a
        form, and for other lawful purposes allowed under the Digital Personal Data Protection Act, 2023 and the rules
        made under it. You can withdraw consent at any time; this won&apos;t affect processing already done, and we
        may not be able to continue a booking that depends on it. [Lawyer to confirm the grounds relied on for each
        purpose.]
      </p>
    ),
  },
  {
    id: "documents",
    title: "How we protect your documents",
    body: (
      <ul>
        <li>Documents are stored in private storage and are never publicly reachable.</li>
        <li>Only staff who verify documents can open them, and each view is logged.</li>
        <li>We don&apos;t use your documents for anything other than verifying you for rentals.</li>
        <li>Documents are deleted [N] months after your last completed booking, unless the law requires longer.</li>
      </ul>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <p>We don&apos;t sell personal data. We share it only where needed:</p>
        <ul>
          <li>Payment providers, to take payments and process refunds.</li>
          <li>Service providers who host the site, send messages or store data for us, under contract.</li>
          <li>Insurers, in case of damage or an accident.</li>
          <li>Police, courts or authorities, where the law requires it, such as for traffic fines.</li>
        </ul>
        <p>[List of processors and the countries where data is stored or processed.]</p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <ul>
        <li>Account details: while your account is open, and [N] months after you close it.</li>
        <li>Booking, payment and invoice records: as long as tax and accounting laws require, currently [N] years.</li>
        <li>Identity and licence documents: as set out in section 5.</li>
        <li>Messages and grievances: [N] years after they are closed.</li>
      </ul>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>You can ask us to:</p>
        <ul>
          <li>tell you what personal data we hold and how we use it;</li>
          <li>correct or update it, or complete it if it&apos;s incomplete;</li>
          <li>erase it, unless we must keep it by law or for an open booking;</li>
          <li>nominate someone to exercise your rights if you die or become unable to.</li>
        </ul>
        <p>
          Write to <a href={`mailto:${business.email}`}>{business.email}</a>. We may need to confirm your identity
          before acting on a request.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and local storage",
    body: (
      <p>
        We use essential cookies and browser storage to keep you signed in, hold a vehicle during checkout and
        remember your choices. [List any analytics or advertising cookies, and how to accept or refuse them, once
        decided.]
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        Our services are for adults who hold a driving licence. We don&apos;t knowingly collect personal data from
        anyone under 18.
      </p>
    ),
  },
  {
    id: "grievances",
    title: "Grievances",
    body: (
      <>
        <p>
          If you have a concern about how we handle your personal data, contact our grievance officer,{" "}
          {officer.name}, at <a href={`mailto:${officer.email}`}>{officer.email}</a> or {officer.postalAddress}, or use
          the <Link href="/contact#grievance">grievance form</Link>. We acknowledge grievances within{" "}
          {officer.acknowledgeWithinHours} hours.
        </p>
        <p>
          If you&apos;re not satisfied with our response, you may complain to the Data Protection Board of India.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We&apos;ll post any changes on this page and update the date at the top. If a change is significant, we&apos;ll
        tell you by email before it takes effect.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      path="/legal/privacy"
      intro="What personal data we collect when you rent from us, why we need it, how long we keep it and the choices you have."
      sections={sections}
    />
  );
}
