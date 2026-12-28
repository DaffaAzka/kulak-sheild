import * as React from "react";
import { cn } from "./utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "berry" | "olive" | "indigo";
  size?: "sm" | "md" | "lg" | "icon";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", type = "button", ...props }, ref) => {
    const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
      primary:
        "bg-[var(--amber)] text-white hover:bg-[#AD5206] shadow-[var(--shadow-luma-sm)]",
      secondary:
        "bg-[var(--bg-bento)] text-[var(--ink-primary)] hover:bg-[var(--bg-hover)] border border-[var(--border-hairline)]",
      outline:
        "bg-[var(--bg-surface)] text-[var(--ink-primary)] border border-[var(--border-hairline)] hover:bg-[var(--bg-hover)]",
      ghost:
        "bg-transparent text-[var(--ink-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--ink-primary)]",
      berry:
        "bg-[var(--berry)] text-white hover:bg-[#B22E53] shadow-[var(--shadow-luma-sm)]",
      olive:
        "bg-[var(--olive)] text-[#232719] font-semibold hover:brightness-95",
      indigo:
        "bg-[var(--indigo)] text-white hover:brightness-95 shadow-[var(--shadow-luma-sm)]",
    };

    const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
      sm: "min-h-[38px] px-3.5 text-xs",
      md: "min-h-[44px] sm:min-h-[40px] px-5 text-sm",
      lg: "min-h-[48px] px-6 text-sm font-semibold",
      icon: "h-11 w-11 sm:h-10 sm:w-10 p-0",
    };

    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--amber)] disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap cursor-pointer",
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
