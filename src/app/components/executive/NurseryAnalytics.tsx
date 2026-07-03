import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { TrendingUp, TrendingDown, ArrowUpRight } from "lucide-react";

const speciesData = [
  { species: "Sal", production: 420000, survival: 88, mortality: 7, dispatch: 72, color: "#1F6B3A" },
  { species: "Teak", production: 310000, survival: 84, mortality: 9, dispatch: 68, color: "#2E8B57" },
  { species: "Neem", production: 280000, survival: 79, mortality: 14, dispatch: 81, color: "#059669" },
  { species: "Mahua", production: 190000, survival: 91, mortality: 5, dispatch: 65, color: "#0D9488" },
  { species: "Bamboo", production: 340000, survival: 94, mortality: 3, dispatch: 88, color: "#0284C7" },
];

const speciesPie = speciesData.map(s => ({ name: s.species, value: s.production, color: s.color }));

const nurseryList = [
  { id: "N-01", name: "Redhakhol Main", range: "Redhakhol", production: 85000, survival: 91, dispatch: 78, score: 94 },
  { id: "N-02", name: "Badbahal Central", range: "Badbahal", production: 62000, survival: 87, dispatch: 82, score: 89 },
  { id: "N-03", name: "Charmal North", range: "Charmal", production: 74000, survival: 89, dispatch: 75, score: 87 },
  { id: "N-04", name: "Naktideul Forest", range: "Naktideul", production: 58000, survival: 93, dispatch: 70, score: 85 },
  { id: "N-12", name: "Jujumura Block", range: "Jujumura", production: 41000, survival: 62, dispatch: 54, score: 58 },
];

const survivalTrend = [
  { month: "Jan", survival: 84, mortality: 11 },
  { month: "Feb", survival: 86, mortality: 9 },
  { month: "Mar", survival: 85, mortality: 10 },
  { month: "Apr", survival: 88, mortality: 8 },
  { month: "May", survival: 87, mortality: 9 },
  { month: "Jun", survival: 89, mortality: 7 },
];

const dispatchTrend = [
  { month: "Jan", dispatched: 28000, target: 35000 },
  { month: "Feb", dispatched: 32000, target: 35000 },
  { month: "Mar", dispatched: 41000, target: 40000 },
  { month: "Apr", dispatched: 38000, target: 40000 },
  { month: "May", dispatched: 45000, target: 45000 },
  { month: "Jun", dispatched: 43000, target: 45000 },
];

const kpis = [
  { label: "Total Production", value: "2.4M", sub: "seedlings", trend: "+12%", dir: "up", color: "#1F6B3A", bg: "#E8F5ED" },
  { label: "Avg Survival Rate", value: "88%", sub: "division avg", trend: "+3%", dir: "up", color: "#059669", bg: "#ECFDF5" },
  { label: "Avg Mortality Rate", value: "7.6%", sub: "division avg", trend: "-2%", dir: "up", color: "#DC2626", bg: "#FEF2F2" },
  { label: "Total Dispatched", value: "1.7M", sub: "71% of prod.", trend: "+8%", dir: "up", color: "#3B82F6", bg: "#EFF6FF" },
  { label: "Active Nurseries", value: "42", sub: "operational", trend: "+3", dir: "up", color: "#8B5CF6", bg: "#F5F3FF" },
  { label: "Below Target", value: "3", sub: "nurseries", trend: "-1", dir: "up", color: "#F59E0B", bg: "#FFFBEB" },
];

