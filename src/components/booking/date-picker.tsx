"use client";

import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import {
  addDays,
  addMonths,
  compareDates,
  parseISODate,
  startOfMonth,
  useTodayInIndia,
  weekdayIndex,
} from "@/lib/dates";
import { cn, formatShortDate } from "@/lib/format";
import type { ISODate } from "@/types";

const WEEKDAYS = [
  ["Mo", "Monday"],
  ["Tu", "Tuesday"],
  ["We", "Wednesday"],
  ["Th", "Thursday"],
  ["Fr", "Friday"],
  ["Sa", "Saturday"],
  ["Su", "Sunday"],
] as const;

const monthTitle = new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });
const dayLabel = new Intl.DateTimeFormat("en-IN", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/**
 * Date picker following the WAI-ARIA date picker dialog pattern:
 * arrows move by day and week, Page Up/Down by month, Home/End to the start
 * and end of the week, Enter or Space selects, Escape closes and returns
 * focus to the button.
 */
export function DatePicker({
  label,
  value,
  onChange,
  min,
  maxDaysAhead = 180,
  error,
  invalid,
  describedBy,
  className,
}: {
  label: string;
  value: ISODate | null;
  onChange: (value: ISODate) => void;
  /** Earliest selectable date; defaults to today in India. */
  min?: ISODate | null;
  maxDaysAhead?: number;
  error?: string;
  invalid?: boolean;
  describedBy?: string;
  className?: string;
}) {
  const today = useTodayInIndia();
  const minDate = min ?? today;
  const maxDate = today ? addDays(today, maxDaysAhead) : null;

  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState<ISODate | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const gridRef = useRef<HTMLTableElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const labelId = `${id}-label`;
  const dialogId = `${id}-dialog`;
  const titleId = `${id}-title`;
  const errorId = `${id}-error`;

  const disabled = (d: ISODate) =>
    (minDate !== null && compareDates(d, minDate) < 0) || (maxDate !== null && compareDates(d, maxDate) > 0);

  const openPicker = () => {
    const start = value ?? minDate;
    if (!start) return; // clock not read yet; first render only
    setFocused(start);
    setOpen(true);
  };

  const close = (returnFocus = true) => {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  };

  // Keep focus on the active day while the dialog is open.
  useEffect(() => {
    if (!open || !focused) return;
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-date="${focused}"]`)?.focus();
  }, [open, focused]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  const select = (d: ISODate) => {
    if (disabled(d)) return;
    onChange(d);
    close();
  };

  const onGridKey = (e: KeyboardEvent) => {
    if (!focused) return;
    const moves: Record<string, () => ISODate> = {
      ArrowLeft: () => addDays(focused, -1),
      ArrowRight: () => addDays(focused, 1),
      ArrowUp: () => addDays(focused, -7),
      ArrowDown: () => addDays(focused, 7),
      PageUp: () => addMonths(focused, e.shiftKey ? -12 : -1),
      PageDown: () => addMonths(focused, e.shiftKey ? 12 : 1),
      Home: () => addDays(focused, -weekdayIndex(focused)),
      End: () => addDays(focused, 6 - weekdayIndex(focused)),
    };
    if (moves[e.key]) {
      e.preventDefault();
      setFocused(moves[e.key]());
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  };

  const viewMonth = startOfMonth(focused ?? value ?? minDate ?? "2027-01-01");
  const leading = weekdayIndex(viewMonth);
  const gridStart = addDays(viewMonth, -leading);
  const days = Array.from({ length: 42 }, (_, i) => addDays(gridStart, i));
  const weeks = Array.from({ length: 6 }, (_, w) => days.slice(w * 7, w * 7 + 7));
  const inMonth = (d: ISODate) => d.slice(0, 7) === viewMonth.slice(0, 7);
  const prevMonthBlocked = minDate !== null && compareDates(addDays(viewMonth, -1), minDate) < 0;

  return (
    <div ref={rootRef} className={cn("relative flex flex-col gap-1.5", className)}>
      <span id={labelId} className="font-semibold">
        {label}
      </span>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => (open ? close() : openPicker())}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? dialogId : undefined}
        aria-labelledby={`${labelId} ${id}-value`}
        aria-describedby={[describedBy, error ? errorId : undefined].filter(Boolean).join(" ") || undefined}
        className={cn(
          "flex h-12 w-full items-center gap-2 rounded-xl border bg-surface px-4 text-left transition-colors duration-200 hover:border-ink-muted",
          invalid || error ? "border-danger" : "border-border-strong",
        )}
      >
        <CalendarDays aria-hidden className="size-5 shrink-0 text-primary" />
        <span id={`${id}-value`} className={cn("truncate", !value && "text-ink-muted")}>
          {value ? formatShortDate(value) : "Choose a date"}
        </span>
      </button>
      {error && (
        <p id={errorId} className="text-sm font-semibold text-danger">
          {error}
        </p>
      )}

      {open && focused && (
        <div
          id={dialogId}
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          className="absolute top-full left-0 z-50 mt-2 w-[19.5rem] max-w-[calc(100vw-2rem)] rounded-card border border-border bg-surface p-3 shadow-[0_16px_40px_-12px_rgba(27,31,59,0.3)]"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.preventDefault();
              close();
            }
          }}
        >
          <div className="mb-2 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setFocused(addMonths(focused, -1))}
              disabled={prevMonthBlocked}
              className="grid size-10 place-items-center rounded-xl hover:bg-primary-soft disabled:opacity-40"
              aria-label="Previous month"
            >
              <ChevronLeft aria-hidden className="size-5" />
            </button>
            <h2 id={titleId} aria-live="polite" className="font-heading text-base font-semibold">
              {monthTitle.format(parseISODate(viewMonth))}
            </h2>
            <button
              type="button"
              onClick={() => setFocused(addMonths(focused, 1))}
              className="grid size-10 place-items-center rounded-xl hover:bg-primary-soft"
              aria-label="Next month"
            >
              <ChevronRight aria-hidden className="size-5" />
            </button>
          </div>
          <table ref={gridRef} className="w-full border-collapse text-center" onKeyDown={onGridKey}>
            <thead>
              <tr>
                {WEEKDAYS.map(([short, full]) => (
                  <th key={short} scope="col" abbr={full} className="pb-1 text-xs font-semibold text-ink-muted">
                    {short}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weeks.map((week) => (
                <tr key={week[0]}>
                  {week.map((d) => {
                    const isSelected = d === value;
                    const isToday = d === today;
                    const isDisabled = disabled(d);
                    return (
                      <td key={d} className="p-0.5">
                        <button
                          type="button"
                          data-date={d}
                          tabIndex={d === focused ? 0 : -1}
                          aria-label={`${dayLabel.format(parseISODate(d))}${isToday ? ", today" : ""}${isDisabled ? ", unavailable" : ""}`}
                          aria-pressed={isSelected}
                          aria-disabled={isDisabled || undefined}
                          onClick={() => select(d)}
                          onFocus={() => setFocused(d)}
                          className={cn(
                            "grid size-10 place-items-center rounded-xl text-[0.9375rem] transition-colors duration-200",
                            !inMonth(d) && "text-ink-muted/60",
                            isDisabled ? "cursor-not-allowed text-ink-muted/40 line-through" : "hover:bg-primary-soft",
                            isToday && !isSelected && "font-bold text-primary underline underline-offset-4",
                            isSelected && "bg-primary font-semibold text-white hover:bg-primary-hover",
                          )}
                        >
                          {Number(d.slice(8))}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 px-1 text-xs text-ink-muted">Arrow keys move between days. Page Up and Page Down change month.</p>
        </div>
      )}
    </div>
  );
}
