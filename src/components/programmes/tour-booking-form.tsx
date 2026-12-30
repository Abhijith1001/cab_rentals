"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { TripTimeline } from "@/components/trip/trip-timeline";
import { Alert } from "@/components/ui/feedback";
import { CheckboxField, SelectField, TextField } from "@/components/ui/form-fields";
import { Card, SampleBadge } from "@/components/ui/layout";
import { formatDate, formatINR, pluralise } from "@/lib/format";
import type { Paise, TourDeparture } from "@/types";
import {
  ConsentField,
  indianPhonePattern,
  RadioCards,
  SubmitButton,
  SubmitError,
  SubmitSuccess,
  useDemoSubmit,
} from "./form-kit";

export interface RentalBikeOption {
  slug: string;
  label: string;
  category: string;
  /** Sample daily price in the tour's start city. */
  dailyPaise: Paise;
}

const MAX_RIDERS = 4;

const schema = z
  .object({
    departureId: z.string().min(1, "Choose a departure"),
    riders: z.string().min(1, "Choose how many riders"),
    bike: z.enum(["own", "rental"], { error: "Tell us which bike you'll ride" }),
    rentalSlug: z.string(),
    name: z.string().trim().min(2, "Enter the lead rider's full name"),
    email: z.email("Enter an email address, like name@example.com"),
    phone: z.string().trim().regex(indianPhonePattern, "Enter a 10-digit Indian mobile number"),
    emergencyName: z.string().trim().min(2, "Enter an emergency contact's name"),
    emergencyPhone: z.string().trim().regex(indianPhonePattern, "Enter a 10-digit Indian mobile number"),
    licence: z.boolean().refine((v) => v, "Every rider needs a valid motorcycle licence (MCWG)"),
    consent: z.boolean().refine((v) => v, "Tick this box so we can hold your seats"),
  })
  .refine((v) => v.bike === "own" || v.rentalSlug.length > 0, {
    path: ["rentalSlug"],
    message: "Choose a rental motorcycle",
  });

type FormInput = z.input<typeof schema>;
type FormOutput = z.output<typeof schema>;

