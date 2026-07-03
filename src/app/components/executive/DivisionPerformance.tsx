import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, LineChart, Line, Legend
} from "recharts";
import { TrendingUp, TrendingDown, Award, Medal, Star } from "lucide-react";

const ranges = ["Redhakhol", "Badbahal", "Charmal", "Naktideul", "Jujumura"];

const rangePerformance = [
  { range: "Redhakhol", patrol: 88, nursery: 82, assets: 90, tasks: 78, inspection: 92, overall: 86 },
  { range: "Badbahal", patrol: 72, nursery: 76, assets: 80, tasks: 65, inspection: 85, overall: 75 },
  { range: "Charmal", patrol: 81, nursery: 88, assets: 75, tasks: 82, inspection: 88, overall: 82 },
  { range: "Naktideul", patrol: 91, nursery: 79, assets: 88, tasks: 90, inspection: 94, overall: 89 },
  { range: "Jujumura", patrol: 67, nursery: 70, assets: 72, tasks: 70, inspection: 79, overall: 71 },
];

const officerPerformance = [
  { name: "RFO Sharma", range: "Redhakhol", tasks: 42, inspections: 18, patrol: 92, score: 94, trend: "up" },
  { name: "RFO Kumar", range: "Naktideul", tasks: 38, inspections: 21, patrol: 89, score: 91, trend: "up" },
  { name: "RFO Patel", range: "Charmal", tasks: 35, inspections: 16, patrol: 84, score: 87, trend: "up" },
  { name: "RFO Singh", range: "Badbahal", tasks: 30, inspections: 14, patrol: 74, score: 76, trend: "down" },
  { name: "RFO Mishra", range: "Jujumura", tasks: 28, inspections: 12, patrol: 68, score: 70, trend: "down" },
];

const monthlyTrend = [
  { month: "Jan", Redhakhol: 80, Badbahal: 72, Charmal: 78, Naktideul: 85, Jujumura: 68 },
  { month: "Feb", Redhakhol: 82, Badbahal: 74, Charmal: 79, Naktideul: 87, Jujumura: 70 },
  { month: "Mar", Redhakhol: 84, Badbahal: 73, Charmal: 81, Naktideul: 88, Jujumura: 69 },
  { month: "Apr", Redhakhol: 85, Badbahal: 75, Charmal: 82, Naktideul: 89, Jujumura: 71 },
  { month: "May", Redhakhol: 86, Badbahal: 75, Charmal: 82, Naktideul: 89, Jujumura: 71 },
  { month: "Jun", Redhakhol: 86, Badbahal: 75, Charmal: 82, Naktideul: 89, Jujumura: 71 },
];

const COLORS = ["#1F6B3A", "#3B82F6", "#8B5CF6", "#F59E0B", "#EC4899"];
const RANGE_COLORS: Record<string, string> = {
  Redhakhol: "#1F6B3A", Badbahal: "#3B82F6", Charmal: "#8B5CF6", Naktideul: "#F59E0B", Jujumura: "#EC4899"
};

const scorecardMetrics = [
  { label: "Nursery Productivity", value: "82%", change: "+4%", dir: "up" },
  { label: "Inspection Completion", value: "89%", change: "+2%", dir: "up" },
  { label: "Patrol Effectiveness", value: "84%", change: "+2.4%", dir: "up" },
  { label: "Task Completion Rate", value: "78%", change: "-3%", dir: "down" },
  { label: "Infrastructure Uptime", value: "91%", change: "+1%", dir: "up" },
  { label: "Reporting Timeliness", value: "95%", change: "+5%", dir: "up" },
];

function RankBadge({ rank }: { rank: number }) {
  if (rank === 1) return <Award size={16} style={{ color: "#F59E0B" }} />;
  if (rank === 2) return <Medal size={16} style={{ color: "#9CA3AF" }} />;
  if (rank === 3) return <Star size={16} style={{ color: "#CD7C2F" }} />;
  return <span style={{ fontSize: 13, fontWeight: 700, color: "#6B7280" }}>#{rank}</span>;
}

