import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line,
} from "recharts";
import { Trophy, TrendingUp, Clock, Shield, Star, Download } from "lucide-react";

const performers = [
  { rank: 1, name: "Bijay Sahu", role: "Forester", range: "Titilagarh", completion: 90, patrol: 95, inspection: 88, verification: 92, response: "1.5d", score: 91, trend: "+5%" },
  { rank: 2, name: "Anita Panda", role: "Forest Guard", range: "Padampur", completion: 84, patrol: 88, inspection: 80, verification: 85, response: "2.1d", score: 84, trend: "+3%" },
  { rank: 3, name: "Suresh Kumar", role: "Forest Guard", range: "Barpali", completion: 75, patrol: 80, inspection: 72, verification: 78, response: "1.8d", score: 76, trend: "+2%" },
  { rank: 4, name: "Kavitha Rao", role: "Range Officer", range: "Bolangir", completion: 75, patrol: 70, inspection: 80, verification: 76, response: "2.2d", score: 75, trend: "0%" },
  { rank: 5, name: "Meena Nayak", role: "ACF", range: "HQ", completion: 73, patrol: 65, inspection: 78, verification: 80, response: "2.4d", score: 74, trend: "+1%" },
  { rank: 6, name: "Praveen Patel", role: "Range Officer", range: "Sonepur", completion: 73, patrol: 75, inspection: 68, verification: 70, response: "3.0d", score: 71, trend: "-2%" },
  { rank: 7, name: "Dinesh Nayak", role: "Forest Guard", range: "Barpali", completion: 67, patrol: 72, inspection: 60, verification: 65, response: "2.6d", score: 66, trend: "+4%" },
  { rank: 8, name: "Rekha Singh", role: "Forester", range: "Sonepur", completion: 58, patrol: 60, inspection: 55, verification: 50, response: "4.2d", score: 56, trend: "-3%" },
];

const monthlyTrend = [
  { month: "Jan", Bijay: 82, Anita: 78, Suresh: 68 },
  { month: "Feb", Bijay: 85, Anita: 80, Suresh: 72 },
  { month: "Mar", Bijay: 86, Anita: 81, Suresh: 70 },
  { month: "Apr", Bijay: 88, Anita: 82, Suresh: 73 },
  { month: "May", Bijay: 89, Anita: 83, Suresh: 74 },
  { month: "Jun", Bijay: 91, Anita: 84, Suresh: 76 },
];

const metrics = [
  { label: "Task Completion %", key: "completion" as const, color: "#1F6B3A" },
  { label: "Patrol Compliance", key: "patrol" as const, color: "#2563EB" },
  { label: "Inspection Quality", key: "inspection" as const, color: "#7C3AED" },
  { label: "Verification Rate", key: "verification" as const, color: "#D97706" },
];

