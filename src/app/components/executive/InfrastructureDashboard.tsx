import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";
import { Road, Building, Droplets, Shield, Columns, Milestone, Tower } from "lucide-react";

const infraCategories = [
  {
    id: "roads", label: "Roads", icon: "🛣️", total: 312, good: 248, fair: 42, poor: 22,
    km: "1,840 km", pending: 18, color: "#1F6B3A"
  },
  {
    id: "watchtowers", label: "Watch Towers", icon: "🗼", total: 48, good: 38, fair: 7, poor: 3,
    km: "48 units", pending: 5, color: "#3B82F6"
  },
  {
    id: "buildings", label: "Buildings", icon: "🏢", total: 128, good: 110, fair: 14, poor: 4,
    km: "128 units", pending: 3, color: "#8B5CF6"
  },
  {
    id: "waterbodies", label: "Water Bodies", icon: "💧", total: 64, good: 52, fair: 8, poor: 4,
    km: "64 sites", pending: 6, color: "#0284C7"
  },
  {
    id: "checkgates", label: "Check Gates", icon: "🚧", total: 42, good: 38, fair: 3, poor: 1,
    km: "42 units", pending: 2, color: "#059669"
  },
  {
    id: "smc", label: "SMC Structures", icon: "🏗️", total: 186, good: 148, fair: 28, poor: 10,
    km: "186 units", pending: 14, color: "#D97706"
  },
  {
    id: "pillars", label: "Boundary Pillars", icon: "📍", total: 2348, good: 1906, fair: 326, poor: 116,
    km: "2,348 pillars", pending: 42, color: "#DC2626"
  },
];

const rangeInfra = [
  { range: "Redhakhol", roads: 88, watchtowers: 92, buildings: 95, gates: 100, overall: 91 },
  { range: "Badbahal", roads: 72, watchtowers: 78, buildings: 88, gates: 90, overall: 79 },
  { range: "Charmal", roads: 81, watchtowers: 86, buildings: 91, gates: 95, overall: 85 },
  { range: "Naktideul", roads: 92, watchtowers: 94, buildings: 97, gates: 100, overall: 93 },
  { range: "Jujumura", roads: 65, watchtowers: 70, buildings: 82, gates: 88, overall: 73 },
];

const maintenanceItems = [
  { id: "RD-B-12", type: "Road", name: "Badbahal–Jujumura Road, KM 4–8", range: "Badbahal", risk: "critical", days: 12 },
  { id: "WT-204", type: "Watch Tower", name: "Watch Tower WT-204", range: "Badbahal", risk: "critical", days: 45 },
  { id: "BLD-J-02", type: "Building", name: "Jujumura Range Office", range: "Jujumura", risk: "high", days: 28 },
  { id: "WB-R-08", type: "Water Body", name: "Tank T-08, Redhakhol", range: "Redhakhol", risk: "medium", days: 15 },
  { id: "SMC-C-14", type: "SMC Structure", name: "Check Dam CD-14, Charmal", range: "Charmal", risk: "medium", days: 22 },
];

function ConditionBar({ good, fair, poor, total }: { good: number; fair: number; poor: number; total: number }) {
  return (
    <div className="flex rounded-full overflow-hidden" style={{ height: 6, width: "100%" }}>
      <div style={{ width: `${(good / total) * 100}%`, background: "#1F6B3A" }} />
      <div style={{ width: `${(fair / total) * 100}%`, background: "#F59E0B" }} />
      <div style={{ width: `${(poor / total) * 100}%`, background: "#DC2626" }} />
    </div>
  );
}