export function DivisionPerformance() {
  const sorted = [...rangePerformance].sort((a, b) => b.overall - a.overall);

  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-6">
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>Division Performance Dashboard</div>
          <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Strategic performance monitoring across all ranges · Q2 FY2024–25</div>
        </div>

        {/* Scorecard Row */}
        <div className="grid grid-cols-6 gap-3">
          {scorecardMetrics.map((m, i) => (
            <div key={i} className="rounded-xl p-4" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 6 }}>{m.label}</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#111827" }}>{m.value}</div>
              <div className="flex items-center gap-1 mt-1">
                {m.dir === "up" ? <TrendingUp size={11} style={{ color: "#10B981" }} /> : <TrendingDown size={11} style={{ color: "#EF4444" }} />}
                <span style={{ fontSize: 11, color: m.dir === "up" ? "#10B981" : "#EF4444", fontWeight: 500 }}>{m.change}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Range Comparison Bar Chart + Ranking Table */}
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-2 rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>Range-wise Performance Comparison</div>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={rangePerformance} margin={{ left: -30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="range" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip contentStyle={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="patrol" name="Patrol" fill="#1F6B3A" radius={[3, 3, 0, 0]} />
                <Bar dataKey="nursery" name="Nursery" fill="#3B82F6" radius={[3, 3, 0, 0]} />
                <Bar dataKey="tasks" name="Tasks" fill="#8B5CF6" radius={[3, 3, 0, 0]} />
                <Bar dataKey="inspection" name="Inspection" fill="#F59E0B" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>Range Rankings</div>
            <div className="space-y-3">
              {sorted.map((range, i) => (
                <div key={range.range} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: i === 0 ? "#F0FDF4" : "#FAFAFA" }}>
                  <div className="flex items-center justify-center" style={{ width: 28 }}>
                    <RankBadge rank={i + 1} />
                  </div>
                  <div className="flex-1">
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{range.range}</div>
                    <div style={{ fontSize: 11, color: "#9CA3AF" }}>Score: {range.overall}%</div>
                  </div>
                  <div className="rounded-full overflow-hidden" style={{ width: 60, height: 6, background: "#F3F4F6" }}>
                    <div style={{ width: `${range.overall}%`, height: "100%", background: COLORS[i], borderRadius: 999 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Monthly Trend + Officer Performance */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>Performance Trends – All Ranges</div>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={monthlyTrend} margin={{ left: -30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} domain={[60, 100]} />
                <Tooltip contentStyle={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                {ranges.map((r, i) => (
                  <Line key={r} type="monotone" dataKey={r} stroke={COLORS[i]} strokeWidth={2} dot={false} />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>Officer Performance Leaderboard</div>
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: "1px solid #F3F4F6" }}>
                  {["Rank", "Officer", "Range", "Tasks", "Patrol", "Score"].map(h => (
                    <th key={h} style={{ fontSize: 11, fontWeight: 600, color: "#9CA3AF", textAlign: "left", padding: "6px 8px" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {officerPerformance.map((o, i) => (
                  <tr key={o.name} style={{ borderBottom: "1px solid #F9FAFB" }}>
                    <td style={{ padding: "10px 8px" }}><RankBadge rank={i + 1} /></td>
                    <td style={{ padding: "10px 8px", fontSize: 13, fontWeight: 600, color: "#111827" }}>{o.name}</td>
                    <td style={{ padding: "10px 8px", fontSize: 12, color: "#6B7280" }}>{o.range}</td>
                    <td style={{ padding: "10px 8px", fontSize: 12, color: "#374151" }}>{o.tasks}</td>
                    <td style={{ padding: "10px 8px", fontSize: 12, color: "#374151" }}>{o.patrol}%</td>
                    <td style={{ padding: "10px 8px" }}>
                      <span style={{
                        fontSize: 12, fontWeight: 700,
                        color: o.score >= 90 ? "#1F6B3A" : o.score >= 80 ? "#D97706" : "#DC2626",
                        background: o.score >= 90 ? "#E8F5ED" : o.score >= 80 ? "#FFFBEB" : "#FEF2F2",
                        padding: "2px 8px", borderRadius: 20
                      }}>{o.score}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
