import { useState } from "react";
import { FileText, Download, BarChart3, FileSpreadsheet, Plus } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from "recharts";

const reports = [
  { id: "NR001", title: "Nursery Production Report — May 2026", type: "Production", generated: "Jun 1, 2026", size: "3.4 MB", pages: 12, by: "VanDrishti AI", downloads: 14 },
  { id: "NR002", title: "Scheme-wise Seedling Report Q1 2026", type: "Scheme", generated: "Apr 5, 2026", size: "2.8 MB", pages: 18, by: "Meena Nayak (ACF)", downloads: 9 },
  { id: "NR003", title: "Species Availability Register — Jun 2026", type: "Species", generated: "Jun 12, 2026", size: "1.6 MB", pages: 8, by: "VanDrishti AI", downloads: 3 },
  { id: "NR004", title: "Dispatch Register 2025-26", type: "Dispatch", generated: "Apr 1, 2026", size: "4.2 MB", pages: 24, by: "Santosh Nayak", downloads: 22 },
  { id: "NR005", title: "Mortality Analysis — Naktideul Nursery", type: "Mortality", generated: "Jun 8, 2026", size: "1.2 MB", pages: 6, by: "Bijay Sahu (Forester)", downloads: 6 },
  { id: "NR006", title: "Division Survival Analysis 2025-26", type: "Survival", generated: "Mar 31, 2026", size: "5.6 MB", pages: 32, by: "Rajendra Panda (DFO)", downloads: 38 },
];

const typeColors: Record<string, string> = {
  Production: "#1F6B3A",
  Scheme: "#2E8B57",
  Species: "#D4A017",
  Dispatch: "#7C3AED",
  Mortality: "#DC2626",
  Survival: "#3B82F6",
};

const productionData = [
  { month: "Jan", CAMPA: 180000, MGNREGS: 120000, StatePlan: 80000 },
  { month: "Feb", CAMPA: 210000, MGNREGS: 110000, StatePlan: 90000 },
  { month: "Mar", CAMPA: 280000, MGNREGS: 160000, StatePlan: 120000 },
  { month: "Apr", CAMPA: 260000, MGNREGS: 140000, StatePlan: 110000 },
  { month: "May", CAMPA: 320000, MGNREGS: 180000, StatePlan: 140000 },
  { month: "Jun", CAMPA: 290000, MGNREGS: 160000, StatePlan: 130000 },
];

const speciesAvailability = [
  { name: "Sal", available: 620000, color: "#1F6B3A" },
  { name: "Teak", available: 380000, color: "#2E8B57" },
  { name: "Bamboo", available: 310000, color: "#D4A017" },
  { name: "Neem", available: 180000, color: "#3B82F6" },
  { name: "Eucalyptus", available: 280000, color: "#7C3AED" },
  { name: "Mahua", available: 140000, color: "#EA580C" },
  { name: "Others", available: 490000, color: "#9CA3AF" },
];

const survivalTrend = [
  { year: "2022-23", rate: 79 },
  { year: "2023-24", rate: 83 },
  { year: "2024-25", rate: 85 },
  { year: "2025-26", rate: 87 },
];

