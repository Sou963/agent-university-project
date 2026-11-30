import React from "react";
import { cn } from "../../utils/helpers";

const BARS = 30;

export default function AudioVisualizer({ level = 0, active = false, className }) {
  const bars = Array.from({ length: BARS }, (_, index) => {
    const wave = Math.abs(Math.sin(index * 0.75 + level * 9));
    const height = active ? 4 + (0.18 + wave * 0.82) * level * 36 : 3;
    return height;
  });

  return (
    <div
      className={cn("flex h-10 items-center justify-center gap-[3px]", className)}
      aria-hidden="true"
    >
      {bars.map((height, index) => (
        <span
          key={index}
          className={cn(
            "w-[3px] rounded-full transition-all duration-100",
            active ? "bg-accent" : "bg-line-strong"
          )}
          style={{ height: `${height}px`, opacity: active ? 0.6 + (index / BARS) * 0.4 : 1 }}
        />
      ))}
    </div>
  );
}
