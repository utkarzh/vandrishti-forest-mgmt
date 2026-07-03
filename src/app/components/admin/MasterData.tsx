import { useState } from "react";
import { Plus, Edit, Trash2, Search, Upload, Download, ChevronRight, Check } from "lucide-react";

type Tab = "species" | "nurseries" | "schemes" | "assetTypes" | "taskCategories" | "adminUnits";

const speciesList = [
  { id: "SP-01", name: "Sal", odiaName: "ଶାଳ", botanical: "Shorea robusta", category: "Timber", survival: "85%", status: "active" },
  { id: "SP-02", name: "Teak", odiaName: "ସଗୁଆ", botanical: "Tectona grandis", category: "Timber", survival: "80%", status: "active" },
  { id: "SP-03", name: "Neem", odiaName: "ନିମ୍ବ", botanical: "Azadirachta indica", category: "Medicinal", survival: "75%", status: "active" },
  { id: "SP-04", name: "Mahua", odiaName: "ମହୁଲ", botanical: "Madhuca longifolia", category: "MFP", survival: "88%", status: "active" },
  { id: "SP-05", name: "Bamboo", odiaName: "ବାଉଁଶ", botanical: "Bambusa bambos", category: "Grass", survival: "92%", status: "active" },
  { id: "SP-06", name: "Gamhar", odiaName: "ଗାମ୍ଭାରୀ", botanical: "Gmelina arborea", category: "Timber", survival: "78%", status: "active" },
];

const schemeList = [
  { id: "SCH-01", name: "CAMPA", budget: "₹4.2 Cr", target: "180,000", allocated: "142,000", progress: 79, status: "active" },
  { id: "SCH-02", name: "State Plan", budget: "₹2.8 Cr", target: "120,000", allocated: "98,000", progress: 82, status: "active" },
  { id: "SCH-03", name: "Compensatory Afforestation", budget: "₹6.1 Cr", target: "240,000", allocated: "180,000", progress: 75, status: "active" },
  { id: "SCH-04", name: "Plantation Scheme", budget: "₹1.4 Cr", target: "80,000", allocated: "72,000", progress: 90, status: "active" },
];

const assetTypes = [
  { id: "AT-01", name: "Watch Tower", code: "WT", category: "Structure", inspectionFreq: "45 days", status: "active" },
  { id: "AT-02", name: "Forest Road", code: "RD", category: "Infrastructure", inspectionFreq: "30 days", status: "active" },
  { id: "AT-03", name: "Forest Building", code: "BLD", category: "Structure", inspectionFreq: "60 days", status: "active" },
  { id: "AT-04", name: "Check Gate", code: "CG", category: "Access Control", inspectionFreq: "15 days", status: "active" },
  { id: "AT-05", name: "Water Body / Tank", code: "WB", category: "Water", inspectionFreq: "30 days", status: "active" },
  { id: "AT-06", name: "Boundary Pillar", code: "BP", category: "Boundary", inspectionFreq: "90 days", status: "active" },
];

const tabConfig: Record<Tab, { label: string; icon: string }> = {
  species: { label: "Species Master", icon: "🌿" },
  nurseries: { label: "Nurseries", icon: "🌱" },
  schemes: { label: "Schemes", icon: "📋" },
  assetTypes: { label: "Asset Types", icon: "🏗️" },
  taskCategories: { label: "Task Categories", icon: "✅" },
  adminUnits: { label: "Admin Units", icon: "🗺️" },
};

