import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/format";

export type ButtonVariant = "primary" | "secondary" | "accent" | "ghost" | "inverse";
export type ButtonSize = "md" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold whitespace-nowrap transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 [&_svg]:size-5 [&_svg]:shrink-0";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-white hover:bg-primary-hover",
  secondary: "border border-primary bg-surface text-primary hover:bg-primary-soft",
  accent: "bg-accent text-ink hover:bg-[#2bb3a4]",
  ghost: "text-primary hover:bg-primary-soft",
  inverse: "bg-white text-primary hover:bg-primary-soft",
};

const sizes: Record<ButtonSize, string> = {
  // 48px is the brief's button height.
  md: "h-12 px-6 text-base",
  sm: "h-10 px-4 text-[0.9375rem]",
};

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
): string {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant; size?: ButtonSize };

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...props} />;
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: ButtonVariant; size?: ButtonSize };

export function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClasses(variant, size, className)} {...props} />;
}
