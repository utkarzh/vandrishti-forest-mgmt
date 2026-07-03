import { useState } from "react";
import {
  Search, Filter, Plus, ChevronDown, Eye, Edit2, QrCode,
  MapPin, CheckCircle, AlertCircle, XCircle, Clock,
  Route, Radio, Droplets, Flag, TreePine, Building2,
  Anchor, Layers, ArrowUpDown, X, Camera, FileText,
  ChevronRight, Package
} from "lucide-react";

const assetTypes = [
  { id: "all", label: "All Assets", count: 3128 },
  { id: "roads", label: "Roads", count: 286, icon: Route, color: "#9CA3AF" },
  { id: "watch_towers", label: "Watch Towers", count: 142, icon: Radio, color: "#F59E0B" },
  { id: "water_bodies", label: "Water Bodies", count: 218, icon: Droplets, color: "#3B82F6" },
  { id: "boundary_pillars", label: "Boundary Pillars", count: 1248, icon: Flag, color: "#1F6B3A" },
  { id: "nurseries", label: "Nurseries", count: 38, icon: TreePine, color: "#D4A017" },
  { id: "buildings", label: "Buildings", count: 124, icon: Building2, color: "#8B5CF6" },
  { id: "check_gates", label: "Check Gates", count: 64, icon: Anchor, color: "#EF4444" },
  { id: "smc_structures", label: "SMC Structures", count: 342, icon: Layers, color: "#06B6D4" },
  { id: "bridges", label: "Bridges", count: 87, icon: ArrowUpDown, color: "#D97706" },
  { id: "plantations", label: "Plantation Sites", count: 179, icon: TreePine, color: "#2E8B57" },
];

const conditionColors: Record<string, { bg: string; text: string; dot: string }> = {
  Good: { bg: "#E8F5ED", text: "#1F6B3A", dot: "#10B981" },
  Fair: { bg: "#FFFBEB", text: "#D97706", dot: "#F59E0B" },
  Poor: { bg: "#FEF2F2", text: "#DC2626", dot: "#EF4444" },
  Critical: { bg: "#FEF2F2", text: "#991B1B", dot: "#DC2626" },
};

const statusColors: Record<string, { bg: string; text: string }> = {
  Active: { bg: "#E8F5ED", text: "#1F6B3A" },
  Inactive: { bg: "#F3F4F6", text: "#6B7280" },
  "Under Repair": { bg: "#FFFBEB", text: "#D97706" },
  Decommissioned: { bg: "#FEF2F2", text: "#DC2626" },
};

const assets = [
  { id: "RKH-RNG01-WT-00012", name: "Watch Tower — Padampur Ridge", type: "Watch Tower", range: "Padampur", condition: "Good", inspectionDate: "Apr 12, 2026", status: "Active", lat: "20.892", lng: "83.948" },
  { id: "RKH-RNG02-RD-00041", name: "Forest Road — Barpali to Titilagarh", type: "Road", range: "Barpali", condition: "Fair", inspectionDate: "Mar 08, 2026", status: "Active", lat: "21.194", lng: "83.579" },
  { id: "RKH-RNG03-CG-00007", name: "Check Gate — NH353 Junction", type: "Check Gate", range: "Sonepur", condition: "Good", inspectionDate: "May 20, 2026", status: "Active", lat: "20.862", lng: "83.901" },
  { id: "RKH-RNG01-NR-00003", name: "Barpali Central Nursery", type: "Nursery", range: "Barpali", condition: "Good", inspectionDate: "Jun 01, 2026", status: "Active", lat: "21.194", lng: "83.579" },
  { id: "RKH-RNG04-BP-00118", name: "Boundary Pillar — Sector 14", type: "Boundary Pillar", range: "Titilagarh", condition: "Poor", inspectionDate: "Jan 15, 2026", status: "Under Repair", lat: "20.742", lng: "83.154" },
  { id: "RKH-RNG02-WB-00009", name: "Ong River Nala — Block 3", type: "Water Body", range: "Barpali", condition: "Good", inspectionDate: "May 10, 2026", status: "Active", lat: "21.022", lng: "83.618" },
  { id: "RKH-RNG05-BD-00022", name: "Range Office Building — Bargarh", type: "Building", range: "Bargarh", condition: "Critical", inspectionDate: "Feb 28, 2026", status: "Under Repair", lat: "21.334", lng: "83.612" },
  { id: "RKH-RNG03-BR-00004", name: "Mahanadi Tributary Bridge", type: "Bridge", range: "Sonepur", condition: "Fair", inspectionDate: "Apr 22, 2026", status: "Active", lat: "20.822", lng: "83.912" },
  { id: "RKH-RNG01-SM-00031", name: "SMC Check Dam — Block 7", type: "SMC Structure", range: "Padampur", condition: "Good", inspectionDate: "May 30, 2026", status: "Active", lat: "20.872", lng: "83.948" },
  { id: "RKH-RNG04-PL-00056", name: "Teak Plantation — Compartment 12", type: "Plantation Site", range: "Titilagarh", condition: "Good", inspectionDate: "Jun 05, 2026", status: "Active", lat: "20.732", lng: "83.144" },
  { id: "RKH-RNG05-WT-00019", name: "Watch Tower — Bargarh North", type: "Watch Tower", range: "Bargarh", condition: "Poor", inspectionDate: "Dec 10, 2025", status: "Inactive", lat: "21.344", lng: "83.622" },
  { id: "RKH-RNG02-BP-00241", name: "Boundary Pillar — Section 8", type: "Boundary Pillar", range: "Barpali", condition: "Good", inspectionDate: "May 15, 2026", status: "Active", lat: "21.184", lng: "83.569" },
];