export function InfrastructureDashboard() {
  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-6">
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>Infrastructure Dashboard</div>
          <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Roads · Watch Towers · Buildings · Water Bodies · Check Gates · SMC · Boundary Pillars</div>
        </div>

        {/* Summary tiles */}
        <div className="grid grid-cols-4 gap-4" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
          {infraCategories.slice(0, 4).map((cat) => (
            <div key={cat.id} className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div className="flex items-center justify-between mb-3">
                <span style={{ fontSize: 20 }}>{cat.icon}</span>
                <span style={{ fontSize: 11, background: "#F3F4F6", color: "#6B7280", padding: "2px 7px", borderRadius: 20 }}>
                  {cat.pending} pending
                </span>
              </div>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#111827" }}>{cat.total}</div>
              <div style={{ fontSize: 13, fontWeight: 500, color: "#374151", marginBottom: 8 }}>{cat.label}</div>
              <ConditionBar good={cat.good} fair={cat.fair} poor={cat.poor} total={cat.total} />
              <div className="flex justify-between mt-2">
                <span style={{ fontSize: 10, color: "#1F6B3A" }}>Good: {cat.good}</span>
                <span style={{ fontSize: 10, color: "#F59E0B" }}>Fair: {cat.fair}</span>
                <span style={{ fontSize: 10, color: "#DC2626" }}>Poor: {cat.poor}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4">
          {infraCategories.slice(4).map((cat) => (
            <div key={cat.id} className="rounded-xl p-4" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div className="flex items-center gap-2 mb-3">
                <span style={{ fontSize: 18 }}>{cat.icon}</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{cat.label}</div>
                  <div style={{ fontSize: 11, color: "#9CA3AF" }}>{cat.km}</div>
                </div>
                <span style={{ marginLeft: "auto", fontSize: 11, background: "#FEF2F2", color: "#DC2626", padding: "2px 7px", borderRadius: 20 }}>
                  {cat.poor} critical
                </span>
              </div>
              <ConditionBar good={cat.good} fair={cat.fair} poor={cat.poor} total={cat.total} />
              <div className="flex justify-between mt-2">
                <span style={{ fontSize: 10, color: "#1F6B3A" }}>Good: {((cat.good / cat.total) * 100).toFixed(0)}%</span>
                <span style={{ fontSize: 10, color: "#DC2626" }}>At risk: {((cat.poor / cat.total) * 100).toFixed(0)}%</span>
              </div>
            </div>
          ))}
        </div>

        {/* Range Comparison + Maintenance List */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>Infrastructure Health by Range</div>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={rangeInfra} margin={{ left: -30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="range" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} domain={[60, 100]} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="roads" name="Roads" fill="#1F6B3A" radius={[3, 3, 0, 0]} />
                <Bar dataKey="watchtowers" name="Watch Towers" fill="#3B82F6" radius={[3, 3, 0, 0]} />
                <Bar dataKey="buildings" name="Buildings" fill="#8B5CF6" radius={[3, 3, 0, 0]} />
                <Bar dataKey="gates" name="Gates" fill="#F59E0B" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 12 }}>Overdue Maintenance Items</div>
            <div className="space-y-3">
              {maintenanceItems.map((item) => (
                <div key={item.id} className="p-3 rounded-lg" style={{ background: item.risk === "critical" ? "#FEF2F2" : "#FFFBEB", border: `1px solid ${item.risk === "critical" ? "#FECACA" : "#FDE68A"}` }}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span style={{ fontSize: 11, fontWeight: 700, color: item.risk === "critical" ? "#DC2626" : "#D97706" }}>{item.id}</span>
                      <span style={{ fontSize: 11, color: "#6B7280" }}>{item.type}</span>
                    </div>
                    <span style={{ fontSize: 10, color: item.risk === "critical" ? "#DC2626" : "#D97706", fontWeight: 600 }}>
                      {item.days} days overdue
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: "#374151", marginTop: 4 }}>{item.name}</div>
                  <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2 }}>{item.range}</div>
                  <button className="mt-2 px-3 py-1 rounded text-white" style={{ background: item.risk === "critical" ? "#DC2626" : "#D97706", fontSize: 11 }}>
                    Schedule Maintenance
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
