"use client";

import { ChevronDown } from "lucide-react";
import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/format";

/*
 * Form controls for React Hook Form. Pass `{...register("name")}` straight
 * through. Each field wires its label, hint and error to the control with
 * aria-describedby, and marks invalid controls with aria-invalid.
 */

const control =
  "w-full rounded-xl border border-border-strong bg-surface px-4 text-base text-ink transition-colors duration-200 placeholder:text-ink-muted/80 hover:border-ink-muted aria-invalid:border-danger disabled:bg-bg";

interface FieldProps {
  label: string;
  hint?: ReactNode;
  error?: string;
  optional?: boolean;
  className?: string;
}

function useFieldIds(error?: string, hint?: ReactNode) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return { id, hintId, errorId, describedBy: [hintId, errorId].filter(Boolean).join(" ") || undefined };
}

function FieldShell({
  id,
  label,
  optional,
  hint,
  hintId,
  error,
  errorId,
  className,
  children,
}: FieldProps & { id: string; hintId?: string; errorId?: string; children: ReactNode }) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="font-semibold">
        {label}
        {optional && <span className="font-normal text-ink-muted"> (optional)</span>}
      </label>
      {hint && (
        <p id={hintId} className="text-sm text-ink-muted">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={errorId} className="text-sm font-semibold text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({
  label,
  hint,
  error,
  optional,
  className,
  ...input
}: FieldProps & ComponentProps<"input">) {
  const ids = useFieldIds(error, hint);
  return (
    <FieldShell {...{ label, hint, error, optional, className }} {...ids}>
      <input
        id={ids.id}
        aria-invalid={error ? true : undefined}
        aria-describedby={ids.describedBy}
        className={cn(control, "h-12")}
        {...input}
      />
    </FieldShell>
  );
}

export function TextAreaField({
  label,
  hint,
  error,
  optional,
  className,
  ...textarea
}: FieldProps & ComponentProps<"textarea">) {
  const ids = useFieldIds(error, hint);
  return (
    <FieldShell {...{ label, hint, error, optional, className }} {...ids}>
      <textarea
        id={ids.id}
        rows={5}
        aria-invalid={error ? true : undefined}
        aria-describedby={ids.describedBy}
        className={cn(control, "py-3")}
        {...textarea}
      />
    </FieldShell>
  );
}

export function SelectField({
  label,
  hint,
  error,
  optional,
  className,
  options,
  placeholder,
  ...select
}: FieldProps &
  ComponentProps<"select"> & {
    options: { value: string; label: string }[];
    placeholder?: string;
  }) {
  const ids = useFieldIds(error, hint);
  return (
    <FieldShell {...{ label, hint, error, optional, className }} {...ids}>
      <div className="relative">
        <select
          id={ids.id}
          aria-invalid={error ? true : undefined}
          aria-describedby={ids.describedBy}
          className={cn(control, "h-12 appearance-none pr-10")}
          {...select}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute top-3.5 right-3 size-5 text-ink-muted" />
      </div>
    </FieldShell>
  );
}

export function CheckboxField({
  label,
  hint,
  error,
  className,
  ...input
}: Omit<FieldProps, "optional" | "label"> & { label: ReactNode } & Omit<ComponentProps<"input">, "type">) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
          className="mt-0.5 size-6 shrink-0 accent-primary"
          {...input}
        />
        <label htmlFor={id} className="leading-snug">
          {label}
        </label>
      </div>
      {hint && (
        <p id={hintId} className="pl-9 text-sm text-ink-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="pl-9 text-sm font-semibold text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
