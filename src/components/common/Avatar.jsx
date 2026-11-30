import React from "react";
import { cn, getInitials } from "../../utils/helpers";

const palette = [
  ["#8b5cf6", "#6366f1"],
  ["#3b82f6", "#22d3ee"],
  ["#14b8a6", "#22c55e"],
  ["#f59e0b", "#ef4444"],
  ["#ec4899", "#8b5cf6"],
];

function colorFor(name = "") {
  let hash = 0;
  for (const char of name) hash = char.charCodeAt(0) + ((hash << 5) - hash);
  return palette[Math.abs(hash) % palette.length];
}

const sizes = {
  xs: "size-6 text-[9px]",
  sm: "size-8 text-[11px]",
  md: "size-10 text-xs",
  lg: "size-12 text-sm",
  xl: "size-16 text-lg",
};

export default function Avatar({ name = "User", src, size = "md", className }) {
  const [from, to] = colorFor(name);
  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={cn("shrink-0 rounded-full object-cover", sizes[size], className)}
      />
    );
  }
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-bold text-white ring-1 ring-white/10",
        sizes[size],
        className
      )}
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
      title={name}
    >
      {getInitials(name) || "?"}
    </div>
  );
}
