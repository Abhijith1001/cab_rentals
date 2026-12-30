"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Route } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { Alert, EmptyState } from "@/components/ui/feedback";
import { SelectField, TextField } from "@/components/ui/form-fields";
import { Card, SampleBadge } from "@/components/ui/layout";
import { formatDate, formatINR } from "@/lib/format";
import type { CarpoolRoute, CarpoolSeatCount, CarpoolSlot, Weekday } from "@/types";
import { StopTimeline } from "./blocks";
import {
  ConsentField,
  indianPhonePattern,
  RadioCards,
  SubmitButton,
  SubmitError,
  SubmitSuccess,
  useDemoSubmit,
} from "./form-kit";

const dayShort: Record<Weekday, string> = {
  mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat", sun: "Sun",
};

function daysLabel(days: Weekday[]) {
  const weekdays = ["mon", "tue", "wed", "thu", "fri"];
  if (days.length === 5 && weekdays.every((d) => days.includes(d as Weekday))) return "Monday to Friday";
  return days.map((d) => dayShort[d]).join(", ");
}

/** "08:15" → "8:15 am". */
function timeLabel(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${suffix}`;
}

const schema = z.object({
  citySlug: z.string().min(1, "Choose a city"),
  weekStart: z.string().min(1, "Choose a week"),
  slotId: z.string().min(1, "Choose a departure"),
  pickupStopId: z.string().min(1, "Choose where you'll be picked up"),
  dropStopId: z.string().min(1, "Choose where you'll be dropped off"),
  name: z.string().trim().min(2, "Enter your full name"),
  email: z.email("Enter an email address, like name@example.com"),
  phone: z.string().trim().regex(indianPhonePattern, "Enter a 10-digit Indian mobile number"),
  consent: z.boolean().refine((v) => v, "Tick this box so we can confirm your seat"),
});

type FormInput = z.input<typeof schema>;
type FormOutput = z.output<typeof schema>;

export function CarpoolBrowser({
  cities,
  routes,
  seatCounts,
  weeks,
}: {
  cities: { slug: string; name: string }[];
  routes: CarpoolRoute[];
  seatCounts: CarpoolSeatCount[];
  weeks: string[];
}) {
  const { state, submit, reset: resetSubmit } = useDemoSubmit("carpool-booking");
  const {
    register,
    handleSubmit,
    control,
    setValue,
    setError,
    reset,
    formState: { errors },
  } = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(schema),
    defaultValues: {
      citySlug: cities[0]?.slug ?? "",
      weekStart: weeks[0] ?? "",
      slotId: "",
      pickupStopId: "",
      dropStopId: "",
      name: "",
      email: "",
      phone: "",
      consent: false,
    },
  });

  const citySlug = useWatch({ control, name: "citySlug" });
  const weekStart = useWatch({ control, name: "weekStart" });
  const slotId = useWatch({ control, name: "slotId" });

  const cityRoutes = routes.filter((r) => r.citySlug === citySlug);
  const cityName = cities.find((c) => c.slug === citySlug)?.name ?? "";
  const slotRoute = cityRoutes.find((r) => r.slots.some((s) => s.id === slotId)) ?? cityRoutes[0];
  const slot = slotRoute?.slots.find((s) => s.id === slotId);

  const seatsLeft = (s: CarpoolSlot) =>
    Math.max(0, s.seats - (seatCounts.find((c) => c.slotId === s.id && c.weekStart === weekStart)?.seatsTaken ?? 0));

  /** Stops in travel order for the chosen direction. */
  const orderedStops = slotRoute
    ? [...slotRoute.stops].sort((a, b) => (slot?.direction === "return" ? b.order - a.order : a.order - b.order))
    : [];

  async function onSubmit(values: FormOutput) {
    const route = cityRoutes.find((r) => r.slots.some((s) => s.id === values.slotId));
    const chosen = route?.slots.find((s) => s.id === values.slotId);
    if (!route || !chosen) return;
    const travel = [...route.stops].sort((a, b) => (chosen.direction === "return" ? b.order - a.order : a.order - b.order));
    const from = travel.findIndex((s) => s.id === values.pickupStopId);
    const to = travel.findIndex((s) => s.id === values.dropStopId);
    if (from === -1 || to === -1 || to <= from) {
      setError("dropStopId", { message: "Choose a drop-off stop that comes after your pickup on this route" });
      return;
    }
    if (seatsLeft(chosen) === 0) {
      setError("slotId", { message: "That departure is full for this week. Choose another time or week." });
      return;
    }
    await submit({ ...values, routeName: route.name, departs: chosen.departs, weeklyPricePaise: chosen.weeklyPricePaise });
  }

  if (state.status === "success") {
    return (
      <SubmitSuccess
        title="Seat request saved"
        reference={state.reference}
        onReset={() => {
          reset();
          resetSubmit();
        }}
        resetLabel="Reserve another seat"
      >
        <p>Online payment arrives in Phase 3. In this demo your request is kept in this browser only.</p>
      </SubmitSuccess>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-10">
      <section aria-labelledby="cp-route" className="grid gap-6">
        <h2 id="cp-route" className="text-2xl font-semibold">
          1. Pick a city and week
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <SelectField
            label="City"
            options={cities.map((c) => ({ value: c.slug, label: c.name }))}
            error={errors.citySlug?.message}
            {...register("citySlug", {
              onChange: () => {
                setValue("slotId", "");
                setValue("pickupStopId", "");
                setValue("dropStopId", "");
              },
            })}
          />
          <SelectField
            label="Week"
            hint="Seats are booked Monday to Friday, one week at a time."
            options={weeks.map((w) => ({ value: w, label: `Week of ${formatDate(w)}` }))}
            error={errors.weekStart?.message}
            {...register("weekStart")}
          />
        </div>

        {cityRoutes.length ? (
          cityRoutes.map((route) => (
            <Card key={route.id} className="grid gap-5 p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-xl font-semibold">{route.name}</h3>
                <SampleBadge />
              </div>
              <StopTimeline
                label={`Stops on the ${route.name} route, towards the office`}
                stops={[...route.stops]
                  .sort((a, b) => a.order - b.order)
                  .map((s, i, all) => ({
                    id: s.id,
                    name: s.name,
                    note: i === 0 ? "First pickup" : i === all.length - 1 ? "Office stop" : undefined,
                  }))}
              />
              <p className="text-sm text-ink-muted">Return rides run the same stops in reverse.</p>
            </Card>
          ))
        ) : (
          <EmptyState icon={Route} title={`No carpool routes in ${cityName} yet`}>
            We&apos;re planning routes city by city. Tell us where you commute through the contact page.
          </EmptyState>
        )}
      </section>

      {slotRoute && (
        <section aria-labelledby="cp-slot" className="grid gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <h2 id="cp-slot" className="text-2xl font-semibold">
              2. Choose a departure
            </h2>
            <SampleBadge />
          </div>
          <RadioCards
            legend={`Departures for the week of ${formatDate(weekStart)}`}
            hint="Seats left are sample figures."
            error={errors.slotId?.message}
            options={cityRoutes.flatMap((route) =>
              route.slots.map((s) => {
                const left = seatsLeft(s);
                return {
                  value: s.id,
                  label: `${s.direction === "outbound" ? "To the office" : "Home"} · ${timeLabel(s.departs)}`,
                  disabled: left === 0,
                  description: (
                    <>
                      {daysLabel(s.days)} · {formatINR(s.weeklyPricePaise)} a week
                      <br />
                      <strong className={left === 0 ? "text-danger" : "text-ink"}>
                        {left === 0 ? "Full this week" : `${left} of ${s.seats} seats left`}
                      </strong>
                    </>
                  ),
                };
              }),
            )}
            input={register("slotId", {
              onChange: () => {
                setValue("pickupStopId", "");
                setValue("dropStopId", "");
              },
            })}
          />
        </section>
      )}

      <section aria-labelledby="cp-details" className="grid gap-6">
        <h2 id="cp-details" className="text-2xl font-semibold">
          3. Stops and your details
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <SelectField
            label="Pickup stop"
            placeholder={slot ? "Choose a stop" : "Choose a departure first"}
            disabled={!slot}
            options={orderedStops.slice(0, -1).map((s) => ({ value: s.id, label: s.name }))}
            error={errors.pickupStopId?.message}
            {...register("pickupStopId")}
          />
          <SelectField
            label="Drop-off stop"
            placeholder={slot ? "Choose a stop" : "Choose a departure first"}
            disabled={!slot}
            options={orderedStops.slice(1).map((s) => ({ value: s.id, label: s.name }))}
            error={errors.dropStopId?.message}
            {...register("dropStopId")}
          />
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
        </div>
        <ConsentField error={errors.consent?.message} {...register("consent")} />
        <Alert tone="info" title="Payment">
          Online payment arrives in Phase 3. For now, reserving saves your seat request in this demo.
        </Alert>
        <SubmitError state={state} />
        <div>
          <SubmitButton state={state}>Reserve my seat</SubmitButton>
        </div>
      </section>
    </form>
  );
}
