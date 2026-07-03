import { useState } from "react";
import {
  Users, Smartphone, Clock, HardDrive, Activity, CheckCircle,
  AlertTriangle, TrendingUp, TrendingDown, RefreshCw, Database,
  Wifi, Server, Shield, Zap
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

const systemKpis = [
  { label: "Active Users", value: "624", sub: "Total registered", icon: Users, color: "#1F6B3A", bg: "#E8F5ED", trend: "+12", dir: "up" },
  { label: "Online Now", value: "211", sub: "33.8% of users", icon: Activity, color: "#059669", bg: "#ECFDF5", trend: "+8", dir: "up" },
  { label: "Mobile Devices", value: "389", sub: "Field devices", icon: Smartphone, color: "#3B82F6", bg: "#EFF6FF", trend: "+24", dir: "up" },
  { label: "Pending Approvals", value: "18", sub: "Awaiting action", icon: Clock, color: "#F59E0B", bg: "#FFFBEB", trend: "+3", dir: "down" },
  { label: "Storage Used", value: "2.4 TB", sub: "of 5 TB total", icon: HardDrive, color: "#8B5CF6", bg: "#F5F3FF", trend: "48%", dir: "neutral" },
  { label: "API Health", value: "99.8%", sub: "Uptime SLA", icon: Wifi, color: "#10B981", bg: "#ECFDF5", trend: "99.9% SLA", dir: "up" },
  { label: "Sync Success", value: "98.2%", sub: "Mobile sync rate", icon: RefreshCw, color: "#0284C7", bg: "#E0F2FE", trend: "-0.3%", dir: "down" },
  { label: "System Status", value: "All OK", sub: "No incidents", icon: CheckCircle, color: "#10B981", bg: "#ECFDF5", trend: "Healthy", dir: "up" },
];

const services = [
  { name: "Web Application Server", status: "operational", uptime: "99.98%", latency: "42ms", icon: Server },
  { name: "Database Server (PostgreSQL)", status: "operational", uptime: "99.99%", latency: "12ms", icon: Database },
  { name: "GIS Map Services", status: "operational", uptime: "99.87%", latency: "180ms", icon: Activity },
  { name: "Mobile Sync Engine", status: "degraded", uptime: "98.20%", latency: "620ms", icon: Smartphone },
  { name: "AI Inference Server", status: "operational", uptime: "99.40%", latency: "340ms", icon: Zap },
  { name: "Notification Service", status: "operational", uptime: "99.91%", latency: "55ms", icon: Shield },
];

const activityTrend = [
  { time: "00:00", users: 42, api: 120 },
  { time: "04:00", users: 28, api: 88 },
  { time: "08:00", users: 180, api: 420 },
  { time: "10:00", users: 211, api: 680 },
  { time: "12:00", users: 195, api: 590 },
  { time: "14:00", users: 220, api: 710 },
  { time: "16:00", users: 198, api: 640 },
  { time: "18:00", users: 142, api: 380 },
  { time: "20:00", users: 88, api: 220 },
  { time: "22:00", users: 56, api: 150 },
];

const recentEvents = [
  { type: "User Created", detail: "New user RFO Anand added by Admin", time: "5 min ago", severity: "info" },
  { type: "Sync Failed", detail: "Device D-082 sync failure – Jujumura Range", time: "12 min ago", severity: "warning" },
  { type: "Backup Complete", detail: "Daily backup completed – 2.4 GB", time: "1 hr ago", severity: "success" },
  { type: "Login Attempt", detail: "Failed login – 3 attempts from 192.168.1.45", time: "2 hr ago", severity: "error" },
  { type: "API Threshold", detail: "GIS API response time exceeded 500ms", time: "3 hr ago", severity: "warning" },
  { type: "Role Updated", detail: "RBAC permissions updated for Forester role", time: "4 hr ago", severity: "info" },
];

function StatusPill({ status }: { status: string }) {
  const map: Record<string, [string, string]> = {
    operational: ["#ECFDF5", "#059669"],
    degraded: ["#FFFBEB", "#D97706"],
    down: ["#FEF2F2", "#DC2626"],
  };
  const [bg, color] = map[status] || ["#F3F4F6", "#6B7280"];
  return (
    <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 20, background: bg, color, textTransform: "capitalize" }}>
      {status === "operational" ? "● Operational" : status === "degraded" ? "● Degraded" : "● Down"}
    </span>
  );
}

