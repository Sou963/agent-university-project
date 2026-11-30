import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "../../utils/helpers";

const variants = {
  primary:
    "bg-accent text-accent-fg hover:bg-accent-hover shadow-[0_8px_24px_-12px_var(--accent)]",
  secondary:
    "bg-surface-strong text-fg hover:bg-line-strong border border-line",
  outline:
    "bg-transparent text-fg border border-line-strong hover:bg-surface-hover",
  ghost: "bg-transparent text-muted hover:bg-surface-hover hover:text-fg",
  danger:
    "bg-danger/15 text-danger border border-danger/30 hover:bg-danger/25",
  subtle: "bg-accent-soft text-accent hover:bg-accent/20",
};

const sizes = {
  xs: "h-7 px-2.5 text-[11px] gap-1 rounded-lg",
  sm: "h-8 px-3 text-xs gap-1.5 rounded-lg",
  md: "h-10 px-4 text-[13px] gap-2 rounded-xl",
  lg: "h-12 px-5 text-sm gap-2 rounded-xl",
  icon: "h-9 w-9 rounded-xl justify-center",
};

export default function Button({
  variant = "primary",
  size = "md",
  loading = false,
  icon: Icon,
  iconRight: IconRight,
  className,
  children,
  disabled,
  ...props
}) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-semibold transition-all duration-150 outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none active:scale-[0.98]",
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <Loader2 className="size-4 spin" />
      ) : (
        Icon && <Icon className={size === "icon" ? "size-[18px]" : "size-4"} />
      )}
      {children}
      {!loading && IconRight && <IconRight className="size-4" />}
    </button>
  );
}
