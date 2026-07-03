import { useState } from "react";
import { Search, Filter, Plus, Eye, Edit, BarChart3, Map, ChevronDown, TreePine, MapPin, Layers } from "lucide-react";

export const nurseryData = [
  { id: "N001", name: "Badbahal Central Nursery", range: "Barpali", location: "Badbahal, Barpali", beds: 284, stock: 580000, capacity: 650000, survival: 92, species: 18, manager: "Santosh Nayak", forester: "Bijay Sahu", area: "4.2 ha", gps: "21.183°N, 83.598°E", scheme: "CAMPA", status: "active", lastInspection: "Jun 9, 2026" },
  { id: "N002", name: "Jujumura Nursery", range: "Salebhata", location: "Jujumura Village, Salebhata", beds: 218, stock: 420000, capacity: 480000, survival: 88, species: 14, manager: "Meena Devi", forester: "Rakesh Rath", area: "3.1 ha", gps: "21.048°N, 83.472°E", scheme: "MGNREGS", status: "active", lastInspection: "Jun 10, 2026" },
  { id: "N003", name: "Redhakhol Nursery", range: "Redhakhol", location: "Redhakhol HQ", beds: 196, stock: 380000, capacity: 420000, survival: 90, species: 12, manager: "Anita Panda", forester: "Dipak Sahoo", area: "2.8 ha", gps: "21.012°N, 83.893°E", scheme: "State Plan", status: "active", lastInspection: "Jun 8, 2026" },
  { id: "N004", name: "Charmal Nursery", range: "Titilagarh", location: "Charmal Forest Block", beds: 312, stock: 640000, capacity: 700000, survival: 86, species: 22, manager: "Dipak Sahoo", forester: "Suresh Das", area: "5.4 ha", gps: "20.297°N, 83.151°E", scheme: "CAMPA", status: "active", lastInspection: "Jun 6, 2026" },
  { id: "N005", name: "Naktideul Nursery", range: "Sonepur", location: "Naktideul, Sonepur", beds: 196, stock: 310000, capacity: 480000, survival: 48, species: 8, manager: "Rekha Singh", forester: "Praveen Sahu", area: "2.4 ha", gps: "20.927°N, 83.909°E", scheme: "MGNREGS", status: "critical", lastInspection: "May 28, 2026" },
  { id: "N006", name: "Padampur Forest Nursery", range: "Padampur", location: "Padampur Reserved Forest", beds: 274, stock: 460000, capacity: 520000, survival: 89, species: 16, manager: "Raju Biswal", forester: "Gita Mohanty", area: "3.8 ha", gps: "20.998°N, 83.069°E", scheme: "State Plan", status: "active", lastInspection: "Jun 7, 2026" },
  { id: "N007", name: "Kantabanji Nursery", range: "Kantabanji", location: "Kantabanji Town, Balangir", beds: 186, stock: 280000, capacity: 360000, survival: 79, species: 10, manager: "Priya Nayak", forester: "Ramesh Biswal", area: "2.2 ha", gps: "20.604°N, 83.509°E", scheme: "CAMPA", status: "warning", lastInspection: "Jun 3, 2026" },
];

const statusConfig = {
  active: { bg: "#E8F5ED", color: "#1F6B3A", label: "Active" },
  warning: { bg: "#FFFBEB", color: "#D97706", label: "Low Survival" },
  critical: { bg: "#FEF2F2", color: "#DC2626", label: "Critical" },
};

const schemes = ["All Schemes", "CAMPA", "MGNREGS", "State Plan"];
const ranges = ["All Ranges", "Barpali", "Salebhata", "Redhakhol", "Titilagarh", "Sonepur", "Padampur", "Kantabanji"];

interface NurseryDirectoryProps {
  onSelectNursery: (id: string) => void;
}

