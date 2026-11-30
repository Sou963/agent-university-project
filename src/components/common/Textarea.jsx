import React from "react";
import { cn } from "../../utils/helpers";

const Textarea = React.forwardRef(function Textarea(
  { label, error, hint, className, rows = 3, ...props },
  ref
) {
  return (
    <label className="block">
      {label && <span className="label">{label}</span>}
      <textarea
        ref={ref}
        rows={rows}
        className={cn(
          "field resize-y leading-relaxed",
          error && "border-danger focus:border-danger",
          className
        )}
        {...props}
      />
      {error ? (
        <span className="mt-1 block text-[11px] text-danger">{error}</span>
      ) : hint ? (
        <span className="mt-1 block text-[11px] text-faint">{hint}</span>
      ) : null}
    </label>
  );
});

export default Textarea;