export function NurseryReports() {
  const [activeChart, setActiveChart] = useState<"production" | "species" | "survival">("production");

  return (
    <div className="flex flex-col h-full overflow-y-auto p-6 gap-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#1F2937" }}>Nursery Reports & Analytics</h2>
          <p style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Comprehensive reporting for nursery operations and performance</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-white" style={{ background: "linear-gradient(135deg,#1F6B3A,#2E8B57)", fontSize: 13 }}>
            <Plus size={15} />
            Generate Report
          </button>
        </div>
      </div>

      {/* Charts section */}
      <div className="rounded-2xl border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: "#1F2937" }}>Analytics</span>
          <div className="flex gap-1">
            {(["production", "species", "survival"] as const).map((tab) => (
              <button key={tab} onClick={() => setActiveChart(tab)} className="rounded-lg px-3 py-1.5 capitalize transition-all" style={{ fontSize: 12, background: activeChart === tab ? "#E8F5ED" : "transparent", color: activeChart === tab ? "#1F6B3A" : "#6B7280", fontWeight: activeChart === tab ? 600 : 400 }}>
                {tab === "production" ? "Scheme Production" : tab === "species" ? "Species Availability" : "Survival Trend"}
              </button>
            ))}
          </div>
        </div>
        <div className="p-5">
          {activeChart === "production" && (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={productionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}K`} />
                <Tooltip formatter={(v: number) => [`${(v / 1000).toFixed(0)}K`, ""]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                <Bar key="CAMPA" dataKey="CAMPA" fill="#1F6B3A" radius={[3, 3, 0, 0]} />
                <Bar key="MGNREGS" dataKey="MGNREGS" fill="#D4A017" radius={[3, 3, 0, 0]} />
                <Bar key="StatePlan" dataKey="StatePlan" fill="#3B82F6" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
          {activeChart === "species" && (
            <div className="flex items-center gap-8">
              <PieChart width={200} height={200}>
                <Pie data={speciesAvailability} cx="50%" cy="50%" innerRadius={50} outerRadius={90} dataKey="available" stroke="none">
                  {speciesAvailability.map((s) => <Cell key={s.name} fill={s.color} />)}
                </Pie>
                <Tooltip formatter={(v: number) => [`${(v / 1000).toFixed(0)}K`, "Available"]} contentStyle={{ fontSize: 11, borderRadius: 8 }} />
              </PieChart>
              <div className="flex flex-col gap-2 flex-1">
                {speciesAvailability.map((s) => (
                  <div key={s.name} className="flex items-center gap-3">
                    <div className="rounded-sm shrink-0" style={{ width: 12, height: 12, background: s.color }} />
                    <span style={{ fontSize: 12, color: "#6B7280", flex: 1 }}>{s.name}</span>
                    <div className="flex-1 rounded-full overflow-hidden" style={{ height: 5, background: "#F0F4F1", maxWidth: 120 }}>
                      <div style={{ width: `${Math.round(s.available / 620000 * 100)}%`, height: "100%", background: s.color }} />
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#1F2937", width: 40, textAlign: "right" }}>{(s.available / 1000).toFixed(0)}K</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeChart === "survival" && (
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={survivalTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                <XAxis dataKey="year" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} domain={[70, 95]} tickFormatter={(v) => `${v}%`} />
                <Tooltip formatter={(v: number) => [`${v}%`, "Survival Rate"]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Line key="rate" type="monotone" dataKey="rate" stroke="#1F6B3A" strokeWidth={3} dot={{ fill: "#1F6B3A", r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Report list */}
      <div className="rounded-2xl border overflow-hidden" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        {reports.map((r, i) => {
          const tc = typeColors[r.type] || "#6B7280";
          return (
            <div
              key={r.id}
              className="flex items-center gap-4 px-5 py-4 hover:bg-green-50 transition-colors cursor-pointer"
              style={{ borderBottom: i < reports.length - 1 ? "1px solid rgba(31,107,58,0.06)" : "none" }}
            >
              <div className="flex items-center justify-center rounded-xl shrink-0" style={{ width: 44, height: 44, background: tc + "15" }}>
                <FileText size={20} style={{ color: tc }} />
              </div>
              <div className="flex-1 min-w-0">
                <div style={{ fontSize: 13, fontWeight: 500, color: "#1F2937" }}>{r.title}</div>
                <div className="flex items-center gap-3 mt-1">
                  <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, background: tc + "15", color: tc }}>{r.type}</span>
                  <span style={{ fontSize: 11, color: "#9CA3AF" }}>By {r.by} · {r.generated}</span>
                </div>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <div className="text-right">
                  <div style={{ fontSize: 12, color: "#6B7280" }}>{r.size}</div>
                  <div style={{ fontSize: 10, color: "#9CA3AF" }}>{r.pages} pages</div>
                </div>
                <div className="flex gap-1">
                  <button className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 border hover:bg-green-50 transition-colors" style={{ fontSize: 11, color: "#1F6B3A", borderColor: "rgba(31,107,58,0.2)" }}>
                    <FileSpreadsheet size={12} />
                    Excel
                  </button>
                  <button className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 border hover:bg-green-50 transition-colors" style={{ fontSize: 11, color: "#4B5563", borderColor: "rgba(31,107,58,0.15)" }}>
                    <Download size={12} />
                    PDF
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
