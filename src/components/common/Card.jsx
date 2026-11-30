import React from "react";
import { cn } from "../../utils/helpers";

export function Card({ children, className, hover = false, ...props }) {
  return (
    <div className={cn("card", hover && "card-hover", className)} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action, className }) {
  return (
    <div className={cn("flex items-start justify-between gap-3 px-5 pt-5", className)}>
      <div>
        <h3 className="text-sm font-semibold text-fg">{title}</h3>
        {subtitle && <p className="mt-1 text-xs text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function CardContent({ children, className }) {
  return <div className={cn("px-5 py-4", className)}>{children}</div>;
}

export default Card;
