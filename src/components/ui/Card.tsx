import * as React from "react";
import { cn } from "./utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "elevated" | "well" | "callout";
  tone?: "neutral" | "olive" | "berry" | "amber" | "indigo";
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "elevated", tone = "neutral", ...props }, ref) => {
    const variantClasses: Record<NonNullable<CardProps["variant"]>, string> = {
      elevated:
        "rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-[var(--shadow-card)]",
      well: "rounded-[12px] border-0 bg-[var(--bg-recessed)] text-[var(--ink-primary)]",
      callout: "rounded-[14px] border text-[var(--ink-primary)]",
    };

    const toneClasses: Record<NonNullable<CardProps["tone"]>, string> = {
      neutral: "bg-[var(--bg-recessed)] border-[var(--border-hairline)]",
      olive: "bg-[var(--olive-soft)] border-[var(--olive-border)]",
      berry: "bg-[var(--berry-soft)] border-[var(--berry-border)]",
      amber: "bg-[var(--amber-soft)] border-[var(--amber-border)]",
      indigo: "bg-[var(--indigo-soft)] border-[var(--indigo-border)]",
    };

    return (
      <div
        ref={ref}
        className={cn(
          variantClasses[variant],
          variant === "callout" && toneClasses[tone],
          className
        )}
        {...props}
      />
    );
  }
);
Card.displayName = "Card";

export const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col space-y-1.5 p-4 sm:p-5 lg:p-6", className)} {...props} />
  )
);
CardHeader.displayName = "CardHeader";

export const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(
        "font-heading text-[16px] font-semibold leading-[1.35] tracking-[-0.015em] text-[var(--ink-primary)]",
        className
      )}
      {...props}
    />
  )
);
CardTitle.displayName = "CardTitle";

export const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("text-[12px] font-medium leading-[1.4] text-[var(--ink-muted)]", className)} {...props} />
));
CardDescription.displayName = "CardDescription";

export const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-4 pt-0 sm:p-5 sm:pt-0 lg:p-6 lg:pt-0", className)} {...props} />
  )
);
CardContent.displayName = "CardContent";

export const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center p-4 pt-0 sm:p-5 sm:pt-0 lg:p-6 lg:pt-0", className)} {...props} />
  )
);
CardFooter.displayName = "CardFooter";
