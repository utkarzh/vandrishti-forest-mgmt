import { useState } from "react";
import {
  TreePine, Sprout, Package, Shield, CheckSquare, AlertTriangle,
  TrendingUp, TrendingDown, ArrowUpRight, Clock, ChevronRight,
  Brain, Bell, Eye, Zap, Activity, Users, MapPin, Flame,
  CheckCircle, XCircle, AlertCircle, RefreshCw, MoreVertical
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadialBarChart, RadialBar, PolarGrid
} from "recharts";

const kpis = [
  { label: "Forest Area", value: "1,24,000", unit: "Ha", icon: TreePine, trend: "+2.1%", dir: "up", color: "#1F6B3A", bg: "#E8F5ED" },
  { label: "Protected Area", value: "82,000", unit: "Ha", icon: MapPin, trend: "+0.8%", dir: "up", color: "#2E8B57", bg: "#E8F5ED" },
  { label: "Active Nurseries", value: "42", unit: "", icon: Sprout, trend: "+3 QoQ", dir: "up", color: "#059669", bg: "#ECFDF5" },
  { label: "Seedling Inventory", value: "2.4M", unit: "", icon: Sprout, trend: "75% target", dir: "up", color: "#0D9488", bg: "#F0FDFA" },
  { label: "Forest Assets", value: "3,128", unit: "", icon: Package, trend: "128 in maint.", dir: "neutral", color: "#3B82F6", bg: "#EFF6FF" },
  { label: "Patrol Coverage", value: "84%", unit: "", icon: Shield, trend: "+2.4% WoW", dir: "up", color: "#8B5CF6", bg: "#F5F3FF" },
  { label: "Active Tasks", value: "178", unit: "", icon: CheckSquare, trend: "32 overdue", dir: "down", color: "#F59E0B", bg: "#FFFBEB" },
  { label: "Critical Alerts", value: "12", unit: "", icon: AlertTriangle, trend: "3 critical", dir: "down", color: "#DC2626", bg: "#FEF2F2" },
];

const operationalHealth = [
  { name: "Nursery Ops", score: 87, status: "good" },
  { name: "Patrol", score: 84, status: "good" },
  { name: "Asset Mgmt", score: 72, status: "warning" },
  { name: "Compliance", score: 91, status: "good" },
  { name: "Inspections", score: 68, status: "warning" },
  { name: "Reporting", score: 95, status: "good" },
];

const weeklyTrend = [
  { day: "Mon", alerts: 5, tasks: 42, patrol: 88 },
  { day: "Tue", alerts: 8, tasks: 38, patrol: 82 },
  { day: "Wed", alerts: 6, tasks: 45, patrol: 86 },
  { day: "Thu", alerts: 12, tasks: 32, patrol: 79 },
  { day: "Fri", alerts: 9, tasks: 41, patrol: 84 },
  { day: "Sat", alerts: 4, tasks: 28, patrol: 90 },
  { day: "Sun", alerts: 3, tasks: 22, patrol: 91 },
];

const pendingApprovals = [
  { id: "APR-2401", title: "Nursery Budget Revision – Q2", type: "Budget", urgency: "high", officer: "RFO Sharma", since: "2 days" },
  { id: "APR-2402", title: "Watch Tower WT-204 Maintenance", type: "Asset", urgency: "medium", officer: "Beat Guard Ravi", since: "4 days" },
  { id: "APR-2403", title: "Species Dispatch – Redhakhol", type: "Nursery", urgency: "low", officer: "RFO Kumar", since: "1 day" },
  { id: "APR-2404", title: "Patrol Route Modification – Range 3", type: "Patrol", urgency: "high", officer: "Range Officer", since: "3 days" },
];

