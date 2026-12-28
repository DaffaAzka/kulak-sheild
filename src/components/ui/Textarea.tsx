"use client";

import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "./utils";

export type TextareaProps = ComponentPropsWithoutRef<"textarea">;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "flex min-h-24 w-full resize-y rounded-[11px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus-visible:border-[var(--indigo)] disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  ),
);

Textarea.displayName = "Textarea";
