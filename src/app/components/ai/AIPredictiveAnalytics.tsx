import { useState } from "react";
import { TrendingUp, Zap, AlertTriangle, ChevronRight, Sliders } from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ReferenceLine, Area, AreaChart, Legend,
} from "recharts";

const forecastTypes = [
  { id: "survival", label: "Seedling Survival Forecast", icon: "🌱", color: "#1F6B3A" },
  { id: "dispatch", label: "Dispatch Readiness", icon: "🚛", color: "#2563EB" },
  { id: "maintenance", label: "Maintenance Demand", icon: "🏗️", color: "#D97706" },
  { id: "patrol", label: "Patrol Coverage Forecast", icon: "🥾", color: "#7C3AED" },
  { id: "inspection", label: "Inspection Demand", icon: "🔍", color: "#DC2626" },
];

const survivalForecast = [
  { month: "Jan", actual: 80, forecast: null, upper: null, lower: null },
  { month: "Feb", actual: 78, forecast: null, upper: null, lower: null },
  { month: "Mar", actual: 76, forecast: null, upper: null, lower: null },
  { month: "Apr", actual: 74, forecast: null, upper: null, lower: null },
  { month: "May", actual: 72, forecast: null, upper: null, lower: null },
  { month: "Jun", actual: 69, forecast: 69, upper: 72, lower: 66 },
  { month: "Jul", actual: null, forecast: 66, upper: 70, lower: 62 },
  { month: "Aug", actual: null, forecast: 63, upper: 68, lower: 58 },
  { month: "Sep", actual: null, forecast: 67, upper: 73, lower: 61 },
  { month: "Oct", actual: null, forecast: 71, upper: 77, lower: 65 },
  { month: "Nov", actual: null, forecast: 74, upper: 80, lower: 68 },
  { month: "Dec", actual: null, forecast: 76, upper: 82, lower: 70 },
];

const maintenanceForecast = [
  { month: "Jun", demand: 38 }, { month: "Jul", demand: 52 }, { month: "Aug", demand: 67 },
  { month: "Sep", demand: 45 }, { month: "Oct", demand: 38 }, { month: "Nov", demand: 29 },
];

const scenarios = [
  { id: "base", label: "Base Case", desc: "Current trajectory continues", color: "#6B7280" },
  { id: "optimistic", label: "Optimistic", desc: "+10% irrigation investment", color: "#1F6B3A" },
  { id: "pessimistic", label: "Pessimistic", desc: "No intervention", color: "#DC2626" },
];

