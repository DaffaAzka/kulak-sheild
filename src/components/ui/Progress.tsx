import { cn } from "./utils";

export type ProgressProps = {
  value?: number;
  max?: number;
  label?: string;
  className?: string;
  indicatorClassName?: string;
};

export function Progress({
  value,
  max = 100,
  label,
  className,
  indicatorClassName,
}: ProgressProps) {
  const progress = value === undefined ? undefined : Math.min(max, Math.max(0, value));
  const percentage = progress === undefined ? undefined : (progress / max) * 100;

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={progress}
      className={cn("h-2 w-full overflow-hidden rounded-full bg-[var(--bg-hover)]", className)}
    >
      <div
        className={cn(
          "h-full rounded-full bg-[var(--olive)] transition-[width] duration-300",
          progress === undefined && "w-1/3 animate-pulse",
          indicatorClassName,
        )}
        style={percentage === undefined ? undefined : { width: `${percentage}%` }}
      />
    </div>
  );
}
