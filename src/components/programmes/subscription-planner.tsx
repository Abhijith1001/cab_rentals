"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/feedback";
import { SelectField, TextAreaField, TextField } from "@/components/ui/form-fields";
import { SampleBadge } from "@/components/ui/layout";
import { cn, formatDate, formatINR } from "@/lib/format";
import type { SubscriptionPlan } from "@/types";
import {
  ConsentField,
  daysFromToday,
  indianPhonePattern,
  RadioCards,
  SubmitButton,
  SubmitError,
  SubmitSuccess,
  useDemoSubmit,
} from "./form-kit";

const TENURES = ["3", "6", "12"] as const;

const schema = z.object({
  citySlug: z.string().min(1, "Choose a city"),
  tenureMonths: z.enum(TENURES, { error: "Choose how long you need the car" }),
  startDate: z
    .string()
    .min(1, "Choose a start date")
    .refine((d) => daysFromToday(d) >= 3, "Choose a date at least 3 days from today, so we can prepare the car")
    .refine((d) => daysFromToday(d) <= 90, "Choose a date within the next 90 days"),
  planId: z.string().min(1, "Choose a car from the comparison table"),
  name: z.string().trim().min(2, "Enter your full name"),
  email: z.email("Enter an email address, like name@example.com"),
  phone: z.string().trim().regex(indianPhonePattern, "Enter a 10-digit Indian mobile number"),
  notes: z.string().max(500, "Keep notes under 500 characters"),
  consent: z.boolean().refine((v) => v, "Tick this box so we can contact you about your request"),
});

type FormInput = z.input<typeof schema>;
type FormOutput = z.output<typeof schema>;

export interface PlanModel {
  slug: string;
  label: string;
  seats: number;
  fuel: string;
  transmission: string;
}