export function TourBookingForm({
  tour,
  departures,
  rentalBikes,
  startCityName,
}: {
  tour: { slug: string; title: string; durationDays: number };
  departures: TourDeparture[];
  rentalBikes: RentalBikeOption[];
  startCityName: string;
}) {
  const bookable = departures.filter((d) => d.status !== "full" && d.status !== "cancelled" && d.seatsTotal > d.seatsTaken);
  const { state, submit, reset: resetSubmit } = useDemoSubmit("tour-booking");
  const {
    register,
    handleSubmit,
    control,
    setError,
    reset,
    formState: { errors },
  } = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(schema),
    defaultValues: {
      departureId: bookable[0]?.id ?? "",
      riders: "1",
      bike: "own",
      rentalSlug: "",
      name: "",
      email: "",
      phone: "",
      emergencyName: "",
      emergencyPhone: "",
      licence: false,
      consent: false,
    },
  });

  const departureId = useWatch({ control, name: "departureId" });
  const riders = Number(useWatch({ control, name: "riders" })) || 1;
  const bike = useWatch({ control, name: "bike" });
  const rentalSlug = useWatch({ control, name: "rentalSlug" });

  const departure = departures.find((d) => d.id === departureId);
  const left = departure ? departure.seatsTotal - departure.seatsTaken : 0;
  const rental = bike === "rental" ? rentalBikes.find((b) => b.slug === rentalSlug) : undefined;

  const tourCost = departure ? departure.pricePaise * riders : 0;
  const rentalCost = rental ? rental.dailyPaise * tour.durationDays * riders : 0;
  const total = tourCost + rentalCost;

  async function onSubmit(values: FormOutput) {
    const chosen = departures.find((d) => d.id === values.departureId);
    const count = Number(values.riders);
    if (!chosen || count > chosen.seatsTotal - chosen.seatsTaken) {
      setError("riders", { message: "There aren't enough seats left on that departure. Choose fewer riders or another date." });
      return;
    }
    await submit({
      ...values,
      tourSlug: tour.slug,
      tourTitle: tour.title,
      startDate: chosen.startDate,
      endDate: chosen.endDate,
      estimatePaise: total,
    });
  }

  if (state.status === "success") {
    return (
      <SubmitSuccess title="Seats requested" reference={state.reference}>
        <p>
          Online payment arrives in Phase 3. In a live service we would hold your seats for 24 hours while you pay. This
          demo keeps your request in this browser only.
        </p>
        <p className="mt-2">
          <Link href={`/tours/${tour.slug}`} className="font-semibold text-primary underline underline-offset-4">
            Back to {tour.title}
          </Link>
          {" · "}
          <button
            type="button"
            className="font-semibold text-primary underline underline-offset-4"
            onClick={() => {
              reset();
              resetSubmit();
            }}
          >
            Book another departure
          </button>
        </p>
      </SubmitSuccess>
    );
  }

  if (!bookable.length) {
    return (
      <Alert tone="warning" title="No seats left on this tour">
        Every departure is full. <Link href="/tours" className="font-semibold underline underline-offset-4">See other tours</Link>{" "}
        or <Link href="/contact" className="font-semibold underline underline-offset-4">ask us</Link> about the next dates.
      </Alert>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
      <div className="grid gap-10">
        <section aria-labelledby="tb-departure" className="grid gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <h2 id="tb-departure" className="text-2xl font-semibold">
              1. Departure and riders
            </h2>
            <SampleBadge />
          </div>
          <RadioCards
            legend="Departure"
            columns={1}
            error={errors.departureId?.message}
            options={departures.map((d) => {
              const seats = d.seatsTotal - d.seatsTaken;
              const closed = d.status === "full" || d.status === "cancelled" || seats <= 0;
              return {
                value: d.id,
                disabled: closed,
                label: `${formatDate(d.startDate)} to ${formatDate(d.endDate)}`,
                description: (
                  <>
                    {formatINR(d.pricePaise)} per rider ·{" "}
                    <strong className={closed ? "text-danger" : "text-ink"}>
                      {d.status === "cancelled" ? "Cancelled" : closed ? "Full" : `${pluralise(seats, "seat")} left`}
                    </strong>
                  </>
                ),
              };
            })}
            input={register("departureId")}
          />
          <SelectField
            label="Riders"
            hint="Including you. Each rider needs their own motorcycle."
            className="max-w-xs"
            options={Array.from({ length: Math.max(1, Math.min(MAX_RIDERS, left)) }, (_, i) => ({
              value: String(i + 1),
              label: pluralise(i + 1, "rider"),
            }))}
            error={errors.riders?.message}
            {...register("riders")}
          />
        </section>

        <section aria-labelledby="tb-bike" className="grid gap-4">
          <h2 id="tb-bike" className="text-2xl font-semibold">
            2. Motorcycle
          </h2>
          <RadioCards
            legend="Which bike will you ride?"
            error={errors.bike?.message}
            options={[
              { value: "own", label: "My own motorcycle", description: "150 cc or more, serviced before the tour" },
              { value: "rental", label: "Rent one of ours", description: "Adventure and cruiser models, checked before every departure" },
            ]}
            input={register("bike")}
          />
          {bike === "rental" && (
            <SelectField
              label="Rental motorcycle"
              placeholder="Choose a motorcycle"
              hint={`Sample daily prices from ${startCityName}, charged for each tour day.`}
              options={rentalBikes.map((b) => ({
                value: b.slug,
                label: `${b.label} (${b.category}) · ${formatINR(b.dailyPaise)} a day`,
              }))}
              error={errors.rentalSlug?.message}
              {...register("rentalSlug")}
            />
          )}
        </section>

        <section aria-labelledby="tb-rider" className="grid gap-4">
          <h2 id="tb-rider" className="text-2xl font-semibold">
            3. Lead rider
          </h2>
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
            <TextField
              label="Emergency contact name"
              hint="Someone who isn't riding with you."
              error={errors.emergencyName?.message}
              {...register("emergencyName")}
            />
            <TextField
              label="Emergency contact number"
              type="tel"
              inputMode="tel"
              error={errors.emergencyPhone?.message}
              {...register("emergencyPhone")}
            />
          </div>
          <CheckboxField
            label="Every rider in this booking has a valid licence for motorcycles with gear (MCWG)."
            error={errors.licence?.message}
            {...register("licence")}
          />
          <ConsentField error={errors.consent?.message} {...register("consent")} />
        </section>
      </div>

      <aside aria-labelledby="tb-summary" className="lg:sticky lg:top-24">
        <Card className="grid gap-5 p-5">
          <h2 id="tb-summary" className="text-xl font-semibold">
            Summary
          </h2>
          {departure && (
            <TripTimeline
              size="sm"
              pickup={{ when: formatDate(departure.startDate), where: startCityName }}
              dropoff={{ when: formatDate(departure.endDate), where: startCityName }}
              duration={pluralise(tour.durationDays, "day")}
            />
          )}
          <dl className="grid gap-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-ink-muted">
                Tour, {pluralise(riders, "rider")}
              </dt>
              <dd className="font-semibold">{formatINR(tourCost)}</dd>
            </div>
            {rental && (
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">
                  {rental.label}, {pluralise(tour.durationDays, "day")} × {riders}
                </dt>
                <dd className="font-semibold">{formatINR(rentalCost)}</dd>
              </div>
            )}
            <div className="flex justify-between gap-4 border-t border-border pt-3 text-base">
              <dt className="font-semibold">Estimated total</dt>
              <dd className="font-heading text-xl font-bold text-primary">{formatINR(total)}</dd>
            </div>
          </dl>
          <p className="text-sm text-ink-muted">
            Sample prices, including tax. Fuel and the items listed as not included are extra.
          </p>
          <Alert tone="info" title="Payment">
            Online payment arrives in Phase 3. Requesting seats now saves your booking in this demo.
          </Alert>
          <div className="grid gap-4">
            <SubmitError state={state} />
            <SubmitButton state={state}>Request seats</SubmitButton>
          </div>
        </Card>
      </aside>
    </form>
  );
}