export function MasterData() {
  const [activeTab, setActiveTab] = useState<Tab>("species");
  const [search, setSearch] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [viewMode, setViewMode] = useState<"table" | "card">("table");

  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>Master Data Management</div>
            <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>No-code configuration · CRUD management · Species, Schemes, Asset Types</div>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg"
              style={{ background: "#fff", border: "1px solid #E5E7EB", fontSize: 13, color: "#374151" }}>
              <Upload size={13} />Import
            </button>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg"
              style={{ background: "#fff", border: "1px solid #E5E7EB", fontSize: 13, color: "#374151" }}>
              <Download size={13} />Export
            </button>
            <button onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-white"
              style={{ background: "linear-gradient(135deg, #1F6B3A, #2E8B57)", fontSize: 13 }}>
              <Plus size={13} />Add Record
            </button>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="flex gap-2 flex-wrap">
          {(Object.keys(tabConfig) as Tab[]).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all"
              style={{
                background: activeTab === tab ? "#1F6B3A" : "#fff",
                color: activeTab === tab ? "#fff" : "#374151",
                border: `1px solid ${activeTab === tab ? "#1F6B3A" : "#E5E7EB"}`,
                fontSize: 13,
              }}>
              <span>{tabConfig[tab].icon}</span>
              {tabConfig[tab].label}
            </button>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg px-3 py-2 flex-1" style={{ background: "#fff", border: "1px solid #E5E7EB" }}>
            <Search size={14} style={{ color: "#9CA3AF" }} />
            <input placeholder={`Search ${tabConfig[activeTab].label}…`} value={search} onChange={e => setSearch(e.target.value)}
              style={{ border: "none", outline: "none", fontSize: 13, width: "100%", background: "transparent", color: "#374151" }} />
          </div>
          <div className="flex rounded-lg overflow-hidden" style={{ border: "1px solid #E5E7EB" }}>
            {(["table", "card"] as const).map(mode => (
              <button key={mode} onClick={() => setViewMode(mode)}
                className="px-3 py-2 text-sm"
                style={{ background: viewMode === mode ? "#1F6B3A" : "#fff", color: viewMode === mode ? "#fff" : "#374151", fontSize: 12 }}>
                {mode === "table" ? "⊞ Table" : "⊟ Cards"}
              </button>
            ))}
          </div>
        </div>

        {/* Species Content */}
        {activeTab === "species" && (
          viewMode === "table" ? (
            <div className="rounded-xl overflow-hidden" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <table className="w-full">
                <thead>
                  <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #F3F4F6" }}>
                    {["ID", "Common Name", "Odia Name", "Botanical Name", "Category", "Survival Std", "Status", "Actions"].map(h => (
                      <th key={h} style={{ padding: "12px 14px", fontSize: 11, fontWeight: 600, color: "#9CA3AF", textAlign: "left" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {speciesList.filter(s => s.name.toLowerCase().includes(search.toLowerCase())).map(sp => (
                    <tr key={sp.id} className="hover:bg-gray-50" style={{ borderBottom: "1px solid #F9FAFB" }}>
                      <td style={{ padding: "12px 14px", fontSize: 11, fontWeight: 700, color: "#9CA3AF" }}>{sp.id}</td>
                      <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 600, color: "#111827" }}>{sp.name}</td>
                      <td style={{ padding: "12px 14px", fontSize: 13, color: "#374151" }}>{sp.odiaName}</td>
                      <td style={{ padding: "12px 14px", fontSize: 12, color: "#6B7280", fontStyle: "italic" }}>{sp.botanical}</td>
                      <td style={{ padding: "12px 14px" }}>
                        <span style={{ fontSize: 11, background: "#E8F5ED", color: "#1F6B3A", padding: "2px 8px", borderRadius: 20, fontWeight: 500 }}>{sp.category}</span>
                      </td>
                      <td style={{ padding: "12px 14px", fontSize: 12, fontWeight: 600, color: "#1F6B3A" }}>{sp.survival}</td>
                      <td style={{ padding: "12px 14px" }}>
                        <span style={{ fontSize: 11, background: "#ECFDF5", color: "#059669", padding: "2px 8px", borderRadius: 20, fontWeight: 500 }}>Active</span>
                      </td>
                      <td style={{ padding: "12px 14px" }}>
                        <div className="flex gap-1">
                          <button className="p-1.5 rounded hover:bg-blue-50"><Edit size={13} style={{ color: "#3B82F6" }} /></button>
                          <button className="p-1.5 rounded hover:bg-red-50"><Trash2 size={13} style={{ color: "#DC2626" }} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-4">
              {speciesList.map(sp => (
                <div key={sp.id} className="rounded-xl p-5 hover:shadow-md transition-all"
                  style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center justify-center rounded-xl" style={{ width: 48, height: 48, background: "#E8F5ED", fontSize: 22 }}>
                      🌿
                    </div>
                    <span style={{ fontSize: 10, background: "#ECFDF5", color: "#059669", padding: "2px 7px", borderRadius: 20, fontWeight: 600 }}>Active</span>
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>{sp.name}</div>
                  <div style={{ fontSize: 12, color: "#6B7280" }}>{sp.odiaName}</div>
                  <div style={{ fontSize: 11, color: "#9CA3AF", fontStyle: "italic", marginTop: 4 }}>{sp.botanical}</div>
                  <div className="flex items-center gap-2 mt-3">
                    <span style={{ fontSize: 11, background: "#E8F5ED", color: "#1F6B3A", padding: "2px 7px", borderRadius: 20 }}>{sp.category}</span>
                    <span style={{ fontSize: 11, color: "#1F6B3A", fontWeight: 600 }}>Survival: {sp.survival}</span>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button className="flex-1 py-1.5 rounded-lg" style={{ background: "#EFF6FF", color: "#3B82F6", fontSize: 11 }}>Edit</button>
                    <button className="flex-1 py-1.5 rounded-lg" style={{ background: "#FEF2F2", color: "#DC2626", fontSize: 11 }}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {/* Schemes Content */}
        {activeTab === "schemes" && (
          <div className="grid grid-cols-2 gap-4">
            {schemeList.map(sc => (
              <div key={sc.id} className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div className="flex items-center justify-between mb-3">
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>{sc.name}</div>
                  <span style={{ fontSize: 12, background: "#ECFDF5", color: "#059669", padding: "2px 8px", borderRadius: 20, fontWeight: 600 }}>Active</span>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="rounded-lg p-2 text-center" style={{ background: "#F9FAFB" }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "#1F6B3A" }}>{sc.budget}</div>
                    <div style={{ fontSize: 10, color: "#9CA3AF" }}>Budget</div>
                  </div>
                  <div className="rounded-lg p-2 text-center" style={{ background: "#F9FAFB" }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "#3B82F6" }}>{sc.target}</div>
                    <div style={{ fontSize: 10, color: "#9CA3AF" }}>Target</div>
                  </div>
                  <div className="rounded-lg p-2 text-center" style={{ background: "#F9FAFB" }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "#8B5CF6" }}>{sc.allocated}</div>
                    <div style={{ fontSize: 10, color: "#9CA3AF" }}>Allocated</div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span style={{ fontSize: 11, color: "#6B7280" }}>Progress</span>
                    <span style={{ fontSize: 11, fontWeight: 600, color: "#1F6B3A" }}>{sc.progress}%</span>
                  </div>
                  <div className="rounded-full" style={{ height: 6, background: "#F3F4F6" }}>
                    <div style={{ width: `${sc.progress}%`, height: "100%", background: "#1F6B3A", borderRadius: 999 }} />
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <button className="px-3 py-1.5 rounded-lg" style={{ background: "#EFF6FF", color: "#3B82F6", fontSize: 12 }}>Edit</button>
                  <button className="px-3 py-1.5 rounded-lg" style={{ background: "#F9FAFB", color: "#374151", fontSize: 12 }}>View Reports</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Asset Types */}
        {activeTab === "assetTypes" && (
          <div className="rounded-xl overflow-hidden" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <table className="w-full">
              <thead>
                <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #F3F4F6" }}>
                  {["ID", "Asset Type", "Code", "Category", "Inspection Freq.", "Status", "Actions"].map(h => (
                    <th key={h} style={{ padding: "12px 14px", fontSize: 11, fontWeight: 600, color: "#9CA3AF", textAlign: "left" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {assetTypes.map(at => (
                  <tr key={at.id} className="hover:bg-gray-50" style={{ borderBottom: "1px solid #F9FAFB" }}>
                    <td style={{ padding: "12px 14px", fontSize: 11, fontWeight: 700, color: "#9CA3AF" }}>{at.id}</td>
                    <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 600, color: "#111827" }}>{at.name}</td>
                    <td style={{ padding: "12px 14px" }}>
                      <span style={{ fontSize: 12, background: "#E8F5ED", color: "#1F6B3A", padding: "2px 8px", borderRadius: 6, fontFamily: "monospace", fontWeight: 700 }}>{at.code}</span>
                    </td>
                    <td style={{ padding: "12px 14px", fontSize: 12, color: "#374151" }}>{at.category}</td>
                    <td style={{ padding: "12px 14px", fontSize: 12, color: "#374151" }}>{at.inspectionFreq}</td>
                    <td style={{ padding: "12px 14px" }}>
                      <span style={{ fontSize: 11, background: "#ECFDF5", color: "#059669", padding: "2px 8px", borderRadius: 20, fontWeight: 500 }}>Active</span>
                    </td>
                    <td style={{ padding: "12px 14px" }}>
                      <div className="flex gap-1">
                        <button className="p-1.5 rounded hover:bg-blue-50"><Edit size={13} style={{ color: "#3B82F6" }} /></button>
                        <button className="p-1.5 rounded hover:bg-red-50"><Trash2 size={13} style={{ color: "#DC2626" }} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Generic placeholder for other tabs */}
        {!["species", "schemes", "assetTypes"].includes(activeTab) && (
          <div className="rounded-xl p-12 flex flex-col items-center justify-center" style={{ background: "#fff", border: "1px solid #F3F4F6" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>{tabConfig[activeTab].icon}</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: "#374151" }}>{tabConfig[activeTab].label}</div>
            <div style={{ fontSize: 13, color: "#9CA3AF", marginTop: 4 }}>Configure and manage {tabConfig[activeTab].label.toLowerCase()}</div>
            <button onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-white mt-6"
              style={{ background: "linear-gradient(135deg, #1F6B3A, #2E8B57)", fontSize: 13 }}>
              <Plus size={14} />Add First Record
            </button>
          </div>
        )}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50" style={{ background: "rgba(0,0,0,0.4)" }}>
          <div className="rounded-2xl p-6 w-full max-w-md" style={{ background: "#fff", boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#111827", marginBottom: 16 }}>Add New Record — {tabConfig[activeTab].label}</div>
            <div className="space-y-3">
              {["Name", "Code / ID", "Category", "Description"].map(f => (
                <div key={f}>
                  <label style={{ fontSize: 12, fontWeight: 500, color: "#374151", display: "block", marginBottom: 4 }}>{f}</label>
                  <input placeholder={`Enter ${f.toLowerCase()}…`}
                    style={{ width: "100%", padding: "8px 12px", borderRadius: 8, border: "1px solid #E5E7EB", fontSize: 13, outline: "none" }} />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowAddModal(false)} className="flex-1 py-2 rounded-lg" style={{ background: "#F3F4F6", fontSize: 13, color: "#374151" }}>Cancel</button>
              <button onClick={() => setShowAddModal(false)} className="flex-1 py-2 rounded-lg text-white" style={{ background: "#1F6B3A", fontSize: 13 }}>Save Record</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
