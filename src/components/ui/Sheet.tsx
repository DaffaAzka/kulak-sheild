"use client";

import type { ComponentPropsWithoutRef } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "./utils";

export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;
export const SheetTitle = DialogPrimitive.Title;
export const SheetDescription = DialogPrimitive.Description;

const sides = {
  left: "inset-y-0 left-0 h-full w-[min(360px,88vw)] border-r data-[state=closed]:-translate-x-full data-[state=open]:translate-x-0",
  right: "inset-y-0 right-0 h-full w-[min(360px,88vw)] border-l data-[state=closed]:translate-x-full data-[state=open]:translate-x-0",
  top: "inset-x-0 top-0 max-h-[85vh] w-full border-b data-[state=closed]:-translate-y-full data-[state=open]:translate-y-0",
  bottom: "inset-x-0 bottom-0 max-h-[85vh] w-full border-t data-[state=closed]:translate-y-full data-[state=open]:translate-y-0",
} as const;

export function SheetContent({
  className,
  children,
  side = "right",
  showClose = true,
  ...props
}: ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
  side?: keyof typeof sides;
  showClose?: boolean;
}) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-[rgba(35,39,25,.30)]" />
      <DialogPrimitive.Content
        className={cn(
          "fixed z-50 overflow-y-auto border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 text-[var(--ink-primary)] shadow-[var(--shadow-panel)] transition-transform duration-200",
          sides[side],
          className,
        )}
        {...props}
      >
        {children}
        {showClose && (
          <DialogPrimitive.Close
            aria-label="Close panel"
            className="absolute right-3 top-3 inline-flex size-8 items-center justify-center rounded-lg text-[var(--ink-muted)] transition-colors hover:bg-[var(--bg-hover)]"
          >
            <X size={16} />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
