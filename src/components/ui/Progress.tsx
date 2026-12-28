import * as React from "react";
import { cn } from "./utils";

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  variant?: "amber" | "olive" | "berry" | "indigo";
  size?: "sm" | "md";
}

export function Progress({ value = 0, variant = "amber", size = "md", className, ...props }: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const fills: Record<NonNullable<ProgressProps["variant"]>, string> = {
    amber: "bg-[var(--amber-bar)]",
    olive: "bg-[var(--olive-fill)]",
    berry: "bg-[var(--berry-fill)]",
    indigo: "bg-[var(--indigo-fill)]",
  };

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn(
        "w-full overflow-hidden rounded-full bg-[var(--bg-recessed)]",
        size === "sm" ? "h-2" : "h-2.5",
        className
      )}
      {...props}
    >
      <div
        className={cn("h-full rounded-full transition-all duration-300", fills[variant])}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
