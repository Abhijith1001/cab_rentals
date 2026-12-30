import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/format";

/** 1240px max width with 16px side padding on phones, 24px from tablet up. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-site px-4 sm:px-6", className)} {...props} />;
}

export function Section({
  className,
  tone = "plain",
  ...props
}: ComponentProps<"section"> & { tone?: "plain" | "surface" | "ink" }) {
  return (
    <section
      className={cn(
        "py-12 sm:py-16",
        tone === "surface" && "bg-surface",
        tone === "ink" && "bg-ink text-white",
        className,
      )}
      {...props}
    />
  );
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  action,
  id,
  className,
  as: Heading = "h2",
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  action?: ReactNode;
  id?: string;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="mb-2 text-sm font-semibold tracking-wide text-accent-strong uppercase">{eyebrow}</p>
        )}
        <Heading id={id} className="text-2xl font-semibold sm:text-3xl">
          {title}
        </Heading>
        {intro && <div className="mt-3 text-ink-muted">{intro}</div>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={cn("rounded-card border border-border bg-surface", className)} {...props} />
  );
}

export type BadgeTone = "neutral" | "primary" | "accent" | "warning" | "danger";

const badgeTones: Record<BadgeTone, string> = {
  neutral: "bg-bg text-ink-muted border-border",
  primary: "bg-primary-soft text-primary border-primary-muted",
  accent: "bg-accent-soft text-accent-strong border-[#a8e0d8]",
  warning: "bg-warning-soft text-warning border-[#f3d29a]",
  danger: "bg-danger-soft text-danger border-[#f5b8b1]",
};

export function Badge({
  tone = "neutral",
  className,
  ...props
}: ComponentProps<"span"> & { tone?: BadgeTone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-sm font-semibold [&_svg]:size-3.5",
        badgeTones[tone],
        className,
      )}
      {...props}
    />
  );
}

/** Marks sample content, as the brief requires. */
export function SampleBadge({ className }: { className?: string }) {
  return (
    <Badge tone="warning" className={className}>
      Sample
    </Badge>
  );
}
