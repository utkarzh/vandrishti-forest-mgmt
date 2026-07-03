import { useState } from "react";
import { Map, Layers, Upload, RefreshCw, Eye, Trash2, CheckCircle, AlertCircle, Clock, HardDrive } from "lucide-react";

const layers = [
  { id: "LYR-01", name: "Division Boundary", type: "Vector / GeoJSON", size: "2.4 MB", status: "active", lastUpdate: "Today", usage: 1840, source: "Survey of India" },
  { id: "LYR-02", name: "Range Boundaries", type: "Vector / Shapefile", size: "4.1 MB", status: "active", lastUpdate: "Yesterday", usage: 2210, source: "Forest Survey" },
  { id: "LYR-03", name: "Beat Boundaries", type: "Vector / KML", size: "8.2 MB", status: "active", lastUpdate: "3 days ago", usage: 3420, source: "Field Survey" },
  { id: "LYR-04", name: "Plantation Areas", type: "Vector / GeoJSON", size: "12.8 MB", status: "active", lastUpdate: "1 week ago", usage: 980, source: "GIS Team" },
  { id: "LYR-05", name: "Road Network", type: "Vector / Shapefile", size: "6.4 MB", status: "active", lastUpdate: "2 weeks ago", usage: 1240, source: "PWD" },
  { id: "LYR-06", name: "Water Bodies", type: "Vector / GeoJSON", size: "3.8 MB", status: "syncing", lastUpdate: "In progress", usage: 620, source: "WRD" },
];

const orthomosaics = [
  { id: "OM-01", name: "Redhakhol Range Q1 2024", area: "4,280 Ha", uploaded: "15 Mar 2024", resolution: "5 cm/px", size: "42 GB", status: "ready" },
  { id: "OM-02", name: "Badbahal Range Q4 2023", area: "3,840 Ha", uploaded: "10 Dec 2023", resolution: "8 cm/px", size: "28 GB", status: "ready" },
  { id: "OM-03", name: "Charmal Range Q2 2024", area: "5,120 Ha", uploaded: "In progress", resolution: "5 cm/px", size: "—", status: "processing" },
];

const wmsServices = [
  { name: "Bhuvan WMS", url: "bhuvan.nrsc.gov.in/wms", status: "operational", latency: "220ms" },
  { name: "ISRO RESOURCESAT", url: "nrsc.gov.in/resourcesat", status: "operational", latency: "310ms" },
  { name: "OpenStreetMap Tiles", url: "tile.openstreetmap.org", status: "operational", latency: "45ms" },
  { name: "Google Satellite (WMS)", url: "maps.googleapis.com", status: "degraded", latency: "680ms" },
];

const storageUsage = [
  { label: "Vector Data", used: 38, color: "#1F6B3A" },
  { label: "Orthomosaics", used: 70, color: "#3B82F6" },
  { label: "Raster Layers", used: 25, color: "#8B5CF6" },
  { label: "Cached Tiles", used: 55, color: "#F59E0B" },
];

function StatusChip({ status }: { status: string }) {
  const map: Record<string, [string, string]> = {
    active: ["#ECFDF5", "#059669"],
    syncing: ["#FFFBEB", "#D97706"],
    processing: ["#EFF6FF", "#3B82F6"],
    ready: ["#ECFDF5", "#059669"],
    error: ["#FEF2F2", "#DC2626"],
    operational: ["#ECFDF5", "#059669"],
    degraded: ["#FFFBEB", "#D97706"],
  };
  const [bg, color] = map[status] || ["#F3F4F6", "#6B7280"];
  return <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 20, background: bg, color, textTransform: "capitalize" }}>{status}</span>;
}

