import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  FileStack,
  MessageSquare,
  RefreshCw,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import PageHeader from "../../components/common/PageHeader";
import Card, { CardHeader, CardContent } from "../../components/common/Card";
import Button from "../../components/common/Button";
import Skeleton from "../../components/common/Skeleton";
import ErrorState from "../../components/common/ErrorState";
import StatsCard from "../../components/admin/StatsCard";
import UsageChart from "../../components/admin/UsageChart";
import { adminService } from "../../services/adminService";
import { CHART_COLORS } from "../../utils/constants";
import { formatRelative } from "../../utils/helpers";

const quickLinks = [
  { to: "/admin/users", label: "Manage users", icon: Users, hint: "Roles and access" },
  { to: "/admin/models", label: "AI models", icon: Sparkles, hint: "Provider availability" },
  { to: "/admin/documents", label: "Documents", icon: FileStack, hint: "Uploaded knowledge" },
  { to: "/admin/analytics", label: "Analytics", icon: Activity, hint: "Usage insights" },
];

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      setData(await adminService.getDashboard());
    } catch {
      setError("Could not load dashboard statistics.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <PageHeader
        eyebrow="Overview"
        title="Dashboard"
        description="A live snapshot of your workspace and AI usage."
        actions={
          <Button variant="outline" size="sm" icon={RefreshCw} onClick={load} loading={loading}>
            Refresh
          </Button>
        }
      />

      {error ? (
        <ErrorState message={error} onRetry={load} />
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
            <StatsCard label="Total users" value={data.totalUsers} icon={Users} change={12} />
            <StatsCard label="Conversations" value={data.totalConversations} icon={MessageSquare} change={8} tone="success" />
            <StatsCard label="Messages sent" value={data.totalMessages} icon={Zap} change={16} tone="warning" />
            <StatsCard label="AI requests" value={data.aiRequests} icon={Sparkles} change={5} />
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader
                title="Model usage"
                subtitle="Requests split by provider model"
              />
              <CardContent>
                <UsageChart
                  data={data.modelUsage || []}
                  xKey="name"
                  series={[{ key: "value", label: "Requests" }]}
                  type="pie"
                  height={230}
                />
                <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1.5">
                  {(data.modelUsage || []).map((item, index) => (
                    <div key={item.name} className="flex items-center gap-1.5 text-[10px] text-muted">
                      <span
                        className="dot"
                        style={{ background: CHART_COLORS[index % CHART_COLORS.length] }}
                      />
                      {item.name}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader
                title="Weekly activity"
                subtitle="Messages and active users"
              />
              <CardContent>
                <UsageChart
                  data={data.recentActivity || []}
                  xKey="date"
                  series={[
                    { key: "messages", label: "Messages", color: CHART_COLORS[0] },
                    { key: "users", label: "Users", color: CHART_COLORS[2] },
                  ]}
                  type="area"
                  height={230}
                />
              </CardContent>
            </Card>
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader title="Activity highlights" subtitle="Latest workspace numbers" />
              <CardContent className="grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Active today", value: data.activeUsersToday, icon: Activity, tone: "text-success" },
                  { label: "Documents processed", value: data.documentsProcessed, icon: FileStack, tone: "text-accent" },
                  { label: "Requests served", value: data.aiRequests, icon: Zap, tone: "text-warning" },
                ].map(({ label, value, icon: Icon, tone }) => (
                  <div key={label} className="rounded-xl border border-line bg-bg-elevated p-3.5">
                    <Icon className={`size-4 ${tone}`} />
                    <p className="mt-2 text-lg font-bold text-fg">{Number(value).toLocaleString()}</p>
                    <p className="text-[10px] text-muted">{label}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader title="Quick actions" subtitle="Jump to a management area" />
              <CardContent className="space-y-1">
                {quickLinks.map(({ to, label, icon: Icon, hint }) => (
                  <Link
                    key={to}
                    to={to}
                    className="flex items-center gap-3 rounded-xl px-2.5 py-2 transition hover:bg-surface-hover"
                  >
                    <Icon className="size-4 text-accent" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-medium text-fg">{label}</span>
                      <span className="block text-[10px] text-faint">{hint}</span>
                    </span>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </div>

          <p className="mt-5 text-center text-[10px] text-faint">
            {data.demo
              ? `Demo data · refreshed ${formatRelative(new Date())}`
              : `Live data · refreshed ${formatRelative(new Date())}`}
          </p>
        </>
      )}
    </div>
  );
}