const criticalAlerts = [
  { id: "ALT-001", title: "Low Survival Rate – Nursery N-12", type: "Nursery", severity: "critical", range: "Redhakhol", time: "2h ago" },
  { id: "ALT-002", title: "Missed Patrol – Beat B-07", type: "Patrol", severity: "critical", range: "Badbahal", time: "4h ago" },
  { id: "ALT-003", title: "Fire Risk Elevated – Sector F4", type: "Fire", severity: "high", range: "Charmal", time: "6h ago" },
  { id: "ALT-004", title: "Wildlife Conflict Reported – Village Borda", type: "Wildlife", severity: "high", range: "Naktideul", time: "8h ago" },
  { id: "ALT-005", title: "Asset WT-204 Overdue Inspection", type: "Asset", severity: "medium", range: "Jujumura", time: "12h ago" },
];

const aiRecommendations = [
  { id: 1, icon: Shield, text: "Patrol coverage below 70% in Range 3 – deploy 2 additional guards", priority: "high", action: "Assign Guards" },
  { id: 2, icon: Sprout, text: "Mortality rate increasing 12% in Nursery N-12 – inspect irrigation", priority: "high", action: "Schedule Inspection" },
  { id: 3, icon: Package, text: "Watch Tower WT-204 overdue for 45-day inspection", priority: "medium", action: "Assign Task" },
  { id: 4, icon: Activity, text: "Road maintenance backlog in Redhakhol Range increasing – 8 roads flagged", priority: "medium", action: "View Roads" },
  { id: 5, icon: Flame, text: "Fire weather index elevated in Charmal – pre-position fire crew", priority: "high", action: "Alert Crew" },
];

const rangeStatus = [
  { name: "Redhakhol", patrol: 88, tasks: 78, compliance: 92, risk: "low" },
  { name: "Badbahal", patrol: 72, tasks: 65, compliance: 85, risk: "medium" },
  { name: "Charmal", patrol: 81, tasks: 82, compliance: 88, risk: "high" },
  { name: "Naktideul", patrol: 91, tasks: 90, compliance: 94, risk: "low" },
  { name: "Jujumura", patrol: 67, tasks: 70, compliance: 79, risk: "medium" },
];

function ScoreBadge({ score }: { score: number }) {
  const color = score >= 85 ? "#1F6B3A" : score >= 70 ? "#D97706" : "#DC2626";
  const bg = score >= 85 ? "#E8F5ED" : score >= 70 ? "#FFFBEB" : "#FEF2F2";
  return (
    <span style={{ background: bg, color, fontSize: 12, fontWeight: 700, padding: "2px 8px", borderRadius: 20 }}>
      {score}%
    </span>
  );
}

function SeverityDot({ severity }: { severity: string }) {
  const map: Record<string, string> = { critical: "#DC2626", high: "#F59E0B", medium: "#3B82F6", low: "#10B981" };
  return <span style={{ width: 8, height: 8, borderRadius: "50%", background: map[severity] || "#9CA3AF", display: "inline-block" }} />;
}

function UrgencyBadge({ urgency }: { urgency: string }) {
  const map: Record<string, [string, string]> = {
    high: ["#FEF2F2", "#DC2626"],
    medium: ["#FFFBEB", "#D97706"],
    low: ["#F0FDF4", "#16A34A"],
  };
  const [bg, color] = map[urgency] || ["#F3F4F6", "#6B7280"];
  return (
    <span style={{ background: bg, color, fontSize: 11, fontWeight: 600, padding: "2px 7px", borderRadius: 20, textTransform: "capitalize" }}>
      {urgency}
    </span>
  );
}

