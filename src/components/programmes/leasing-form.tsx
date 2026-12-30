"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { SelectField, TextAreaField, TextField } from "@/components/ui/form-fields";
import { Card } from "@/components/ui/layout";
import type { ImageAsset } from "@/types";
import {
  ConsentField,
  indianPhonePattern,
  RadioCards,
  SubmitButton,
  SubmitError,
  SubmitSuccess,
  useDemoSubmit,
} from "./form-kit";

export interface LeaseModel {
  slug: string;
  label: string;
  category: string;
  specs: string;
  image: ImageAsset;
}

const schema = z
  .object({
    modelSlug: z.string().min(1, "Choose a vehicle"),
    tenureMonths: z.string().min(1, "Choose a lease length"),
    yearlyKm: z.string().min(1, "Choose how far you drive in a year"),
    customerType: z.enum(["individual", "business"], { error: "Tell us who the lease is for" }),
    company: z.string().trim(),
    fleetSize: z.string(),
    citySlug: z.string().min(1, "Choose a city"),
    name: z.string().trim().min(2, "Enter your full name"),
    email: z.email("Enter an email address, like name@example.com"),
    phone: z.string().trim().regex(indianPhonePattern, "Enter a 10-digit Indian mobile number"),
    message: z.string().max(800, "Keep your message under 800 characters"),
    consent: z.boolean().refine((v) => v, "Tick this box so we can send you a quote"),
  })
  .refine((v) => v.customerType === "individual" || v.company.length >= 2, {
    path: ["company"],
    message: "Enter your company name",
  });

type FormInput = z.input<typeof schema>;
type FormOutput = z.output<typeof schema>;

export function LeasingForm({
  models,
  tenures,
  yearlyKm,
  cities,
}: {
  models: LeaseModel[];
  tenures: number[];
  yearlyKm: number[];
  cities: { slug: string; name: string }[];
}) {
  const { state, submit, reset: resetSubmit } = useDemoSubmit("enquiry");
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(schema),
    defaultValues: {
      modelSlug: "",
      tenureMonths: String(tenures[1] ?? tenures[0] ?? ""),
      yearlyKm: String(yearlyKm[1] ?? yearlyKm[0] ?? ""),
      customerType: "individual",
      company: "",
      fleetSize: "1",
      citySlug: "",
      name: "",
      email: "",
      phone: "",
      message: "",
      consent: false,
    },
  });

  const modelSlug = useWatch({ control, name: "modelSlug" });
  const customerType = useWatch({ control, name: "customerType" });
  const model = models.find((m) => m.slug === modelSlug);

  async function onSubmit(values: FormOutput) {
    await submit({ kind: "leasing", ...values, model: models.find((m) => m.slug === values.modelSlug)?.label });
  }

  if (state.status === "success") {
    return (
      <SubmitSuccess
        title="Leasing enquiry received"
        reference={state.reference}
        onReset={() => {
          reset();
          resetSubmit();
        }}
        resetLabel="Send another enquiry"
      >
        <p>
          In a live service we would email a written quote within two working days. This demo keeps your enquiry in this
          browser only.
        </p>
      </SubmitSuccess>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-10">
      <section aria-labelledby="lease-vehicle" className="grid gap-6">
        <h2 id="lease-vehicle" className="text-2xl font-semibold">
          1. Choose a vehicle and terms
        </h2>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
          <div className="grid gap-6">
            <SelectField
              label="Vehicle"
              placeholder="Choose a car"
              options={models.map((m) => ({ value: m.slug, label: `${m.label} (${m.category})` }))}
              error={errors.modelSlug?.message}
              {...register("modelSlug")}
            />
            <RadioCards
              legend="Lease length"
              columns={2}
              error={errors.tenureMonths?.message}
              options={tenures.map((t) => ({ value: String(t), label: `${t / 12} ${t === 12 ? "year" : "years"}`, description: `${t} months` }))}
              input={register("tenureMonths")}
            />
            <RadioCards
              legend="Kilometres a year"
              hint="An honest estimate keeps the quote accurate. You can change it before signing."
              columns={2}
              error={errors.yearlyKm?.message}
              options={yearlyKm.map((km) => ({ value: String(km), label: `${km.toLocaleString("en-IN")} km` }))}
              input={register("yearlyKm")}
            />
          </div>
          <Card className="overflow-hidden" aria-live="polite">
            {model ? (
              <>
                <div className="aspect-[8/5] overflow-hidden bg-bg">
                  <Image
                    src={model.image.src}
                    alt={model.image.alt}
                    width={model.image.width}
                    height={model.image.height}
                    sizes="(min-width: 1024px) 400px, 100vw"
                    className="size-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="font-heading text-lg font-semibold">{model.label}</p>
                  <p className="mt-1 text-sm text-ink-muted">{model.specs}</p>
                </div>
              </>
            ) : (
              <p className="p-5 text-ink-muted">Choose a car to see it here. Prices come in your written quote.</p>
            )}
          </Card>
        </div>
      </section>

      <section aria-labelledby="lease-details" className="grid gap-6">
        <h2 id="lease-details" className="text-2xl font-semibold">
          2. About you
        </h2>
        <RadioCards
          legend="Who is the lease for?"
          error={errors.customerType?.message}
          options={[
            { value: "individual", label: "Me", description: "A personal lease" },
            { value: "business", label: "My business", description: "One or more cars for a team" },
          ]}
          input={register("customerType")}
        />
        <div className="grid gap-4 md:grid-cols-2">
          {customerType === "business" && (
            <>
              <TextField
                label="Company name"
                autoComplete="organization"
                error={errors.company?.message}
                {...register("company")}
              />
              <SelectField
                label="How many cars?"
                options={[
                  { value: "1", label: "1" },
                  { value: "2-5", label: "2 to 5" },
                  { value: "6-20", label: "6 to 20" },
                  { value: "21+", label: "More than 20" },
                ]}
                {...register("fleetSize")}
              />
            </>
          )}
          <TextField label="Full name" autoComplete="name" error={errors.name?.message} {...register("name")} />
          <SelectField
            label="City"
            placeholder="Choose a city"
            options={cities.map((c) => ({ value: c.slug, label: c.name }))}
            error={errors.citySlug?.message}
            {...register("citySlug")}
          />
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            error={errors.email?.message}
            {...register("email")}
          />
          <TextField
            label="Mobile number"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            error={errors.phone?.message}
            {...register("phone")}
          />
          <TextAreaField
            label="Anything else?"
            optional
            rows={4}
            hint="For example, colour preferences or when you need the car."
            error={errors.message?.message}
            className="md:col-span-2"
            {...register("message")}
          />
        </div>
        <ConsentField error={errors.consent?.message} {...register("consent")} />
        <SubmitError state={state} />
        <div>
          <SubmitButton state={state}>Ask for a quote</SubmitButton>
        </div>
      </section>
    </form>
  );
}
