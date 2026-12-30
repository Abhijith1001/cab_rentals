"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/feedback";
import { CheckboxField } from "@/components/ui/form-fields";
import { saveDemoRecord, simulateNetwork, type DemoRecordKind } from "@/lib/demo-store";
import { cn } from "@/lib/format";

/*
 * Shared pieces for the programme forms: a demo submit hook, the success
 * panel (which takes focus so screen readers announce it), a radio-card
 * group, and the privacy consent checkbox.
 */

export type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; reference: string }
  | { status: "error"; message: string };

export function useDemoSubmit(kind: DemoRecordKind) {
  const [state, setState] = useState<SubmitState>({ status: "idle" });

  async function submit(payload: Record<string, unknown>) {
    setState({ status: "submitting" });
    try {
      await simulateNetwork();
      const record = saveDemoRecord(kind, payload);
      setState({ status: "success", reference: record.id });
    } catch {
      setState({
        status: "error",
        message: "We couldn't save your request. Check that your browser allows this site to store data, then try again.",
      });
    }
  }

  return { state, submit, reset: () => setState({ status: "idle" }) };
}

export function SubmitSuccess({
  title,
  reference,
  children,
  onReset,
  resetLabel = "Start a new request",
}: {
  title: string;
  reference: string;
  children?: ReactNode;
  onReset?: () => void;
  resetLabel?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return (
    <div ref={ref} tabIndex={-1} className="grid gap-4 focus:outline-none">
      <Alert tone="success" title={title}>
        <p>
          Your reference is <strong className="font-semibold text-ink">{reference}</strong>.
        </p>
        {children}
      </Alert>
      {onReset && (
        <div>
          <Button variant="secondary" onClick={onReset}>
            {resetLabel}
          </Button>
        </div>
      )}
    </div>
  );
}

export function SubmitError({ state }: { state: SubmitState }) {
  if (state.status !== "error") return null;
  return (
    <Alert tone="error" title="Something went wrong">
      {state.message}
    </Alert>
  );
}

export function SubmitButton({ state, children }: { state: SubmitState; children: ReactNode }) {
  const busy = state.status === "submitting";
  return (
    <Button type="submit" disabled={busy} aria-disabled={busy} className="w-full sm:w-auto">
      {busy ? "Sending…" : children}
    </Button>
  );
}

/** Privacy consent, required wherever personal data is collected. */
export function ConsentField({ error, ...input }: { error?: string } & Omit<ComponentProps<"input">, "type">) {
  return (
    <CheckboxField
      label={
        <>
          I agree to the processing of my details as described in the{" "}
          <Link href="/legal/privacy" className="font-semibold text-primary underline underline-offset-4">
            privacy policy
          </Link>
          .
        </>
      }
      error={error}
      {...input}
    />
  );
}

export interface RadioOption {
  value: string;
  label: string;
  description?: ReactNode;
  disabled?: boolean;
}

/**
 * Radio inputs styled as cards, inside a fieldset with a legend. Native
 * radios keep arrow-key navigation. Pass RHF's register() spread as `input`.
 */
export function RadioCards({
  legend,
  hint,
  error,
  options,
  input,
  columns = 2,
  className,
}: {
  legend: string;
  hint?: ReactNode;
  error?: string;
  options: RadioOption[];
  input: Omit<ComponentProps<"input">, "type" | "value">;
  columns?: 1 | 2 | 3;
  className?: string;
}) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <fieldset
      className={cn("grid gap-2", className)}
      aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
    >
      <legend className="mb-1.5 font-semibold">{legend}</legend>
      {hint && (
        <p id={hintId} className="-mt-1 mb-1 text-sm text-ink-muted">
          {hint}
        </p>
      )}
      <div
        className={cn(
          "grid gap-2",
          columns === 2 && "sm:grid-cols-2",
          columns === 3 && "sm:grid-cols-3",
        )}
      >
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              "flex cursor-pointer gap-3 rounded-xl border border-border-strong bg-surface p-4 transition-colors duration-200 hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-primary-soft has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary",
              option.disabled && "cursor-not-allowed opacity-60 hover:border-border-strong",
            )}
          >
            <input
              type="radio"
              value={option.value}
              disabled={option.disabled}
              className="mt-0.5 size-5 shrink-0 accent-primary focus-visible:outline-none"
              {...input}
            />
            <span className="min-w-0">
              <span className="block font-semibold">{option.label}</span>
              {option.description && <span className="mt-0.5 block text-sm text-ink-muted">{option.description}</span>}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={errorId} className="text-sm font-semibold text-danger">
          {error}
        </p>
      )}
    </fieldset>
  );
}

/** Indian mobile number: 10 digits starting 6–9, optional +91 or 0. */
export const indianPhonePattern = /^(?:\+91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}$/;

/**
 * Whole days from today (IST) to a `YYYY-MM-DD` date. Reads the clock, so
 * call it only from validation or event handlers, never during render.
 */
export function daysFromToday(date: string): number {
  const todayIst = new Date(Date.now() + 5.5 * 3_600_000).toISOString().slice(0, 10);
  return Math.round((Date.parse(`${date}T00:00:00Z`) - Date.parse(`${todayIst}T00:00:00Z`)) / 86_400_000);
}
