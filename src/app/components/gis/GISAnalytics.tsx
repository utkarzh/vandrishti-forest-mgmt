import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area, RadarChart,
  Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend
} from "recharts";
import { BarChart3, TrendingUp, Download, Calendar, Filter } from "lucide-react";

const assetConditionData = [
  { range: "Padampur", good: 312, fair: 68, poor: 24, critical: 8 },
  { range: "Barpali", good: 278, fair: 82, poor: 18, critical: 9 },
  { range: "Sonepur", good: 241, fair: 72, poor: 14, critical: 7 },
  { range: "Titilagarh", good: 198, fair: 78, poor: 16, critical: 6 },
  { range: "Bargarh", good: 312, fair: 82, poor: 20, critical: 7 },
];

const patrolCoverageData = [
  { month: "Jan", coverage: 72, target: 85 },
  { month: "Feb", coverage: 76, target: 85 },
  { month: "Mar", coverage: 81, target: 85 },
  { month: "Apr", coverage: 79, target: 85 },
  { month: "May", coverage: 83, target: 85 },
  { month: "Jun", coverage: 84, target: 85 },
];

const roadHealthData = [
  { name: "Good", value: 38, color: "#10B981" },
  { name: "Fair", value: 32, color: "#F59E0B" },
  { name: "Poor", value: 18, color: "#EF4444" },
  { name: "Under Repair", value: 12, color: "#8B5CF6" },
];

const boundaryViolationsData = [
  { month: "Jan", encroachment: 4, felling: 2, grazing: 8, other: 3 },
  { month: "Feb", encroachment: 3, felling: 1, grazing: 6, other: 2 },
  { month: "Mar", encroachment: 6, felling: 3, grazing: 9, other: 4 },
  { month: "Apr", encroachment: 5, felling: 4, grazing: 7, other: 3 },
  { month: "May", encroachment: 8, felling: 2, grazing: 11, other: 5 },
  { month: "Jun", encroachment: 7, felling: 3, grazing: 8, other: 4 },
];

const plantationCoverageData = [
  { year: "2021", area: 1240 },
  { year: "2022", area: 1480 },
  { year: "2023", area: 1720 },
  { year: "2024", area: 1960 },
  { year: "2025", area: 2180 },
  { year: "2026", area: 2420 },
];

const infraStatusData = [
  { subject: "Watch Towers", A: 84, fullMark: 100 },
  { subject: "Roads", A: 68, fullMark: 100 },
  { subject: "Buildings", A: 76, fullMark: 100 },
  { subject: "Check Gates", A: 92, fullMark: 100 },
  { subject: "Nurseries", A: 88, fullMark: 100 },
  { subject: "Bridges", A: 72, fullMark: 100 },
];

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return percent > 0.08 ? (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={10} fontWeight="600">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  ) : null;
};

const kpiCards = [
  { label: "Asset Health Score", value: "74%", change: "+2.4%", color: "#1F6B3A", bg: "#E8F5ED" },
  { label: "Patrol Effectiveness", value: "84%", change: "+3.1%", color: "#7C3AED", bg: "#F5F3FF" },
  { label: "Road Network Health", value: "68%", change: "-1.2%", color: "#D97706", bg: "#FFFBEB" },
  { label: "Boundary Integrity", value: "91%", change: "+0.8%", color: "#0891B2", bg: "#ECFEFF" },
  { label: "Violations This Month", value: "22", change: "+4", color: "#DC2626", bg: "#FEF2F2" },
  { label: "Plantation Coverage", value: "2,420 ha", change: "+240 ha", color: "#2E8B57", bg: "#F0FDF4" },
];

