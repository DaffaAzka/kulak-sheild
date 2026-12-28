import * as React from "react";
import { cn } from "./utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "danger" | "berry" | "olive" | "ghost";
  size?: "sm" | "md" | "lg" | "icon";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", type = "button", ...props }, ref) => {
    const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
      primary:
        "bg-[var(--amber-cta)] text-white hover:bg-[var(--amber-cta-hover)]",
      secondary:
        "bg-[var(--bg-recessed)] text-[var(--ink-primary)] hover:bg-[var(--border-hairline)]",
      outline:
        "bg-[var(--bg-surface)] text-[var(--ink-primary)] border border-[var(--border-strong)] hover:bg-[var(--bg-recessed)]",
      danger:
        "bg-[var(--berry-fill)] text-white hover:opacity-90",
      berry:
        "bg-[var(--berry-fill)] text-white hover:opacity-90",
      olive:
        "bg-[var(--olive-fill)] text-[var(--brand-parcel)] hover:opacity-90",
      ghost:
        "bg-transparent text-[var(--ink-secondary)] hover:bg-[var(--bg-recessed)]",
    };

    const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
      sm: "h-8 min-h-[32px] px-3.5 text-[12px]",
      md: "h-10 min-h-[44px] sm:min-h-[40px] px-4 text-[13px]",
      lg: "h-12 min-h-[48px] px-6 text-[14px]",
      icon: "h-10 w-10 min-h-[44px] sm:min-h-[40px] p-0",
    };

    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--amber-cta)] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
