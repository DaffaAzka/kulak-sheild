"use client";

import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "./utils";

const variants = {
  primary: "border-[var(--amber)] bg-[var(--amber)] text-white hover:bg-[#AD5206]",
  olive: "border-[var(--olive)] bg-[var(--olive)] text-[var(--olive-ink-on-fill)] hover:bg-[#939C65]",
  indigo: "border-[var(--indigo)] bg-[var(--indigo)] text-white hover:bg-[#433BCB]",
  secondary: "border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-primary)] hover:bg-[var(--bg-hover)]",
  outline: "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-hover)]",
  ghost: "border-transparent bg-transparent text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)]",
  amber: "border-[var(--amber-border)] bg-[var(--amber)] text-white hover:opacity-90",
  danger: "border-[var(--danger-border)] bg-[var(--danger-bg)] text-[var(--danger-ink)] hover:opacity-90",
} as const;

const sizes = {
  sm: "min-h-8 rounded-full px-3 text-xs",
  md: "min-h-10 rounded-full px-4 text-sm",
  lg: "min-h-12 rounded-full px-5 text-base",
  icon: "size-10 rounded-[12px] p-0",
} as const;

export type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "outline", size = "md", type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 border font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--indigo)] disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  ),
);

Button.displayName = "Button";
