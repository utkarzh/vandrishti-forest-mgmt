import {
  BarChart, Bar, LineChart, Line, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell
} from "recharts";
import { Flame, Eye, TreePine, Activity, Map, CheckSquare, AlertTriangle } from "lucide-react";

const fireIncidents = [
  { month: "Jan", incidents: 2, area: 12 },
  { month: "Feb", incidents: 4, area: 28 },
  { month: "Mar", incidents: 8, area: 64 },
  { month: "Apr", incidents: 12, area: 95 },
  { month: "May", incidents: 6, area: 42 },
  { month: "Jun", incidents: 3, area: 18 },
];

const fieldActivities = [
  { range: "Redhakhol", plantation: 42, boundary: 18, inspection: 28, maintenance: 14 },
  { range: "Badbahal", plantation: 35, boundary: 15, inspection: 22, maintenance: 18 },
  { range: "Charmal", plantation: 48, boundary: 20, inspection: 30, maintenance: 10 },
  { range: "Naktideul", plantation: 55, boundary: 22, inspection: 35, maintenance: 8 },
  { range: "Jujumura", plantation: 28, boundary: 12, inspection: 18, maintenance: 22 },
];

const wildlifeEvents = [
  { type: "Elephant Movement", count: 8, range: "Redhakhol", status: "Monitoring", risk: "high" },
  { type: "Wildlife Conflict", count: 3, range: "Badbahal", status: "Resolved", risk: "medium" },
  { type: "Poaching Attempt", count: 1, range: "Charmal", status: "Reported", risk: "critical" },
  { type: "Deer Sighting", count: 24, range: "Naktideul", status: "Normal", risk: "low" },
  { type: "Leopard Trail", count: 2, range: "Jujumura", status: "Alert", risk: "high" },
];

const boundaryViolations = [
  { month: "Jan", violations: 3 },
  { month: "Feb", violations: 5 },
  { month: "Mar", violations: 4 },
  { month: "Apr", violations: 8 },
  { month: "May", violations: 6 },
  { month: "Jun", violations: 4 },
];

const opCategories = [
  { name: "Plantation", value: 38, color: "#1F6B3A" },
  { name: "Boundary Check", value: 18, color: "#3B82F6" },
  { name: "Inspection", value: 27, color: "#8B5CF6" },
  { name: "Maintenance", value: 14, color: "#F59E0B" },
  { name: "Emergency", value: 3, color: "#DC2626" },
];

const kpis = [
  { label: "Field Activities", value: "342", sub: "This week", color: "#1F6B3A", bg: "#E8F5ED", icon: Activity },
  { label: "Boundary Checks", value: "87", sub: "Completed", color: "#3B82F6", bg: "#EFF6FF", icon: Map },
  { label: "Fire Incidents", value: "3", sub: "Active", color: "#DC2626", bg: "#FEF2F2", icon: Flame },
  { label: "Wildlife Events", value: "38", sub: "Logged", color: "#8B5CF6", bg: "#F5F3FF", icon: Eye },
  { label: "Inspection Pending", value: "24", sub: "Overdue: 6", color: "#F59E0B", bg: "#FFFBEB", icon: CheckSquare },
  { label: "Plantation Area", value: "1,240 Ha", sub: "This season", color: "#059669", bg: "#ECFDF5", icon: TreePine },
];

export function ForestOperations() {
  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-6">
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>Forest Operations Dashboard</div>
          <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Field activities · Boundary monitoring · Fire incidents · Wildlife tracking</div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-6 gap-3">
          {kpis.map((k, i) => {
            const Icon = k.icon;
            return (
              <div key={i} className="rounded-xl p-4" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div className="rounded-lg p-2 mb-2 w-fit" style={{ background: k.bg }}>
                  <Icon size={14} style={{ color: k.color }} />
                </div>
                <div style={{ fontSize: 18, fontWeight: 800, color: "#111827" }}>{k.value}</div>
                <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 2 }}>{k.label}</div>
                <div style={{ fontSize: 10, color: "#6B7280", marginTop: 1 }}>{k.sub}</div>
              </div>
            );
          })}
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2 rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>Field Activities by Range</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={fieldActivities} margin={{ left: -30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="range" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="plantation" name="Plantation" fill="#1F6B3A" radius={[2, 2, 0, 0]} stackId="a" />
                <Bar dataKey="boundary" name="Boundary" fill="#3B82F6" radius={[2, 2, 0, 0]} stackId="a" />
                <Bar dataKey="inspection" name="Inspection" fill="#8B5CF6" radius={[2, 2, 0, 0]} stackId="a" />
                <Bar dataKey="maintenance" name="Maintenance" fill="#F59E0B" radius={[2, 2, 0, 0]} stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>Activity Mix</div>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={opCategories} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={2} dataKey="value">
                  {opCategories.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v) => [`${v}%`, ""]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1 mt-2">
              {opCategories.map((c) => (
                <div key={c.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: c.color }} />
                    <span style={{ fontSize: 11, color: "#374151" }}>{c.name}</span>
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: "#374151" }}>{c.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Fire + Wildlife */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div className="flex items-center gap-2 mb-4">
              <Flame size={15} style={{ color: "#DC2626" }} />
              <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Fire Incident Trend</span>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={fireIncidents} margin={{ left: -30 }}>
                <defs>
                  <linearGradient id="gFire" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#DC2626" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#DC2626" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Area type="monotone" dataKey="incidents" stroke="#DC2626" fill="url(#gFire)" strokeWidth={2} name="Incidents" />
                <Line type="monotone" dataKey="area" stroke="#F59E0B" strokeWidth={1.5} dot={false} name="Area (Ha)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div className="flex items-center gap-2 mb-4">
              <Eye size={15} style={{ color: "#8B5CF6" }} />
              <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Wildlife Events</span>
            </div>
            <div className="space-y-2">
              {wildlifeEvents.map((w, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: "#FAFAFA" }}>
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{
                    background: w.risk === "critical" ? "#DC2626" : w.risk === "high" ? "#F59E0B" : w.risk === "medium" ? "#3B82F6" : "#10B981"
                  }} />
                  <div className="flex-1">
                    <div style={{ fontSize: 13, fontWeight: 500, color: "#111827" }}>{w.type}</div>
                    <div style={{ fontSize: 11, color: "#9CA3AF" }}>{w.range} · Count: {w.count}</div>
                  </div>
                  <span style={{
                    fontSize: 10, padding: "2px 7px", borderRadius: 20, fontWeight: 500,
                    background: w.status === "Resolved" ? "#ECFDF5" : w.status === "Normal" ? "#F3F4F6" : "#FFFBEB",
                    color: w.status === "Resolved" ? "#059669" : w.status === "Normal" ? "#6B7280" : "#D97706"
                  }}>{w.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
