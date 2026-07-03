import { useState } from "react";
import {
  BarChart3, Download, FileText, Calendar, Filter,
  CheckCircle, Clock, Send, Eye, Plus, Map, BarChart,
  PieChart, TrendingUp, AlertTriangle, Printer
} from "lucide-react";

const reportTemplates = [
  { id: 1, name: "Asset Condition Report", type: "Infrastructure", frequency: "Monthly", lastGenerated: "Jun 01, 2026", icon: BarChart3, color: "#1F6B3A" },
  { id: 2, name: "Patrol Coverage Report", type: "Operations", frequency: "Weekly", lastGenerated: "Jun 09, 2026", icon: Map, color: "#3B82F6" },
  { id: 3, name: "Boundary Violation Report", type: "Security", frequency: "Monthly", lastGenerated: "May 30, 2026", icon: AlertTriangle, color: "#DC2626" },
  { id: 4, name: "Plantation Progress Report", type: "Forestry", frequency: "Quarterly", lastGenerated: "Apr 01, 2026", icon: TrendingUp, color: "#2E8B57" },
  { id: 5, name: "Road Network Health Report", type: "Infrastructure", frequency: "Monthly", lastGenerated: "Jun 01, 2026", icon: BarChart, color: "#D97706" },
  { id: 6, name: "GIS Layer Audit Report", type: "Technical", frequency: "Quarterly", lastGenerated: "Apr 01, 2026", icon: PieChart, color: "#8B5CF6" },
  { id: 7, name: "Equipment Status Report", type: "Administration", frequency: "Monthly", lastGenerated: "Jun 01, 2026", icon: FileText, color: "#0891B2" },
  { id: 8, name: "NDVI & Forest Health Report", type: "Environmental", frequency: "Bi-Annual", lastGenerated: "Feb 15, 2026", icon: TrendingUp, color: "#16A34A" },
];

const recentReports = [
  { id: 1, name: "Asset Condition — May 2026", range: "All Ranges", generatedBy: "DFO Office", date: "Jun 01, 2026", status: "sent", recipients: 5, pages: 24 },
  { id: 2, name: "Patrol Coverage — W23 2026", range: "All Ranges", generatedBy: "ACF Manoj Kumar", date: "Jun 09, 2026", status: "generated", recipients: 0, pages: 8 },
  { id: 3, name: "Boundary Violations — May 2026", range: "All Ranges", generatedBy: "DFO Office", date: "May 30, 2026", status: "sent", recipients: 8, pages: 16 },
  { id: 4, name: "Road Health — Padampur Range", range: "Padampur", generatedBy: "RO Pradeep Kumar", date: "Jun 05, 2026", status: "draft", recipients: 0, pages: 12 },
  { id: 5, name: "Equipment Status — Q2 2026", range: "All Ranges", generatedBy: "Division Admin", date: "Jun 01, 2026", status: "sent", recipients: 3, pages: 18 },
];

const statusColors: Record<string, { bg: string; text: string; label: string }> = {
  sent: { bg: "#E8F5ED", text: "#1F6B3A", label: "Sent" },
  generated: { bg: "#EFF6FF", text: "#2563EB", label: "Generated" },
  draft: { bg: "#FFFBEB", text: "#D97706", label: "Draft" },
};

const reportSections = [
  { title: "Executive Summary", included: true },
  { title: "KPI Dashboard", included: true },
  { title: "Asset Condition Maps", included: true },
  { title: "Range-wise Breakdown", included: true },
  { title: "Patrol Coverage Analysis", included: true },
  { title: "Violation Incidents", included: true },
  { title: "Financial Overview", included: false },
  { title: "Recommendations", included: true },
  { title: "Annexures & Raw Data", included: false },
];

