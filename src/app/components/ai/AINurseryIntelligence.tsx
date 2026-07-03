import { useState } from "react";
import { TreePine, TrendingDown, TrendingUp, Zap, AlertTriangle, ChevronRight } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const nurseryData = [
  { name: "Barpali Nursery", survival: 82, capacity: 120000, available: 98400, species: "Sal, Teak, Bamboo", status: "good", trend: +4 },
  { name: "Salebhata Nursery", survival: 79, capacity: 85000, available: 67150, species: "Sal, Arjuna", status: "good", trend: +2 },
  { name: "Titilagarh Nursery", survival: 74, capacity: 95000, available: 70300, species: "Teak, Bamboo, Neem", status: "warning", trend: -3 },
  { name: "Padampur Nursery", survival: 71, capacity: 60000, available: 42600, species: "Sal, Cashew", status: "warning", trend: -1 },
  { name: "Kantabanji Nursery", survival: 57, capacity: 45000, available: 25650, species: "Sal, Bamboo", status: "critical", trend: -8 },
  { name: "Sonepur Nursery", survival: 48, capacity: 55000, available: 26400, species: "Sal, Teak", status: "critical", trend: -14 },
];

const speciesMortality = [
  { species: "Sal", mortality: 12 },
  { species: "Teak", mortality: 18 },
  { species: "Bamboo", mortality: 8 },
  { species: "Arjuna", mortality: 22 },
  { species: "Neem", mortality: 14 },
  { species: "Cashew", mortality: 29 },
];

const trendData = [
  { month: "Jan", avg: 80 }, { month: "Feb", avg: 78 }, { month: "Mar", avg: 76 },
  { month: "Apr", avg: 74 }, { month: "May", avg: 72 }, { month: "Jun", avg: 69 },
];

const queries = [
  "Which species have highest mortality?",
  "Show low-performing nurseries",
  "How many Sal seedlings are available?",
  "Forecast dispatch readiness",
  "Compare nursery performance by range",
];

const statusCfg: Record<string, { color: string; bg: string; label: string }> = {
  good: { color: "#1F6B3A", bg: "#E8F5ED", label: "Good" },
  warning: { color: "#D97706", bg: "#FFFBEB", label: "Warning" },
  critical: { color: "#DC2626", bg: "#FEF2F2", label: "Critical" },
};