export function CommandCenter() {
  const [refreshing, setRefreshing] = useState(false);

  function handleRefresh() {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1200);
  }

  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>Executive Command Center</div>
            <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>
              Real-time operational intelligence · Division HQ · Last updated: {new Date().toLocaleTimeString()}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleRefresh}
              className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all"
              style={{ background: "#fff", border: "1px solid #E5E7EB", color: "#374151", fontSize: 13 }}
            >
              <RefreshCw size={14} className={refreshing ? "animate-spin" : ""} />
              Refresh
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-white transition-all"
              style={{ background: "linear-gradient(135deg, #1F6B3A, #2E8B57)", fontSize: 13 }}>
              <Eye size={14} />
              Live View
            </button>
          </div>
        </div>

        {/* KPI Strip */}
        <div className="grid grid-cols-4 gap-4" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
          {kpis.map((kpi, i) => {
            const Icon = kpi.icon;
            return (
              <div key={i} className="rounded-xl p-4 flex flex-col gap-2 transition-all hover:shadow-md"
                style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div className="flex items-center justify-between">
                  <div className="rounded-lg p-2" style={{ background: kpi.bg }}>
                    <Icon size={16} style={{ color: kpi.color }} />
                  </div>
                  {kpi.dir === "up" && <TrendingUp size={13} style={{ color: "#10B981" }} />}
                  {kpi.dir === "down" && <TrendingDown size={13} style={{ color: "#DC2626" }} />}
                </div>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#111827", lineHeight: 1.1 }}>
                  {kpi.value}<span style={{ fontSize: 12, fontWeight: 500, color: "#6B7280", marginLeft: 2 }}>{kpi.unit}</span>
                </div>
                <div style={{ fontSize: 12, color: "#6B7280" }}>{kpi.label}</div>
                <div style={{ fontSize: 11, color: kpi.dir === "up" ? "#10B981" : kpi.dir === "down" ? "#EF4444" : "#6B7280", fontWeight: 500 }}>
                  {kpi.trend}
                </div>
              </div>
            );
          })}
        </div>

        {/* Row 2: Weekly Trend + Operational Health */}
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2 rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div className="flex items-center justify-between mb-4">
              <div style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Weekly Operations Trend</div>
              <span style={{ fontSize: 11, color: "#9CA3AF" }}>This Week</span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={weeklyTrend} margin={{ top: 0, right: 0, left: -30, bottom: 0 }}>
                <defs>
                  <linearGradient id="gPatrol" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1F6B3A" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#1F6B3A" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 12 }} />
                <Area type="monotone" dataKey="patrol" stroke="#1F6B3A" fill="url(#gPatrol)" strokeWidth={2} name="Patrol %" />
                <Line type="monotone" dataKey="alerts" stroke="#DC2626" strokeWidth={2} dot={false} name="Alerts" />
                <Line type="monotone" dataKey="tasks" stroke="#3B82F6" strokeWidth={2} dot={false} name="Tasks" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>Operational Health</div>
            <div className="space-y-3">
              {operationalHealth.map((item, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1">
                    <span style={{ fontSize: 12, color: "#374151" }}>{item.name}</span>
                    <ScoreBadge score={item.score} />
                  </div>
                  <div className="rounded-full overflow-hidden" style={{ height: 5, background: "#F3F4F6" }}>
                    <div className="h-full rounded-full transition-all"
                      style={{
                        width: `${item.score}%`,
                        background: item.score >= 85 ? "#1F6B3A" : item.score >= 70 ? "#F59E0B" : "#DC2626"
                      }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Row 3: Critical Alerts + Pending Approvals */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Bell size={15} style={{ color: "#DC2626" }} />
                <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Critical Alerts</span>
                <span style={{ fontSize: 11, background: "#FEF2F2", color: "#DC2626", padding: "1px 7px", borderRadius: 20, fontWeight: 600 }}>12</span>
              </div>
              <button style={{ fontSize: 11, color: "#1F6B3A", fontWeight: 500 }}>View All</button>
            </div>
            <div className="space-y-3">
              {criticalAlerts.map((alert) => (
                <div key={alert.id} className="flex items-start gap-3 p-3 rounded-lg" style={{ background: "#FAFAFA" }}>
                  <SeverityDot severity={alert.severity} />
                  <div className="flex-1 min-w-0">
                    <div style={{ fontSize: 13, fontWeight: 500, color: "#111827" }}>{alert.title}</div>
                    <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2 }}>
                      {alert.range} · {alert.type} · {alert.time}
                    </div>
                  </div>
                  <ChevronRight size={14} style={{ color: "#D1D5DB", flexShrink: 0 }} />
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Clock size={15} style={{ color: "#D97706" }} />
                <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Pending Approvals</span>
                <span style={{ fontSize: 11, background: "#FFFBEB", color: "#D97706", padding: "1px 7px", borderRadius: 20, fontWeight: 600 }}>4</span>
              </div>
            </div>
            <div className="space-y-3">
              {pendingApprovals.map((item) => (
                <div key={item.id} className="p-3 rounded-lg" style={{ background: "#FAFAFA", border: "1px solid #F3F4F6" }}>
                  <div className="flex items-start justify-between">
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500, color: "#111827" }}>{item.title}</div>
                      <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2 }}>
                        {item.id} · {item.officer} · {item.since} ago
                      </div>
                    </div>
                    <UrgencyBadge urgency={item.urgency} />
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button className="px-3 py-1 rounded-md text-white" style={{ background: "#1F6B3A", fontSize: 11, fontWeight: 500 }}>
                      Approve
                    </button>
                    <button className="px-3 py-1 rounded-md" style={{ background: "#F3F4F6", color: "#6B7280", fontSize: 11, fontWeight: 500 }}>
                      Review
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Row 4: AI Recommendations + Range Status */}
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2 rounded-xl p-5" style={{ background: "linear-gradient(135deg, #0F3D20 0%, #1F6B3A 100%)", boxShadow: "0 4px 20px rgba(31,107,58,0.25)" }}>
            <div className="flex items-center gap-2 mb-4">
              <Brain size={16} style={{ color: "#86EFAC" }} />
              <span style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>AI Recommendations</span>
              <span style={{ fontSize: 11, background: "rgba(255,255,255,0.15)", color: "#86EFAC", padding: "1px 8px", borderRadius: 20, fontWeight: 600 }}>
                {aiRecommendations.length} insights
              </span>
            </div>
            <div className="space-y-2">
              {aiRecommendations.map((rec) => {
                const Icon = rec.icon;
                return (
                  <div key={rec.id} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: "rgba(255,255,255,0.08)" }}>
                    <div className="rounded-lg p-1.5" style={{ background: "rgba(255,255,255,0.12)" }}>
                      <Icon size={14} style={{ color: "#86EFAC" }} />
                    </div>
                    <div className="flex-1" style={{ fontSize: 13, color: "#D1FAE5" }}>{rec.text}</div>
                    <div className="flex items-center gap-2">
                      {rec.priority === "high" && <Zap size={12} style={{ color: "#FCD34D" }} />}
                      <button className="px-3 py-1 rounded-md text-white" style={{ background: "rgba(255,255,255,0.2)", fontSize: 11, fontWeight: 500 }}>
                        {rec.action}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>Range Quick Status</div>
            <div className="space-y-3">
              {rangeStatus.map((range) => (
                <div key={range.name} className="p-3 rounded-lg" style={{ background: "#FAFAFA" }}>
                  <div className="flex items-center justify-between mb-2">
                    <span style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{range.name}</span>
                    <span style={{
                      fontSize: 10, fontWeight: 600, padding: "2px 7px", borderRadius: 20,
                      background: range.risk === "low" ? "#E8F5ED" : range.risk === "medium" ? "#FFFBEB" : "#FEF2F2",
                      color: range.risk === "low" ? "#1F6B3A" : range.risk === "medium" ? "#D97706" : "#DC2626",
                      textTransform: "uppercase"
                    }}>
                      {range.risk} risk
                    </span>
                  </div>
                  <div className="flex gap-3" style={{ fontSize: 11, color: "#6B7280" }}>
                    <span>Patrol: <strong style={{ color: "#1F6B3A" }}>{range.patrol}%</strong></span>
                    <span>Tasks: <strong style={{ color: "#3B82F6" }}>{range.tasks}%</strong></span>
                    <span>Comp: <strong style={{ color: "#8B5CF6" }}>{range.compliance}%</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
