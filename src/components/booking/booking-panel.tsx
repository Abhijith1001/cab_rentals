"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Bike, Car, MapPin, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { TripTimeline } from "@/components/trip/trip-timeline";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/feedback";
import { CheckboxField, SelectField, TextField } from "@/components/ui/form-fields";
import { bookingConfig } from "@/config/booking";
import { formatTimeValue, hoursBetween, istDateTime, minutesUntil, timeSlots } from "@/lib/dates";
import { cn, formatDuration, formatShortDate } from "@/lib/format";
import type { VehicleType } from "@/types";
import { DatePicker } from "./date-picker";

export interface PanelCity {
  slug: string;
  name: string;
}
export interface PanelHub {
  id: string;
  citySlug: string;
  name: string;
}

const MIN_HOURS: Record<VehicleType, number> = { car: 4, bike: 2 };

const schema = z
  .object({
    type: z.enum(["car", "bike"]),
    city: z.string().min(1, "Choose a city"),
    pickupMode: z.enum(["hub", "address"]),
    pickupHub: z.string(),
    address: z.string(),
    startDate: z.string().min(1, "Choose a pickup date"),
    startTime: z.string().min(1, "Choose a pickup time"),
    endDate: z.string().min(1, "Choose a return date"),
    endTime: z.string().min(1, "Choose a return time"),
    differentReturn: z.boolean(),
    returnHub: z.string(),
  })
  .superRefine((v, ctx) => {
    if (v.pickupMode === "hub" && !v.pickupHub) {
      ctx.addIssue({ code: "custom", path: ["pickupHub"], message: "Choose a pickup point" });
    }
    if (v.pickupMode === "address" && v.address.trim().length < 8) {
      ctx.addIssue({ code: "custom", path: ["address"], message: "Enter the full delivery address" });
    }
    if (v.differentReturn && !v.returnHub) {
      ctx.addIssue({ code: "custom", path: ["returnHub"], message: "Choose where you'll return the vehicle" });
    }
    if (v.startDate && v.startTime && v.endDate && v.endTime) {
      const hours = hoursBetween(istDateTime(v.startDate, v.startTime), istDateTime(v.endDate, v.endTime));
      if (hours <= 0) {
        ctx.addIssue({ code: "custom", path: ["endDate"], message: "Return must be after pickup" });
      } else if (hours < MIN_HOURS[v.type]) {
        ctx.addIssue({
          code: "custom",
          path: ["endTime"],
          message: `${v.type === "car" ? "Cars" : "Bikes"} are rented for at least ${MIN_HOURS[v.type]} hours`,
        });
      }
    }
  });

type FormValues = z.infer<typeof schema>;

const SLOTS = timeSlots("07:00", "22:00");

/**
 * The booking panel: vehicle type, city, pickup point or delivery address,
 * dates and times, and an optional different return point. A live trip
 * timeline previews the choice. Submits to /search (results in Phase 2).
 */