const assetTimeline = [
  { date: "Jun 2026", event: "Inspection Completed", user: "RO Pradeep Kumar", type: "inspection" },
  { date: "Mar 2026", event: "Minor Repair — Handrail replaced", user: "Forester Suresh", type: "repair" },
  { date: "Nov 2025", event: "Scheduled Maintenance", user: "Guard Arjun Das", type: "maintenance" },
  { date: "Aug 2025", event: "Inspection Completed", user: "ACF Inspection Team", type: "inspection" },
  { date: "Jan 2024", event: "Construction Completed", user: "DFO Verification", type: "construction" },
];

export function AssetManagement() {
  const [activeType, setActiveType] = useState("all");
  const [searchValue, setSearchValue] = useState("");
  const [selectedAsset, setSelectedAsset] = useState<typeof assets[0] | null>(null);
  const [conditionFilter, setConditionFilter] = useState("all");
  const [showQR, setShowQR] = useState(false);

  const filtered = assets.filter((a) => {
    const matchType = activeType === "all" || a.type.toLowerCase().replace(/ /g, "_") === activeType || a.type.toLowerCase().includes(activeType.replace("_", " ").split("s")[0]);
    const matchSearch = !searchValue || a.name.toLowerCase().includes(searchValue.toLowerCase()) || a.id.toLowerCase().includes(searchValue.toLowerCase());
    const matchCondition = conditionFilter === "all" || a.condition === conditionFilter;
    return matchType && matchSearch && matchCondition;
  });

  const getConditionIcon = (condition: string) => {
    if (condition === "Good") return <CheckCircle size={12} style={{ color: "#10B981" }} />;
    if (condition === "Fair") return <AlertCircle size={12} style={{ color: "#F59E0B" }} />;
    return <XCircle size={12} style={{ color: "#EF4444" }} />;
  };

  return (
    <div className="flex h-full overflow-hidden" style={{ background: "#F7F9F7" }}>
      {/* Asset type sidebar */}
      <div className="flex flex-col border-r" style={{ width: 200, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="px-4 py-4 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>Asset Types</div>
          <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2 }}>3,128 total assets</div>
        </div>
        <div className="flex-1 overflow-y-auto py-2 px-2">
          {assetTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setActiveType(type.id)}
              className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 mb-0.5 transition-all text-left"
              style={{
                background: activeType === type.id ? "#E8F5ED" : "transparent",
                color: activeType === type.id ? "#1F6B3A" : "#4B5563",
              }}
            >
              {type.icon && <type.icon size={13} style={{ color: activeType === type.id ? "#1F6B3A" : type.color, flexShrink: 0 }} />}
              {!type.icon && <Package size={13} style={{ color: "#9CA3AF" }} />}
              <span style={{ fontSize: 12, fontWeight: activeType === type.id ? 600 : 400, flex: 1 }}>{type.label}</span>
              <span style={{ fontSize: 10, color: "#9CA3AF" }}>{type.count.toLocaleString()}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main table area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center gap-3 px-5 py-3 border-b" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <div className="flex items-center gap-2 flex-1 rounded-xl border px-3 py-1.5" style={{ borderColor: "rgba(31,107,58,0.15)", background: "#F7F9F7" }}>
            <Search size={13} style={{ color: "#9CA3AF" }} />
            <input
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search by asset ID or name..."
              className="flex-1 outline-none bg-transparent"
              style={{ fontSize: 12, color: "#1F2937" }}
            />
          </div>
          <div className="relative">
            <select
              value={conditionFilter}
              onChange={(e) => setConditionFilter(e.target.value)}
              className="rounded-xl border pl-3 pr-8 py-1.5 outline-none appearance-none"
              style={{ fontSize: 12, color: "#4B5563", borderColor: "rgba(31,107,58,0.15)", background: "#fff" }}
            >
              <option value="all">All Conditions</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
              <option value="Poor">Poor</option>
              <option value="Critical">Critical</option>
            </select>
            <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "#9CA3AF" }} />
          </div>
          <button className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 border hover:bg-green-50 transition-colors" style={{ fontSize: 12, color: "#4B5563", borderColor: "rgba(31,107,58,0.15)" }}>
            <Filter size={13} />
            Filter
          </button>
          <button className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 border hover:bg-green-50 transition-colors" style={{ fontSize: 12, color: "#4B5563", borderColor: "rgba(31,107,58,0.15)" }}>
            <QrCode size={13} />
            Scan QR
          </button>
          <button className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-white" style={{ fontSize: 12, background: "#1F6B3A" }}>
            <Plus size={13} />
            Add Asset
          </button>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto p-4">
          <div className="rounded-2xl border overflow-hidden" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <table className="w-full">
              <thead>
                <tr style={{ background: "#F7F9F7" }}>
                  {["Asset ID", "Asset Name", "Type", "Range", "Condition", "Inspection Date", "Status", "Actions"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left" style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.04em", borderBottom: "1px solid rgba(31,107,58,0.08)" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((asset, i) => (
                  <tr
                    key={asset.id}
                    className="border-b hover:bg-green-50 transition-colors cursor-pointer"
                    style={{ borderColor: "rgba(31,107,58,0.06)" }}
                    onClick={() => setSelectedAsset(asset)}
                  >
                    <td className="px-4 py-3">
                      <span style={{ fontSize: 11, fontFamily: "monospace", color: "#1F6B3A", fontWeight: 500 }}>{asset.id}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div style={{ fontSize: 12, fontWeight: 500, color: "#1F2937" }}>{asset.name}</div>
                      <div className="flex items-center gap-1 mt-0.5">
                        <MapPin size={9} style={{ color: "#9CA3AF" }} />
                        <span style={{ fontSize: 10, color: "#9CA3AF" }}>{asset.lat}°N, {asset.lng}°E</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span style={{ fontSize: 12, color: "#4B5563" }}>{asset.type}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span style={{ fontSize: 12, color: "#4B5563" }}>{asset.range}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5 rounded-lg px-2 py-1 w-fit" style={{ background: conditionColors[asset.condition]?.bg || "#F3F4F6" }}>
                        {getConditionIcon(asset.condition)}
                        <span style={{ fontSize: 11, color: conditionColors[asset.condition]?.text || "#6B7280", fontWeight: 500 }}>{asset.condition}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Clock size={10} style={{ color: "#9CA3AF" }} />
                        <span style={{ fontSize: 11, color: "#6B7280" }}>{asset.inspectionDate}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className="rounded-full px-2.5 py-1"
                        style={{ fontSize: 10, fontWeight: 600, ...statusColors[asset.status] }}
                      >
                        {asset.status}
                      </span>
                    </td>
                    <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 rounded-lg hover:bg-green-50 transition-colors" title="View" onClick={() => setSelectedAsset(asset)}>
                          <Eye size={13} style={{ color: "#1F6B3A" }} />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-green-50 transition-colors" title="Edit">
                          <Edit2 size={13} style={{ color: "#6B7280" }} />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-green-50 transition-colors" title="QR Code">
                          <QrCode size={13} style={{ color: "#6B7280" }} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-12" style={{ color: "#9CA3AF", fontSize: 13 }}>
                No assets found matching your criteria.
              </div>
            )}
          </div>
          <div className="flex items-center justify-between mt-3 px-1">
            <span style={{ fontSize: 11, color: "#9CA3AF" }}>Showing {filtered.length} of {assets.length} assets</span>
            <div className="flex gap-1">
              {[1, 2, 3, "...", 26].map((p, i) => (
                <button key={i} className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors" style={{ fontSize: 11, background: p === 1 ? "#1F6B3A" : "#fff", color: p === 1 ? "#fff" : "#6B7280", border: "1px solid rgba(31,107,58,0.15)" }}>
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Asset detail panel */}
      {selectedAsset && (
        <div
          className="flex flex-col border-l overflow-hidden"
          style={{ width: 360, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}
        >
          <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: "rgba(31,107,58,0.08)", background: "#F0F8F3" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>{selectedAsset.name}</div>
              <div style={{ fontSize: 10, fontFamily: "monospace", color: "#1F6B3A" }}>{selectedAsset.id}</div>
            </div>
            <button onClick={() => setSelectedAsset(null)}>
              <X size={16} style={{ color: "#9CA3AF" }} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            {/* Map mini */}
            <div className="mx-4 mt-4 rounded-xl overflow-hidden border" style={{ height: 160, borderColor: "rgba(31,107,58,0.15)" }}>
              <svg width="100%" height="100%" viewBox="0 0 100 80" preserveAspectRatio="xMidYMid slice">
                <rect width="100" height="80" fill="#3D6B38" />
                <rect width="100" height="80" fill="url(#gisTrees)" />
                <ellipse cx="50" cy="40" rx="30" ry="22" fill="#1A3D1A" opacity="0.8" />
                <circle cx="50" cy="40" r="3" fill="#F59E0B" stroke="#fff" strokeWidth="1" />
                <circle cx="50" cy="40" r="6" fill="none" stroke="#F59E0B" strokeWidth="0.6" opacity="0.5" />
                <circle cx="50" cy="40" r="10" fill="none" stroke="#F59E0B" strokeWidth="0.3" opacity="0.25" />
                <rect x="5" y="5" width="90" height="70" rx="3" fill="none" stroke="#1F6B3A" strokeWidth="0.8" />
                <text x="50" y="62" textAnchor="middle" fill="#fff" fontSize="3">{selectedAsset.lat}°N, {selectedAsset.lng}°E</text>
              </svg>
            </div>

            {/* Info */}
            <div className="px-4 mt-4">
              <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>Asset Information</div>
              {[
                { label: "Type", value: selectedAsset.type },
                { label: "Range", value: selectedAsset.range },
                { label: "Condition", value: selectedAsset.condition },
                { label: "Status", value: selectedAsset.status },
                { label: "Last Inspection", value: selectedAsset.inspectionDate },
                { label: "Coordinates", value: `${selectedAsset.lat}°N, ${selectedAsset.lng}°E` },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between py-2 border-b" style={{ borderColor: "rgba(31,107,58,0.07)" }}>
                  <span style={{ fontSize: 12, color: "#6B7280" }}>{label}</span>
                  <span style={{ fontSize: 12, fontWeight: 500, color: "#1F2937" }}>{value}</span>
                </div>
              ))}
            </div>

            {/* Condition score */}
            <div className="mx-4 mt-4 rounded-xl p-3 border" style={{ background: "#F7F9F7", borderColor: "rgba(31,107,58,0.1)" }}>
              <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 6 }}>Condition Score</div>
              <div className="flex items-center gap-3">
                <div style={{ fontSize: 28, fontWeight: 800, color: selectedAsset.condition === "Good" ? "#10B981" : selectedAsset.condition === "Fair" ? "#F59E0B" : "#EF4444" }}>
                  {selectedAsset.condition === "Good" ? "84" : selectedAsset.condition === "Fair" ? "62" : selectedAsset.condition === "Poor" ? "38" : "18"}
                </div>
                <div className="flex-1">
                  <div className="rounded-full overflow-hidden" style={{ height: 6, background: "#E5E7EB" }}>
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: selectedAsset.condition === "Good" ? "84%" : selectedAsset.condition === "Fair" ? "62%" : selectedAsset.condition === "Poor" ? "38%" : "18%",
                        background: selectedAsset.condition === "Good" ? "#10B981" : selectedAsset.condition === "Fair" ? "#F59E0B" : "#EF4444",
                      }}
                    />
                  </div>
                  <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 4 }}>Out of 100 — {selectedAsset.condition} condition</div>
                </div>
              </div>
            </div>

            {/* QR Code */}
            <div className="mx-4 mt-4">
              <button
                onClick={() => setShowQR(!showQR)}
                className="w-full flex items-center gap-2 rounded-xl px-3 py-2.5 border transition-all hover:bg-green-50"
                style={{ borderColor: "rgba(31,107,58,0.15)", fontSize: 12, color: "#4B5563" }}
              >
                <QrCode size={14} style={{ color: "#1F6B3A" }} />
                {showQR ? "Hide" : "Show"} QR Code
                <ChevronRight size={13} className="ml-auto" style={{ transform: showQR ? "rotate(90deg)" : "none", transition: "transform 0.2s" }} />
              </button>
              {showQR && (
                <div className="mt-2 flex flex-col items-center gap-2 rounded-xl p-4 border" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#F7F9F7" }}>
                  {/* QR grid simulation */}
                  <svg width="100" height="100" viewBox="0 0 21 21">
                    <rect width="21" height="21" fill="white" />
                    {/* QR finder patterns */}
                    <rect x="0" y="0" width="7" height="7" fill="#1F2937" />
                    <rect x="1" y="1" width="5" height="5" fill="white" />
                    <rect x="2" y="2" width="3" height="3" fill="#1F2937" />
                    <rect x="14" y="0" width="7" height="7" fill="#1F2937" />
                    <rect x="15" y="1" width="5" height="5" fill="white" />
                    <rect x="16" y="2" width="3" height="3" fill="#1F2937" />
                    <rect x="0" y="14" width="7" height="7" fill="#1F2937" />
                    <rect x="1" y="15" width="5" height="5" fill="white" />
                    <rect x="2" y="16" width="3" height="3" fill="#1F2937" />
                    {/* Data cells */}
                    {[9,11,13].map(x => [9,11,13,17,19].map(y => <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#1F2937" />))}
                    {[8,10,12].map(x => [8,10,12,16,18].map(y => <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#1F2937" />))}
                  </svg>
                  <div style={{ fontSize: 10, fontFamily: "monospace", color: "#1F6B3A", textAlign: "center" }}>{selectedAsset.id}</div>
                  <button className="rounded-lg px-3 py-1.5 text-xs" style={{ background: "#1F6B3A", color: "#fff" }}>Download QR</button>
                </div>
              )}
            </div>

            {/* Timeline */}
            <div className="px-4 mt-4 mb-4">
              <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>Activity Timeline</div>
              <div className="flex flex-col gap-0">
                {assetTimeline.map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div
                        className="rounded-full flex items-center justify-center shrink-0"
                        style={{
                          width: 24,
                          height: 24,
                          background: item.type === "inspection" ? "#E8F5ED" : item.type === "repair" ? "#FFFBEB" : item.type === "construction" ? "#EFF6FF" : "#F5F3FF",
                        }}
                      >
                        {item.type === "inspection" && <Eye size={10} style={{ color: "#1F6B3A" }} />}
                        {item.type === "repair" && <Edit2 size={10} style={{ color: "#D97706" }} />}
                        {item.type === "maintenance" && <Clock size={10} style={{ color: "#7C3AED" }} />}
                        {item.type === "construction" && <Building2 size={10} style={{ color: "#2563EB" }} />}
                      </div>
                      {i < assetTimeline.length - 1 && (
                        <div style={{ width: 1, flex: 1, minHeight: 16, background: "rgba(31,107,58,0.15)", marginTop: 2, marginBottom: 2 }} />
                      )}
                    </div>
                    <div className="pb-3">
                      <div style={{ fontSize: 11, fontWeight: 600, color: "#1F2937" }}>{item.event}</div>
                      <div style={{ fontSize: 10, color: "#6B7280" }}>{item.user}</div>
                      <div style={{ fontSize: 10, color: "#9CA3AF" }}>{item.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Photos */}
            <div className="px-4 mb-4">
              <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>Photos & Documents</div>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="rounded-xl overflow-hidden border aspect-square flex items-center justify-center" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#F7F9F7" }}>
                    <Camera size={18} style={{ color: "#D1D5DB" }} />
                  </div>
                ))}
              </div>
              <button className="mt-2 w-full flex items-center justify-center gap-1.5 rounded-xl py-2 border hover:bg-green-50 transition-colors" style={{ fontSize: 11, color: "#1F6B3A", borderColor: "rgba(31,107,58,0.2)" }}>
                <FileText size={12} />
                View full report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
