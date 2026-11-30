import React from "react";
import { cn } from "../../utils/helpers";

export default function Skeleton({ className }) {
  return (
    <div
      className={cn("animate-pulse rounded-lg bg-surface-strong", className)}
      aria-hidden="true"
    />
  );
}
