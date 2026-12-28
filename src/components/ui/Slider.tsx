"use client";

import type { ComponentPropsWithoutRef } from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "./utils";

export function Slider({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof SliderPrimitive.Root>) {
  return (
    <SliderPrimitive.Root
      className={cn("relative flex w-full touch-none select-none items-center py-2", className)}
      {...props}
    >
      <SliderPrimitive.Track className="relative h-2 w-full grow overflow-hidden rounded-full bg-[var(--bg-hover)]">
        <SliderPrimitive.Range className="absolute h-full bg-[var(--olive)]" />
      </SliderPrimitive.Track>
      {props.value?.map((value, index) => (
        <SliderPrimitive.Thumb
          key={`${value}-${index}`}
          aria-label={props["aria-label"] ?? "Value"}
          className="block size-5 rounded-full border-2 border-[var(--bg-surface)] bg-[var(--olive)] shadow-md ring-1 ring-[var(--olive-border)] focus-visible:outline-2 focus-visible:outline-[var(--indigo)]"
        />
      ))}
      {!props.value && (
        <SliderPrimitive.Thumb
          aria-label={props["aria-label"] ?? "Value"}
          className="block size-5 rounded-full border-2 border-[var(--bg-surface)] bg-[var(--olive)] shadow-md ring-1 ring-[var(--olive-border)] focus-visible:outline-2 focus-visible:outline-[var(--indigo)]"
        />
      )}
    </SliderPrimitive.Root>
  );
}