function EventIcon({ severity }: { severity: string }) {
  const map: Record<string, string> = { info: "#3B82F6", warning: "#F59E0B", error: "#DC2626", success: "#10B981" };
  return <div style={{ width: 8, height: 8, borderRadius: "50%", background: map[severity] || "#9CA3AF", flexShrink: 0 }} />;
}

export function AdminDashboard() {
  const [refreshing, setRefreshing] = useState(false);
  function refresh() { setRefreshing(true); setTimeout(() => setRefreshing(false), 1000); }

  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>Admin Command Center</div>
            <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>
              Platform health · User activity · System operations · Last updated: {new Date().toLocaleTimeString()}
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={refresh} className="flex items-center gap-2 px-4 py-2 rounded-lg"
              style={{ background: "#fff", border: "1px solid #E5E7EB", fontSize: 13, color: "#374151" }}>
              <RefreshCw size={13} className={refreshing ? "animate-spin" : ""} />
              Refresh
            </button>
            <button className="px-4 py-2 rounded-lg text-white"
              style={{ background: "linear-gradient(135deg, #1F6B3A, #2E8B57)", fontSize: 13 }}>
              View Incident Log
            </button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-4 gap-4">
          {systemKpis.map((k, i) => {
            const Icon = k.icon;
            return (
              <div key={i} className="rounded-xl p-4" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div className="flex items-center justify-between mb-2">
                  <div className="rounded-lg p-2" style={{ background: k.bg }}>
                    <Icon size={15} style={{ color: k.color }} />
                  </div>
                  <div className="flex items-center gap-1">
                    {k.dir === "up" && <TrendingUp size={11} style={{ color: "#10B981" }} />}
                    {k.dir === "down" && <TrendingDown size={11} style={{ color: "#EF4444" }} />}
                    <span style={{ fontSize: 11, color: k.dir === "up" ? "#10B981" : k.dir === "down" ? "#EF4444" : "#9CA3AF", fontWeight: 500 }}>
                      {k.trend}
                    </span>
                  </div>
                </div>
                <div style={{ fontSize: 20, fontWeight: 800, color: "#111827" }}>{k.value}</div>
                <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2 }}>{k.label}</div>
              </div>
            );
          })}
        </div>

        {/* Activity Chart + Services */}
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2 rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>Platform Activity — Today</div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={activityTrend} margin={{ left: -30 }}>
                <defs>
                  <linearGradient id="gUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1F6B3A" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#1F6B3A" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gAPI" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="time" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Area type="monotone" dataKey="users" stroke="#1F6B3A" fill="url(#gUsers)" strokeWidth={2} name="Active Users" />
                <Area type="monotone" dataKey="api" stroke="#3B82F6" fill="url(#gAPI)" strokeWidth={2} name="API Requests" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 12 }}>Service Health</div>
            <div className="space-y-3">
              {services.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg" style={{ background: "#FAFAFA" }}>
                    <Icon size={14} style={{ color: s.status === "operational" ? "#059669" : "#D97706", flexShrink: 0 }} />
                    <div className="flex-1 min-w-0">
                      <div style={{ fontSize: 12, fontWeight: 500, color: "#374151", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.name}</div>
                      <div style={{ fontSize: 10, color: "#9CA3AF" }}>Latency: {s.latency} · {s.uptime}</div>
                    </div>
                    <StatusPill status={s.status} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recent Events */}
        <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 12 }}>Recent System Events</div>
          <div className="space-y-2">
            {recentEvents.map((e, i) => (
              <div key={i} className="flex items-center gap-4 px-4 py-3 rounded-lg" style={{ background: "#FAFAFA" }}>
                <EventIcon severity={e.severity} />
                <div style={{ fontSize: 12, fontWeight: 600, color: "#374151", minWidth: 140 }}>{e.type}</div>
                <div style={{ fontSize: 12, color: "#6B7280", flex: 1 }}>{e.detail}</div>
                <div style={{ fontSize: 11, color: "#9CA3AF", whiteSpace: "nowrap" }}>{e.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
