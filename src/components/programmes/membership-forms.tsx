"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Alert } from "@/components/ui/feedback";
import { CheckboxField, SelectField, TextAreaField, TextField } from "@/components/ui/form-fields";
import { formatINR } from "@/lib/format";
import type { Paise } from "@/types";
import {
  ConsentField,
  indianPhonePattern,
  RadioCards,
  SubmitButton,
  SubmitError,
  SubmitSuccess,
  useDemoSubmit,
} from "./form-kit";

const phone = z.string().trim().regex(indianPhonePattern, "Enter a 10-digit Indian mobile number");
const email = z.email("Enter an email address, like name@example.com");
const fullName = z.string().trim().min(2, "Enter your full name");

/* ------------------------------------------------------------------ */
/* Riders' club registration                                           */
/* ------------------------------------------------------------------ */

const clubSchema = z.object({
  planId: z.string().min(1, "Choose a plan"),
  name: fullName,
  email,
  phone,
  citySlug: z.string().min(1, "Choose your home city"),
  experience: z.enum(["under-1", "1-3", "3-5", "over-5"], { error: "Tell us how long you've been riding" }),
  ownsBike: z.enum(["yes", "no"], { error: "Tell us whether you own a motorcycle" }),
  bikeModel: z.string().trim().max(80, "Keep this under 80 characters"),
  emergencyName: z.string().trim().min(2, "Enter an emergency contact's name"),
  emergencyRelation: z.string().trim().min(2, "Tell us how they're related to you"),
  emergencyPhone: phone,
  licence: z.boolean().refine((v) => v, "Members need a valid licence for motorcycles with gear (MCWG)"),
  consent: z.boolean().refine((v) => v, "Tick this box so we can register you"),
});

export function ClubJoinForm({
  plans,
  cities,
  defaultPlanId,
}: {
  plans: { id: string; name: string; pricePaise: Paise; durationMonths: number }[];
  cities: { slug: string; name: string }[];
  defaultPlanId?: string;
}) {
  const { state, submit, reset: resetSubmit } = useDemoSubmit("club-registration");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<z.input<typeof clubSchema>, unknown, z.output<typeof clubSchema>>({
    resolver: zodResolver(clubSchema),
    defaultValues: {
      planId: defaultPlanId ?? plans[0]?.id ?? "",
      name: "",
      email: "",
      phone: "",
      citySlug: "",
      bikeModel: "",
      emergencyName: "",
      emergencyRelation: "",
      emergencyPhone: "",
      licence: false,
      consent: false,
    },
  });

  if (state.status === "success") {
    return (
      <SubmitSuccess
        title="Registration received"
        reference={state.reference}
        onReset={() => {
          reset();
          resetSubmit();
        }}
        resetLabel="Register someone else"
      >
        <p>
          Membership payment arrives in Phase 3. In a live service your membership would start once payment is
          confirmed. This demo keeps your registration in this browser only.
        </p>
      </SubmitSuccess>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(async (values) =>
        submit({ ...values, planName: plans.find((p) => p.id === values.planId)?.name }),
      )}
      className="grid gap-10"
    >
      <section aria-labelledby="club-plan" className="grid gap-4">
        <h2 id="club-plan" className="text-2xl font-semibold">
          1. Plan
        </h2>
        <RadioCards
          legend="Choose a membership plan"
          hint="Sample prices, including tax."
          error={errors.planId?.message}
          options={plans.map((p) => ({
            value: p.id,
            label: p.name,
            description: `${formatINR(p.pricePaise)} for ${p.durationMonths} months`,
          }))}
          input={register("planId")}
        />
      </section>

      <section aria-labelledby="club-you" className="grid gap-4">
        <h2 id="club-you" className="text-2xl font-semibold">
          2. About you
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <TextField label="Full name" autoComplete="name" error={errors.name?.message} {...register("name")} />
          <SelectField
            label="Home city"
            placeholder="Choose a city"
            options={cities.map((c) => ({ value: c.slug, label: c.name }))}
            error={errors.citySlug?.message}
            {...register("citySlug")}
          />
          <TextField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
          <TextField
            label="Mobile number"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            error={errors.phone?.message}
            {...register("phone")}
          />
        </div>
      </section>

      <section aria-labelledby="club-riding" className="grid gap-4">
        <h2 id="club-riding" className="text-2xl font-semibold">
          3. Riding experience
        </h2>
        <RadioCards
          legend="How long have you been riding motorcycles with gears?"
          hint="This helps ride leaders plan group rides. Every level is welcome."
          columns={2}
          error={errors.experience?.message}
          options={[
            { value: "under-1", label: "Less than a year" },
            { value: "1-3", label: "1 to 3 years" },
            { value: "3-5", label: "3 to 5 years" },
            { value: "over-5", label: "More than 5 years" },
          ]}
          input={register("experience")}
        />
        <RadioCards
          legend="Do you own a motorcycle?"
          error={errors.ownsBike?.message}
          options={[
            { value: "yes", label: "Yes" },
            { value: "no", label: "No, I'll rent" },
          ]}
          input={register("ownsBike")}
        />
        <TextField
          label="Your motorcycle"
          optional
          hint="Make and model, if you own one."
          className="md:max-w-md"
          error={errors.bikeModel?.message}
          {...register("bikeModel")}
        />
        <CheckboxField
          label="I have a valid licence for motorcycles with gear (MCWG)."
          error={errors.licence?.message}
          {...register("licence")}
        />
      </section>

      <section aria-labelledby="club-emergency" className="grid gap-4">
        <h2 id="club-emergency" className="text-2xl font-semibold">
          4. Emergency contact
        </h2>
        <p className="text-ink-muted">Ride leaders carry this on group rides and only use it if something goes wrong.</p>
        <div className="grid gap-4 md:grid-cols-3">
          <TextField label="Name" error={errors.emergencyName?.message} {...register("emergencyName")} />
          <TextField
            label="Relationship"
            hint="For example, sister or friend."
            error={errors.emergencyRelation?.message}
            {...register("emergencyRelation")}
          />
          <TextField
            label="Mobile number"
            type="tel"
            inputMode="tel"
            error={errors.emergencyPhone?.message}
            {...register("emergencyPhone")}
          />
        </div>
        <ConsentField error={errors.consent?.message} {...register("consent")} />
        <Alert tone="info" title="Payment">
          Membership payment arrives in Phase 3. Registering now saves your details in this demo.
        </Alert>
        <SubmitError state={state} />
        <div>
          <SubmitButton state={state}>Register</SubmitButton>
        </div>
      </section>
    </form>
  );
}

