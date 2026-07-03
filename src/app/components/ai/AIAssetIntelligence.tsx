import { useState } from "react";
import { Package, AlertTriangle, Clock, TrendingUp, Zap, ChevronRight, Shield } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const assets = [
  { id: "RF-RD-048", name: "Forest Road — Titilagarh", type: "Road", risk: 92, maintenance: "Critical", lastInspection: "48 days ago", cost: "₹4.2L", status: "critical" },
  { id: "RF-WT-203", name: "Watch Tower WT-203", type: "Watch Tower", risk: 87, maintenance: "Critical", lastInspection: "47 days ago", cost: "₹0.8L", status: "critical" },
  { id: "RF-RD-112", name: "Forest Road — Padampur", type: "Road", risk: 78, maintenance: "High", lastInspection: "36 days ago", cost: "₹2.1L", status: "high" },
  { id: "RF-CP-089", name: "Checkpost RF-CH-089", type: "Checkpost", risk: 65, maintenance: "High", lastInspection: "22 days ago", cost: "₹1.5L", status: "high" },
  { id: "RF-RD-201", name: "Forest Road — Sonepur", type: "Road", risk: 72, maintenance: "High", lastInspection: "41 days ago", cost: "₹3.1L", status: "high" },
  { id: "RF-CD-015", name: "Check Dam — Barpali", type: "Water", risk: 44, maintenance: "Medium", lastInspection: "18 days ago", cost: "₹0.6L", status: "medium" },
];

const maintenanceBacklog = [
  { category: "Roads", count: 14, cost: "₹18.4L" },
  { category: "Watch Towers", count: 7, cost: "₹3.2L" },
  { category: "Checkposts", count: 5, cost: "₹2.8L" },
  { category: "Water Structures", count: 9, cost: "₹4.1L" },
  { category: "Bridges", count: 3, cost: "₹7.5L" },
];

const riskData = maintenanceBacklog.map((m) => ({ name: m.category, count: m.count }));

const queries = [
  "Assets needing maintenance this week",
  "Most damaged infrastructure by range",
  "Inspection backlog summary",
  "High-risk assets requiring urgent action",
  "Estimate Q3 maintenance budget",
];

const statusCfg: Record<string, { color: string; bg: string }> = {
  critical: { color: "#DC2626", bg: "#FEF2F2" },
  high: { color: "#D97706", bg: "#FFFBEB" },
  medium: { color: "#2563EB", bg: "#EFF6FF" },
};

