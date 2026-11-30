import React from "react";
import { cn } from "../../utils/helpers";

const Input = React.forwardRef(function Input(
  { label, icon: Icon, iconRight: IconRight, error, hint, className, ...props },
  ref
) {
  return (
    <label className="block">
      {label && <span className="label">{label}</span>}
      <span className="relative block">
        {Icon && (
          <Icon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-faint" />
        )}
        <input
          ref={ref}
          className={cn(
            "field",
            Icon && "pl-9",
            IconRight && "pr-9",
            error && "border-danger focus:border-danger focus:shadow-[0_0_0_3px_rgba(255,107,125,0.12)]",
            className
          )}
          {...props}
        />
        {IconRight && (
          <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-faint">
            {IconRight}
          </span>
        )}
      </span>
      {error ? (
        <span className="mt-1 block text-[11px] text-danger">{error}</span>
      ) : hint ? (
        <span className="mt-1 block text-[11px] text-faint">{hint}</span>
      ) : null}
    </label>
  );
});

export default Input;
