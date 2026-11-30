import React from "react";
import { cn } from "../../utils/helpers";

const tones = {
  neutral: "bg-surface-strong text-muted border-line",
  accent: "bg-accent-soft text-accent border-accent/25",
  success: "bg-success/12 text-success border-success/25",
  danger: "bg-danger/12 text-danger border-danger/25",
  warning: "bg-warning/12 text-warning border-warning/25",
};

export default function Badge({ children, tone = "neutral", className, dot = false }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold",
        tones[tone],
        className
      )}
    >
      {dot && <span className="dot bg-current" />}
      {children}
    </span>
  );
}
