import {
  BarChart, Bar, LineChart, Line, RadialBarChart, RadialBar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PolarGrid, PolarAngleAxis
} from "recharts";
import { CheckCircle, XCircle, AlertCircle, Clock, MapPin, FileText, Shield } from "lucide-react";

const complianceScores = [
  { category: "Inspection Compliance", score: 89, target: 95, fill: "#1F6B3A" },
  { category: "Patrol Compliance", score: 84, target: 95, fill: "#3B82F6" },
  { category: "Task Compliance", score: 78, target: 90, fill: "#8B5CF6" },
  { category: "Reporting Compliance", score: 95, target: 95, fill: "#059669" },
  { category: "Geofence Compliance", score: 72, target: 90, fill: "#F59E0B" },
  { category: "Approval Timeliness", score: 68, target: 85, fill: "#DC2626" },
];

const rangeCompliance = [
  { range: "Redhakhol", inspection: 92, patrol: 94, tasks: 88, reporting: 97 },
  { range: "Badbahal", inspection: 85, patrol: 79, tasks: 72, reporting: 91 },
  { range: "Charmal", inspection: 88, patrol: 87, tasks: 82, reporting: 94 },
  { range: "Naktideul", inspection: 95, patrol: 95, tasks: 91, reporting: 98 },
  { range: "Jujumura", inspection: 79, patrol: 68, tasks: 65, reporting: 88 },
];

const violationList = [
  { id: "GF-2401", type: "Geofence Violation", officer: "Guard Ravi", range: "Badbahal", date: "Today 14:30", status: "Open", severity: "high" },
  { id: "GF-2398", type: "Geofence Violation", officer: "Guard Sunil", range: "Jujumura", date: "Yesterday", status: "Resolved", severity: "medium" },
  { id: "AP-2241", type: "Approval Delay", officer: "RFO Mishra", range: "Jujumura", date: "5 days ago", status: "Open", severity: "medium" },
  { id: "PT-1892", type: "Patrol Miss", officer: "Guard Mukesh", range: "Badbahal", date: "Today 06:00", status: "Open", severity: "high" },
  { id: "RP-1754", type: "Reporting Delay", officer: "RFO Singh", range: "Badbahal", date: "3 days ago", status: "Acknowledged", severity: "low" },
];

const complianceTrend = [
  { week: "W1", inspection: 88, patrol: 82, tasks: 75 },
  { week: "W2", inspection: 90, patrol: 83, tasks: 77 },
  { week: "W3", inspection: 87, patrol: 85, tasks: 79 },
  { week: "W4", inspection: 89, patrol: 84, tasks: 78 },
];

function TrafficLight({ score }: { score: number }) {
  if (score >= 90) return <div className="w-3 h-3 rounded-full" style={{ background: "#10B981" }} />;
  if (score >= 75) return <div className="w-3 h-3 rounded-full" style={{ background: "#F59E0B" }} />;
  return <div className="w-3 h-3 rounded-full" style={{ background: "#DC2626" }} />;
}

function ScoreGauge({ score, target, label, fill }: { score: number; target: number; label: string; fill: string }) {
  const gap = target - score;
  const isGood = score >= target;
  return (
    <div className="rounded-xl p-4" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
      <div className="flex items-center justify-between mb-3">
        <span style={{ fontSize: 12, color: "#374151", fontWeight: 500 }}>{label}</span>
        <TrafficLight score={score} />
      </div>
      <div style={{ fontSize: 28, fontWeight: 800, color: isGood ? "#1F6B3A" : score >= 75 ? "#D97706" : "#DC2626" }}>
        {score}%
      </div>
      <div className="mt-2">
        <div className="rounded-full" style={{ height: 6, background: "#F3F4F6" }}>
          <div style={{ width: `${(score / target) * 100}%`, height: "100%", background: fill, borderRadius: 999 }} />
        </div>
      </div>
      <div className="flex justify-between mt-1">
        <span style={{ fontSize: 10, color: "#9CA3AF" }}>Target: {target}%</span>
        {!isGood && <span style={{ fontSize: 10, color: "#DC2626", fontWeight: 500 }}>-{gap}% gap</span>}
        {isGood && <span style={{ fontSize: 10, color: "#10B981", fontWeight: 500 }}>✓ Met</span>}
      </div>
    </div>
  );
}