export function PerformanceMonitoring() {
  const top3 = performers.slice(0, 3);

  return (
    <div className="flex flex-col gap-5 p-6 overflow-y-auto h-full">
      <div className="flex items-center justify-between">
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#1F2937" }}>Performance Monitoring</div>
          <div style={{ fontSize: 12, color: "#9CA3AF" }}>Officer productivity & performance analytics — June 2026</div>
        </div>
        <button className="flex items-center gap-2 rounded-xl px-4 py-2 border" style={{ fontSize: 12, color: "#1F6B3A", borderColor: "rgba(31,107,58,0.2)", background: "#E8F5ED" }}>
          <Download size={13} /> Export Report
        </button>
      </div>

      {/* Top performers podium */}
      <div className="rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 16 }}>🏆 Top Performers — June 2026</div>
        <div className="flex items-end justify-center gap-4">
          {/* 2nd */}
          <div className="flex flex-col items-center gap-2">
            <div className="rounded-full flex items-center justify-center border-4" style={{ width: 52, height: 52, background: "#E5E7EB", borderColor: "#9CA3AF" }}>
              <span style={{ fontSize: 18 }}>🥈</span>
            </div>
            <div style={{ height: 60, width: 80, background: "#E5E7EB", borderRadius: "8px 8px 0 0", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 20, fontWeight: 800, color: "#9CA3AF" }}>2</span>
            </div>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#4B5563", textAlign: "center" }}>{top3[1].name}</div>
            <div style={{ fontSize: 10, color: "#9CA3AF" }}>{top3[1].score}%</div>
          </div>

          {/* 1st */}
          <div className="flex flex-col items-center gap-2">
            <div className="rounded-full flex items-center justify-center border-4" style={{ width: 64, height: 64, background: "#FFFBEB", borderColor: "#D97706" }}>
              <span style={{ fontSize: 24 }}>🥇</span>
            </div>
            <div style={{ height: 90, width: 90, background: "linear-gradient(135deg, #1F6B3A, #2E8B57)", borderRadius: "8px 8px 0 0", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 28, fontWeight: 800, color: "#fff" }}>1</span>
            </div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#1F6B3A", textAlign: "center" }}>{top3[0].name}</div>
            <div style={{ fontSize: 11, color: "#9CA3AF" }}>{top3[0].score}%</div>
          </div>

          {/* 3rd */}
          <div className="flex flex-col items-center gap-2">
            <div className="rounded-full flex items-center justify-center border-4" style={{ width: 48, height: 48, background: "#FEF2F2", borderColor: "#D97706" }}>
              <span style={{ fontSize: 16 }}>🥉</span>
            </div>
            <div style={{ height: 44, width: 80, background: "#F59E0B", borderRadius: "8px 8px 0 0", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 18, fontWeight: 800, color: "#fff" }}>3</span>
            </div>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#4B5563", textAlign: "center" }}>{top3[2].name}</div>
            <div style={{ fontSize: 10, color: "#9CA3AF" }}>{top3[2].score}%</div>
          </div>
        </div>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-2 gap-5">
        {/* Monthly trend */}
        <div className="rounded-xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 4 }}>Performance Trend</div>
          <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 12 }}>Top 3 officers — 6 month view</div>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(31,107,58,0.06)" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 100]} tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
              <Line type="monotone" dataKey="Bijay" stroke="#1F6B3A" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="Anita" stroke="#2563EB" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="Suresh" stroke="#D97706" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-4 mt-1">
            {[{ color: "#1F6B3A", label: "Bijay Sahu" }, { color: "#2563EB", label: "Anita Panda" }, { color: "#D97706", label: "Suresh Kumar" }].map((l) => (
              <div key={l.label} className="flex items-center gap-1.5">
                <div style={{ width: 10, height: 2, background: l.color, borderRadius: 1 }} />
                <span style={{ fontSize: 10, color: "#6B7280" }}>{l.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Metric breakdown */}
        <div className="rounded-xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Metric Breakdown — All Officers</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={performers.slice(0, 6)} barSize={8}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(31,107,58,0.06)" />
              <XAxis dataKey="name" tick={{ fontSize: 9, fill: "#9CA3AF" }} tickFormatter={(v) => v.split(" ")[0]} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 9, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} />
              {metrics.map((m) => (
                <Bar key={m.key} dataKey={m.key} fill={m.color} radius={[2, 2, 0, 0]} name={m.label} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Full ranking table */}
      <div className="rounded-xl border overflow-hidden" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
        <div className="px-5 py-3 border-b flex items-center justify-between" style={{ borderColor: "rgba(31,107,58,0.06)", background: "#FAFAFA" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Full Officer Rankings</div>
          <div className="flex items-center gap-1 rounded-lg px-2 py-1" style={{ background: "#E8F5ED" }}>
            <Star size={11} style={{ color: "#1F6B3A" }} />
            <span style={{ fontSize: 11, color: "#1F6B3A" }}>Composite Score</span>
          </div>
        </div>
        <table className="w-full">
          <thead>
            <tr style={{ background: "#FAFAFA", borderBottom: "1px solid rgba(31,107,58,0.06)" }}>
              {["Rank", "Officer", "Role / Range", "Completion %", "Patrol", "Inspection", "Verification", "Avg Response", "Score", "Trend"].map((h) => (
                <th key={h} className="text-left px-4 py-2.5" style={{ fontSize: 10, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.04em" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {performers.map((p) => (
              <tr key={p.name} className="hover:bg-green-50 transition-colors" style={{ borderBottom: "1px solid rgba(31,107,58,0.05)" }}>
                <td className="px-4 py-3">
                  <div
                    className="rounded-full flex items-center justify-center"
                    style={{
                      width: 24, height: 24,
                      background: p.rank === 1 ? "#D97706" : p.rank === 2 ? "#9CA3AF" : p.rank === 3 ? "#CD7F32" : "#F3F4F6",
                      fontSize: 11, fontWeight: 700,
                      color: p.rank <= 3 ? "#fff" : "#6B7280",
                    }}
                  >
                    {p.rank}
                  </div>
                </td>
                <td className="px-4 py-3" style={{ fontSize: 12, fontWeight: 500, color: "#1F2937" }}>{p.name}</td>
                <td className="px-4 py-3">
                  <div style={{ fontSize: 11, color: "#4B5563" }}>{p.role}</div>
                  <div style={{ fontSize: 10, color: "#9CA3AF" }}>{p.range}</div>
                </td>
                {[p.completion, p.patrol, p.inspection, p.verification].map((v, i) => (
                  <td key={i} className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div style={{ width: 40, height: 4, background: "#F0F4F1", borderRadius: 2, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${v}%`, background: v >= 80 ? "#1F6B3A" : v >= 65 ? "#D97706" : "#DC2626", borderRadius: 2 }} />
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 600, color: v >= 80 ? "#1F6B3A" : v >= 65 ? "#D97706" : "#DC2626" }}>{v}%</span>
                    </div>
                  </td>
                ))}
                <td className="px-4 py-3" style={{ fontSize: 12, color: "#4B5563" }}>{p.response}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1 rounded-full px-2 py-0.5 w-fit" style={{ background: p.score >= 80 ? "#E8F5ED" : p.score >= 65 ? "#FFFBEB" : "#FEF2F2" }}>
                    <Shield size={10} style={{ color: p.score >= 80 ? "#1F6B3A" : p.score >= 65 ? "#D97706" : "#DC2626" }} />
                    <span style={{ fontSize: 11, fontWeight: 700, color: p.score >= 80 ? "#1F6B3A" : p.score >= 65 ? "#D97706" : "#DC2626" }}>{p.score}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span style={{ fontSize: 11, color: p.trend.startsWith("+") ? "#1F6B3A" : p.trend === "0%" ? "#6B7280" : "#DC2626" }}>
                    {p.trend}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