export function AINurseryIntelligence() {
  const [activeQuery, setActiveQuery] = useState(queries[0]);

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left: Query panel */}
      <div className="border-r flex flex-col overflow-hidden" style={{ width: 240, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="px-4 py-4 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="rounded-xl flex items-center justify-center" style={{ width: 32, height: 32, background: "#E8F5ED" }}>
              <TreePine size={16} style={{ color: "#1F6B3A" }} />
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>Nursery Intelligence</div>
          </div>
          <p style={{ fontSize: 11, color: "#6B7280" }}>AI analysis of 42 nurseries across Bolangir Division</p>
        </div>
        <div className="flex-1 p-3 flex flex-col gap-1.5">
          <div style={{ fontSize: 10, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", marginBottom: 4 }}>AI Queries</div>
          {queries.map((q, i) => (
            <button
              key={i}
              onClick={() => setActiveQuery(q)}
              className="flex items-start gap-2 rounded-xl p-2.5 text-left border transition-all"
              style={{ background: activeQuery === q ? "#E8F5ED" : "#FAFAFA", borderColor: activeQuery === q ? "rgba(31,107,58,0.3)" : "rgba(31,107,58,0.08)", fontSize: 11, color: activeQuery === q ? "#1F6B3A" : "#4B5563" }}
            >
              <Zap size={10} style={{ color: activeQuery === q ? "#1F6B3A" : "#9CA3AF", marginTop: 1.5, flexShrink: 0 }} />
              {q}
            </button>
          ))}
        </div>
        <div className="p-3 border-t" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div className="rounded-xl p-3" style={{ background: "#FEF2F2" }}>
            <div className="flex items-center gap-1.5 mb-1">
              <AlertTriangle size={11} style={{ color: "#DC2626" }} />
              <span style={{ fontSize: 10, fontWeight: 700, color: "#DC2626" }}>AI Alert</span>
            </div>
            <div style={{ fontSize: 10, color: "#4B5563", lineHeight: 1.4 }}>2 nurseries critically below 60% survival threshold. Immediate review required.</div>
          </div>
        </div>
      </div>

      {/* Right: Analytics */}
      <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-5" style={{ background: "#F7F9F7" }}>
        {/* AI Response header */}
        <div className="rounded-2xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="rounded-lg px-2.5 py-1 flex items-center gap-1.5" style={{ background: "#E8F5ED" }}>
              <Zap size={10} style={{ color: "#1F6B3A" }} />
              <span style={{ fontSize: 10, fontWeight: 700, color: "#1F6B3A" }}>AI Query: "{activeQuery}"</span>
            </div>
          </div>
          <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.6 }}>
            Based on nursery data from all 42 sites, <strong>Cashew (29%) and Arjuna (22%)</strong> have the highest species mortality rates.
            Sonepur and Kantabanji nurseries are critically below threshold. Division average survival is <strong>69%</strong>, declining 11% over 6 months.
            I recommend an immediate irrigation and pest audit at the 2 critical sites.
          </p>
          <div className="flex flex-wrap gap-2 mt-3">
            {["Schedule Nursery Audit", "Generate Health Report", "Create Irrigation Task", "View in GIS"].map((a) => (
              <button key={a} className="flex items-center gap-1 rounded-lg px-2.5 py-1 border" style={{ fontSize: 10, borderColor: "rgba(31,107,58,0.2)", color: "#1F6B3A", background: "#E8F5ED" }}>
                <ChevronRight size={9} />{a}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5">
          {/* Nursery survival chart */}
          <div className="rounded-xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Survival Rate by Nursery</div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={nurseryData} layout="vertical" barSize={12}>
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 9, fill: "#9CA3AF" }} axisLine={false} tickLine={false} unit="%" />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 9, fill: "#6B7280" }} axisLine={false} tickLine={false} width={90} tickFormatter={(v) => v.replace(" Nursery", "")} />
                <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} formatter={(v: number) => [`${v}%`, "Survival"]} />
                <Bar dataKey="survival" radius={[0, 4, 4, 0]} name="Survival %" fill="#1F6B3A"
                  label={{ position: "right", fontSize: 9, fill: "#6B7280", formatter: (v: number) => `${v}%` }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Species mortality */}
          <div className="rounded-xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Species Mortality Rate (%)</div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={speciesMortality} barSize={20}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(31,107,58,0.06)" />
                <XAxis dataKey="species" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} unit="%" />
                <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} />
                <Bar dataKey="mortality" fill="#DC2626" radius={[4, 4, 0, 0]} name="Mortality %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Division average trend */}
        <div className="rounded-xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
          <div className="flex items-center justify-between mb-3">
            <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>Division Average Survival Trend</div>
            <div className="flex items-center gap-1 rounded-lg px-2 py-1" style={{ background: "#FEF2F2" }}>
              <TrendingDown size={11} style={{ color: "#DC2626" }} />
              <span style={{ fontSize: 10, color: "#DC2626", fontWeight: 600 }}>-11% over 6 months</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={100}>
            <LineChart data={trendData}>
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 90]} tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} unit="%" />
              <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} />
              <Line type="monotone" dataKey="avg" stroke="#DC2626" strokeWidth={2} dot={{ fill: "#DC2626", r: 3 }} name="Avg Survival" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Nursery table */}
        <div className="rounded-xl border overflow-hidden" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
          <table className="w-full">
            <thead>
              <tr style={{ background: "#FAFAFA", borderBottom: "1px solid rgba(31,107,58,0.06)" }}>
                {["Nursery", "Survival", "Available Seedlings", "Species", "Trend", "Status"].map((h) => (
                  <th key={h} className="text-left px-4 py-2.5" style={{ fontSize: 10, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {nurseryData.map((n) => {
                const sc = statusCfg[n.status];
                return (
                  <tr key={n.name} className="hover:bg-green-50 transition-colors" style={{ borderBottom: "1px solid rgba(31,107,58,0.05)" }}>
                    <td className="px-4 py-3" style={{ fontSize: 12, fontWeight: 500, color: "#1F2937" }}>{n.name}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div style={{ width: 50, height: 5, background: "#F0F4F1", borderRadius: 3, overflow: "hidden" }}>
                          <div style={{ height: "100%", width: `${n.survival}%`, background: n.survival >= 75 ? "#1F6B3A" : n.survival >= 60 ? "#D97706" : "#DC2626", borderRadius: 3 }} />
                        </div>
                        <span style={{ fontSize: 11, fontWeight: 700, color: n.survival >= 75 ? "#1F6B3A" : n.survival >= 60 ? "#D97706" : "#DC2626" }}>{n.survival}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3" style={{ fontSize: 12, color: "#4B5563" }}>{n.available.toLocaleString()}</td>
                    <td className="px-4 py-3" style={{ fontSize: 11, color: "#6B7280" }}>{n.species}</td>
                    <td className="px-4 py-3">
                      <span style={{ fontSize: 11, fontWeight: 600, color: n.trend >= 0 ? "#1F6B3A" : "#DC2626" }}>
                        {n.trend >= 0 ? "↑" : "↓"} {Math.abs(n.trend)}%
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, background: sc.bg, color: sc.color }}>{sc.label}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
