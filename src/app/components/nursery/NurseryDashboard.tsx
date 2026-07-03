import { TreePine, Layers, Sprout, Leaf, Truck, TrendingUp, TrendingDown, ArrowUpRight, AlertTriangle, Bot, ChevronRight } from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";

const kpis = [
  { label: "Total Nurseries", value: "42", sub: "+3 this quarter", trend: "up", icon: TreePine, color: "#1F6B3A", bg: "#E8F5ED" },
  { label: "Active Beds", value: "1,284", sub: "96 monitoring", trend: "up", icon: Layers, color: "#2E8B57", bg: "#E8F5ED" },
  { label: "Total Seedlings", value: "2.4M", sub: "75% of target", trend: "up", icon: Sprout, color: "#059669", bg: "#ECFDF5" },
  { label: "Species Count", value: "128", sub: "14 new this season", trend: "up", icon: Leaf, color: "#D97706", bg: "#FFFBEB" },
  { label: "Dispatch Ready", value: "7.2L", sub: "Out of 2.4M", trend: "up", icon: Truck, color: "#7C3AED", bg: "#F5F3FF" },
  { label: "Avg Survival Rate", value: "87%", sub: "Target: 85%", trend: "up", icon: TrendingUp, color: "#1F6B3A", bg: "#E8F5ED" },
];

const productionTrend = [
  { month: "Jan", sown: 420000, germinated: 378000, available: 340000 },
  { month: "Feb", sown: 380000, germinated: 345000, available: 310000 },
  { month: "Mar", sown: 560000, germinated: 510000, available: 462000 },
  { month: "Apr", sown: 490000, germinated: 448000, available: 402000 },
  { month: "May", sown: 640000, germinated: 588000, available: 534000 },
  { month: "Jun", sown: 520000, germinated: 479000, available: 434000 },
];

const speciesBreakdown = [
  { name: "Sal", value: 620000, color: "#1F6B3A" },
  { name: "Teak", value: 380000, color: "#2E8B57" },
  { name: "Bamboo", value: 310000, color: "#D4A017" },
  { name: "Eucalyptus", value: 280000, color: "#3B82F6" },
  { name: "Others", value: 810000, color: "#9CA3AF" },
];

const nurseryAlerts = [
  { nursery: "Sonepur Nursery", issue: "Survival rate dropped to 48%", severity: "critical", time: "2h ago" },
  { nursery: "Charmal Nursery", issue: "Bed B-14 reported pest incidence", severity: "warning", time: "4h ago" },
  { nursery: "Naktideul Nursery", issue: "Watering activity overdue by 3 days", severity: "warning", time: "1 day ago" },
  { nursery: "Jujumura Nursery", issue: "Dispatch indent pending approval", severity: "info", time: "2 days ago" },
];

const rangeWise = [
  { range: "Barpali", beds: 284, seedlings: 580000, survival: 92 },
  { range: "Salebhata", beds: 218, seedlings: 420000, survival: 88 },
  { range: "Titilagarh", beds: 312, seedlings: 640000, survival: 86 },
  { range: "Sonepur", beds: 196, seedlings: 380000, survival: 72 },
  { range: "Padampur", beds: 274, seedlings: 380000, survival: 90 },
];

const aiSuggestions = [
  "Show beds with survival below 60%",
  "How many Sal seedlings are available?",
  "Which nursery has highest mortality?",
  "Generate nursery summary report",
];

interface NurseryDashboardProps {
  onNavigate: (section: string, id?: string) => void;
}

