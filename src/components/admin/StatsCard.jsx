import React from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Card from "../common/Card";
import { cn } from "../../utils/helpers";

export default function StatsCard({
  label,
  value,
  icon: Icon,
  change,
  tone = "accent",
}) {
  const tones = {
    accent: "bg-accent-soft text-accent",
    success: "bg-success/10 text-success",
    warning: "bg-warning/10 text-warning",
    danger: "bg-danger/10 text-danger",
  };
  const positive = typeof change === "number" ? change >= 0 : true;

  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[11px] font-medium text-muted">{label}</p>
          <p className="mt-1.5 text-xl font-bold tracking-tight text-fg">
            {typeof value === "number" ? value.toLocaleString() : value}
          </p>
        </div>
        <div className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl", tones[tone])}>
          <Icon className="size-4" />
        </div>
      </div>
      {change !== undefined && (
        <div className="mt-3 flex items-center gap-1.5 text-[10px]">
          <span
            className={cn(
              "inline-flex items-center gap-0.5 font-semibold",
              positive ? "text-success" : "text-danger"
            )}
          >
            {positive ? (
              <ArrowUpRight className="size-3" />
            ) : (
              <ArrowDownRight className="size-3" />
            )}
            {Math.abs(change)}%
          </span>
          <span className="text-faint">vs. last period</span>
        </div>
      )}
    </Card>
  );
}