export function GISAdmin() {
  const [activeSection, setActiveSection] = useState<"layers" | "ortho" | "wms">("layers");

  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>GIS Administration</div>
            <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Manage layers · Orthomosaics · WMS services · Storage</div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-white"
            style={{ background: "linear-gradient(135deg, #1F6B3A, #2E8B57)", fontSize: 13 }}>
            <Upload size={13} />Import Layer
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Total Layers", value: "24", icon: Layers, color: "#1F6B3A", bg: "#E8F5ED" },
            { label: "Orthomosaics", value: "8", icon: Map, color: "#3B82F6", bg: "#EFF6FF" },
            { label: "WMS Services", value: "4", icon: RefreshCw, color: "#8B5CF6", bg: "#F5F3FF" },
            { label: "GIS Storage", value: "840 GB", icon: HardDrive, color: "#F59E0B", bg: "#FFFBEB" },
          ].map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="rounded-xl p-4" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div className="rounded-lg p-2 mb-2 w-fit" style={{ background: s.bg }}>
                  <Icon size={14} style={{ color: s.color }} />
                </div>
                <div style={{ fontSize: 20, fontWeight: 800, color: "#111827" }}>{s.value}</div>
                <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2 }}>{s.label}</div>
              </div>
            );
          })}
        </div>

        {/* Section Tabs */}
        <div className="flex gap-2">
          {(["layers", "ortho", "wms"] as const).map(s => (
            <button key={s} onClick={() => setActiveSection(s)}
              className="px-4 py-2 rounded-lg transition-all"
              style={{
                background: activeSection === s ? "#1F6B3A" : "#fff",
                color: activeSection === s ? "#fff" : "#374151",
                border: `1px solid ${activeSection === s ? "#1F6B3A" : "#E5E7EB"}`,
                fontSize: 13
              }}>
              {s === "layers" ? "🗺️ Map Layers" : s === "ortho" ? "🛸 Orthomosaics" : "🌐 WMS Services"}
            </button>
          ))}
        </div>

        {activeSection === "layers" && (
          <div className="grid grid-cols-3 gap-5">
            <div className="col-span-2 rounded-xl overflow-hidden" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <table className="w-full">
                <thead>
                  <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #F3F4F6" }}>
                    {["Layer", "Type", "Size", "Last Update", "Usage / day", "Status", "Actions"].map(h => (
                      <th key={h} style={{ padding: "10px 14px", fontSize: 11, fontWeight: 600, color: "#9CA3AF", textAlign: "left" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {layers.map(l => (
                    <tr key={l.id} className="hover:bg-gray-50" style={{ borderBottom: "1px solid #F9FAFB" }}>
                      <td style={{ padding: "11px 14px" }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{l.name}</div>
                        <div style={{ fontSize: 10, color: "#9CA3AF" }}>{l.source}</div>
                      </td>
                      <td style={{ padding: "11px 14px", fontSize: 11, color: "#6B7280" }}>{l.type}</td>
                      <td style={{ padding: "11px 14px", fontSize: 12, color: "#374151" }}>{l.size}</td>
                      <td style={{ padding: "11px 14px", fontSize: 12, color: "#374151" }}>{l.lastUpdate}</td>
                      <td style={{ padding: "11px 14px", fontSize: 12, color: "#374151" }}>{l.usage.toLocaleString()}</td>
                      <td style={{ padding: "11px 14px" }}><StatusChip status={l.status} /></td>
                      <td style={{ padding: "11px 14px" }}>
                        <div className="flex gap-1">
                          <button className="p-1.5 rounded hover:bg-green-50"><Eye size={12} style={{ color: "#1F6B3A" }} /></button>
                          <button className="p-1.5 rounded hover:bg-blue-50"><RefreshCw size={12} style={{ color: "#3B82F6" }} /></button>
                          <button className="p-1.5 rounded hover:bg-red-50"><Trash2 size={12} style={{ color: "#DC2626" }} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>Storage by Type</div>
              <div className="space-y-4">
                {storageUsage.map(s => (
                  <div key={s.label}>
                    <div className="flex justify-between mb-1">
                      <span style={{ fontSize: 12, color: "#374151" }}>{s.label}</span>
                      <span style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>{s.used}%</span>
                    </div>
                    <div className="rounded-full" style={{ height: 8, background: "#F3F4F6" }}>
                      <div style={{ width: `${s.used}%`, height: "100%", background: s.color, borderRadius: 999 }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 rounded-lg" style={{ background: "#E8F5ED" }}>
                <div style={{ fontSize: 12, color: "#1F6B3A", fontWeight: 500 }}>Total: 840 GB of 2 TB used (42%)</div>
              </div>
            </div>
          </div>
        )}

        {activeSection === "ortho" && (
          <div className="space-y-3">
            {orthomosaics.map(om => (
              <div key={om.id} className="rounded-xl p-5 flex items-center gap-5"
                style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div className="rounded-xl flex items-center justify-center" style={{ width: 64, height: 64, background: "#E8F5ED" }}>
                  <Map size={28} style={{ color: "#1F6B3A" }} />
                </div>
                <div className="flex-1">
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>{om.name}</div>
                  <div style={{ fontSize: 12, color: "#6B7280", marginTop: 3 }}>
                    Area: {om.area} · Resolution: {om.resolution} · Uploaded: {om.uploaded}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div style={{ fontSize: 16, fontWeight: 700, color: "#374151" }}>{om.size}</div>
                    <div style={{ fontSize: 10, color: "#9CA3AF" }}>File Size</div>
                  </div>
                  <StatusChip status={om.status} />
                  <div className="flex gap-2">
                    <button className="px-3 py-1.5 rounded-lg" style={{ background: "#E8F5ED", color: "#1F6B3A", fontSize: 12 }}>Preview</button>
                    {om.status === "ready" && <button className="px-3 py-1.5 rounded-lg" style={{ background: "#EFF6FF", color: "#3B82F6", fontSize: 12 }}>Download</button>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeSection === "wms" && (
          <div className="space-y-3">
            {wmsServices.map((ws, i) => (
              <div key={i} className="rounded-xl p-4 flex items-center gap-4"
                style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div className="rounded-lg p-2" style={{ background: ws.status === "operational" ? "#ECFDF5" : "#FFFBEB" }}>
                  {ws.status === "operational" ? <CheckCircle size={18} style={{ color: "#059669" }} /> : <AlertCircle size={18} style={{ color: "#D97706" }} />}
                </div>
                <div className="flex-1">
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>{ws.name}</div>
                  <div style={{ fontSize: 11, color: "#9CA3AF", fontFamily: "monospace" }}>{ws.url}</div>
                </div>
                <div style={{ fontSize: 12, color: "#6B7280" }}>Latency: <strong>{ws.latency}</strong></div>
                <StatusChip status={ws.status} />
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 rounded-lg" style={{ background: "#F3F4F6", color: "#374151", fontSize: 12 }}>Test</button>
                  <button className="px-3 py-1.5 rounded-lg" style={{ background: "#EFF6FF", color: "#3B82F6", fontSize: 12 }}>Edit</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
