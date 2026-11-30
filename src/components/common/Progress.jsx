import React from "react";
import { cn } from "../../utils/helpers";

export default function Progress({ value = 0, className, tone = "accent" }) {
  const fill = {
    accent: "bg-accent",
    success: "bg-success",
    danger: "bg-danger",
  }[tone];

  return (
    <div className={cn("h-1.5 w-full overflow-hidden rounded-full bg-surface-strong", className)}>
      <div
        className={cn("h-full rounded-full transition-all duration-300", fill)}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}
