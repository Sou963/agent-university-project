import React from "react";
import { cn } from "../../utils/helpers";

export function Spinner({ className, size = 20 }) {
  return (
    <svg
      className={cn("spin", className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-label="Loading"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeWidth="2.5"
        opacity="0.2"
      />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Loader({ label = "Loading…", className, size = 20 }) {
  return (
    <div className={cn("flex items-center justify-center gap-2 text-muted", className)}>
      <Spinner size={size} />
      {label && <span className="text-xs font-medium">{label}</span>}
    </div>
  );
}
