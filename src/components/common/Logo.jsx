import React from "react";
import { cn } from "../../utils/helpers";

export default function Logo({ size = 36, className, showText = false }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div
        className="relative flex shrink-0 items-center justify-center rounded-xl accent-glow"
        style={{
          width: size,
          height: size,
          background: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 55%, #4f8cff 100%)",
        }}
      >
        <svg viewBox="0 0 24 24" width={size * 0.6} height={size * 0.6} fill="none">
          <path
            d="M12 2.6l2.2 6.1 6.2 2.2-6.2 2.2L12 19.4l-2.2-6.3L3.6 10.9l6.2-2.2L12 2.6z"
            fill="white"
            opacity="0.96"
          />
          <circle cx="18.6" cy="18.4" r="2.2" fill="white" opacity="0.7" />
        </svg>
      </div>
      {showText && (
        <span className="text-[15px] font-bold tracking-tight text-fg">
          Nova<span className="text-accent"> AI</span>
        </span>
      )}
    </div>
  );
}
