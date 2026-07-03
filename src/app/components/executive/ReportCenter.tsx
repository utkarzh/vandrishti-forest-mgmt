import { useState } from "react";
import {
  FileText, Download, Calendar, Filter, Search, Plus,
  BarChart3, Table, Map, Camera, LayoutDashboard, Brain,
  ChevronRight, Clock, CheckCircle, Star
} from "lucide-react";

const reportCategories = [
  {
    id: "daily", label: "Daily Reports", icon: "📋", count: 7, color: "#1F6B3A", bg: "#E8F5ED",
    reports: [
      { name: "Daily Operations Summary", generated: "Today 08:00", status: "ready", size: "2.1 MB" },
      { name: "Daily Patrol Report", generated: "Today 07:30", status: "ready", size: "1.4 MB" },
      { name: "Field Activity Log", generated: "Today 08:30", status: "generating", size: "—" },
    ]
  },
  {
    id: "weekly", label: "Weekly Reports", icon: "📊", count: 5, color: "#3B82F6", bg: "#EFF6FF",
    reports: [
      { name: "Weekly DFO Briefing", generated: "Mon 09:00", status: "ready", size: "5.8 MB" },
      { name: "Weekly Patrol Analysis", generated: "Mon 09:30", status: "ready", size: "3.2 MB" },
    ]
  },
  {
    id: "monthly", label: "Monthly Reports", icon: "📅", count: 8, color: "#8B5CF6", bg: "#F5F3FF",
    reports: [
      { name: "Monthly Division Review", generated: "01 Jun", status: "ready", size: "12.4 MB" },
      { name: "Monthly Nursery Summary", generated: "01 Jun", status: "ready", size: "8.1 MB" },
    ]
  },
  {
    id: "nursery", label: "Nursery Reports", icon: "🌱", count: 4, color: "#059669", bg: "#ECFDF5",
    reports: [
      { name: "Species Production Report", generated: "10 Jun", status: "ready", size: "3.4 MB" },
      { name: "Nursery Performance Summary", generated: "10 Jun", status: "ready", size: "4.2 MB" },
    ]
  },
  {
    id: "patrol", label: "Patrol Reports", icon: "🛡️", count: 6, color: "#F59E0B", bg: "#FFFBEB",
    reports: [
      { name: "Patrol Coverage Analysis", generated: "11 Jun", status: "ready", size: "2.8 MB" },
      { name: "Missed Patrol Report", generated: "11 Jun", status: "ready", size: "1.1 MB" },
    ]
  },
  {
    id: "asset", label: "Asset Reports", icon: "🏗️", count: 5, color: "#DC2626", bg: "#FEF2F2",
    reports: [
      { name: "Asset Health Report", generated: "09 Jun", status: "ready", size: "6.3 MB" },
      { name: "Maintenance Backlog Report", generated: "09 Jun", status: "ready", size: "2.9 MB" },
    ]
  },
  {
    id: "inspection", label: "Inspection Reports", icon: "🔍", count: 4, color: "#0284C7", bg: "#E0F2FE",
    reports: [
      { name: "Inspection Compliance Report", generated: "08 Jun", status: "ready", size: "3.7 MB" },
    ]
  },
  {
    id: "compliance", label: "Compliance Reports", icon: "✅", count: 3, color: "#7C3AED", bg: "#F5F3FF",
    reports: [
      { name: "Governance Compliance Summary", generated: "07 Jun", status: "ready", size: "4.1 MB" },
    ]
  },
  {
    id: "executive", label: "Executive Briefings", icon: "👔", count: 4, color: "#B45309", bg: "#FEF3C7",
    reports: [
      { name: "Weekly DFO Briefing", generated: "Mon 09:00", status: "ready", size: "8.2 MB" },
      { name: "Monthly Division Review", generated: "01 Jun", status: "ready", size: "15.4 MB" },
    ]
  },
];

const builderComponents = [
  { id: "chart", label: "Chart", icon: BarChart3, color: "#1F6B3A" },
  { id: "table", label: "Table", icon: Table, color: "#3B82F6" },
  { id: "map", label: "Map", icon: Map, color: "#8B5CF6" },
  { id: "photo", label: "Photo", icon: Camera, color: "#F59E0B" },
  { id: "kpi", label: "KPI Card", icon: LayoutDashboard, color: "#EC4899" },
  { id: "ai", label: "AI Summary", icon: Brain, color: "#0284C7" },
];

const exportFormats = [
  { id: "pdf", label: "PDF", icon: "📄" },
  { id: "excel", label: "Excel", icon: "📊" },
  { id: "ppt", label: "PowerPoint", icon: "📑" },
  { id: "word", label: "Word", icon: "📝" },
];

