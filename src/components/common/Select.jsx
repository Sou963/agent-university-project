import React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../../utils/helpers";

const Select = React.forwardRef(function Select(
  { label, options = [], error, hint, className, ...props },
  ref
) {
  return (
    <label className="block">
      {label && <span className="label">{label}</span>}
      <span className="relative block">
        <select
          ref={ref}
          className={cn(
            "field appearance-none pr-9",
            error && "border-danger",
            className
          )}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-faint" />
      </span>
      {error ? (
        <span className="mt-1 block text-[11px] text-danger">{error}</span>
      ) : hint ? (
        <span className="mt-1 block text-[11px] text-faint">{hint}</span>
      ) : null}
    </label>
  );
});

export default Select;
