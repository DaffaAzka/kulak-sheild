import * as React from "react";
import { cn } from "./utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "neutral" | "olive" | "berry" | "amber" | "indigo" | "solid-olive" | "solid-berry";
  dot?: boolean;
}

export function Badge({ className, variant = "neutral", dot = false, children, ...props }: BadgeProps) {
  const variants: Record<NonNullable<BadgeProps["variant"]>, string> = {
    neutral: "bg-[var(--bg-recessed)] text-[var(--ink-secondary)] border-[var(--border-hairline)]",
    olive: "bg-[var(--olive-soft)] text-[var(--olive-text)] border-[var(--olive-border)]",
    berry: "bg-[var(--berry-soft)] text-[var(--berry-text)] border-[var(--berry-border)]",
    amber: "bg-[var(--amber-soft)] text-[var(--amber-text)] border-[var(--amber-border)]",
    indigo: "bg-[var(--indigo-soft)] text-[var(--indigo-text)] border-[var(--indigo-border)]",
    "solid-olive": "bg-[var(--olive-fill)] text-[var(--brand-parcel)] border-transparent",
    "solid-berry": "bg-[var(--berry-fill)] text-white border-transparent",
  };

  const dotColors: Record<NonNullable<BadgeProps["variant"]>, string> = {
    neutral: "bg-[var(--ink-muted)]",
    olive: "bg-[var(--olive-text)]",
    berry: "bg-[var(--berry-fill)]",
    amber: "bg-[var(--amber-bar)]",
    indigo: "bg-[var(--indigo-fill)]",
    "solid-olive": "bg-[var(--brand-parcel)]",
    "solid-berry": "bg-white",
  };

  return (
    <span
      className={cn(
        "inline-flex h-[22px] items-center gap-1.5 rounded-full border px-2.5 text-[11px] font-semibold whitespace-nowrap",
        variants[variant],
        className
      )}
      {...props}
    >
      {dot && <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", dotColors[variant])} />}
      {children}
    </span>
  );
}