export function AIPredictiveAnalytics() {
  const [activeType, setActiveType] = useState(forecastTypes[0]);
  const [scenario, setScenario] = useState("base");
  const [confidence, setConfidence] = useState(87);

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left: Forecast selector */}
      <div className="border-r flex flex-col overflow-hidden" style={{ width: 240, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="px-4 py-4 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="rounded-xl flex items-center justify-center" style={{ width: 32, height: 32, background: "#FFFBEB" }}>
              <TrendingUp size={16} style={{ color: "#D97706" }} />
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>Predictive Analytics</div>
          </div>
          <p style={{ fontSize: 11, color: "#6B7280" }}>AI forecasts with confidence intervals and what-if scenarios</p>
        </div>

        <div className="flex-1 p-3 flex flex-col gap-1.5">
          <div style={{ fontSize: 10, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", marginBottom: 4 }}>Forecast Types</div>
          {forecastTypes.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveType(f)}
              className="flex items-center gap-2.5 rounded-xl p-3 text-left border transition-all"
              style={{
                background: activeType.id === f.id ? `${f.color}10` : "#FAFAFA",
                borderColor: activeType.id === f.id ? `${f.color}40` : "rgba(31,107,58,0.08)",
                borderLeft: `3px solid ${activeType.id === f.id ? f.color : "transparent"}`,
              }}
            >
              <span style={{ fontSize: 16 }}>{f.icon}</span>
              <span style={{ fontSize: 11, fontWeight: activeType.id === f.id ? 600 : 400, color: activeType.id === f.id ? f.color : "#4B5563" }}>{f.label}</span>
            </button>
          ))}
        </div>

        {/* Confidence control */}
        <div className="p-3 border-t" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", marginBottom: 6 }}>Model Confidence</div>
          <div className="flex items-center gap-2 mb-2">
            <div style={{ flex: 1, height: 6, background: "#F0F4F1", borderRadius: 3, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${confidence}%`, background: "#1F6B3A", borderRadius: 3 }} />
            </div>
            <span style={{ fontSize: 11, fontWeight: 700, color: "#1F6B3A" }}>{confidence}%</span>
          </div>
          <div style={{ fontSize: 9, color: "#9CA3AF" }}>Based on 6 months historical data · Qwen 2.5 model</div>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-5" style={{ background: "#F7F9F7" }}>
        {/* Header */}
        <div className="rounded-2xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span style={{ fontSize: 18 }}>{activeType.icon}</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#1F2937" }}>{activeType.label}</span>
                <span className="rounded-full px-2 py-0.5" style={{ fontSize: 9, background: "#E8F5ED", color: "#1F6B3A" }}>AI Forecast · {confidence}% confidence</span>
              </div>
              <p style={{ fontSize: 12, color: "#6B7280" }}>12-month AI prediction using historical trends, seasonal patterns, and operational data</p>
            </div>
          </div>

          {/* What-if scenarios */}
          <div className="flex items-center gap-2">
            <Sliders size={12} style={{ color: "#9CA3AF" }} />
            <span style={{ fontSize: 11, color: "#9CA3AF" }}>What-if Scenario:</span>
            {scenarios.map((s) => (
              <button
                key={s.id}
                onClick={() => setScenario(s.id)}
                className="rounded-lg px-2.5 py-1 border transition-all"
                style={{
                  fontSize: 10,
                  background: scenario === s.id ? `${s.color}15` : "#fff",
                  borderColor: scenario === s.id ? `${s.color}40` : "rgba(31,107,58,0.1)",
                  color: scenario === s.id ? s.color : "#6B7280",
                  fontWeight: scenario === s.id ? 600 : 400,
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
          {scenario !== "base" && (
            <div className="mt-2 rounded-lg px-3 py-2" style={{ background: scenario === "optimistic" ? "#E8F5ED" : "#FEF2F2" }}>
              <span style={{ fontSize: 11, color: scenario === "optimistic" ? "#1F6B3A" : "#DC2626" }}>
                {scenarios.find((s) => s.id === scenario)?.desc}
              </span>
            </div>
          )}
        </div>

        {/* Main forecast chart */}
        <div className="rounded-xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
          <div className="flex items-center justify-between mb-4">
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>12-Month Forecast with Confidence Band</div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5"><div style={{ width: 12, height: 3, background: activeType.color, borderRadius: 1 }} /><span style={{ fontSize: 10, color: "#6B7280" }}>Actual</span></div>
              <div className="flex items-center gap-1.5"><div style={{ width: 12, height: 3, background: activeType.color, borderRadius: 1, opacity: 0.5, borderTop: "2px dashed" }} /><span style={{ fontSize: 10, color: "#6B7280" }}>Forecast</span></div>
              <div className="flex items-center gap-1.5"><div style={{ width: 12, height: 8, background: `${activeType.color}20`, borderRadius: 1 }} /><span style={{ fontSize: 10, color: "#6B7280" }}>Confidence Band</span></div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={survivalForecast}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(31,107,58,0.06)" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis domain={[50, 90]} tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} unit="%" />
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
              <ReferenceLine y={60} stroke="#DC2626" strokeDasharray="4 2" label={{ value: "Min threshold 60%", position: "insideTopLeft", fontSize: 9, fill: "#DC2626" }} />
              <Area type="monotone" dataKey="upper" stroke="transparent" fill={`${activeType.color}15`} name="Upper bound" />
              <Area type="monotone" dataKey="lower" stroke="transparent" fill="#fff" name="Lower bound" />
              <Line type="monotone" dataKey="actual" stroke={activeType.color} strokeWidth={2.5} dot={{ fill: activeType.color, r: 3 }} connectNulls={false} name="Actual" />
              <Line type="monotone" dataKey="forecast" stroke={activeType.color} strokeWidth={2} strokeDasharray="6 3" dot={false} connectNulls name="Forecast" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-2 gap-5">
          {/* Maintenance demand */}
          <div className="rounded-xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Maintenance Demand Forecast (H2 2026)</div>
            <ResponsiveContainer width="100%" height={140}>
              <AreaChart data={maintenanceForecast}>
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} />
                <Area type="monotone" dataKey="demand" stroke="#D97706" fill="#FFFBEB" strokeWidth={2} name="Assets needing maintenance" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Key predictions */}
          <div className="rounded-xl border p-4 flex flex-col gap-3" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>AI Predictions — Key Milestones</div>
            {[
              { label: "Survival will reach minimum threshold", date: "Aug 2026", risk: "high", icon: "⚠️" },
              { label: "Monsoon recovery expected", date: "Sep 2026", risk: "good", icon: "🌧️" },
              { label: "Dispatch readiness target (95%)", date: "Jul 1, 2026", risk: "medium", icon: "🚛" },
              { label: "Peak maintenance demand", date: "Aug 2026", risk: "high", icon: "🔧" },
            ].map((p) => (
              <div key={p.label} className="flex items-center gap-3 rounded-xl p-2.5" style={{ background: "#F9FAFB", border: "1px solid rgba(31,107,58,0.08)" }}>
                <span style={{ fontSize: 16 }}>{p.icon}</span>
                <div className="flex-1">
                  <div style={{ fontSize: 11, fontWeight: 500, color: "#1F2937" }}>{p.label}</div>
                  <div style={{ fontSize: 10, color: "#9CA3AF" }}>Predicted: {p.date}</div>
                </div>
                <span className="rounded-full px-1.5 py-0.5" style={{ fontSize: 9, background: p.risk === "high" ? "#FEF2F2" : p.risk === "good" ? "#E8F5ED" : "#FFFBEB", color: p.risk === "high" ? "#DC2626" : p.risk === "good" ? "#1F6B3A" : "#D97706" }}>
                  {p.risk}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
