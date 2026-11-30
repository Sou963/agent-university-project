import React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CHART_COLORS } from "../../utils/constants";

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-line bg-surface px-3 py-2 shadow-xl">
      <p className="text-[10px] font-semibold text-fg">{label || payload[0]?.name}</p>
      {payload.map((entry, index) => (
        <p key={index} className="mt-0.5 text-[11px] text-muted">
          {entry.name}:{" "}
          <span className="font-semibold" style={{ color: entry.color }}>
            {Number(entry.value).toLocaleString()}
          </span>
        </p>
      ))}
    </div>
  );
}

const axisStyle = { fontSize: 10, fill: "var(--muted)" };

export default function UsageChart({
  data = [],
  xKey = "name",
  series = [{ key: "value", label: "Value", color: CHART_COLORS[0] }],
  type = "bar",
  height = 240,
}) {
  if (type === "pie") {
    return (
      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey={series[0].key}
              nameKey={xKey}
              innerRadius="55%"
              outerRadius="80%"
              paddingAngle={3}
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={entry[xKey] || index} fill={CHART_COLORS[index % CHART_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    );
  }

  const Chart = type === "area" ? AreaChart : BarChart;

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <Chart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" vertical={false} />
          <XAxis dataKey={xKey} tick={axisStyle} tickLine={false} axisLine={false} />
          <YAxis tick={axisStyle} tickLine={false} axisLine={false} />
          <Tooltip content={<ChartTooltip />} cursor={{ fill: "var(--surface-hover)" }} />
          {series.map((item) =>
            type === "area" ? (
              <Area
                key={item.key}
                type="monotone"
                dataKey={item.key}
                name={item.label}
                stroke={item.color}
                fill={item.color}
                fillOpacity={0.18}
                strokeWidth={2}
              />
            ) : (
              <Bar
                key={item.key}
                dataKey={item.key}
                name={item.label}
                fill={item.color}
                radius={[6, 6, 0, 0]}
                maxBarSize={34}
              />
            )
          )}
        </Chart>
      </ResponsiveContainer>
    </div>
  );
}
