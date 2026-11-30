import React from "react";
import { cn } from "../../utils/helpers";

export default function Toggle({ checked, onChange, disabled, label, description, size = "md" }) {
  const control = (
    <button
      type="button"
      role="switch"
      aria-checked={Boolean(checked)}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={cn(
        "relative shrink-0 rounded-full transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-accent/60 disabled:opacity-50",
        size === "sm" ? "h-5 w-9" : "h-6 w-11",
        checked ? "bg-accent" : "bg-line-strong"
      )}
    >
      <span
        className={cn(
          "absolute top-1/2 -translate-y-1/2 rounded-full bg-white shadow transition-all duration-200",
          size === "sm" ? "size-3.5" : "size-4.5",
          checked
            ? size === "sm"
              ? "left-[19px]"
              : "left-[25px]"
            : "left-1"
        )}
      />
    </button>
  );

  if (!label && !description) return control;

  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-[13px] font-medium text-fg">{label}</p>
        {description && <p className="mt-0.5 text-xs text-muted">{description}</p>}
      </div>
      {control}
    </div>
  );
}