export function GISAnalytics() {
  const [period, setPeriod] = useState("6M");

  return (
    <div className="flex flex-col h-full overflow-auto" style={{ background: "#F7F9F7" }}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 shrink-0" style={{ background: "#fff", borderBottom: "1px solid rgba(31,107,58,0.1)" }}>
        <div className="flex items-center gap-2">
          <BarChart3 size={16} style={{ color: "#1F6B3A" }} />
          <span style={{ fontSize: 15, fontWeight: 700, color: "#1F2937" }}>GIS Analytics Dashboard</span>
          <span style={{ fontSize: 12, color: "#9CA3AF" }}>· Redhakhol Forest Division</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-xl overflow-hidden border" style={{ borderColor: "rgba(31,107,58,0.15)" }}>
            {["1M", "3M", "6M", "1Y"].map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className="px-3 py-1.5 transition-all"
                style={{ fontSize: 11, background: period === p ? "#1F6B3A" : "transparent", color: period === p ? "#fff" : "#6B7280" }}
              >
                {p}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 border hover:bg-green-50 transition-colors" style={{ fontSize: 12, color: "#4B5563", borderColor: "rgba(31,107,58,0.15)" }}>
            <Filter size={12} />
            Filter
          </button>
          <button className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 border hover:bg-green-50 transition-colors" style={{ fontSize: 12, color: "#4B5563", borderColor: "rgba(31,107,58,0.15)" }}>
            <Download size={12} />
            Export
          </button>
        </div>
      </div>

      <div className="p-5 flex flex-col gap-4">
        {/* KPI row */}
        <div className="grid grid-cols-6 gap-3">
          {kpiCards.map((kpi) => (
            <div key={kpi.label} className="rounded-2xl p-4 border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: kpi.color }}>{kpi.value}</div>
              <div style={{ fontSize: 11, color: "#4B5563", fontWeight: 500, marginTop: 2 }}>{kpi.label}</div>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp size={10} style={{ color: kpi.change.startsWith("+") ? "#10B981" : "#EF4444" }} />
                <span style={{ fontSize: 10, color: kpi.change.startsWith("+") ? "#10B981" : "#EF4444" }}>{kpi.change}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Charts row 1 */}
        <div className="grid grid-cols-3 gap-4">
          {/* Asset condition by range */}
          <div className="col-span-2 rounded-2xl p-4 border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937", marginBottom: 16 }}>Asset Condition Distribution by Range</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={assetConditionData} barSize={12}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(31,107,58,0.08)" vertical={false} />
                <XAxis dataKey="range" tick={{ fontSize: 11, fill: "#6B7280" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "#fff", border: "1px solid rgba(31,107,58,0.15)", borderRadius: 12, fontSize: 11 }}
                />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Bar dataKey="good" name="Good" fill="#10B981" radius={[2, 2, 0, 0]} />
                <Bar dataKey="fair" name="Fair" fill="#F59E0B" radius={[2, 2, 0, 0]} />
                <Bar dataKey="poor" name="Poor" fill="#EF4444" radius={[2, 2, 0, 0]} />
                <Bar dataKey="critical" name="Critical" fill="#991B1B" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Road health pie */}
          <div className="rounded-2xl p-4 border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937", marginBottom: 8 }}>Road Network Health</div>
            <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 12 }}>874 km total network</div>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={roadHealthData} cx="50%" cy="50%" outerRadius={70} dataKey="value" labelLine={false} label={renderCustomizedLabel}>
                  {roadHealthData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-1 mt-2">
              {roadHealthData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="rounded-full" style={{ width: 8, height: 8, background: item.color }} />
                  <span style={{ fontSize: 10, color: "#6B7280" }}>{item.name}</span>
                  <span style={{ fontSize: 10, fontWeight: 600, color: "#1F2937", marginLeft: "auto" }}>{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Charts row 2 */}
        <div className="grid grid-cols-3 gap-4">
          {/* Patrol coverage trend */}
          <div className="rounded-2xl p-4 border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937", marginBottom: 4 }}>Patrol Coverage Trend</div>
            <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 12 }}>vs. 85% target</div>
            <ResponsiveContainer width="100%" height={160}>
              <AreaChart data={patrolCoverageData}>
                <defs>
                  <linearGradient id="coverageGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1F6B3A" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#1F6B3A" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(31,107,58,0.08)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis domain={[60, 95]} tick={{ fontSize: 9, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                <Area type="monotone" dataKey="coverage" stroke="#1F6B3A" fill="url(#coverageGrad)" strokeWidth={2} dot={{ fill: "#1F6B3A", r: 3 }} name="Coverage %" />
                <Line type="monotone" dataKey="target" stroke="#DC2626" strokeWidth={1} strokeDasharray="4 2" dot={false} name="Target %" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Boundary violations */}
          <div className="rounded-2xl p-4 border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937", marginBottom: 4 }}>Boundary Violations</div>
            <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 12 }}>Monthly breakdown by type</div>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={boundaryViolationsData} barSize={8}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(31,107,58,0.08)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 9, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                <Bar dataKey="encroachment" name="Encroachment" fill="#EF4444" stackId="a" />
                <Bar dataKey="felling" name="Illegal Felling" fill="#DC2626" stackId="a" />
                <Bar dataKey="grazing" name="Grazing" fill="#F59E0B" stackId="a" />
                <Bar dataKey="other" name="Other" fill="#9CA3AF" stackId="a" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Infrastructure radar */}
          <div className="rounded-2xl p-4 border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937", marginBottom: 4 }}>Infrastructure Status</div>
            <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 4 }}>Health score by asset type</div>
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={infraStatusData}>
                <PolarGrid stroke="rgba(31,107,58,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fill: "#6B7280" }} />
                <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 8 }} />
                <Radar name="Health Score" dataKey="A" stroke="#1F6B3A" fill="#1F6B3A" fillOpacity={0.15} strokeWidth={2} dot={{ fill: "#1F6B3A", r: 3 }} />
                <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Plantation trend */}
        <div className="rounded-2xl p-4 border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <div className="flex items-center justify-between mb-12">
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>Plantation Coverage Growth</div>
              <div style={{ fontSize: 11, color: "#6B7280" }}>Cumulative plantation area (hectares) — 2021 to 2026</div>
            </div>
            <div className="flex items-center gap-1.5 rounded-lg px-2.5 py-1" style={{ background: "#E8F5ED", fontSize: 11, color: "#1F6B3A" }}>
              <TrendingUp size={11} />
              +95% since 2021
            </div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={plantationCoverageData}>
              <defs>
                <linearGradient id="plantGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2E8B57" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2E8B57" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(31,107,58,0.08)" vertical={false} />
              <XAxis dataKey="year" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} formatter={(v) => [`${v} ha`, "Plantation Area"]} />
              <Area type="monotone" dataKey="area" stroke="#2E8B57" fill="url(#plantGrad)" strokeWidth={2.5} dot={{ fill: "#2E8B57", r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