export function NurseryAnalytics() {
  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-6">
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>Nursery Analytics</div>
          <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Production · Survival · Dispatch across 42 nurseries · Division-wide</div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-6 gap-3">
          {kpis.map((k, i) => (
            <div key={i} className="rounded-xl p-4" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 4 }}>{k.label}</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#111827" }}>{k.value}</div>
              <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 2 }}>{k.sub}</div>
              <div className="flex items-center gap-1 mt-1">
                {k.dir === "up" ? <TrendingUp size={10} style={{ color: "#10B981" }} /> : <TrendingDown size={10} style={{ color: "#EF4444" }} />}
                <span style={{ fontSize: 10, color: "#10B981", fontWeight: 500 }}>{k.trend}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Species Cards */}
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 12 }}>Species Analytics</div>
          <div className="grid grid-cols-5 gap-3">
            {speciesData.map((s) => (
              <div key={s.species} className="rounded-xl p-4" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-3 h-3 rounded-full" style={{ background: s.color }} />
                  <span style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>{s.species}</span>
                </div>
                <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 8 }}>{(s.production / 1000).toFixed(0)}K seedlings</div>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span style={{ fontSize: 10, color: "#6B7280" }}>Survival</span>
                      <span style={{ fontSize: 10, fontWeight: 600, color: "#1F6B3A" }}>{s.survival}%</span>
                    </div>
                    <div className="rounded-full" style={{ height: 4, background: "#F3F4F6" }}>
                      <div style={{ width: `${s.survival}%`, height: "100%", background: "#1F6B3A", borderRadius: 999 }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span style={{ fontSize: 10, color: "#6B7280" }}>Dispatch</span>
                      <span style={{ fontSize: 10, fontWeight: 600, color: "#3B82F6" }}>{s.dispatch}%</span>
                    </div>
                    <div className="rounded-full" style={{ height: 4, background: "#F3F4F6" }}>
                      <div style={{ width: `${s.dispatch}%`, height: "100%", background: "#3B82F6", borderRadius: 999 }} />
                    </div>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span style={{ fontSize: 10, color: "#DC2626" }}>Mortality: {s.mortality}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 12 }}>Species Distribution</div>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={speciesPie} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={3} dataKey="value">
                  {speciesPie.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v: number) => [`${(v / 1000).toFixed(0)}K`, "Production"]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 12 }}>Survival & Mortality Trends</div>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={survivalTrend} margin={{ left: -30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Line type="monotone" dataKey="survival" stroke="#1F6B3A" strokeWidth={2} dot={false} name="Survival %" />
                <Line type="monotone" dataKey="mortality" stroke="#DC2626" strokeWidth={2} dot={false} name="Mortality %" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 12 }}>Dispatch vs Target</div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={dispatchTrend} margin={{ left: -30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
                <Tooltip formatter={(v: number) => [`${(v / 1000).toFixed(0)}K`]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Bar dataKey="dispatched" name="Dispatched" fill="#1F6B3A" radius={[3, 3, 0, 0]} />
                <Bar dataKey="target" name="Target" fill="#E5E7EB" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Nursery Performance Table */}
        <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>Nursery Performance Table</div>
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "2px solid #F3F4F6" }}>
                {["Nursery", "Range", "Production", "Survival %", "Dispatch %", "Score", "Status"].map(h => (
                  <th key={h} style={{ fontSize: 11, fontWeight: 600, color: "#9CA3AF", textAlign: "left", padding: "8px 12px" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {nurseryList.map((n) => (
                <tr key={n.id} style={{ borderBottom: "1px solid #F9FAFB" }}>
                  <td style={{ padding: "12px", fontSize: 13, fontWeight: 600, color: "#111827" }}>{n.name}</td>
                  <td style={{ padding: "12px", fontSize: 12, color: "#6B7280" }}>{n.range}</td>
                  <td style={{ padding: "12px", fontSize: 12, color: "#374151" }}>{(n.production / 1000).toFixed(0)}K</td>
                  <td style={{ padding: "12px" }}>
                    <div className="flex items-center gap-2">
                      <div className="rounded-full" style={{ width: 48, height: 5, background: "#F3F4F6" }}>
                        <div style={{ width: `${n.survival}%`, height: "100%", background: n.survival >= 85 ? "#1F6B3A" : n.survival >= 70 ? "#F59E0B" : "#DC2626", borderRadius: 999 }} />
                      </div>
                      <span style={{ fontSize: 12, color: "#374151" }}>{n.survival}%</span>
                    </div>
                  </td>
                  <td style={{ padding: "12px", fontSize: 12, color: "#374151" }}>{n.dispatch}%</td>
                  <td style={{ padding: "12px" }}>
                    <span style={{
                      fontSize: 12, fontWeight: 700,
                      color: n.score >= 85 ? "#1F6B3A" : n.score >= 70 ? "#D97706" : "#DC2626",
                      background: n.score >= 85 ? "#E8F5ED" : n.score >= 70 ? "#FFFBEB" : "#FEF2F2",
                      padding: "2px 8px", borderRadius: 20
                    }}>{n.score}</span>
                  </td>
                  <td style={{ padding: "12px" }}>
                    <span style={{
                      fontSize: 11, padding: "2px 8px", borderRadius: 20, fontWeight: 500,
                      background: n.score >= 85 ? "#E8F5ED" : "#FEF2F2",
                      color: n.score >= 85 ? "#1F6B3A" : "#DC2626"
                    }}>
                      {n.score >= 85 ? "On Track" : "Needs Attention"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