export function BookingPanel({
  cities,
  hubs,
  defaultType = "car",
  defaultCity,
  headingLevel: Heading = "h2",
  className,
}: {
  cities: PanelCity[];
  hubs: PanelHub[];
  defaultType?: VehicleType;
  defaultCity?: string;
  headingLevel?: "h1" | "h2";
  className?: string;
}) {
  const router = useRouter();
  const [timeError, setTimeError] = useState<string | null>(null);
  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      type: defaultType,
      city: defaultCity ?? "",
      pickupMode: "hub",
      pickupHub: "",
      address: "",
      startDate: "",
      startTime: "10:00",
      endDate: "",
      endTime: "10:00",
      differentReturn: false,
      returnHub: "",
    },
  });

  const v = useWatch({ control });
  const cityHubs = hubs.filter((h) => h.citySlug === v.city);
  const hubName = (id?: string) => hubs.find((h) => h.id === id)?.name;

  const pickupWhere =
    v.pickupMode === "address" ? v.address?.trim() || "Your address" : hubName(v.pickupHub) ?? "Choose a pickup point";
  const returnWhere = v.differentReturn ? hubName(v.returnHub) ?? "Choose a return point" : pickupWhere;
  const hours =
    v.startDate && v.endDate && v.startTime && v.endTime
      ? hoursBetween(istDateTime(v.startDate, v.startTime), istDateTime(v.endDate, v.endTime))
      : 0;

  const onSubmit = (values: FormValues) => {
    // Lead time is checked here, in the event handler, where reading the clock is safe.
    const start = Date.parse(istDateTime(values.startDate, values.startTime));
    if (minutesUntil(start) < bookingConfig.minLeadMinutes) {
      setTimeError(
        `Pickup needs to be at least ${bookingConfig.minLeadMinutes} minutes from now. For something sooner, try spot booking.`,
      );
      return;
    }
    setTimeError(null);
    const params = new URLSearchParams({
      type: values.type,
      city: values.city,
      start: `${values.startDate}T${values.startTime}`,
      end: `${values.endDate}T${values.endTime}`,
    });
    if (values.pickupMode === "hub") params.set("pickup", values.pickupHub);
    else params.set("address", values.address.trim());
    if (values.differentReturn) params.set("return", values.returnHub);
    router.push(`/search?${params.toString()}`);
  };

  const typeOption = (value: VehicleType, label: string, Icon: typeof Car) => (
    <label
      className={cn(
        "flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl font-semibold transition-colors duration-200 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary",
        v.type === value ? "bg-primary text-white" : "text-ink hover:bg-primary-soft",
      )}
    >
      <input type="radio" value={value} defaultChecked={value === defaultType} className="sr-only" {...register("type")} />
      <Icon aria-hidden className="size-5" />
      {label}
    </label>
  );

  return (
    <section
      aria-labelledby="booking-panel-title"
      className={cn("rounded-card border border-border bg-surface p-4 shadow-[0_24px_60px_-28px_rgba(27,31,59,0.35)] sm:p-6", className)}
    >
      <Heading id="booking-panel-title" className="text-xl font-semibold">
        Plan your trip
      </Heading>

      <TripTimeline
        className="mt-10 mb-6"
        size="sm"
        pickup={{
          when: v.startDate ? `${formatShortDate(v.startDate)} · ${formatTimeValue(v.startTime ?? "10:00")}` : "Choose a date",
          where: pickupWhere,
          placeholder: !v.startDate,
        }}
        dropoff={{
          when: v.endDate ? `${formatShortDate(v.endDate)} · ${formatTimeValue(v.endTime ?? "10:00")}` : "Choose a date",
          where: returnWhere,
          placeholder: !v.endDate,
        }}
        duration={hours > 0 ? formatDuration(hours) : undefined}
      />

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4">
        <fieldset>
          <legend className="sr-only">Vehicle type</legend>
          <div className="flex gap-1 rounded-xl bg-bg p-1">
            {typeOption("car", "Cars", Car)}
            {typeOption("bike", "Bikes", Bike)}
          </div>
        </fieldset>

        <SelectField
          label="City"
          placeholder="Choose a city"
          options={cities.map((c) => ({ value: c.slug, label: c.name }))}
          defaultValue={defaultCity ?? ""}
          error={errors.city?.message}
          {...register("city", {
            onChange: () => {
              setValue("pickupHub", "");
              setValue("returnHub", "");
            },
          })}
        />

        <fieldset className="grid gap-3">
          <legend className="mb-1.5 font-semibold">Pickup</legend>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {(
              [
                ["hub", "At a branch or pickup point"],
                ["address", "Deliver to my address"],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="flex min-h-6 cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  value={value}
                  defaultChecked={value === "hub"}
                  className="size-5 accent-primary"
                  {...register("pickupMode")}
                />
                {label}
              </label>
            ))}
          </div>
          {v.pickupMode === "hub" ? (
            <SelectField
              label="Pickup point"
              placeholder={v.city ? "Choose a pickup point" : "Choose a city first"}
              disabled={!v.city}
              options={cityHubs.map((h) => ({ value: h.id, label: h.name }))}
              error={errors.pickupHub?.message}
              {...register("pickupHub")}
            />
          ) : (
            <TextField
              label="Delivery address"
              hint="House or building, street, area and pincode. A map picker is added with search in the next phase."
              autoComplete="street-address"
              error={errors.address?.message}
              {...register("address")}
            />
          )}
        </fieldset>

        <div className="grid grid-cols-[minmax(0,1fr)_8.5rem] gap-3">
          <Controller
            control={control}
            name="startDate"
            render={({ field, fieldState }) => (
              <DatePicker
                label="Pickup date"
                value={field.value || null}
                onChange={(d) => {
                  field.onChange(d);
                  // Keep the return date on or after the new pickup date.
                  if (!v.endDate || v.endDate < d) setValue("endDate", d);
                }}
                error={fieldState.error?.message}
              />
            )}
          />
          <SelectField label="Pickup time" options={SLOTS} defaultValue="10:00" error={errors.startTime?.message} {...register("startTime")} />
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)_8.5rem] gap-3">
          <Controller
            control={control}
            name="endDate"
            render={({ field, fieldState }) => (
              <DatePicker
                label="Return date"
                value={field.value || null}
                min={v.startDate || null}
                onChange={field.onChange}
                error={fieldState.error?.message}
              />
            )}
          />
          <SelectField label="Return time" options={SLOTS} defaultValue="10:00" error={errors.endTime?.message} {...register("endTime")} />
        </div>

        <CheckboxField label="Return to a different branch" {...register("differentReturn")} />
        {v.differentReturn && (
          <SelectField
            label="Return point"
            placeholder={v.city ? "Choose a return point" : "Choose a city first"}
            disabled={!v.city}
            hint="A small fee applies for returning to another branch in the same city."
            options={cityHubs.filter((h) => h.id !== v.pickupHub).map((h) => ({ value: h.id, label: h.name }))}
            error={errors.returnHub?.message}
            {...register("returnHub")}
          />
        )}

        {timeError && <Alert tone="error">{timeError}</Alert>}

        <Button type="submit" disabled={isSubmitting} className="w-full">
          <Search aria-hidden />
          Find {v.type === "bike" ? "bikes" : "cars"}
        </Button>
        <p className="flex items-center justify-center gap-1.5 text-sm text-ink-muted">
          <MapPin aria-hidden className="size-4" />
          Prices for your dates come next. Nothing is charged yet.
        </p>
      </form>
    </section>
  );
}
