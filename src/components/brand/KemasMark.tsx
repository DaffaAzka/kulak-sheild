import type { SVGProps } from "react";

type KemasMarkProps = SVGProps<SVGSVGElement> & {
  size?: number;
  title?: string;
};

export function KemasMark({ size = 32, title, ...props }: KemasMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      <path
        d="M20 2.5 35 8.4v10.1c0 9.2-5.8 15.6-15 19-9.2-3.4-15-9.8-15-19V8.4L20 2.5Z"
        fill="var(--ink-primary)"
      />
      <path
        d="M20 8.4 29 12v6.3c0 5.8-3 9.9-9 12.8V8.4Z"
        fill="var(--olive)"
      />
      <path d="M10.5 17h6v6h-6z" fill="var(--bg-canvas)" />
    </svg>
  );
}
