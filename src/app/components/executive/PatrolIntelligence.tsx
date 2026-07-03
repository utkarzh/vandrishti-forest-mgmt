import { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { Shield, Moon, AlertTriangle, MapPin, Clock, TrendingUp, TrendingDown } from "lucide-react";

const coverageData = [
  { range: "Redhakhol", dayPatrol: 92, nightPatrol: 78, distance: 142, hours: 28, compliance: 94 },
  { range: "Badbahal", dayPatrol: 75, nightPatrol: 62, distance: 118, hours: 22, compliance: 79 },
  { range: "Charmal", dayPatrol: 84, nightPatrol: 71, distance: 133, hours: 26, compliance: 87 },
  { range: "Naktideul", dayPatrol: 93, nightPatrol: 82, distance: 156, hours: 31, compliance: 95 },
  { range: "Jujumura", dayPatrol: 68, nightPatrol: 55, distance: 102, hours: 19, compliance: 72 },
];

const weeklyPatrol = [
  { day: "Mon", covered: 88, target: 95, night: 72 },
  { day: "Tue", covered: 82, target: 95, night: 68 },
  { day: "Wed", covered: 90, target: 95, night: 75 },
  { day: "Thu", covered: 78, target: 95, night: 64 },
  { day: "Fri", covered: 85, target: 95, night: 70 },
  { day: "Sat", covered: 92, target: 95, night: 80 },
  { day: "Sun", covered: 94, target: 95, night: 83 },
];

const missedPatrols = [
  { id: "MP-001", beat: "Beat B-07", range: "Badbahal", officer: "Guard Ramesh", date: "Today 06:00", reason: "Vehicle Breakdown" },
  { id: "MP-002", beat: "Beat C-12", range: "Charmal", officer: "Guard Suresh", date: "Yesterday 22:00", reason: "Medical Leave" },
  { id: "MP-003", beat: "Beat J-04", range: "Jujumura", officer: "Guard Mukesh", date: "Today 04:00", reason: "No Report" },
];

const coverageGaps = [
  { area: "Sector F-4 (Charmal)", size: "240 Ha", lastPatrol: "3 days ago", risk: "high" },
  { area: "Sector B-9 (Badbahal)", size: "180 Ha", lastPatrol: "2 days ago", risk: "medium" },
  { area: "Sector J-2 (Jujumura)", size: "310 Ha", lastPatrol: "4 days ago", risk: "high" },
  { area: "Sector N-6 (Naktideul)", size: "120 Ha", lastPatrol: "1 day ago", risk: "low" },
];

const kpis = [
  { label: "Division Coverage", value: "84%", trend: "+2.4%", dir: "up", color: "#1F6B3A", bg: "#E8F5ED", icon: Shield },
  { label: "Total Distance", value: "651 km", trend: "This week", dir: "up", color: "#3B82F6", bg: "#EFF6FF", icon: MapPin },
  { label: "Patrol Hours", value: "126 hrs", trend: "7 days", dir: "up", color: "#8B5CF6", bg: "#F5F3FF", icon: Clock },
  { label: "Night Coverage", value: "69%", trend: "-3%", dir: "down", color: "#F59E0B", bg: "#FFFBEB", icon: Moon },
  { label: "Missed Patrols", value: "3", trend: "Today", dir: "down", color: "#DC2626", bg: "#FEF2F2", icon: AlertTriangle },
  { label: "Coverage Gaps", value: "4", trend: "Active", dir: "down", color: "#EF4444", bg: "#FEF2F2", icon: MapPin },
];

function HeatCell({ value }: { value: number }) {
  const alpha = value / 100;
  return (
    <div className="rounded flex items-center justify-center" style={{
      background: `rgba(31,107,58,${alpha * 0.8 + 0.1})`,
      width: 36, height: 28, fontSize: 10, fontWeight: 600,
      color: value > 60 ? "#fff" : "#1F6B3A"
    }}>
      {value}%
    </div>
  );
}

export function PatrolIntelligence() {
  const [selectedRange, setSelectedRange] = useState("All");

  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>Patrol Intelligence Dashboard</div>
            <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Coverage analytics · Distance tracking · Night patrol · Compliance monitoring</div>
          </div>
          <div className="flex gap-2">
            {["All", ...coverageData.map(r => r.range)].map(r => (
              <button key={r} onClick={() => setSelectedRange(r)}
                className="px-3 py-1.5 rounded-lg text-sm transition-all"
                style={{
                  background: selectedRange === r ? "#1F6B3A" : "#fff",
                  color: selectedRange === r ? "#fff" : "#374151",
                  border: "1px solid " + (selectedRange === r ? "#1F6B3A" : "#E5E7EB"),
                  fontSize: 12
                }}>
                {r === "All" ? "All Ranges" : r}
              </button>
            ))}
          </div>
        </div>

        {/* KPI Strip */}
        <div className="grid grid-cols-6 gap-3">
          {kpis.map((k, i) => {
            const Icon = k.icon;
            return (
              <div key={i} className="rounded-xl p-4" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div className="flex items-center justify-between mb-2">
                  <div className="rounded-lg p-1.5" style={{ background: k.bg }}>
                    <Icon size={13} style={{ color: k.color }} />
                  </div>
                  {k.dir === "up" ? <TrendingUp size={11} style={{ color: "#10B981" }} /> : <TrendingDown size={11} style={{ color: "#EF4444" }} />}
                </div>
                <div style={{ fontSize: 18, fontWeight: 800, color: "#111827" }}>{k.value}</div>
                <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 2 }}>{k.label}</div>
              </div>
            );
          })}
        </div>

        {/* Coverage Heatmap + Weekly Chart */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>Coverage Heatmap — Range × Beat</div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th style={{ fontSize: 11, color: "#9CA3AF", fontWeight: 500, textAlign: "left", padding: "4px 8px" }}>Range</th>
                    {["Day", "Night", "Dist", "Hrs", "Comp"].map(h => (
                      <th key={h} style={{ fontSize: 11, color: "#9CA3AF", fontWeight: 500, padding: "4px 6px" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {coverageData.map((row) => (
                    <tr key={row.range}>
                      <td style={{ fontSize: 12, fontWeight: 600, color: "#374151", padding: "6px 8px" }}>{row.range}</td>
                      <td style={{ padding: "4px 6px" }}><HeatCell value={row.dayPatrol} /></td>
                      <td style={{ padding: "4px 6px" }}><HeatCell value={row.nightPatrol} /></td>
                      <td style={{ fontSize: 12, color: "#374151", padding: "4px 8px", textAlign: "center" }}>{row.distance}</td>
                      <td style={{ fontSize: 12, color: "#374151", padding: "4px 8px", textAlign: "center" }}>{row.hours}</td>
                      <td style={{ padding: "4px 6px" }}><HeatCell value={row.compliance} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center gap-3 mt-4">
              <span style={{ fontSize: 10, color: "#9CA3AF" }}>Low</span>
              <div className="flex gap-1">
                {[10, 30, 50, 70, 90].map(v => (
                  <div key={v} className="rounded" style={{ width: 20, height: 12, background: `rgba(31,107,58,${v / 100 * 0.8 + 0.1})` }} />
                ))}
              </div>
              <span style={{ fontSize: 10, color: "#9CA3AF" }}>High</span>
            </div>
          </div>

          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>Weekly Patrol Coverage Trend</div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={weeklyPatrol} margin={{ left: -30 }}>
                <defs>
                  <linearGradient id="gCov" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1F6B3A" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#1F6B3A" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gNight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} domain={[50, 100]} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="covered" stroke="#1F6B3A" fill="url(#gCov)" strokeWidth={2} name="Day Coverage %" />
                <Area type="monotone" dataKey="night" stroke="#8B5CF6" fill="url(#gNight)" strokeWidth={2} name="Night Coverage %" />
                <Line type="monotone" dataKey="target" stroke="#DC2626" strokeWidth={1.5} strokeDasharray="4 4" dot={false} name="Target" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Missed Patrols + Coverage Gaps */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle size={15} style={{ color: "#DC2626" }} />
              <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Missed Patrols</span>
              <span style={{ fontSize: 11, background: "#FEF2F2", color: "#DC2626", padding: "1px 7px", borderRadius: 20, fontWeight: 600 }}>3 today</span>
            </div>
            <div className="space-y-3">
              {missedPatrols.map((mp) => (
                <div key={mp.id} className="p-3 rounded-lg" style={{ background: "#FEF2F2", border: "1px solid #FECACA" }}>
                  <div className="flex justify-between">
                    <span style={{ fontSize: 13, fontWeight: 600, color: "#DC2626" }}>{mp.beat}</span>
                    <span style={{ fontSize: 11, color: "#9CA3AF" }}>{mp.date}</span>
                  </div>
                  <div style={{ fontSize: 12, color: "#6B7280", marginTop: 4 }}>{mp.officer} · {mp.range}</div>
                  <div style={{ fontSize: 11, color: "#DC2626", marginTop: 4, fontWeight: 500 }}>Reason: {mp.reason}</div>
                  <div className="flex gap-2 mt-3">
                    <button className="px-3 py-1 rounded text-white" style={{ background: "#DC2626", fontSize: 11 }}>Assign Cover</button>
                    <button className="px-3 py-1 rounded" style={{ background: "#F3F4F6", color: "#6B7280", fontSize: 11 }}>Escalate</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div className="flex items-center gap-2 mb-4">
              <MapPin size={15} style={{ color: "#F59E0B" }} />
              <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Coverage Gaps</span>
            </div>
            <div className="space-y-3">
              {coverageGaps.map((gap, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: "#FAFAFA", border: "1px solid #F3F4F6" }}>
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{
                    background: gap.risk === "high" ? "#DC2626" : gap.risk === "medium" ? "#F59E0B" : "#10B981"
                  }} />
                  <div className="flex-1">
                    <div style={{ fontSize: 13, fontWeight: 500, color: "#111827" }}>{gap.area}</div>
                    <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2 }}>{gap.size} · Last: {gap.lastPatrol}</div>
                  </div>
                  <span style={{
                    fontSize: 10, fontWeight: 600, padding: "2px 7px", borderRadius: 20, textTransform: "capitalize",
                    background: gap.risk === "high" ? "#FEF2F2" : gap.risk === "medium" ? "#FFFBEB" : "#ECFDF5",
                    color: gap.risk === "high" ? "#DC2626" : gap.risk === "medium" ? "#D97706" : "#059669"
                  }}>{gap.risk}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 rounded-lg" style={{ background: "#FFFBEB", border: "1px solid #FDE68A" }}>
              <div style={{ fontSize: 12, color: "#92400E", fontWeight: 500 }}>
                ⚠ 2 high-risk coverage gaps require immediate patrol assignment
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
