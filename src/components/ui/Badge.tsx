import * as React from "react";
import { cn } from "./utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "neutral" | "olive" | "berry" | "amber" | "indigo" | "solid-olive" | "solid-berry";
}

export function Badge({ className, variant = "neutral", ...props }: BadgeProps) {
  const variants: Record<NonNullable<BadgeProps["variant"]>, string> = {
    neutral: "bg-[var(--bg-bento)] text-[var(--ink-secondary)] border-[var(--border-hairline)]",
    olive: "bg-[var(--olive-soft)] text-[var(--olive-text)] border-[var(--olive-border)]",
    berry: "bg-[var(--berry-soft)] text-[var(--berry-text)] border-[var(--berry-border)]",
    amber: "bg-[var(--amber-soft)] text-[var(--amber-text)] border-[var(--amber-border)]",
    indigo: "bg-[var(--indigo-soft)] text-[var(--indigo-text)] border-[var(--indigo-border)]",
    "solid-olive": "bg-[var(--olive)] text-[#232719] border-transparent",
    "solid-berry": "bg-[var(--berry)] text-white border-transparent",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
