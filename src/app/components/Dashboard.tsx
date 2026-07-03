import { useState } from "react";
import {
  TreePine, Sprout, Package, CheckSquare, Shield, AlertTriangle,
  TrendingUp, TrendingDown, ArrowUpRight, Clock, User, FileText,
  Activity, ChevronRight, RefreshCw
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { MapWidget } from "./MapWidget";

const kpiData = [
  {
    label: "Total Nurseries",
    value: "42",
    sub: "+3 this quarter",
    icon: TreePine,
    trend: "up",
    color: "#1F6B3A",
    bg: "#E8F5ED",
    detail: "8 divisions",
  },
  {
    label: "Total Seedlings",
    value: "2.4M",
    sub: "Target: 3.2M",
    icon: Sprout,
    trend: "up",
    color: "#2E8B57",
    bg: "#E8F5ED",
    detail: "75% of annual target",
  },
  {
    label: "Forest Assets",
    value: "3,128",
    sub: "128 under maintenance",
    icon: Package,
    trend: "neutral",
    color: "#3B82F6",
    bg: "#EFF6FF",
    detail: "4 categories",
  },
  {
    label: "Active Tasks",
    value: "178",
    sub: "32 overdue",
    icon: CheckSquare,
    trend: "down",
    color: "#8B5CF6",
    bg: "#F5F3FF",
    detail: "Across 6 ranges",
  },
  {
    label: "Patrol Coverage",
    value: "84%",
    sub: "+2.4% from last week",
    icon: Shield,
    trend: "up",
    color: "#1F6B3A",
    bg: "#E8F5ED",
    detail: "12 active guards",
  },
  {
    label: "Open Alerts",
    value: "12",
    sub: "3 critical",
    icon: AlertTriangle,
    trend: "down",
    color: "#DC2626",
    bg: "#FEF2F2",
    detail: "Needs attention",
  },
];

const seedlingTrend = [
  { month: "Jan", produced: 180000, target: 250000 },
  { month: "Feb", produced: 210000, target: 250000 },
  { month: "Mar", produced: 285000, target: 300000 },
  { month: "Apr", produced: 320000, target: 300000 },
  { month: "May", produced: 410000, target: 400000 },
  { month: "Jun", produced: 380000, target: 400000 },
];

const taskCompletion = [
  { week: "W1", completed: 42, pending: 18, overdue: 8 },
  { week: "W2", completed: 55, pending: 14, overdue: 6 },
  { week: "W3", completed: 48, pending: 22, overdue: 10 },
  { week: "W4", completed: 62, pending: 11, overdue: 5 },
];

const assetCondition = [
  { name: "Good", value: 1840, color: "#1F6B3A" },
  { name: "Fair", value: 840, color: "#D4A017" },
  { name: "Maintenance", value: 328, color: "#F59E0B" },
  { name: "Critical", value: 120, color: "#DC2626" },
];

const patrolCoverage = [
  { range: "Barpali", coverage: 92 },
  { range: "Padampur", coverage: 78 },
  { range: "Titilagarh", coverage: 85 },
  { range: "Sonepur", coverage: 68 },
  { range: "Salebhata", coverage: 91 },
];

const activityFeed = [
  {
    type: "patrol",
    icon: Shield,
    color: "#1F6B3A",
    user: "Suresh Kumar (Forest Guard)",
    action: "uploaded patrol route for Barpali South",
    time: "8 min ago",
    badge: "Patrolling",
    badgeColor: "#E8F5ED",
    badgeText: "#1F6B3A",
  },
  {
    type: "inspection",
    icon: TreePine,
    color: "#2E8B57",
    user: "Meena Nayak (ACF)",
    action: "completed nursery inspection at Salebhata — 91% survival rate",
    time: "42 min ago",
    badge: "Nursery",
    badgeColor: "#E8F5ED",
    badgeText: "#2E8B57",
  },
  {
    type: "asset",
    icon: Package,
    color: "#3B82F6",
    user: "Bijay Sahu (Forester)",
    action: "updated road asset RF-2024-RD-112: minor repair completed",
    time: "1h 20min ago",
    badge: "Assets",
    badgeColor: "#EFF6FF",
    badgeText: "#3B82F6",
  },
  {
    type: "ai",
    icon: Activity,
    color: "#8B5CF6",
    user: "VanDrishti AI",
    action: "generated monthly plantation progress report — 14 pages",
    time: "2h 05min ago",
    badge: "AI Report",
    badgeColor: "#F5F3FF",
    badgeText: "#8B5CF6",
  },
  {
    type: "task",
    icon: CheckSquare,
    color: "#D4A017",
    user: "Praveen Patel (Range Officer)",
    action: "marked 'Seedling distribution - Titilagarh Block 3' as completed",
    time: "3h 30min ago",
    badge: "Task",
    badgeColor: "#FFFBEB",
    badgeText: "#D97706",
  },
  {
    type: "file",
    icon: FileText,
    color: "#6B7280",
    user: "DFO Office",
    action: "uploaded quarterly boundary survey report for Redhakhol Division",
    time: "5h ago",
    badge: "Document",
    badgeColor: "#F3F4F6",
    badgeText: "#6B7280",
  },
];

const alerts = [
  {
    title: "Low Seedling Survival — Sonepur Nursery",
    desc: "Survival rate dropped to 48%, below minimum threshold of 60%",
    severity: "critical",
    time: "Today 09:14",
    action: "View Nursery",
  },
  {
    title: "Pending Field Verification — 7 Tasks",
    desc: "Plantation verification tasks in Barpali range pending > 5 days",
    severity: "warning",
    time: "Today 08:30",
    action: "View Tasks",
  },
  {
    title: "Overdue Asset Inspection — RF-CH-089",
    desc: "Checkpost asset inspection overdue by 12 days",
    severity: "warning",
    time: "Yesterday",
    action: "View Asset",
  },
  {
    title: "Asset Maintenance Due — 14 Vehicles",
    desc: "14 field vehicles due for scheduled maintenance this week",
    severity: "info",
    time: "Yesterday",
    action: "View Assets",
  },
  {
    title: "High-Risk Zone Alert — Padampur East",
    desc: "Elevated fire risk index detected. Patrol frequency recommended: 2x daily",
    severity: "critical",
    time: "2 days ago",
    action: "View Zone",
  },
];

const severityConfig = {
  critical: { bg: "#FEF2F2", border: "#FECACA", text: "#DC2626", dot: "#DC2626", label: "Critical" },
  warning: { bg: "#FFFBEB", border: "#FDE68A", text: "#D97706", dot: "#F59E0B", label: "Warning" },
  info: { bg: "#EFF6FF", border: "#BFDBFE", text: "#2563EB", dot: "#3B82F6", label: "Info" },
};

interface DashboardProps {
  role: string;
}

export function Dashboard({ role }: DashboardProps) {
  const [activeChart, setActiveChart] = useState<"seedling" | "task">("seedling");

  return (
    <div className="flex flex-col gap-6 p-6 h-full overflow-y-auto">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "#1F2937", lineHeight: 1.2 }}>
            Executive Dashboard
          </h1>
          <p style={{ fontSize: 13, color: "#6B7280", marginTop: 4 }}>
            Redhakhol Forest Division · Viewing as <span style={{ color: "#1F6B3A", fontWeight: 600 }}>{role}</span>
          </p>
        </div>
        <button
          className="flex items-center gap-2 rounded-xl px-4 py-2 border hover:bg-green-50 transition-colors"
          style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.25)", color: "#1F6B3A" }}
        >
          <RefreshCw size={14} />
          Refresh Data
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-3 gap-4" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        {kpiData.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl border p-5 flex flex-col gap-3 cursor-pointer hover:shadow-md transition-shadow"
            style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}
          >
            <div className="flex items-start justify-between">
              <div
                className="flex items-center justify-center rounded-xl"
                style={{ width: 42, height: 42, background: kpi.bg }}
              >
                <kpi.icon size={20} style={{ color: kpi.color }} />
              </div>
              <div className="flex items-center gap-1">
                {kpi.trend === "up" && <TrendingUp size={14} style={{ color: "#10B981" }} />}
                {kpi.trend === "down" && kpi.label === "Open Alerts" && <TrendingDown size={14} style={{ color: "#10B981" }} />}
                {kpi.trend === "down" && kpi.label !== "Open Alerts" && <TrendingDown size={14} style={{ color: "#DC2626" }} />}
                <ArrowUpRight size={14} style={{ color: "#9CA3AF" }} />
              </div>
            </div>
            <div>
              <div style={{ fontSize: 28, fontWeight: 700, color: "#1F2937", lineHeight: 1 }}>
                {kpi.value}
              </div>
              <div style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>{kpi.label}</div>
            </div>
            <div className="flex items-center justify-between">
              <span
                className="rounded-full px-2 py-0.5"
                style={{ fontSize: 11, background: kpi.bg, color: kpi.color }}
              >
                {kpi.sub}
              </span>
              <span style={{ fontSize: 11, color: "#9CA3AF" }}>{kpi.detail}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main content grid */}
      <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 340px" }}>
        {/* Left: Map + Charts */}
        <div className="flex flex-col gap-4">
          {/* Map */}
          <div style={{ height: 360 }}>
            <MapWidget />
          </div>

          {/* Charts */}
          <div
            className="rounded-2xl border"
            style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}
          >
            <div
              className="flex items-center justify-between px-5 py-4 border-b"
              style={{ borderColor: "rgba(31,107,58,0.08)" }}
            >
              <div className="flex items-center gap-2">
                <TrendingUp size={16} style={{ color: "#1F6B3A" }} />
                <span style={{ fontSize: 14, fontWeight: 600, color: "#1F2937" }}>Analytics</span>
              </div>
              <div className="flex gap-1">
                {(["seedling", "task"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveChart(tab)}
                    className="rounded-lg px-3 py-1.5 transition-all"
                    style={{
                      fontSize: 12,
                      fontWeight: activeChart === tab ? 600 : 400,
                      background: activeChart === tab ? "#E8F5ED" : "transparent",
                      color: activeChart === tab ? "#1F6B3A" : "#6B7280",
                    }}
                  >
                    {tab === "seedling" ? "Seedling Production" : "Task Completion"}
                  </button>
                ))}
              </div>
            </div>
            <div className="p-5">
              {activeChart === "seedling" ? (
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={seedlingTrend}>
                    <defs>
                      <linearGradient id="prodGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1F6B3A" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#1F6B3A" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="targetGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#D4A017" stopOpacity={0.1} />
                        <stop offset="95%" stopColor="#D4A017" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}K`} />
                    <Tooltip
                      formatter={(value: number, name: string) => [`${(value / 1000).toFixed(0)}K`, name === "produced" ? "Produced" : "Target"]}
                      contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E5E7EB" }}
                    />
                    <Area type="monotone" dataKey="target" stroke="#D4A017" strokeWidth={1.5} fill="url(#targetGrad)" strokeDasharray="4 2" name="target" />
                    <Area type="monotone" dataKey="produced" stroke="#1F6B3A" strokeWidth={2} fill="url(#prodGrad)" name="produced" />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={taskCompletion}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                    <XAxis dataKey="week" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E5E7EB" }} />
                    <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="completed" fill="#1F6B3A" radius={[4, 4, 0, 0]} name="Completed" />
                    <Bar dataKey="pending" fill="#D4A017" radius={[4, 4, 0, 0]} name="Pending" />
                    <Bar dataKey="overdue" fill="#DC2626" radius={[4, 4, 0, 0]} name="Overdue" />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Bottom charts row */}
          <div className="grid grid-cols-2 gap-4">
            {/* Asset condition donut */}
            <div
              className="rounded-2xl border p-5"
              style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}
            >
              <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>
                Asset Condition
              </div>
              <div className="flex items-center gap-4">
                <PieChart width={100} height={100}>
                  <Pie data={assetCondition} cx="50%" cy="50%" innerRadius={28} outerRadius={45} dataKey="value" stroke="none">
                    {assetCondition.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v: number) => [v, "Assets"]} contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                </PieChart>
                <div className="flex flex-col gap-1.5">
                  {assetCondition.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <div className="rounded-full" style={{ width: 8, height: 8, background: item.color, flexShrink: 0 }} />
                      <span style={{ fontSize: 11, color: "#6B7280" }}>{item.name}</span>
                      <span style={{ fontSize: 11, fontWeight: 600, color: "#1F2937", marginLeft: "auto" }}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Patrol coverage */}
            <div
              className="rounded-2xl border p-5"
              style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}
            >
              <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>
                Patrol Coverage by Range
              </div>
              <div className="flex flex-col gap-2">
                {patrolCoverage.map((item) => (
                  <div key={item.range} className="flex items-center gap-2">
                    <span style={{ fontSize: 11, color: "#6B7280", width: 70, flexShrink: 0 }}>{item.range}</span>
                    <div className="flex-1 rounded-full overflow-hidden" style={{ height: 6, background: "#F0F4F1" }}>
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${item.coverage}%`,
                          background: item.coverage >= 80 ? "#1F6B3A" : item.coverage >= 70 ? "#D4A017" : "#DC2626",
                          transition: "width 0.6s ease",
                        }}
                      />
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 600, color: "#1F2937", width: 30, textAlign: "right" }}>
                      {item.coverage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right panel: Activity + Alerts */}
        <div className="flex flex-col gap-4">
          {/* Recent Activity */}
          <div
            className="rounded-2xl border flex flex-col"
            style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}
          >
            <div
              className="flex items-center justify-between px-5 py-4 border-b"
              style={{ borderColor: "rgba(31,107,58,0.08)" }}
            >
              <div className="flex items-center gap-2">
                <Activity size={15} style={{ color: "#1F6B3A" }} />
                <span style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Recent Activity</span>
              </div>
              <button style={{ fontSize: 12, color: "#1F6B3A" }} className="flex items-center gap-0.5">
                View all <ChevronRight size={13} />
              </button>
            </div>
            <div className="flex flex-col divide-y" style={{ divideColor: "rgba(31,107,58,0.06)" }}>
              {activityFeed.map((item, i) => (
                <div key={i} className="flex gap-3 px-5 py-3.5 hover:bg-green-50 transition-colors cursor-pointer">
                  <div
                    className="flex items-center justify-center rounded-full shrink-0 mt-0.5"
                    style={{ width: 28, height: 28, background: item.color + "15" }}
                  >
                    <item.icon size={13} style={{ color: item.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div style={{ fontSize: 12, fontWeight: 500, color: "#1F2937", lineHeight: 1.4 }}>
                      {item.action}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span style={{ fontSize: 10, color: "#9CA3AF" }}>
                        <User size={9} style={{ display: "inline", marginRight: 2 }} />
                        {item.user}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className="rounded-full px-1.5 py-0.5"
                        style={{ fontSize: 9, background: item.badgeColor, color: item.badgeText }}
                      >
                        {item.badge}
                      </span>
                      <span style={{ fontSize: 10, color: "#9CA3AF" }}>
                        <Clock size={9} style={{ display: "inline", marginRight: 2 }} />
                        {item.time}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Alerts */}
          <div
            className="rounded-2xl border flex flex-col"
            style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}
          >
            <div
              className="flex items-center justify-between px-5 py-4 border-b"
              style={{ borderColor: "rgba(31,107,58,0.08)" }}
            >
              <div className="flex items-center gap-2">
                <AlertTriangle size={15} style={{ color: "#DC2626" }} />
                <span style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Active Alerts</span>
                <span
                  className="rounded-full px-1.5 py-0.5"
                  style={{ fontSize: 10, background: "#FEF2F2", color: "#DC2626" }}
                >
                  {alerts.length}
                </span>
              </div>
              <button style={{ fontSize: 12, color: "#1F6B3A" }} className="flex items-center gap-0.5">
                All alerts <ChevronRight size={13} />
              </button>
            </div>
            <div className="flex flex-col gap-2 p-4">
              {alerts.map((alert, i) => {
                const cfg = severityConfig[alert.severity as keyof typeof severityConfig];
                return (
                  <div
                    key={i}
                    className="rounded-xl p-3 border cursor-pointer hover:shadow-sm transition-shadow"
                    style={{ background: cfg.bg, borderColor: cfg.border }}
                  >
                    <div className="flex items-start gap-2 mb-1">
                      <div
                        className="rounded-full mt-1 shrink-0"
                        style={{ width: 6, height: 6, background: cfg.dot }}
                      />
                      <span style={{ fontSize: 12, fontWeight: 600, color: "#1F2937", lineHeight: 1.3 }}>
                        {alert.title}
                      </span>
                    </div>
                    <p style={{ fontSize: 11, color: "#6B7280", marginLeft: 14, lineHeight: 1.4 }}>
                      {alert.desc}
                    </p>
                    <div className="flex items-center justify-between mt-2 ml-14">
                      <span style={{ fontSize: 10, color: "#9CA3AF" }}>{alert.time}</span>
                      <button style={{ fontSize: 11, color: cfg.text, fontWeight: 500 }}>
                        {alert.action} →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