export function SubscriptionPlanner({
  cities,
  plans,
  models,
}: {
  cities: { slug: string; name: string }[];
  plans: SubscriptionPlan[];
  models: Record<string, PlanModel>;
}) {
  const { state, submit, reset: resetSubmit } = useDemoSubmit("subscription-request");
  const {
    register,
    handleSubmit,
    control,
    setValue,
    setFocus,
    reset,
    formState: { errors },
  } = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(schema),
    defaultValues: {
      citySlug: cities[0]?.slug ?? "",
      tenureMonths: "6",
      startDate: "",
      planId: "",
      name: "",
      email: "",
      phone: "",
      notes: "",
      consent: false,
    },
  });

  const citySlug = useWatch({ control, name: "citySlug" });
  const tenure = useWatch({ control, name: "tenureMonths" });
  const planId = useWatch({ control, name: "planId" });
  const startDate = useWatch({ control, name: "startDate" });
  const cityName = cities.find((c) => c.slug === citySlug)?.name ?? "";

  const visible = plans
    .filter((p) => p.citySlug === citySlug && String(p.tenureMonths) === tenure)
    .sort((a, b) => a.monthlyPricePaise - b.monthlyPricePaise);
  const selected = plans.find((p) => p.id === planId);
  const includes = visible[0]?.includes ?? plans[0]?.includes ?? [];

  function choose(id: string) {
    setValue("planId", id, { shouldValidate: true });
    setFocus("name");
  }

  async function onSubmit(values: FormOutput) {
    const plan = plans.find((p) => p.id === values.planId);
    await submit({
      ...values,
      model: plan ? models[plan.modelSlug]?.label : undefined,
      monthlyPricePaise: plan?.monthlyPricePaise,
      depositPaise: plan?.depositPaise,
    });
  }

  if (state.status === "success") {
    return (
      <SubmitSuccess
        title="Subscription request received"
        reference={state.reference}
        onReset={() => {
          reset();
          resetSubmit();
        }}
      >
        <p>
          In a live service our team would call you within one working day to confirm the car, check your documents and
          arrange delivery. This demo keeps your request in this browser only.
        </p>
      </SubmitSuccess>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-10">
      <section aria-labelledby="sub-choose" className="grid gap-6">
        <h2 id="sub-choose" className="text-2xl font-semibold">
          1. Choose city, start date and duration
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <SelectField
            label="City"
            options={cities.map((c) => ({ value: c.slug, label: c.name }))}
            error={errors.citySlug?.message}
            {...register("citySlug", { onChange: () => setValue("planId", "") })}
          />
          <TextField
            label="Start date"
            type="date"
            hint="At least 3 days from today, so we can prepare the car."
            error={errors.startDate?.message}
            {...register("startDate")}
          />
        </div>
        <RadioCards
          legend="How long do you need the car?"
          columns={3}
          error={errors.tenureMonths?.message}
          options={[
            { value: "3", label: "3 months", description: "Try a subscription" },
            { value: "6", label: "6 months", description: "A lower monthly fee" },
            { value: "12", label: "12 months", description: "The lowest monthly fee" },
          ]}
          input={register("tenureMonths", { onChange: () => setValue("planId", "") })}
        />
      </section>

      <section aria-labelledby="sub-compare" className="grid grid-cols-1 gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <h2 id="sub-compare" className="text-2xl font-semibold">
            2. Compare plans
          </h2>
          <SampleBadge />
        </div>
        {visible.length ? (
          <div
            role="region"
            aria-labelledby="sub-caption"
            tabIndex={0}
            className="relative overflow-x-auto rounded-card border border-border bg-surface"
          >
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption id="sub-caption" className="px-5 pt-4 pb-2 text-left text-ink-muted">
                {cityName} plans for {tenure} months. Monthly fees include tax. Sample prices.
              </caption>
              <thead>
                <tr className="border-b border-border text-sm text-ink-muted">
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Car
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Monthly fee
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Km a month
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    Refundable deposit
                  </th>
                  <th scope="col" className="px-5 py-3 font-semibold">
                    <span className="sr-only">Choose</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {visible.map((plan) => {
                  const model = models[plan.modelSlug];
                  const isSelected = plan.id === planId;
                  return (
                    <tr
                      key={plan.id}
                      className={cn("border-b border-border last:border-b-0", isSelected && "bg-primary-soft")}
                    >
                      <th scope="row" className="px-5 py-4 text-left">
                        <span className="block font-semibold">{model?.label ?? plan.modelSlug}</span>
                        <span className="block text-sm font-normal text-ink-muted">
                          {model ? `${model.seats} seats · ${model.fuel} · ${model.transmission}` : null}
                        </span>
                      </th>
                      <td className="px-5 py-4 font-heading text-lg font-bold text-primary">
                        {formatINR(plan.monthlyPricePaise)}
                      </td>
                      <td className="px-5 py-4">{plan.kmPerMonth.toLocaleString("en-IN")} km</td>
                      <td className="px-5 py-4">{formatINR(plan.depositPaise)}</td>
                      <td className="px-5 py-4 text-right">
                        <Button
                          size="sm"
                          variant={isSelected ? "primary" : "secondary"}
                          aria-pressed={isSelected}
                          onClick={() => choose(plan.id)}
                        >
                          {isSelected ? (
                            <>
                              <Check aria-hidden /> Chosen
                            </>
                          ) : (
                            <>
                              Choose<span className="sr-only"> {model?.label}</span>
                            </>
                          )}
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState icon={Check} title={`No subscription plans in ${cityName} yet`}>
            Choose another city, or send us a general enquiry from the contact page.
          </EmptyState>
        )}
        {errors.planId?.message && <p className="text-sm font-semibold text-danger">{errors.planId.message}</p>}
        {includes.length > 0 && (
          <div>
            <h3 className="font-semibold">Every plan includes</h3>
            <ul className="mt-2 grid gap-2 sm:grid-cols-2">
              {includes.map((item) => (
                <li key={item} className="flex gap-2 text-ink-muted">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-accent-strong" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section aria-labelledby="sub-details" className="grid gap-6">
        <h2 id="sub-details" className="text-2xl font-semibold">
          3. Your details
        </h2>
        {selected && (
          <p className="rounded-xl bg-primary-soft px-4 py-3">
            You chose the <strong className="font-semibold">{models[selected.modelSlug]?.label}</strong> for{" "}
            {selected.tenureMonths} months at {formatINR(selected.monthlyPricePaise)} a month.
          </p>
        )}
        <div className="grid gap-4 md:grid-cols-2">
          <TextField label="Full name" autoComplete="name" error={errors.name?.message} {...register("name")} />
          <TextField
            label="Mobile number"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            error={errors.phone?.message}
            {...register("phone")}
          />
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            error={errors.email?.message}
            className="md:col-span-2"
            {...register("email")}
          />
          <TextAreaField
            label="Anything we should know?"
            optional
            rows={3}
            error={errors.notes?.message}
            className="md:col-span-2"
            {...register("notes")}
          />
        </div>
        <ConsentField error={errors.consent?.message} {...register("consent")} />
        <SubmitError state={state} />
        <div className="flex flex-wrap items-center gap-4">
          <SubmitButton state={state}>Request this subscription</SubmitButton>
          <p className="text-sm text-ink-muted">
            No payment now.{" "}
            {selected && startDate ? `Requested start: ${formatDate(startDate)}.` : "We confirm everything by phone."}
          </p>
        </div>
      </section>
    </form>
  );
}