export function NurseryDashboard({ onNavigate }: NurseryDashboardProps) {
  return (
    <div className="flex flex-col gap-6 p-6 overflow-y-auto h-full">
      {/* KPIs */}
      <div className="grid grid-cols-3 gap-4" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        {kpis.map((k) => (
          <div
            key={k.label}
            className="rounded-2xl border p-5 cursor-pointer hover:shadow-md transition-shadow"
            style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="rounded-xl flex items-center justify-center" style={{ width: 44, height: 44, background: k.bg }}>
                <k.icon size={20} style={{ color: k.color }} />
              </div>
              <div className="flex items-center gap-1">
                {k.trend === "up" ? <TrendingUp size={13} style={{ color: "#10B981" }} /> : <TrendingDown size={13} style={{ color: "#DC2626" }} />}
                <ArrowUpRight size={13} style={{ color: "#9CA3AF" }} />
              </div>
            </div>
            <div style={{ fontSize: 30, fontWeight: 700, color: "#1F2937", lineHeight: 1 }}>{k.value}</div>
            <div style={{ fontSize: 12, color: "#6B7280", marginTop: 4 }}>{k.label}</div>
            <div className="mt-3 rounded-full px-2 py-0.5 inline-block" style={{ fontSize: 11, background: k.bg, color: k.color }}>
              {k.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Production trend */}
        <div className="col-span-2 rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#1F2937", marginBottom: 4 }}>Seedling Production Trend</div>
          <div style={{ fontSize: 12, color: "#6B7280", marginBottom: 16 }}>Sown → Germinated → Available (Jan–Jun 2026)</div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={productionTrend}>
              <defs>
                <linearGradient id="nd-sownG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4A017" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#D4A017" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="nd-germG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2E8B57" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#2E8B57" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="nd-availG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1F6B3A" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#1F6B3A" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}K`} />
              <Tooltip formatter={(v: number, n: string) => [`${(v / 1000).toFixed(0)}K`, n]} contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #E5E7EB" }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
              <Area key="sown" type="monotone" dataKey="sown" name="Sown" stroke="#D4A017" strokeWidth={1.5} fill="url(#nd-sownG)" />
              <Area key="germinated" type="monotone" dataKey="germinated" name="Germinated" stroke="#2E8B57" strokeWidth={1.5} fill="url(#nd-germG)" />
              <Area key="available" type="monotone" dataKey="available" name="Available" stroke="#1F6B3A" strokeWidth={2} fill="url(#nd-availG)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Species breakdown */}
        <div className="rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#1F2937", marginBottom: 4 }}>Species Distribution</div>
          <div style={{ fontSize: 12, color: "#6B7280", marginBottom: 12 }}>Top 5 species by stock</div>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie data={speciesBreakdown} cx="50%" cy="50%" innerRadius={38} outerRadius={62} dataKey="value" stroke="none">
                {speciesBreakdown.map((_, i) => <Cell key={i} fill={speciesBreakdown[i].color} />)}
              </Pie>
              <Tooltip formatter={(v: number) => [`${(v / 1000).toFixed(0)}K`, "Seedlings"]} contentStyle={{ fontSize: 11, borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-1.5 mt-1">
            {speciesBreakdown.map((s) => (
              <div key={s.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="rounded-full" style={{ width: 8, height: 8, background: s.color }} />
                  <span style={{ fontSize: 11, color: "#6B7280" }}>{s.name}</span>
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, color: "#1F2937" }}>{(s.value / 1000).toFixed(0)}K</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Range-wise table */}
        <div className="col-span-2 rounded-2xl border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#1F2937" }}>Range-wise Overview</span>
            <button onClick={() => onNavigate("directory")} style={{ fontSize: 12, color: "#1F6B3A" }} className="flex items-center gap-0.5">
              View all <ChevronRight size={13} />
            </button>
          </div>
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(31,107,58,0.06)" }}>
                {["Range", "Beds", "Seedlings", "Survival", ""].map((h) => (
                  <th key={h} className="text-left px-5 py-2.5" style={{ fontSize: 10, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", background: "#FAFAFA" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rangeWise.map((r) => (
                <tr key={r.range} className="hover:bg-green-50 transition-colors cursor-pointer" style={{ borderBottom: "1px solid rgba(31,107,58,0.04)" }}>
                  <td className="px-5 py-3" style={{ fontSize: 13, fontWeight: 500, color: "#1F2937" }}>{r.range}</td>
                  <td className="px-5 py-3" style={{ fontSize: 12, color: "#6B7280" }}>{r.beds}</td>
                  <td className="px-5 py-3" style={{ fontSize: 12, color: "#6B7280" }}>{(r.seedlings / 1000).toFixed(0)}K</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <div style={{ width: 60, height: 5, background: "#F0F4F1", borderRadius: 999, overflow: "hidden" }}>
                        <div style={{ width: `${r.survival}%`, height: "100%", background: r.survival >= 80 ? "#1F6B3A" : r.survival >= 70 ? "#D4A017" : "#DC2626", borderRadius: 999 }} />
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 600, color: r.survival >= 80 ? "#1F6B3A" : r.survival >= 70 ? "#D97706" : "#DC2626" }}>{r.survival}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <button onClick={() => onNavigate("directory")} className="text-xs px-2 py-1 rounded-lg border hover:bg-green-100 transition-colors" style={{ color: "#1F6B3A", borderColor: "rgba(31,107,58,0.25)" }}>
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Alerts + AI */}
        <div className="flex flex-col gap-4">
          {/* Alerts */}
          <div className="rounded-2xl border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
              <AlertTriangle size={14} style={{ color: "#DC2626" }} />
              <span style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Active Alerts</span>
              <span className="rounded-full px-1.5 py-0.5 ml-auto" style={{ fontSize: 10, background: "#FEF2F2", color: "#DC2626" }}>{nurseryAlerts.length}</span>
            </div>
            <div className="flex flex-col divide-y" style={{ divideColor: "rgba(31,107,58,0.05)" }}>
              {nurseryAlerts.map((a, i) => {
                const cfg = a.severity === "critical"
                  ? { bg: "#FEF2F2", color: "#DC2626", dot: "#DC2626" }
                  : a.severity === "warning"
                  ? { bg: "#FFFBEB", color: "#D97706", dot: "#F59E0B" }
                  : { bg: "#EFF6FF", color: "#2563EB", dot: "#3B82F6" };
                return (
                  <div key={i} className="px-4 py-3 hover:bg-green-50 transition-colors cursor-pointer">
                    <div className="flex items-start gap-2">
                      <div className="rounded-full mt-1.5 shrink-0" style={{ width: 6, height: 6, background: cfg.dot }} />
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 500, color: "#1F2937" }}>{a.nursery}</div>
                        <div style={{ fontSize: 11, color: "#6B7280", marginTop: 1 }}>{a.issue}</div>
                        <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 2 }}>{a.time}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* AI widget */}
          <div className="rounded-2xl border p-4" style={{ background: "linear-gradient(135deg,#F0F8F3,#E8F5ED)", borderColor: "rgba(31,107,58,0.2)" }}>
            <div className="flex items-center gap-2 mb-3">
              <div className="rounded-xl flex items-center justify-center" style={{ width: 32, height: 32, background: "linear-gradient(135deg,#1F6B3A,#2E8B57)" }}>
                <Bot size={15} color="#fff" />
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#1F2937" }}>VanDrishti AI</div>
                <div style={{ fontSize: 10, color: "#1F6B3A" }}>Nursery insights ready</div>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              {aiSuggestions.map((s, i) => (
                <button
                  key={i}
                  className="text-left rounded-xl px-3 py-2 border hover:bg-white transition-colors"
                  style={{ fontSize: 11, color: "#4B5563", borderColor: "rgba(31,107,58,0.2)", background: "rgba(255,255,255,0.6)" }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