export function ComplianceDashboard() {
  const open = violationList.filter(v => v.status === "Open").length;

  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-6">
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>Compliance Dashboard</div>
          <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Governance monitoring · Traffic-light indicators · Violation tracking · Approval delays</div>
        </div>

        {/* Compliance Score Gauges */}
        <div className="grid grid-cols-6 gap-3">
          {complianceScores.map((c, i) => (
            <ScoreGauge key={i} score={c.score} target={c.target} label={c.category} fill={c.fill} />
          ))}
        </div>

        {/* Trend + Range Heatmap */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>Compliance Trend — Last 4 Weeks</div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={complianceTrend} margin={{ left: -30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} domain={[60, 100]} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="inspection" stroke="#1F6B3A" strokeWidth={2} name="Inspection" dot={{ r: 3 }} />
                <Line type="monotone" dataKey="patrol" stroke="#3B82F6" strokeWidth={2} name="Patrol" dot={{ r: 3 }} />
                <Line type="monotone" dataKey="tasks" stroke="#8B5CF6" strokeWidth={2} name="Tasks" dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 12 }}>Range Compliance Matrix</div>
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: "1px solid #F3F4F6" }}>
                  {["Range", "Inspection", "Patrol", "Tasks", "Reporting", "Overall"].map(h => (
                    <th key={h} style={{ fontSize: 10, fontWeight: 600, color: "#9CA3AF", padding: "6px 6px", textAlign: "center" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rangeCompliance.map((r) => {
                  const overall = Math.round((r.inspection + r.patrol + r.tasks + r.reporting) / 4);
                  return (
                    <tr key={r.range} style={{ borderBottom: "1px solid #F9FAFB" }}>
                      <td style={{ padding: "10px 6px", fontSize: 12, fontWeight: 600, color: "#374151" }}>{r.range}</td>
                      {[r.inspection, r.patrol, r.tasks, r.reporting, overall].map((val, i) => (
                        <td key={i} style={{ padding: "10px 6px", textAlign: "center" }}>
                          <div className="flex items-center justify-center gap-1">
                            <TrafficLight score={val} />
                            <span style={{ fontSize: 11, fontWeight: 600, color: "#374151" }}>{val}%</span>
                          </div>
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="flex items-center gap-4 mt-4" style={{ borderTop: "1px solid #F3F4F6", paddingTop: 12 }}>
              <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full" style={{ background: "#10B981" }} /><span style={{ fontSize: 11, color: "#6B7280" }}>≥90% Good</span></div>
              <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full" style={{ background: "#F59E0B" }} /><span style={{ fontSize: 11, color: "#6B7280" }}>75–89% Fair</span></div>
              <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full" style={{ background: "#DC2626" }} /><span style={{ fontSize: 11, color: "#6B7280" }}>&lt;75% Poor</span></div>
            </div>
          </div>
        </div>

        {/* Violations */}
        <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <AlertCircle size={15} style={{ color: "#DC2626" }} />
              <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Violations & Non-Compliance</span>
              <span style={{ fontSize: 11, background: "#FEF2F2", color: "#DC2626", padding: "1px 7px", borderRadius: 20, fontWeight: 600 }}>{open} open</span>
            </div>
          </div>
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid #F3F4F6" }}>
                {["ID", "Type", "Officer", "Range", "Date", "Severity", "Status", "Action"].map(h => (
                  <th key={h} style={{ fontSize: 11, fontWeight: 600, color: "#9CA3AF", textAlign: "left", padding: "6px 10px" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {violationList.map((v) => (
                <tr key={v.id} style={{ borderBottom: "1px solid #F9FAFB" }}>
                  <td style={{ padding: "10px", fontSize: 12, fontWeight: 700, color: "#374151" }}>{v.id}</td>
                  <td style={{ padding: "10px", fontSize: 12, color: "#374151" }}>{v.type}</td>
                  <td style={{ padding: "10px", fontSize: 12, color: "#374151" }}>{v.officer}</td>
                  <td style={{ padding: "10px", fontSize: 12, color: "#6B7280" }}>{v.range}</td>
                  <td style={{ padding: "10px", fontSize: 12, color: "#6B7280" }}>{v.date}</td>
                  <td style={{ padding: "10px" }}>
                    <span style={{
                      fontSize: 11, fontWeight: 600, padding: "2px 7px", borderRadius: 20, textTransform: "capitalize",
                      background: v.severity === "high" ? "#FEF2F2" : v.severity === "medium" ? "#FFFBEB" : "#F0FDF4",
                      color: v.severity === "high" ? "#DC2626" : v.severity === "medium" ? "#D97706" : "#16A34A"
                    }}>{v.severity}</span>
                  </td>
                  <td style={{ padding: "10px" }}>
                    <span style={{
                      fontSize: 11, padding: "2px 7px", borderRadius: 20,
                      background: v.status === "Open" ? "#FEF2F2" : v.status === "Resolved" ? "#ECFDF5" : "#FFFBEB",
                      color: v.status === "Open" ? "#DC2626" : v.status === "Resolved" ? "#059669" : "#D97706"
                    }}>{v.status}</span>
                  </td>
                  <td style={{ padding: "10px" }}>
                    <button className="px-3 py-1 rounded text-white" style={{ background: "#1F6B3A", fontSize: 11 }}>
                      {v.status === "Open" ? "Resolve" : "View"}
                    </button>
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