const executiveBriefings = [
  { name: "Weekly DFO Briefing", subtitle: "Division overview · Alerts · Recommendations", pages: 12, generated: "Today 09:00", rating: 5 },
  { name: "Monthly Division Review", subtitle: "Full division analytics · Trends · Next steps", pages: 34, generated: "01 Jun", rating: 5 },
  { name: "Nursery Performance Summary", subtitle: "Production · Survival · Dispatch · Species mix", pages: 18, generated: "01 Jun", rating: 4 },
  { name: "Asset Health Review", subtitle: "Condition scores · Maintenance backlog · Risk", pages: 22, generated: "01 Jun", rating: 4 },
];

export function ReportCenter() {
  const [activeTab, setActiveTab] = useState<"library" | "builder" | "briefings">("library");
  const [selectedCat, setSelectedCat] = useState("daily");
  const [searchQuery, setSearchQuery] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [builderItems, setBuilderItems] = useState<string[]>([]);

  const selectedCategory = reportCategories.find(c => c.id === selectedCat);

  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>Report Center</div>
            <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Report library · Builder · Executive briefings · Export</div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-white"
            style={{ background: "linear-gradient(135deg, #1F6B3A, #2E8B57)", fontSize: 13 }}>
            <Plus size={14} />
            New Report
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: "#F3F4F6", width: "fit-content" }}>
          {[
            { id: "library", label: "Report Library" },
            { id: "builder", label: "Report Builder" },
            { id: "briefings", label: "Executive Briefings" },
          ].map(tab => (
            <button key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className="px-5 py-2 rounded-lg transition-all"
              style={{
                background: activeTab === tab.id ? "#fff" : "transparent",
                color: activeTab === tab.id ? "#1F6B3A" : "#6B7280",
                fontWeight: activeTab === tab.id ? 600 : 400,
                fontSize: 13,
                boxShadow: activeTab === tab.id ? "0 1px 4px rgba(0,0,0,0.08)" : "none"
              }}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Report Library */}
        {activeTab === "library" && (
          <div className="grid grid-cols-4 gap-5">
            {/* Category sidebar */}
            <div className="rounded-xl p-4" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#9CA3AF", marginBottom: 10, textTransform: "uppercase", letterSpacing: 0.5 }}>
                Categories
              </div>
              <div className="space-y-1">
                {reportCategories.map(cat => (
                  <button key={cat.id} onClick={() => setSelectedCat(cat.id)}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all"
                    style={{
                      background: selectedCat === cat.id ? cat.bg : "transparent",
                      color: selectedCat === cat.id ? cat.color : "#374151",
                    }}>
                    <span style={{ fontSize: 14 }}>{cat.icon}</span>
                    <span style={{ fontSize: 12, fontWeight: selectedCat === cat.id ? 600 : 400 }}>{cat.label}</span>
                    <span style={{ marginLeft: "auto", fontSize: 11, background: selectedCat === cat.id ? cat.color : "#F3F4F6", color: selectedCat === cat.id ? "#fff" : "#9CA3AF", padding: "1px 6px", borderRadius: 20, fontWeight: 600 }}>
                      {cat.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Report list */}
            <div className="col-span-3 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex-1 flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "#fff", border: "1px solid #E5E7EB" }}>
                  <Search size={14} style={{ color: "#9CA3AF" }} />
                  <input placeholder="Search reports…" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                    style={{ border: "none", outline: "none", fontSize: 13, color: "#374151", width: "100%", background: "transparent" }} />
                </div>
                <button className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: "#fff", border: "1px solid #E5E7EB", fontSize: 13, color: "#374151" }}>
                  <Filter size={14} />
                  Filter
                </button>
                <button className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: "#fff", border: "1px solid #E5E7EB", fontSize: 13, color: "#374151" }}>
                  <Calendar size={14} />
                  Date Range
                </button>
              </div>

              <div className="rounded-xl" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", overflow: "hidden" }}>
                <div className="px-5 py-4" style={{ borderBottom: "1px solid #F3F4F6" }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>{selectedCategory?.label}</div>
                </div>
                <div>
                  {selectedCategory?.reports.map((r, i) => (
                    <div key={i} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-all"
                      style={{ borderBottom: "1px solid #F9FAFB" }}>
                      <FileText size={18} style={{ color: selectedCategory.color, flexShrink: 0 }} />
                      <div className="flex-1">
                        <div style={{ fontSize: 13, fontWeight: 500, color: "#111827" }}>{r.name}</div>
                        <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2 }}>Generated: {r.generated} · {r.size}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        {r.status === "ready" ? (
                          <span style={{ fontSize: 11, background: "#ECFDF5", color: "#059669", padding: "2px 7px", borderRadius: 20, fontWeight: 500 }}>Ready</span>
                        ) : (
                          <span style={{ fontSize: 11, background: "#FFFBEB", color: "#D97706", padding: "2px 7px", borderRadius: 20, fontWeight: 500 }}>Generating…</span>
                        )}
                        {r.status === "ready" && (
                          <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-white" style={{ background: "#1F6B3A", fontSize: 11 }}>
                            <Download size={12} />
                            Download
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Report Builder */}
        {activeTab === "builder" && (
          <div className="grid grid-cols-3 gap-5">
            <div className="space-y-4">
              <div className="rounded-xl p-4" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#111827", marginBottom: 12 }}>Components</div>
                <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 10 }}>Drag to add to your report</div>
                <div className="grid grid-cols-2 gap-2">
                  {builderComponents.map((comp) => {
                    const Icon = comp.icon;
                    return (
                      <button key={comp.id}
                        draggable
                        onClick={() => setBuilderItems(prev => [...prev, comp.id])}
                        className="flex flex-col items-center gap-2 p-3 rounded-lg transition-all hover:shadow-md"
                        style={{ background: "#FAFAFA", border: "1px solid #F3F4F6", cursor: "grab" }}>
                        <Icon size={18} style={{ color: comp.color }} />
                        <span style={{ fontSize: 11, color: "#374151" }}>{comp.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl p-4" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#111827", marginBottom: 12 }}>Export Format</div>
                <div className="grid grid-cols-2 gap-2">
                  {exportFormats.map((fmt) => (
                    <button key={fmt.id} className="flex items-center gap-2 p-2 rounded-lg transition-all hover:bg-green-50"
                      style={{ background: "#FAFAFA", border: "1px solid #F3F4F6" }}>
                      <span style={{ fontSize: 16 }}>{fmt.icon}</span>
                      <span style={{ fontSize: 12, color: "#374151" }}>{fmt.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-span-2">
              <div
                className="rounded-xl min-h-96 flex flex-col"
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={() => setDragOver(false)}
                style={{
                  background: dragOver ? "#E8F5ED" : "#fff",
                  border: `2px dashed ${dragOver ? "#1F6B3A" : "#E5E7EB"}`,
                  boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                  transition: "all 0.2s",
                  padding: 20,
                }}>
                {builderItems.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center" style={{ color: "#9CA3AF", textAlign: "center" }}>
                    <LayoutDashboard size={40} style={{ marginBottom: 12, opacity: 0.4 }} />
                    <div style={{ fontSize: 14, fontWeight: 500 }}>Click components to build your report</div>
                    <div style={{ fontSize: 12, marginTop: 4 }}>Add charts, tables, maps, KPIs, and AI summaries</div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#111827", marginBottom: 8 }}>Report Canvas</div>
                    {builderItems.map((item, i) => {
                      const comp = builderComponents.find(c => c.id === item);
                      if (!comp) return null;
                      const Icon = comp.icon;
                      return (
                        <div key={i} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: "#FAFAFA", border: "1px solid #F3F4F6" }}>
                          <Icon size={16} style={{ color: comp.color }} />
                          <span style={{ fontSize: 13, color: "#374151" }}>{comp.label} Block</span>
                          <button onClick={() => setBuilderItems(prev => prev.filter((_, idx) => idx !== i))}
                            style={{ marginLeft: "auto", fontSize: 11, color: "#DC2626" }}>Remove</button>
                        </div>
                      );
                    })}
                    <button className="w-full py-2 rounded-lg text-white mt-4" style={{ background: "linear-gradient(135deg, #1F6B3A, #2E8B57)", fontSize: 13 }}>
                      <Download size={14} style={{ display: "inline", marginRight: 6 }} />
                      Generate & Export Report
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Executive Briefings */}
        {activeTab === "briefings" && (
          <div className="grid grid-cols-2 gap-4">
            {executiveBriefings.map((b, i) => (
              <div key={i} className="rounded-xl overflow-hidden" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div className="p-5" style={{ background: "linear-gradient(135deg, #0F3D20, #1F6B3A)" }}>
                  <div className="flex items-start justify-between">
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>{b.name}</div>
                      <div style={{ fontSize: 12, color: "#86EFAC", marginTop: 4 }}>{b.subtitle}</div>
                    </div>
                    <span style={{ fontSize: 11, background: "rgba(255,255,255,0.15)", color: "#fff", padding: "2px 8px", borderRadius: 20 }}>
                      {b.pages} pages
                    </span>
                  </div>
                  <div className="flex items-center gap-1 mt-3">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} size={12} style={{ color: s < b.rating ? "#FCD34D" : "rgba(255,255,255,0.3)", fill: s < b.rating ? "#FCD34D" : "none" }} />
                    ))}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock size={13} style={{ color: "#9CA3AF" }} />
                    <span style={{ fontSize: 12, color: "#9CA3AF" }}>Generated: {b.generated}</span>
                    <CheckCircle size={13} style={{ color: "#10B981", marginLeft: 8 }} />
                    <span style={{ fontSize: 12, color: "#10B981" }}>Ready</span>
                  </div>
                  <div className="flex gap-2">
                    {exportFormats.map(fmt => (
                      <button key={fmt.id} className="flex-1 flex items-center justify-center gap-1 py-2 rounded-lg transition-all hover:bg-green-50"
                        style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", fontSize: 11, color: "#374151" }}>
                        <span>{fmt.icon}</span>
                        {fmt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
