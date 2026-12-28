import * as React from "react";
import { cn } from "./utils";

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  variant?: "amber" | "olive" | "berry" | "indigo";
}

export function Progress({ value = 0, variant = "amber", className, ...props }: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const fills: Record<NonNullable<ProgressProps["variant"]>, string> = {
    amber: "bg-[var(--amber-bright)]",
    olive: "bg-[var(--olive)]",
    berry: "bg-[var(--berry)]",
    indigo: "bg-[var(--indigo)]",
  };

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-hover)]", className)}
      {...props}
    >
      <div
        className={cn("h-full rounded-full transition-all duration-300", fills[variant])}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
