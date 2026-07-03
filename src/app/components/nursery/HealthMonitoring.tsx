import { AlertTriangle, TrendingUp, TrendingDown, Activity, Bug, Leaf, Droplets } from "lucide-react";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from "recharts";

const overallMetrics = [
  { label: "Avg Germination", value: "88%", target: "≥85%", ok: true, trend: "+2.1%", icon: Leaf, color: "#2E8B57", bg: "#E8F5ED" },
  { label: "Avg Survival", value: "87%", target: "≥85%", ok: true, trend: "+0.8%", icon: TrendingUp, color: "#1F6B3A", bg: "#E8F5ED" },
  { label: "Avg Mortality", value: "6.2%", target: "≤10%", ok: true, trend: "-0.5%", icon: TrendingDown, color: "#DC2626", bg: "#FEF2F2" },
  { label: "Disease Alerts", value: "2", target: "0", ok: false, trend: "+2", icon: Bug, color: "#DC2626", bg: "#FEF2F2" },
  { label: "Pest Incidence", value: "Low", target: "Nil", ok: false, trend: "Stable", icon: Bug, color: "#D97706", bg: "#FFFBEB" },
  { label: "Vigour Rating", value: "4.1/5", target: "≥4.0", ok: true, trend: "+0.2", icon: Activity, color: "#7C3AED", bg: "#F5F3FF" },
];

const trendData = [
  { month: "Jan", germination: 82, survival: 88, mortality: 7 },
  { month: "Feb", germination: 84, survival: 86, mortality: 8 },
  { month: "Mar", germination: 86, survival: 87, mortality: 7 },
  { month: "Apr", germination: 87, survival: 88, mortality: 6 },
  { month: "May", germination: 88, survival: 88, mortality: 6 },
  { month: "Jun", germination: 88, survival: 87, mortality: 6 },
];

const nurseryHealth = [
  { name: "Badbahal", survival: 92, mortality: 5, germination: 91 },
  { name: "Jujumura", survival: 88, mortality: 7, germination: 86 },
  { name: "Redhakhol", survival: 90, mortality: 6, germination: 89 },
  { name: "Charmal", survival: 86, mortality: 8, germination: 85 },
  { name: "Naktideul", survival: 48, mortality: 32, germination: 54 },
  { name: "Padampur", survival: 89, mortality: 7, germination: 88 },
];

const alerts = [
  { nursery: "Naktideul Nursery", bed: "All Beds", type: "Critical Survival", desc: "Overall survival rate at 48% — well below 60% threshold. Urgent intervention needed.", severity: "critical", since: "Jun 5, 2026" },
  { nursery: "Charmal Nursery", bed: "BED-006", type: "Disease Outbreak", desc: "Fungal infection (Damping-off) detected in sector B. 3 adjacent beds at risk.", severity: "critical", since: "Jun 8, 2026" },
  { nursery: "Kantabanji Nursery", bed: "BED-003", type: "Excess Mortality", desc: "Mortality rate crossed 15% for Neem bed. Root rot suspected.", severity: "warning", since: "Jun 10, 2026" },
  { nursery: "Jujumura Nursery", bed: "BED-002", type: "Pest Incidence", desc: "Low-level aphid attack observed. Neem spray recommended within 48 hours.", severity: "warning", since: "Jun 11, 2026" },
];

export function HealthMonitoring() {
  return (
    <div className="flex flex-col h-full overflow-y-auto p-6 gap-5">
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: "#1F2937" }}>Health & Survival Monitoring</h2>
        <p style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Division-wide health metrics across all nurseries and beds</p>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-3 gap-4">
        {overallMetrics.map((m) => (
          <div key={m.label} className="rounded-2xl border p-4 flex items-center gap-4" style={{ background: "#fff", borderColor: m.ok ? "rgba(31,107,58,0.1)" : "#FECACA" }}>
            <div className="rounded-xl flex items-center justify-center shrink-0" style={{ width: 44, height: 44, background: m.bg }}>
              <m.icon size={20} style={{ color: m.color }} />
            </div>
            <div className="flex-1">
              <div style={{ fontSize: 24, fontWeight: 700, color: m.ok ? "#1F2937" : "#DC2626" }}>{m.value}</div>
              <div style={{ fontSize: 11, color: "#6B7280" }}>{m.label}</div>
              <div className="flex items-center gap-2 mt-1">
                <span style={{ fontSize: 10, color: "#9CA3AF" }}>Target {m.target}</span>
                <span className="rounded-full px-1.5 py-0.5" style={{ fontSize: 10, background: m.ok ? "#E8F5ED" : "#FEF2F2", color: m.ok ? "#1F6B3A" : "#DC2626" }}>{m.trend}</span>
              </div>
            </div>
            {!m.ok && <AlertTriangle size={16} style={{ color: "#DC2626", flexShrink: 0 }} />}
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Division Health Trend (Jan–Jun 2026)</div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Line key="germination" type="monotone" dataKey="germination" name="Germination %" stroke="#2E8B57" strokeWidth={2} dot={false} />
              <Line key="survival" type="monotone" dataKey="survival" name="Survival %" stroke="#1F6B3A" strokeWidth={2} dot={false} />
              <Line key="mortality" type="monotone" dataKey="mortality" name="Mortality %" stroke="#DC2626" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Nursery-wise Survival Comparison</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={nurseryHealth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
              <Bar key="survival" dataKey="survival" name="Survival %" radius={[4, 4, 0, 0]}>
                {nurseryHealth.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={entry.survival < 60 ? "#DC2626" : entry.survival < 80 ? "#D4A017" : "#1F6B3A"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Active health alerts */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle size={16} style={{ color: "#DC2626" }} />
          <span style={{ fontSize: 15, fontWeight: 600, color: "#1F2937" }}>Active Health Alerts</span>
          <span className="rounded-full px-2 py-0.5" style={{ fontSize: 11, background: "#FEF2F2", color: "#DC2626" }}>{alerts.length}</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {alerts.map((alert, i) => {
            const isCrit = alert.severity === "critical";
            return (
              <div
                key={i}
                className="rounded-2xl border p-5"
                style={{
                  background: isCrit ? "#FEF2F2" : "#FFFBEB",
                  borderColor: isCrit ? "#FECACA" : "#FDE68A",
                  borderLeftWidth: 4,
                  borderLeftColor: isCrit ? "#DC2626" : "#F59E0B",
                }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: isCrit ? "#DC2626" : "#D97706" }}>{alert.type}</div>
                    <div style={{ fontSize: 12, color: "#4B5563", marginTop: 2 }}>{alert.nursery} · {alert.bed}</div>
                  </div>
                  <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, background: isCrit ? "#DC2626" : "#F59E0B", color: "#fff" }}>
                    {isCrit ? "CRITICAL" : "WARNING"}
                  </span>
                </div>
                <p style={{ fontSize: 12, color: "#6B7280", lineHeight: 1.5, marginBottom: 12 }}>{alert.desc}</p>
                <div className="flex items-center justify-between">
                  <span style={{ fontSize: 11, color: "#9CA3AF" }}>Since {alert.since}</span>
                  <div className="flex gap-2">
                    <button className="rounded-lg px-3 py-1.5 border text-sm" style={{ fontSize: 11, color: "#4B5563", borderColor: "rgba(0,0,0,0.12)" }}>View Bed</button>
                    <button className="rounded-lg px-3 py-1.5 text-white text-sm" style={{ fontSize: 11, background: isCrit ? "#DC2626" : "#D97706" }}>Escalate</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