/** Pre-selects the plan from ?plan=; render inside <Suspense>. */
export function ClubJoinFromUrl(props: Omit<Parameters<typeof ClubJoinForm>[0], "defaultPlanId">) {
  const plan = useSearchParams().get("plan");
  const defaultPlanId = props.plans.some((p) => p.id === plan) ? (plan ?? undefined) : undefined;
  return <ClubJoinForm key={defaultPlanId ?? "default"} {...props} defaultPlanId={defaultPlanId} />;
}

/* ------------------------------------------------------------------ */
/* Loyalty enrolment                                                   */
/* ------------------------------------------------------------------ */

const loyaltySchema = z.object({
  name: fullName,
  email,
  phone,
  updates: z.boolean(),
  consent: z.boolean().refine((v) => v, "Tick this box so we can open your points account"),
});

export function LoyaltyJoinForm() {
  const { state, submit, reset: resetSubmit } = useDemoSubmit("loyalty-enrolment");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<z.input<typeof loyaltySchema>, unknown, z.output<typeof loyaltySchema>>({
    resolver: zodResolver(loyaltySchema),
    defaultValues: { name: "", email: "", phone: "", updates: false, consent: false },
  });

  if (state.status === "success") {
    return (
      <SubmitSuccess
        title="You're enrolled"
        reference={state.reference}
        onReset={() => {
          reset();
          resetSubmit();
        }}
        resetLabel="Enrol someone else"
      >
        <p>
          In a live service, points from your next completed trip would appear in your account. Accounts arrive in
          Phase 3; this demo keeps your enrolment in this browser only.
        </p>
      </SubmitSuccess>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit(submit)} className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-3">
        <TextField label="Full name" autoComplete="name" error={errors.name?.message} {...register("name")} />
        <TextField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <TextField
          label="Mobile number"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          hint="The number you book with."
          error={errors.phone?.message}
          {...register("phone")}
        />
      </div>
      <CheckboxField label="Email me when I can redeem points or they're about to expire." {...register("updates")} />
      <ConsentField error={errors.consent?.message} {...register("consent")} />
      <SubmitError state={state} />
      <div>
        <SubmitButton state={state}>Join for free</SubmitButton>
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------ */
/* Affiliate application                                               */
/* ------------------------------------------------------------------ */

const affiliateSchema = z.object({
  name: fullName,
  email,
  phone,
  organisation: z.string().trim().max(120, "Keep this under 120 characters"),
  channel: z.enum(["blog", "social", "community", "business", "other"], { error: "Tell us where you'll share your link" }),
  url: z.url({ error: "Enter a full web address, starting with https://" }),
  audience: z.string().min(1, "Choose an approximate audience size"),
  pitch: z
    .string()
    .trim()
    .min(30, "Tell us a little more, at least 30 characters")
    .max(1000, "Keep this under 1,000 characters"),
  terms: z.boolean().refine((v) => v, "You need to agree to the promotion rules to apply"),
  consent: z.boolean().refine((v) => v, "Tick this box so we can review your application"),
});

export function AffiliateApplyForm() {
  const { state, submit, reset: resetSubmit } = useDemoSubmit("affiliate-application");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<z.input<typeof affiliateSchema>, unknown, z.output<typeof affiliateSchema>>({
    resolver: zodResolver(affiliateSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      organisation: "",
      url: "",
      audience: "",
      pitch: "",
      terms: false,
      consent: false,
    },
  });

  if (state.status === "success") {
    return (
      <SubmitSuccess
        title="Application received"
        reference={state.reference}
        onReset={() => {
          reset();
          resetSubmit();
        }}
        resetLabel="Send another application"
      >
        <p>
          In a live service we would review your application within five working days and email you either way. This
          demo keeps your application in this browser only.
        </p>
      </SubmitSuccess>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit(submit)} className="grid gap-10">
      <section aria-labelledby="aff-you" className="grid gap-4">
        <h2 id="aff-you" className="text-2xl font-semibold">
          1. About you
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <TextField label="Full name" autoComplete="name" error={errors.name?.message} {...register("name")} />
          <TextField
            label="Organisation"
            optional
            autoComplete="organization"
            error={errors.organisation?.message}
            {...register("organisation")}
          />
          <TextField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
          <TextField
            label="Mobile number"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            error={errors.phone?.message}
            {...register("phone")}
          />
        </div>
      </section>

      <section aria-labelledby="aff-audience" className="grid gap-4">
        <h2 id="aff-audience" className="text-2xl font-semibold">
          2. Your audience
        </h2>
        <RadioCards
          legend="Where will you share your link?"
          columns={3}
          error={errors.channel?.message}
          options={[
            { value: "blog", label: "Blog or website" },
            { value: "social", label: "Social media" },
            { value: "community", label: "Club or community" },
            { value: "business", label: "Travel business" },
            { value: "other", label: "Somewhere else" },
          ]}
          input={register("channel")}
        />
        <div className="grid gap-4 md:grid-cols-2">
          <TextField
            label="Main web address"
            type="url"
            inputMode="url"
            placeholder="https://"
            hint="Your site, profile or community page."
            error={errors.url?.message}
            {...register("url")}
          />
          <SelectField
            label="Approximate audience size"
            placeholder="Choose a range"
            options={[
              { value: "under-1k", label: "Fewer than 1,000" },
              { value: "1k-10k", label: "1,000 to 10,000" },
              { value: "10k-100k", label: "10,000 to 1,00,000" },
              { value: "over-100k", label: "More than 1,00,000" },
            ]}
            error={errors.audience?.message}
            {...register("audience")}
          />
          <TextAreaField
            label="How would you promote us?"
            rows={5}
            hint="For example, the kind of trips your audience takes and where you'd mention us."
            error={errors.pitch?.message}
            className="md:col-span-2"
            {...register("pitch")}
          />
        </div>
      </section>

      <section aria-labelledby="aff-agree" className="grid gap-4">
        <h2 id="aff-agree" className="text-2xl font-semibold">
          3. Agree and apply
        </h2>
        <CheckboxField
          label={
            <>
              I&apos;ll follow the promotion rules on the{" "}
              <Link href="/affiliate" className="font-semibold text-primary underline underline-offset-4">
                affiliate page
              </Link>
              , including saying clearly that I earn a commission.
            </>
          }
          error={errors.terms?.message}
          {...register("terms")}
        />
        <ConsentField error={errors.consent?.message} {...register("consent")} />
        <SubmitError state={state} />
        <div>
          <SubmitButton state={state}>Send application</SubmitButton>
        </div>
      </section>
    </form>
  );
}
