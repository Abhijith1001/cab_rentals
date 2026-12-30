"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/feedback";
import { CheckboxField, SelectField, TextAreaField, TextField } from "@/components/ui/form-fields";
import { business } from "@/config/business";
import { saveDemoRecord, simulateNetwork } from "@/lib/demo-store";

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

const phoneSchema = z
  .string()
  .trim()
  .regex(/^(\+91[\s-]?)?[6-9]\d{4}\s?\d{5}$/, { error: "Enter a 10-digit Indian mobile number, like 98765 43210" })
  .or(z.literal(""));

const consentSchema = z.boolean().refine((v) => v, { error: "Please agree so we can reply to you" });

function ConsentLabel() {
  return (
    <>
      I agree to {business.name} using these details to reply to me, as described in the{" "}
      <Link href="/legal/privacy" className="font-semibold text-primary underline underline-offset-4">
        privacy policy
      </Link>
      .
    </>
  );
}

/** Success message that takes focus so screen readers announce it. */
function SuccessMessage({ title, children }: { title: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return (
    <div ref={ref} tabIndex={-1} className="rounded-xl focus:outline-none">
      <Alert tone="success" title={title}>
        {children}
      </Alert>
    </div>
  );
}

type Status = { state: "idle" } | { state: "success"; reference: string } | { state: "error" };

/* ------------------------------------------------------------------ */
/* Contact form                                                        */
/* ------------------------------------------------------------------ */

const contactTopics = [
  { value: "new-booking", label: "A new booking" },
  { value: "existing-booking", label: "An existing booking" },
  { value: "business", label: "Corporate or bulk rentals" },
  { value: "feedback", label: "Feedback" },
  { value: "other", label: "Something else" },
] as const;

const contactSchema = z.object({
  name: z.string().trim().min(2, { error: "Enter your name" }),
  email: z.email({ error: "Enter a valid email address, like name@example.com" }),
  phone: phoneSchema,
  city: z.string(),
  topic: z.enum(contactTopics.map((t) => t.value), { error: "Choose what your message is about" }),
  message: z
    .string()
    .trim()
    .min(10, { error: "Tell us a little more (at least 10 characters)" })
    .max(2000, { error: "Keep your message under 2,000 characters" }),
  consent: consentSchema,
});

type ContactInput = z.input<typeof contactSchema>;
type ContactOutput = z.output<typeof contactSchema>;

export function ContactForm({ cities }: { cities: { value: string; label: string }[] }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput, unknown, ContactOutput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", city: "", message: "", consent: false },
  });

  const onSubmit = async (values: ContactOutput) => {
    setStatus({ state: "idle" });
    try {
      await simulateNetwork();
      const record = saveDemoRecord("enquiry", { kind: "contact", ...values });
      setStatus({ state: "success", reference: `MSG-${record.id}` });
      reset();
    } catch {
      setStatus({ state: "error" });
    }
  };

  if (status.state === "success") {
    return (
      <div className="grid gap-4">
        <SuccessMessage title="Message received">
          <p>
            Your reference is <strong className="text-ink">{status.reference}</strong>. We&apos;ll reply by email.
          </p>
          <p className="mt-2 text-sm">Demo: nothing was sent. The message is saved in this browser only.</p>
        </SuccessMessage>
        <Button variant="secondary" className="justify-self-start" onClick={() => setStatus({ state: "idle" })}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5" aria-describedby="contact-required">
      <p id="contact-required" className="text-sm text-ink-muted">
        All fields are required unless marked optional.
      </p>
      {status.state === "error" && (
        <Alert tone="error" title="We couldn't send your message">
          Please try again. If it keeps failing, call us on {business.phone}.
        </Alert>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Name" autoComplete="name" error={errors.name?.message} {...register("name")} />
        <TextField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <TextField
          label="Mobile number"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          optional
          error={errors.phone?.message}
          {...register("phone")}
        />
        <SelectField
          label="City"
          optional
          placeholder="Any city"
          options={cities}
          error={errors.city?.message}
          {...register("city")}
        />
      </div>
      <SelectField
        label="What is it about?"
        placeholder="Choose a topic"
        options={[...contactTopics]}
        error={errors.topic?.message}
        {...register("topic")}
      />
      <TextAreaField
        label="Message"
        hint="If it's about a booking, include your booking reference."
        error={errors.message?.message}
        {...register("message")}
      />
      <CheckboxField label={<ConsentLabel />} error={errors.consent?.message} {...register("consent")} />
      <Button type="submit" disabled={isSubmitting} className="justify-self-start">
        {isSubmitting ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Grievance form                                                      */
/* ------------------------------------------------------------------ */

const grievanceCategories = [
  { value: "booking", label: "Booking or cancellation" },
  { value: "payment", label: "Payment, deposit or refund" },
  { value: "vehicle", label: "Vehicle condition or breakdown" },
  { value: "privacy", label: "My personal data or documents" },
  { value: "service", label: "Staff or service" },
  { value: "other", label: "Something else" },
] as const;

const grievanceSchema = z.object({
  name: z.string().trim().min(2, { error: "Enter your name" }),
  email: z.email({ error: "Enter a valid email address, like name@example.com" }),
  phone: phoneSchema,
  bookingRef: z
    .string()
    .trim()
    .max(20, { error: "Booking references are at most 20 characters" })
    .regex(/^[A-Za-z0-9-]*$/, { error: "Use only letters, numbers and hyphens" }),
  category: z.enum(grievanceCategories.map((c) => c.value), { error: "Choose a category" }),
  description: z
    .string()
    .trim()
    .min(20, { error: "Describe the problem in at least 20 characters" })
    .max(4000, { error: "Keep it under 4,000 characters" }),
  consent: consentSchema,
});

type GrievanceInput = z.input<typeof grievanceSchema>;
type GrievanceOutput = z.output<typeof grievanceSchema>;

export function GrievanceForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<GrievanceInput, unknown, GrievanceOutput>({
    resolver: zodResolver(grievanceSchema),
    defaultValues: { name: "", email: "", phone: "", bookingRef: "", description: "", consent: false },
  });

  const onSubmit = async (values: GrievanceOutput) => {
    setStatus({ state: "idle" });
    try {
      await simulateNetwork();
      const record = saveDemoRecord("enquiry", { kind: "grievance", ...values });
      setStatus({ state: "success", reference: `GRV-${record.id}` });
      reset();
    } catch {
      setStatus({ state: "error" });
    }
  };

  if (status.state === "success") {
    return (
      <div className="grid gap-4">
        <SuccessMessage title="Grievance registered">
          <p>
            Your ticket number is <strong className="text-ink">{status.reference}</strong>. Keep it for your records.
            Our grievance officer will acknowledge it within {business.grievanceOfficer.acknowledgeWithinHours} hours.
          </p>
          <p className="mt-2 text-sm">Demo: nothing was sent. The grievance is saved in this browser only.</p>
        </SuccessMessage>
        <Button variant="secondary" className="justify-self-start" onClick={() => setStatus({ state: "idle" })}>
          Raise another grievance
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5">
      <p className="text-sm text-ink-muted">All fields are required unless marked optional.</p>
      {status.state === "error" && (
        <Alert tone="error" title="We couldn't register your grievance">
          Please try again, or email {business.grievanceOfficer.email}.
        </Alert>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Name" autoComplete="name" error={errors.name?.message} {...register("name")} />
        <TextField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <TextField
          label="Mobile number"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          optional
          error={errors.phone?.message}
          {...register("phone")}
        />
        <TextField
          label="Booking reference"
          optional
          autoCapitalize="characters"
          error={errors.bookingRef?.message}
          {...register("bookingRef")}
        />
      </div>
      <SelectField
        label="Category"
        placeholder="Choose a category"
        options={[...grievanceCategories]}
        error={errors.category?.message}
        {...register("category")}
      />
      <TextAreaField
        label="What went wrong?"
        hint="Include dates, places and what you'd like us to do."
        rows={6}
        error={errors.description?.message}
        {...register("description")}
      />
      <CheckboxField label={<ConsentLabel />} error={errors.consent?.message} {...register("consent")} />
      <Button type="submit" disabled={isSubmitting} className="justify-self-start">
        {isSubmitting ? "Submitting…" : "Submit grievance"}
      </Button>
    </form>
  );
}