export function GeospatialReporting() {
  const [selectedTemplate, setSelectedTemplate] = useState(reportTemplates[0]);
  const [dateRange, setDateRange] = useState("Jun 2026");
  const [selectedRange, setSelectedRange] = useState("All Ranges");
  const [sections, setSections] = useState(reportSections);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => { setGenerating(false); setGenerated(true); }, 2000);
  };

  return (
    <div className="flex h-full overflow-hidden" style={{ background: "#F7F9F7" }}>
      {/* Left: Report builder */}
      <div className="flex flex-col border-r" style={{ width: 340, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="px-4 py-4 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div className="flex items-center gap-2">
            <FileText size={14} style={{ color: "#1F6B3A" }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>Report Builder</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {/* Template selection */}
          <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
            Report Template
          </div>
          <div className="flex flex-col gap-1.5 mb-4">
            {reportTemplates.map((template) => (
              <button
                key={template.id}
                onClick={() => { setSelectedTemplate(template); setGenerated(false); }}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2 border transition-all text-left"
                style={{
                  borderColor: selectedTemplate.id === template.id ? "#1F6B3A" : "rgba(31,107,58,0.1)",
                  background: selectedTemplate.id === template.id ? "#E8F5ED" : "#F7F9F7",
                }}
              >
                <div className="rounded-lg flex items-center justify-center shrink-0" style={{ width: 28, height: 28, background: `${template.color}15` }}>
                  <template.icon size={13} style={{ color: template.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#1F2937" }}>{template.name}</div>
                  <div style={{ fontSize: 9, color: "#9CA3AF" }}>{template.type} · {template.frequency}</div>
                </div>
                {selectedTemplate.id === template.id && (
                  <CheckCircle size={13} style={{ color: "#1F6B3A", flexShrink: 0 }} />
                )}
              </button>
            ))}
          </div>

          {/* Parameters */}
          <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
            Parameters
          </div>
          <div className="flex flex-col gap-2 mb-4">
            <div>
              <label style={{ fontSize: 11, color: "#6B7280", display: "block", marginBottom: 4 }}>Date Range</label>
              <div className="flex items-center gap-2 rounded-xl border px-3 py-2" style={{ borderColor: "rgba(31,107,58,0.15)", background: "#F7F9F7" }}>
                <Calendar size={12} style={{ color: "#1F6B3A" }} />
                <input
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="flex-1 outline-none bg-transparent"
                  style={{ fontSize: 12, color: "#1F2937" }}
                />
              </div>
            </div>
            <div>
              <label style={{ fontSize: 11, color: "#6B7280", display: "block", marginBottom: 4 }}>Range Filter</label>
              <select
                value={selectedRange}
                onChange={(e) => setSelectedRange(e.target.value)}
                className="w-full rounded-xl border px-3 py-2 outline-none appearance-none"
                style={{ fontSize: 12, color: "#1F2937", borderColor: "rgba(31,107,58,0.15)", background: "#F7F9F7" }}
              >
                <option>All Ranges</option>
                <option>Padampur</option>
                <option>Barpali</option>
                <option>Sonepur</option>
                <option>Titilagarh</option>
                <option>Bargarh</option>
              </select>
            </div>
          </div>

          {/* Sections */}
          <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
            Include Sections
          </div>
          <div className="flex flex-col gap-1 mb-4">
            {sections.map((sec, i) => (
              <label key={i} className="flex items-center gap-2.5 rounded-xl px-3 py-2 cursor-pointer hover:bg-green-50 transition-colors" style={{ fontSize: 11, color: "#4B5563" }}>
                <input
                  type="checkbox"
                  checked={sec.included}
                  onChange={() => setSections((prev) => prev.map((s, j) => j === i ? { ...s, included: !s.included } : s))}
                  style={{ accentColor: "#1F6B3A", width: 13, height: 13 }}
                />
                {sec.title}
              </label>
            ))}
          </div>
        </div>

        {/* Generate button */}
        <div className="p-4 border-t" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <button
            onClick={handleGenerate}
            disabled={generating}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all"
            style={{
              fontSize: 13,
              background: generating ? "#E8F5ED" : "#1F6B3A",
              color: generating ? "#1F6B3A" : "#fff",
            }}
          >
            {generating ? (
              <><Clock size={14} className="animate-pulse" />Generating Report...</>
            ) : generated ? (
              <><CheckCircle size={14} />Regenerate Report</>
            ) : (
              <><BarChart3 size={14} />Generate Report</>
            )}
          </button>
        </div>
      </div>

      {/* Center: Report preview */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center gap-3 px-4 py-3 border-b" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Preview — {selectedTemplate.name}</span>
          <div className="ml-auto flex gap-2">
            {generated && (
              <>
                <button className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 border hover:bg-green-50 transition-colors" style={{ fontSize: 11, color: "#4B5563", borderColor: "rgba(31,107,58,0.15)" }}>
                  <Printer size={12} />
                  Print
                </button>
                <button className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 border hover:bg-green-50 transition-colors" style={{ fontSize: 11, color: "#4B5563", borderColor: "rgba(31,107,58,0.15)" }}>
                  <Download size={12} />
                  Download PDF
                </button>
                <button className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-white" style={{ fontSize: 11, background: "#1F6B3A" }}>
                  <Send size={12} />
                  Send Report
                </button>
              </>
            )}
          </div>
        </div>

        {/* Preview */}
        <div className="flex-1 overflow-auto p-6">
          {!generated ? (
            <div className="flex flex-col items-center justify-center h-full" style={{ color: "#9CA3AF" }}>
              <FileText size={48} style={{ marginBottom: 16, opacity: 0.3 }} />
              <div style={{ fontSize: 14, fontWeight: 600, color: "#6B7280" }}>Select a template and click Generate</div>
              <div style={{ fontSize: 12, color: "#9CA3AF", marginTop: 6 }}>Your report preview will appear here</div>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto bg-white rounded-2xl border overflow-hidden shadow-lg" style={{ borderColor: "rgba(31,107,58,0.12)" }}>
              {/* Report header */}
              <div className="px-8 py-6" style={{ background: "linear-gradient(135deg, #1F6B3A, #2E8B57)" }}>
                <div className="flex items-start justify-between">
                  <div>
                    <div style={{ fontSize: 10, color: "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Odisha Forest Department</div>
                    <div style={{ fontSize: 20, fontWeight: 800, color: "#fff", marginTop: 4 }}>{selectedTemplate.name}</div>
                    <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", marginTop: 4 }}>Redhakhol Forest Division · {dateRange} · {selectedRange}</div>
                  </div>
                  <div className="text-right">
                    <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)" }}>Report ID</div>
                    <div style={{ fontSize: 12, fontFamily: "monospace", color: "rgba(255,255,255,0.9)" }}>RKH-2026-06-001</div>
                    <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", marginTop: 6 }}>Generated</div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.9)" }}>Jun 12, 2026</div>
                  </div>
                </div>
              </div>

              {/* Report body */}
              <div className="px-8 py-6">
                {/* Executive summary */}
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1F2937", marginBottom: 8 }}>Executive Summary</div>
                <div className="rounded-xl p-4 border mb-6" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#F7F9F7", fontSize: 12, color: "#4B5563", lineHeight: 1.7 }}>
                  The {selectedTemplate.name} for Redhakhol Forest Division covers the period {dateRange} across {selectedRange.toLowerCase()}.
                  A total of <strong>3,128 forest assets</strong> are tracked across 5 ranges. Overall asset health score stands at <strong>74%</strong>,
                  with 4.2% assets in critical condition requiring immediate attention. Patrol coverage has improved by <strong>3% to 84%</strong>,
                  approaching the 85% target. <strong>22 boundary violations</strong> were recorded, a marginal increase over May 2026.
                </div>

                {/* KPI grid */}
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1F2937", marginBottom: 8 }}>Key Performance Indicators</div>
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[
                    { label: "Total Assets", value: "3,128", color: "#1F6B3A" },
                    { label: "Asset Health", value: "74%", color: "#10B981" },
                    { label: "Patrol Coverage", value: "84%", color: "#3B82F6" },
                    { label: "Violations", value: "22", color: "#EF4444" },
                    { label: "Road Health", value: "68%", color: "#D97706" },
                    { label: "Plantation Area", value: "2,420 ha", color: "#2E8B57" },
                  ].map(({ label, value, color }) => (
                    <div key={label} className="rounded-xl p-3 border text-center" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
                      <div style={{ fontSize: 20, fontWeight: 800, color }}>{value}</div>
                      <div style={{ fontSize: 10, color: "#6B7280" }}>{label}</div>
                    </div>
                  ))}
                </div>

                {/* Map placeholder */}
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1F2937", marginBottom: 8 }}>Asset Condition Map</div>
                <div className="rounded-xl overflow-hidden border mb-6" style={{ borderColor: "rgba(31,107,58,0.1)", height: 160 }}>
                  <svg width="100%" height="100%" viewBox="0 0 100 60" preserveAspectRatio="xMidYMid slice">
                    <rect width="100" height="60" fill="#3D6B38" />
                    <ellipse cx="35" cy="22" rx="28" ry="16" fill="#1A3D1A" opacity="0.8" />
                    <ellipse cx="70" cy="18" rx="22" ry="12" fill="#1E4D1E" opacity="0.7" />
                    <ellipse cx="52" cy="44" rx="24" ry="14" fill="#1A3D1A" opacity="0.65" />
                    <rect x="8" y="5" width="84" height="50" rx="2" fill="none" stroke="#1F6B3A" strokeWidth="0.8" opacity="0.9" />
                    <circle cx="28" cy="22" r="2" fill="#10B981" stroke="#fff" strokeWidth="0.5" />
                    <circle cx="52" cy="16" r="2" fill="#F59E0B" stroke="#fff" strokeWidth="0.5" />
                    <circle cx="68" cy="38" r="2" fill="#EF4444" stroke="#fff" strokeWidth="0.5" />
                    <circle cx="82" cy="22" r="1.5" fill="#10B981" stroke="#fff" strokeWidth="0.5" />
                    <circle cx="38" cy="46" r="1.5" fill="#F59E0B" stroke="#fff" strokeWidth="0.5" />
                    <text x="50" y="57" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="3">Redhakhol Forest Division — Asset Condition Overview</text>
                  </svg>
                </div>

                {/* Range breakdown */}
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1F2937", marginBottom: 8 }}>Range-wise Breakdown</div>
                <table className="w-full mb-6" style={{ fontSize: 11 }}>
                  <thead>
                    <tr style={{ background: "#F7F9F7" }}>
                      {["Range", "Total Assets", "Good", "Fair", "Poor/Critical", "Health Score"].map((h) => (
                        <th key={h} className="px-3 py-2 text-left" style={{ fontSize: 10, fontWeight: 700, color: "#6B7280" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Padampur", "412", "312", "68", "32", "76%"],
                      ["Barpali", "387", "278", "82", "27", "72%"],
                      ["Sonepur", "334", "241", "72", "21", "72%"],
                      ["Titilagarh", "298", "198", "78", "22", "66%"],
                      ["Bargarh", "421", "312", "82", "27", "74%"],
                    ].map(([range, ...vals]) => (
                      <tr key={range} className="border-t" style={{ borderColor: "rgba(31,107,58,0.07)" }}>
                        <td className="px-3 py-2" style={{ fontWeight: 500, color: "#1F2937" }}>{range}</td>
                        {vals.map((v, i) => (
                          <td key={i} className="px-3 py-2" style={{ color: "#6B7280" }}>{v}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Recommendations */}
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1F2937", marginBottom: 8 }}>Recommendations</div>
                <div className="flex flex-col gap-2">
                  {[
                    { text: "Immediate repair of 24 critical assets — prioritize Watch Towers and Check Gates", severity: "high" },
                    { text: "Increase night patrol frequency in Sonepur Range to address coverage gap (74%)", severity: "medium" },
                    { text: "Schedule quarterly inspection for 86 km of road network in poor condition", severity: "medium" },
                    { text: "Deploy 3 additional GPS-enabled patrol devices to Bargarh Range", severity: "low" },
                  ].map((rec, i) => (
                    <div key={i} className="flex items-start gap-2 rounded-xl px-3 py-2 border" style={{ borderColor: rec.severity === "high" ? "#FECACA" : rec.severity === "medium" ? "#FDE68A" : "rgba(31,107,58,0.1)", background: rec.severity === "high" ? "#FEF2F2" : rec.severity === "medium" ? "#FFFBEB" : "#F7F9F7" }}>
                      <AlertTriangle size={11} style={{ color: rec.severity === "high" ? "#DC2626" : rec.severity === "medium" ? "#D97706" : "#6B7280", marginTop: 2, flexShrink: 0 }} />
                      <span style={{ fontSize: 11, color: "#4B5563" }}>{rec.text}</span>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="mt-6 pt-4 border-t flex justify-between items-center" style={{ borderColor: "rgba(31,107,58,0.1)", fontSize: 10, color: "#9CA3AF" }}>
                  <span>Generated by VanDrishti GIS Platform</span>
                  <span>Redhakhol Forest Division · Page 1 of {sections.filter((s) => s.included).length * 2}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right: Recent reports */}
      <div className="flex flex-col border-l" style={{ width: 280, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="px-4 py-4 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>Recent Reports</div>
          <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2 }}>{recentReports.length} reports</div>
        </div>
        <div className="flex-1 overflow-y-auto p-3">
          {recentReports.map((report) => {
            const sc = statusColors[report.status];
            return (
              <div key={report.id} className="rounded-xl p-3 mb-2 border" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#F7F9F7" }}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="rounded-full px-2 py-0.5" style={{ fontSize: 9, background: sc.bg, color: sc.text, fontWeight: 600 }}>{sc.label}</span>
                  {report.status === "sent" && (
                    <span style={{ fontSize: 9, color: "#9CA3AF" }}>{report.recipients} recipients</span>
                  )}
                </div>
                <div style={{ fontSize: 11, fontWeight: 600, color: "#1F2937" }}>{report.name}</div>
                <div style={{ fontSize: 10, color: "#6B7280" }}>{report.range} · {report.pages} pages</div>
                <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 2 }}>{report.date} · {report.generatedBy}</div>
                <div className="flex gap-1 mt-2">
                  <button className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs border hover:bg-green-50 transition-colors" style={{ color: "#4B5563", borderColor: "rgba(31,107,58,0.15)" }}>
                    <Eye size={10} />
                    View
                  </button>
                  <button className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs border hover:bg-green-50 transition-colors" style={{ color: "#4B5563", borderColor: "rgba(31,107,58,0.15)" }}>
                    <Download size={10} />
                    PDF
                  </button>
                  {report.status !== "sent" && (
                    <button className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs" style={{ background: "#1F6B3A", color: "#fff" }}>
                      <Send size={10} />
                      Send
                    </button>
                  )}
                </div>
              </div>
            );
          })}
          <button className="w-full flex items-center justify-center gap-1.5 rounded-xl py-2.5 border-2 border-dashed mt-1 hover:bg-green-50 transition-colors" style={{ borderColor: "rgba(31,107,58,0.2)", fontSize: 11, color: "#1F6B3A" }}>
            <Plus size={12} />
            Schedule Report
          </button>
        </div>
      </div>
    </div>
  );
}
