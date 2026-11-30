import React, { useEffect, useState } from "react";
import { Activity, FileUp, MessageSquare, Users } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import Card, { CardHeader, CardContent } from "../../components/common/Card";
import Button from "../../components/common/Button";
import Skeleton from "../../components/common/Skeleton";
import ErrorState from "../../components/common/ErrorState";
import StatsCard from "../../components/admin/StatsCard";
import UsageChart from "../../components/admin/UsageChart";
import { adminService } from "../../services/adminService";
import { CHART_COLORS } from "../../utils/constants";
import { cn } from "../../utils/helpers";

const ranges = [
  { value: "7d", label: "7 days" },
  { value: "30d", label: "30 days" },
  { value: "90d", label: "90 days" },
];

export default function AnalyticsPage() {
  const [range, setRange] = useState("7d");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    adminService
      .getAnalytics(range)
      .then((result) => active && setData(result))
      .catch(() => active && setError("Could not load analytics."))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [range, refreshKey]);

  return (
    <div>
      <PageHeader
        eyebrow="Insights"
        title="Analytics"
        description="Understand how your workspace and AI models are being used."
        actions={
          <div className="inline-flex rounded-xl border border-line bg-surface p-1">
            {ranges.map((item) => (
              <button
                key={item.value}
                onClick={() => setRange(item.value)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-[11px] font-semibold transition",
                  range === item.value
                    ? "bg-accent text-accent-fg"
                    : "text-muted hover:text-fg"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        }
      />

      {error ? (
        <ErrorState message={error} onRetry={() => setRefreshKey((value) => value + 1)} />
      ) : loading || !data ? (
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {[0, 1, 2, 3].map((index) => (
              <Skeleton key={index} className="h-28 rounded-2xl" />
            ))}
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <Skeleton className="h-72 rounded-2xl" />
            <Skeleton className="h-72 rounded-2xl" />
          </div>
        </div>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <StatsCard label="Messages" value={data.totalMessages} icon={MessageSquare} />
            <StatsCard label="Active users" value={data.activeUsersToday} icon={Users} tone="success" />
            <StatsCard label="AI requests" value={data.aiRequests} icon={Activity} tone="warning" />
            <StatsCard label="Documents" value={data.documentsProcessed} icon={FileUp} />
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader title="Daily chat usage" subtitle="Messages vs. active users" />
              <CardContent>
                <UsageChart
                  data={data.recentActivity || []}
                  xKey="date"
                  series={[
                    { key: "messages", label: "Messages", color: CHART_COLORS[0] },
                    { key: "users", label: "Users", color: CHART_COLORS[2] },
                  ]}
                  type="area"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader title="Document uploads" subtitle="Files processed per day" />
              <CardContent>
                <UsageChart
                  data={data.documentStats || []}
                  xKey="date"
                  series={[{ key: "uploads", label: "Uploads", color: CHART_COLORS[3] }]}
                  type="bar"
                />
              </CardContent>
            </Card>
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader title="Model usage" subtitle="Share of requests by model" />
              <CardContent>
                <UsageChart
                  data={data.modelUsage || []}
                  xKey="name"
                  series={[{ key: "value", label: "Requests" }]}
                  type="pie"
                  height={250}
                />
              </CardContent>
            </Card>
            <Card>
              <CardHeader title="Breakdown" subtitle="Requests per model" />
              <CardContent className="space-y-3">
                {(data.modelUsage || []).map((item, index) => {
                  const total = (data.modelUsage || []).reduce(
                    (sum, entry) => sum + entry.value,
                    0
                  );
                  const percent = total ? Math.round((item.value / total) * 100) : 0;
                  return (
                    <div key={item.name}>
                      <div className="mb-1 flex justify-between text-[11px]">
                        <span className="text-fg">{item.name}</span>
                        <span className="font-semibold text-muted">{percent}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-surface-strong">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${percent}%`,
                            background: CHART_COLORS[index % CHART_COLORS.length],
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