export function AIAssetIntelligence() {
  const [activeQuery, setActiveQuery] = useState(queries[0]);

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left sidebar */}
      <div className="border-r flex flex-col overflow-hidden" style={{ width: 240, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="px-4 py-4 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="rounded-xl flex items-center justify-center" style={{ width: 32, height: 32, background: "#EFF6FF" }}>
              <Package size={16} style={{ color: "#2563EB" }} />
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>Asset Intelligence</div>
          </div>
          <p style={{ fontSize: 11, color: "#6B7280" }}>AI risk analysis for 3,128 forest assets</p>
        </div>

        <div className="flex-1 p-3 flex flex-col gap-1.5">
          <div style={{ fontSize: 10, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", marginBottom: 4 }}>AI Queries</div>
          {queries.map((q, i) => (
            <button
              key={i}
              onClick={() => setActiveQuery(q)}
              className="flex items-start gap-2 rounded-xl p-2.5 text-left border transition-all"
              style={{ background: activeQuery === q ? "#EFF6FF" : "#FAFAFA", borderColor: activeQuery === q ? "rgba(37,99,235,0.3)" : "rgba(31,107,58,0.08)", fontSize: 11, color: activeQuery === q ? "#2563EB" : "#4B5563" }}
            >
              <Zap size={10} style={{ color: activeQuery === q ? "#2563EB" : "#9CA3AF", marginTop: 1.5, flexShrink: 0 }} />
              {q}
            </button>
          ))}
        </div>

        {/* Summary */}
        <div className="p-3 border-t flex flex-col gap-2" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          {[
            { label: "Critical Risk", value: "2", color: "#DC2626", bg: "#FEF2F2" },
            { label: "High Priority", value: "14", color: "#D97706", bg: "#FFFBEB" },
            { label: "Inspection Backlog", value: "98", color: "#2563EB", bg: "#EFF6FF" },
          ].map((s) => (
            <div key={s.label} className="flex items-center justify-between rounded-lg px-3 py-2" style={{ background: s.bg }}>
              <span style={{ fontSize: 10, color: s.color }}>{s.label}</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: s.color }}>{s.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-5" style={{ background: "#F7F9F7" }}>
        {/* AI Response */}
        <div className="rounded-2xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="rounded-lg px-2.5 py-1 flex items-center gap-1.5" style={{ background: "#EFF6FF" }}>
              <Zap size={10} style={{ color: "#2563EB" }} />
              <span style={{ fontSize: 10, fontWeight: 700, color: "#2563EB" }}>AI Query: "{activeQuery}"</span>
            </div>
          </div>
          <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.6 }}>
            Asset intelligence analysis identified <strong>38 assets requiring maintenance this week</strong> — including 2 critical road sections and 1 watch tower. The inspection backlog stands at <strong>98 assets</strong> across all ranges.
            Total estimated maintenance cost: <strong>₹36.1 lakhs</strong>. Priority action recommended for Titilagarh range (highest concentration of critical assets).
          </p>
          <div className="flex flex-wrap gap-2 mt-3">
            {["Create Maintenance Tasks", "Notify Range Officers", "Export Budget Estimate", "View on GIS Map"].map((a) => (
              <button key={a} className="flex items-center gap-1 rounded-lg px-2.5 py-1 border" style={{ fontSize: 10, borderColor: "rgba(37,99,235,0.2)", color: "#2563EB", background: "#EFF6FF" }}>
                <ChevronRight size={9} />{a}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5">
          {/* Maintenance backlog chart */}
          <div className="rounded-xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Maintenance Backlog by Category</div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={riskData} barSize={24}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(31,107,58,0.06)" />
                <XAxis dataKey="name" tick={{ fontSize: 9, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 9, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} />
                <Bar dataKey="count" fill="#2563EB" radius={[4, 4, 0, 0]} name="Assets" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Risk breakdown */}
          <div className="rounded-xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Maintenance Cost Breakdown</div>
            {maintenanceBacklog.map((m) => (
              <div key={m.category} className="flex items-center gap-3 mb-3">
                <div style={{ width: 80, fontSize: 11, color: "#4B5563" }}>{m.category}</div>
                <div className="flex-1" style={{ height: 6, background: "#F0F4F1", borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${(m.count / 14) * 100}%`, background: "#2563EB", borderRadius: 3 }} />
                </div>
                <div style={{ width: 40, fontSize: 10, color: "#1F6B3A", fontWeight: 600, textAlign: "right" }}>{m.cost}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Asset table */}
        <div className="rounded-xl border overflow-hidden" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
          <div className="px-4 py-3 border-b flex items-center justify-between" style={{ borderColor: "rgba(31,107,58,0.06)", background: "#FAFAFA" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>High-Risk Assets — Prioritized by AI</div>
            <div className="flex items-center gap-1 rounded-lg px-2 py-0.5" style={{ background: "#FEF2F2" }}>
              <AlertTriangle size={10} style={{ color: "#DC2626" }} />
              <span style={{ fontSize: 10, color: "#DC2626" }}>2 Critical</span>
            </div>
          </div>
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(31,107,58,0.06)", background: "#FAFAFA" }}>
                {["Asset ID", "Name / Location", "Type", "Risk Score", "Priority", "Last Inspection", "Est. Cost", ""].map((h) => (
                  <th key={h} className="text-left px-4 py-2.5" style={{ fontSize: 10, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {assets.map((a) => {
                const sc = statusCfg[a.status];
                return (
                  <tr key={a.id} className="hover:bg-blue-50 transition-colors" style={{ borderBottom: "1px solid rgba(31,107,58,0.05)" }}>
                    <td className="px-4 py-3" style={{ fontSize: 11, color: "#9CA3AF" }}>{a.id}</td>
                    <td className="px-4 py-3" style={{ fontSize: 12, fontWeight: 500, color: "#1F2937" }}>{a.name}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, background: "#F3F4F6", color: "#6B7280" }}>{a.type}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div style={{ width: 40, height: 5, background: "#F0F4F1", borderRadius: 3, overflow: "hidden" }}>
                          <div style={{ height: "100%", width: `${a.risk}%`, background: a.risk > 80 ? "#DC2626" : a.risk > 60 ? "#D97706" : "#2563EB", borderRadius: 3 }} />
                        </div>
                        <span style={{ fontSize: 11, fontWeight: 700, color: a.risk > 80 ? "#DC2626" : a.risk > 60 ? "#D97706" : "#2563EB" }}>{a.risk}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, background: sc.bg, color: sc.color }}>{a.maintenance}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1" style={{ fontSize: 11, color: a.status === "critical" ? "#DC2626" : "#6B7280" }}>
                        <Clock size={10} />{a.lastInspection}
                      </div>
                    </td>
                    <td className="px-4 py-3" style={{ fontSize: 11, fontWeight: 600, color: "#1F6B3A" }}>{a.cost}</td>
                    <td className="px-4 py-3">
                      <button className="text-left rounded-lg px-2 py-1 border" style={{ fontSize: 10, color: "#2563EB", borderColor: "rgba(37,99,235,0.2)", background: "#EFF6FF" }}>
                        Create Task
                      </button>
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
