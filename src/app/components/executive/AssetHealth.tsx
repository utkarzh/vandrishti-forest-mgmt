import {
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { Package, AlertTriangle, CheckCircle, Clock, TrendingUp, TrendingDown, Wrench } from "lucide-react";

const assetCondition = [
  { name: "Healthy", value: 1840, color: "#1F6B3A" },
  { name: "Fair", value: 840, color: "#D4A017" },
  { name: "Needs Maint.", value: 328, color: "#F59E0B" },
  { name: "Critical", value: 120, color: "#DC2626" },
];

const assetCategories = [
  { category: "Watch Towers", total: 48, healthy: 38, maintenance: 7, critical: 3, score: 82 },
  { category: "Roads", total: 312, healthy: 248, maintenance: 42, critical: 22, score: 76 },
  { category: "Buildings", total: 128, healthy: 110, maintenance: 14, critical: 4, score: 89 },
  { category: "Water Bodies", total: 64, healthy: 52, maintenance: 8, critical: 4, score: 84 },
  { category: "Check Gates", total: 42, healthy: 38, maintenance: 3, critical: 1, score: 92 },
  { category: "SMC Structures", total: 186, healthy: 148, maintenance: 28, critical: 10, score: 80 },
  { category: "Boundary Pillars", total: 2348, healthy: 1906, maintenance: 326, critical: 116, score: 77 },
];

const maintenanceTrend = [
  { month: "Jan", completed: 28, pending: 42, overdue: 8 },
  { month: "Feb", completed: 35, pending: 38, overdue: 6 },
  { month: "Mar", completed: 42, pending: 35, overdue: 5 },
  { month: "Apr", completed: 38, pending: 40, overdue: 9 },
  { month: "May", completed: 48, pending: 32, overdue: 4 },
  { month: "Jun", completed: 44, pending: 36, overdue: 7 },
];

const ageBands = [
  { band: "0–5 yrs", count: 840, color: "#1F6B3A" },
  { band: "5–10 yrs", count: 1120, color: "#3B82F6" },
  { band: "10–20 yrs", count: 780, color: "#F59E0B" },
  { band: "20+ yrs", count: 388, color: "#DC2626" },
];

const criticalAssets = [
  { id: "WT-204", type: "Watch Tower", range: "Badbahal", age: "22 yrs", condition: "Critical", lastInspection: "45 days ago" },
  { id: "RD-B-12", type: "Road", range: "Jujumura", age: "18 yrs", condition: "Critical", lastInspection: "30 days ago" },
  { id: "BLD-R-04", type: "Building", range: "Redhakhol", age: "25 yrs", condition: "Critical", lastInspection: "60 days ago" },
  { id: "SMC-C-08", type: "SMC Structure", range: "Charmal", age: "15 yrs", condition: "Critical", lastInspection: "20 days ago" },
];

const kpis = [
  { label: "Total Assets", value: "3,128", sub: "All categories", color: "#1F6B3A", bg: "#E8F5ED", icon: Package },
  { label: "Healthy", value: "1,840", sub: "58.8% of total", color: "#059669", bg: "#ECFDF5", icon: CheckCircle },
  { label: "Need Maintenance", value: "328", sub: "10.5% of total", color: "#F59E0B", bg: "#FFFBEB", icon: Wrench },
  { label: "Critical", value: "120", sub: "3.8% of total", color: "#DC2626", bg: "#FEF2F2", icon: AlertTriangle },
  { label: "Inspection Backlog", value: "64", sub: "Assets overdue", color: "#8B5CF6", bg: "#F5F3FF", icon: Clock },
  { label: "Avg Asset Score", value: "83/100", sub: "Division avg", color: "#3B82F6", bg: "#EFF6FF", icon: TrendingUp },
];

export function AssetHealth() {
  const totalAssets = assetCondition.reduce((a, b) => a + b.value, 0);

  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-6">
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>Asset Health Dashboard</div>
          <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Infrastructure intelligence · Condition scoring · Maintenance tracking · Risk assessment</div>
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

        {/* Condition Pie + Category Table */}
        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 12 }}>Overall Condition Split</div>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={assetCondition} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                  {assetCondition.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v: number) => [`${v} (${((v / totalAssets) * 100).toFixed(1)}%)`, ""]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1 mt-2">
              {assetCondition.map((c) => (
                <div key={c.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: c.color }} />
                    <span style={{ fontSize: 11, color: "#374151" }}>{c.name}</span>
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: "#374151" }}>{c.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-2 rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 12 }}>Asset Category Health Scores</div>
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: "1px solid #F3F4F6" }}>
                  {["Category", "Total", "Healthy", "Maint.", "Critical", "Score"].map(h => (
                    <th key={h} style={{ fontSize: 11, fontWeight: 600, color: "#9CA3AF", textAlign: "left", padding: "6px 8px" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {assetCategories.map((a) => (
                  <tr key={a.category} style={{ borderBottom: "1px solid #F9FAFB" }}>
                    <td style={{ padding: "10px 8px", fontSize: 13, fontWeight: 500, color: "#111827" }}>{a.category}</td>
                    <td style={{ padding: "10px 8px", fontSize: 12, color: "#6B7280" }}>{a.total}</td>
                    <td style={{ padding: "10px 8px", fontSize: 12, color: "#1F6B3A" }}>{a.healthy}</td>
                    <td style={{ padding: "10px 8px", fontSize: 12, color: "#D97706" }}>{a.maintenance}</td>
                    <td style={{ padding: "10px 8px", fontSize: 12, color: "#DC2626" }}>{a.critical}</td>
                    <td style={{ padding: "10px 8px" }}>
                      <div className="flex items-center gap-2">
                        <div className="rounded-full" style={{ width: 40, height: 5, background: "#F3F4F6" }}>
                          <div style={{ width: `${a.score}%`, height: "100%", borderRadius: 999, background: a.score >= 85 ? "#1F6B3A" : a.score >= 75 ? "#F59E0B" : "#DC2626" }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 600, color: a.score >= 85 ? "#1F6B3A" : a.score >= 75 ? "#D97706" : "#DC2626" }}>{a.score}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Maintenance Trend + Age Analysis */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 12 }}>Maintenance Trends</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={maintenanceTrend} margin={{ left: -30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="completed" name="Completed" fill="#1F6B3A" radius={[3, 3, 0, 0]} />
                <Bar dataKey="pending" name="Pending" fill="#F59E0B" radius={[3, 3, 0, 0]} />
                <Bar dataKey="overdue" name="Overdue" fill="#DC2626" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 12 }}>Asset Age Analysis</div>
            <div className="space-y-3 mt-4">
              {ageBands.map((a) => (
                <div key={a.band}>
                  <div className="flex justify-between mb-1">
                    <span style={{ fontSize: 12, color: "#374151" }}>{a.band}</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>{a.count} assets</span>
                  </div>
                  <div className="rounded-full" style={{ height: 10, background: "#F3F4F6" }}>
                    <div style={{ width: `${(a.count / 3128) * 100}%`, height: "100%", background: a.color, borderRadius: 999 }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 rounded-lg" style={{ background: "#FEF2F2", border: "1px solid #FECACA" }}>
              <div style={{ fontSize: 12, color: "#DC2626", fontWeight: 500 }}>⚠ 388 assets are 20+ years old — priority replacement needed</div>
            </div>

            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", margin: "16px 0 12px" }}>Critical Asset Watch List</div>
            <div className="space-y-2">
              {criticalAssets.map((a) => (
                <div key={a.id} className="flex items-center gap-3 p-2 rounded-lg" style={{ background: "#FEF2F2" }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#DC2626" }}>{a.id}</span>
                  <div className="flex-1">
                    <div style={{ fontSize: 12, color: "#374151" }}>{a.type} · {a.range}</div>
                    <div style={{ fontSize: 10, color: "#9CA3AF" }}>Age: {a.age} · Last insp: {a.lastInspection}</div>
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
