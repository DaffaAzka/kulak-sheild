import React from "react";

interface KemasMarkProps {
  size?: number;
  className?: string;
}

export function KemasMark({ size = 32, className = "" }: KemasMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Kemas logo"
    >
      {/* Rounded deep-olive parcel */}
      <rect x="2" y="2" width="32" height="32" rx="10" fill="#232719" />
      {/* Olive seal notch at top */}
      <path
        d="M12 2H24V8.5C24 9.60457 23.1046 10.5 22 10.5H14C12.8954 10.5 12 9.60457 12 8.5V2Z"
        fill="#A2AB73"
      />
      {/* Crisp white checkmark */}
      <path
        d="M11.5 19.5L16 24L24.5 15.5"
        stroke="#FFFFFF"
        strokeWidth="2.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
