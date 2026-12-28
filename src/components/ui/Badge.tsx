import type { ComponentProps } from "react";
import { cn } from "./utils";

const variants = {
  neutral: "border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)]",
  safe: "badge-safe",
  agent: "badge-agent",
  amber: "badge-amber",
  danger: "badge-danger",
} as const;

export type BadgeProps = ComponentProps<"span"> & {
  variant?: keyof typeof variants;
  dot?: boolean;
};

export function Badge({ className, variant = "neutral", dot = false, children, ...props }: BadgeProps) {
  return (
    <span className={cn("badge", variants[variant], className)} {...props}>
      {dot && <span aria-hidden="true" className="dot" />}
      {children}
    </span>
  );
}
