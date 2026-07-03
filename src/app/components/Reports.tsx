import { useState } from "react";
import { FileText, Download, Eye, Filter, BarChart3, Calendar, Plus, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const reports = [
  { id: "RPT001", title: "Monthly Plantation Progress — May 2026", type: "Plantation", generatedBy: "VanDrishti AI", date: "Jun 1, 2026", size: "4.2 MB", pages: 14, status: "published", downloads: 8 },
  { id: "RPT002", title: "Quarterly Nursery Health Assessment Q1 2026", type: "Nursery", generatedBy: "Meena Nayak (ACF)", date: "Apr 15, 2026", size: "6.8 MB", pages: 22, status: "published", downloads: 15 },
  { id: "RPT003", title: "Annual Forest Coverage Report 2025-26", type: "GIS", generatedBy: "Rajendra Panda (DFO)", date: "Mar 31, 2026", size: "12.4 MB", pages: 48, status: "published", downloads: 32 },
  { id: "RPT004", title: "Asset Condition Survey — All Ranges", type: "Assets", generatedBy: "Bijay Sahu", date: "May 20, 2026", size: "3.1 MB", pages: 18, status: "published", downloads: 5 },
  { id: "RPT005", title: "Patrol Coverage Analysis — Q1 2026", type: "Patrolling", generatedBy: "VanDrishti AI", date: "Apr 5, 2026", size: "2.8 MB", pages: 12, status: "published", downloads: 7 },
  { id: "RPT006", title: "Seedling Survival Monthly Analysis — June 2026", type: "Nursery", generatedBy: "Generating...", date: "Jun 12, 2026", size: "—", pages: 0, status: "generating", downloads: 0 },
];

const monthlyData = [
  { month: "Jan", reports: 8 },
  { month: "Feb", reports: 11 },
  { month: "Mar", reports: 14 },
  { month: "Apr", reports: 9 },
  { month: "May", reports: 13 },
  { month: "Jun", reports: 6 },
];

const typeColors: Record<string, { bg: string; color: string }> = {
  Plantation: { bg: "#E8F5ED", color: "#1F6B3A" },
  Nursery: { bg: "#E8F5ED", color: "#2E8B57" },
  GIS: { bg: "#EFF6FF", color: "#2563EB" },
  Assets: { bg: "#FFFBEB", color: "#D97706" },
  Patrolling: { bg: "#F5F3FF", color: "#7C3AED" },
};

const templates = [
  { name: "Nursery Monthly Health", icon: "🌱", type: "Nursery" },
  { name: "Plantation Progress", icon: "🌳", type: "Plantation" },
  { name: "Asset Condition Report", icon: "📦", type: "Assets" },
  { name: "Patrol Coverage Summary", icon: "🛡️", type: "Patrolling" },
  { name: "GIS Forest Analysis", icon: "🗺️", type: "GIS" },
  { name: "Custom Report", icon: "📝", type: "Custom" },
];

export function Reports() {
  const [filter, setFilter] = useState("all");

  const filtered = reports.filter((r) => filter === "all" || r.type === filter);

  return (
    <div className="flex flex-col h-full overflow-y-auto p-6 gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "#1F2937" }}>Reports & Analytics</h1>
          <p style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>61 reports generated this year</p>
        </div>
        <button
          className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-white"
          style={{ background: "linear-gradient(135deg,#1F6B3A,#2E8B57)", fontSize: 13 }}
        >
          <Plus size={15} />
          Generate Report
        </button>
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 300px" }}>
        <div className="flex flex-col gap-4">
          {/* Filter */}
          <div className="flex gap-1 flex-wrap">
            {["all", "Nursery", "Plantation", "GIS", "Assets", "Patrolling"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="rounded-lg px-3 py-1.5 border capitalize transition-all"
                style={{
                  fontSize: 12,
                  background: filter === f ? "#E8F5ED" : "#fff",
                  color: filter === f ? "#1F6B3A" : "#6B7280",
                  borderColor: filter === f ? "rgba(31,107,58,0.3)" : "rgba(31,107,58,0.1)",
                  fontWeight: filter === f ? 600 : 400,
                }}
              >
                {f === "all" ? "All Reports" : f}
              </button>
            ))}
          </div>

          {/* Report list */}
          <div className="rounded-2xl border overflow-hidden" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            {filtered.map((report, i) => {
              const tc = typeColors[report.type] || { bg: "#F3F4F6", color: "#6B7280" };
              return (
                <div
                  key={report.id}
                  className="flex items-center gap-4 px-5 py-4 hover:bg-green-50 transition-colors cursor-pointer"
                  style={{ borderBottom: i < filtered.length - 1 ? "1px solid rgba(31,107,58,0.06)" : "none" }}
                >
                  <div
                    className="flex items-center justify-center rounded-xl shrink-0"
                    style={{ width: 44, height: 44, background: tc.bg }}
                  >
                    <FileText size={20} style={{ color: tc.color }} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div style={{ fontSize: 13, fontWeight: 500, color: "#1F2937" }}>{report.title}</div>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, background: tc.bg, color: tc.color }}>
                        {report.type}
                      </span>
                      <span style={{ fontSize: 11, color: "#9CA3AF" }}>By {report.generatedBy}</span>
                      <span style={{ fontSize: 11, color: "#9CA3AF" }}>
                        <Calendar size={10} style={{ display: "inline", marginRight: 2 }} />
                        {report.date}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    {report.status === "generating" ? (
                      <span
                        className="flex items-center gap-1.5 rounded-full px-3 py-1"
                        style={{ fontSize: 11, background: "#FFFBEB", color: "#D97706" }}
                      >
                        <div
                          className="rounded-full"
                          style={{ width: 6, height: 6, background: "#F59E0B", animation: "pulse 1s infinite" }}
                        />
                        Generating...
                      </span>
                    ) : (
                      <>
                        <div className="text-right">
                          <div style={{ fontSize: 12, color: "#6B7280" }}>{report.size}</div>
                          <div style={{ fontSize: 10, color: "#9CA3AF" }}>{report.pages} pages</div>
                        </div>
                        <div className="flex gap-1">
                          <button className="p-1.5 rounded-lg hover:bg-green-100 transition-colors">
                            <Eye size={14} style={{ color: "#1F6B3A" }} />
                          </button>
                          <button className="p-1.5 rounded-lg hover:bg-green-100 transition-colors">
                            <Download size={14} style={{ color: "#6B7280" }} />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Report chart */}
          <div className="rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Reports Generated (2026)</div>
            <ResponsiveContainer width="100%" height={150}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Bar key="reports" dataKey="reports" fill="#1F6B3A" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right panel */}
        <div className="flex flex-col gap-4">
          {/* Quick generate */}
          <div className="rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 size={15} style={{ color: "#1F6B3A" }} />
              <span style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Quick Generate</span>
            </div>
            <div className="flex flex-col gap-2">
              {templates.map((t, i) => (
                <button
                  key={i}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 border text-left hover:bg-green-50 transition-colors"
                  style={{ borderColor: "rgba(31,107,58,0.1)", background: "#FAFAFA" }}
                >
                  <span style={{ fontSize: 16 }}>{t.icon}</span>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 500, color: "#1F2937" }}>{t.name}</div>
                    <div style={{ fontSize: 10, color: "#9CA3AF" }}>{t.type}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Report Stats</div>
            {[
              { label: "This month", value: "13 reports" },
              { label: "AI Generated", value: "8 reports" },
              { label: "Total downloads", value: "67" },
              { label: "Scheduled reports", value: "4 active" },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between py-2 border-b last:border-0" style={{ borderColor: "rgba(31,107,58,0.06)" }}>
                <span style={{ fontSize: 12, color: "#6B7280" }}>{label}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@keyframes pulse { 0%,100%{ opacity:1;} 50%{ opacity:0.5;} }`}</style>
    </div>
  );
}