export function NurseryDirectory({ onSelectNursery }: NurseryDirectoryProps) {
  const [search, setSearch] = useState("");
  const [rangeFilter, setRangeFilter] = useState("All Ranges");
  const [schemeFilter, setSchemeFilter] = useState("All Schemes");
  const [statusFilter, setStatusFilter] = useState("all");
  const [view, setView] = useState<"table" | "cards">("table");

  const filtered = nurseryData.filter((n) => {
    const ms = !search || n.name.toLowerCase().includes(search.toLowerCase()) || n.location.toLowerCase().includes(search.toLowerCase());
    const mr = rangeFilter === "All Ranges" || n.range === rangeFilter;
    const msc = schemeFilter === "All Schemes" || n.scheme === schemeFilter;
    const mst = statusFilter === "all" || n.status === statusFilter;
    return ms && mr && msc && mst;
  });

  return (
    <div className="flex flex-col h-full overflow-y-auto p-6 gap-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#1F2937" }}>Nursery Directory</h2>
          <p style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>{nurseryData.length} nurseries across Redhakhol Division</p>
        </div>
        <button className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-white" style={{ background: "linear-gradient(135deg,#1F6B3A,#2E8B57)", fontSize: 13 }}>
          <Plus size={15} />
          Register Nursery
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 rounded-xl px-3 py-2 border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.15)", minWidth: 240 }}>
          <Search size={14} style={{ color: "#9CA3AF" }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search nurseries..." className="flex-1 bg-transparent outline-none" style={{ fontSize: 13, color: "#4B5563" }} />
        </div>

        <select value={rangeFilter} onChange={(e) => setRangeFilter(e.target.value)} className="rounded-xl px-3 py-2 border outline-none" style={{ fontSize: 13, color: "#4B5563", borderColor: "rgba(31,107,58,0.15)", background: "#fff" }}>
          {ranges.map((r) => <option key={r}>{r}</option>)}
        </select>

        <select value={schemeFilter} onChange={(e) => setSchemeFilter(e.target.value)} className="rounded-xl px-3 py-2 border outline-none" style={{ fontSize: 13, color: "#4B5563", borderColor: "rgba(31,107,58,0.15)", background: "#fff" }}>
          {schemes.map((s) => <option key={s}>{s}</option>)}
        </select>

        <div className="flex gap-1">
          {[["all", "All"], ["active", "Active"], ["warning", "Low Survival"], ["critical", "Critical"]].map(([v, l]) => (
            <button key={v} onClick={() => setStatusFilter(v)} className="rounded-lg px-3 py-1.5 border transition-all" style={{ fontSize: 12, background: statusFilter === v ? "#E8F5ED" : "#fff", color: statusFilter === v ? "#1F6B3A" : "#6B7280", borderColor: statusFilter === v ? "rgba(31,107,58,0.3)" : "rgba(31,107,58,0.1)", fontWeight: statusFilter === v ? 600 : 400 }}>
              {l}
            </button>
          ))}
        </div>

        <div className="ml-auto flex border rounded-lg overflow-hidden" style={{ borderColor: "rgba(31,107,58,0.15)" }}>
          {(["table", "cards"] as const).map((v) => (
            <button key={v} onClick={() => setView(v)} className="px-3 py-2 transition-colors capitalize" style={{ fontSize: 12, background: view === v ? "#E8F5ED" : "#fff", color: view === v ? "#1F6B3A" : "#6B7280" }}>
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* Table view */}
      {view === "table" ? (
        <div className="rounded-2xl border overflow-hidden" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <table className="w-full">
            <thead>
              <tr style={{ background: "#FAFAFA", borderBottom: "1px solid rgba(31,107,58,0.08)" }}>
                {["Nursery", "Range", "Location", "Beds", "Stock", "Survival", "Scheme", "Status", "Last Inspection", "Actions"].map((h) => (
                  <th key={h} className="text-left px-4 py-3" style={{ fontSize: 10, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.04em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((n) => {
                const sc = statusConfig[n.status as keyof typeof statusConfig];
                return (
                  <tr key={n.id} onClick={() => onSelectNursery(n.id)} className="cursor-pointer hover:bg-green-50 transition-colors" style={{ borderBottom: "1px solid rgba(31,107,58,0.05)" }}>
                    <td className="px-4 py-3">
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>{n.name}</div>
                      <div style={{ fontSize: 10, color: "#9CA3AF", fontFamily: "monospace" }}>{n.id}</div>
                    </td>
                    <td className="px-4 py-3" style={{ fontSize: 12, color: "#6B7280" }}>{n.range}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1" style={{ fontSize: 12, color: "#6B7280" }}>
                        <MapPin size={11} />
                        {n.location}
                      </div>
                    </td>
                    <td className="px-4 py-3" style={{ fontSize: 12, color: "#6B7280" }}>{n.beds}</td>
                    <td className="px-4 py-3">
                      <div style={{ fontSize: 12, fontWeight: 500, color: "#1F2937" }}>{(n.stock / 1000).toFixed(0)}K</div>
                      <div style={{ fontSize: 10, color: "#9CA3AF" }}>of {(n.capacity / 1000).toFixed(0)}K</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div style={{ width: 48, height: 5, background: "#F0F4F1", borderRadius: 999, overflow: "hidden" }}>
                          <div style={{ width: `${n.survival}%`, height: "100%", background: n.survival >= 80 ? "#1F6B3A" : n.survival >= 65 ? "#D4A017" : "#DC2626", borderRadius: 999 }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 600, color: n.survival >= 80 ? "#1F6B3A" : n.survival >= 65 ? "#D97706" : "#DC2626" }}>{n.survival}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, background: "#F0F4F1", color: "#6B7280" }}>{n.scheme}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, background: sc.bg, color: sc.color }}>{sc.label}</span>
                    </td>
                    <td className="px-4 py-3" style={{ fontSize: 11, color: "#9CA3AF" }}>{n.lastInspection}</td>
                    <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center gap-1">
                        <button onClick={() => onSelectNursery(n.id)} className="p-1.5 rounded-lg hover:bg-green-100 transition-colors" title="View">
                          <Eye size={13} style={{ color: "#1F6B3A" }} />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-green-100 transition-colors" title="Edit">
                          <Edit size={13} style={{ color: "#6B7280" }} />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-green-100 transition-colors" title="Analytics">
                          <BarChart3 size={13} style={{ color: "#6B7280" }} />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-green-100 transition-colors" title="Map View">
                          <Map size={13} style={{ color: "#6B7280" }} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        /* Cards view */
        <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
          {filtered.map((n) => {
            const sc = statusConfig[n.status as keyof typeof statusConfig];
            return (
              <div
                key={n.id}
                onClick={() => onSelectNursery(n.id)}
                className="rounded-2xl border p-5 cursor-pointer hover:shadow-md transition-shadow flex flex-col gap-4"
                style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#1F2937" }}>{n.name}</div>
                    <div className="flex items-center gap-1 mt-1" style={{ fontSize: 11, color: "#6B7280" }}>
                      <MapPin size={10} />
                      {n.location}
                    </div>
                  </div>
                  <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, background: sc.bg, color: sc.color }}>{sc.label}</span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: "Beds", value: n.beds },
                    { label: "Stock", value: `${(n.stock / 1000).toFixed(0)}K` },
                    { label: "Species", value: n.species },
                  ].map(({ label, value }) => (
                    <div key={label} className="rounded-xl p-2.5 text-center" style={{ background: "#F7F9F7" }}>
                      <div style={{ fontSize: 16, fontWeight: 700, color: "#1F2937" }}>{value}</div>
                      <div style={{ fontSize: 10, color: "#9CA3AF" }}>{label}</div>
                    </div>
                  ))}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span style={{ fontSize: 12, color: "#6B7280" }}>Survival Rate</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: n.survival >= 80 ? "#1F6B3A" : n.survival >= 65 ? "#D97706" : "#DC2626" }}>{n.survival}%</span>
                  </div>
                  <div style={{ height: 6, background: "#F0F4F1", borderRadius: 999, overflow: "hidden" }}>
                    <div style={{ width: `${n.survival}%`, height: "100%", background: n.survival >= 80 ? "#1F6B3A" : n.survival >= 65 ? "#D4A017" : "#DC2626", borderRadius: 999 }} />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div style={{ fontSize: 11, color: "#9CA3AF" }}>Mgr: {n.manager}</div>
                  <div className="flex gap-1">
                    <button className="p-1.5 rounded-lg hover:bg-green-100 transition-colors">
                      <Eye size={13} style={{ color: "#1F6B3A" }} />
                    </button>
                    <button className="p-1.5 rounded-lg hover:bg-green-100 transition-colors">
                      <BarChart3 size={13} style={{ color: "#6B7280" }} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
