import { useState } from "react";
import { ArrowLeft, MapPin, User, Ruler, Calendar, Layers, Truck, Leaf, AlertTriangle, Edit, QrCode, BarChart3, Eye } from "lucide-react";
import { nurseryData } from "./NurseryDirectory";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const monthlyStats = [
  { month: "Jan", survival: 90, mortality: 8, dispatched: 12000 },
  { month: "Feb", survival: 91, mortality: 7, dispatched: 18000 },
  { month: "Mar", survival: 89, mortality: 9, dispatched: 24000 },
  { month: "Apr", survival: 92, mortality: 6, dispatched: 31000 },
  { month: "May", survival: 93, mortality: 5, dispatched: 28000 },
  { month: "Jun", survival: 92, mortality: 6, dispatched: 22000 },
];

const beds = [
  { id: "BED-001", species: "Sal (Shorea robusta)", sown: 20000, germinated: 18400, available: 17850, dispatched: 4200, mortality: 550, survival: 89, status: "healthy", sowDate: "Mar 1, 2026" },
  { id: "BED-002", species: "Teak (Tectona grandis)", sown: 15000, germinated: 13200, available: 12600, dispatched: 2800, mortality: 600, survival: 84, status: "monitoring", sowDate: "Mar 5, 2026" },
  { id: "BED-003", species: "Bamboo (Bambusa spp.)", sown: 8000, germinated: 7600, available: 7400, dispatched: 1200, mortality: 200, survival: 93, status: "healthy", sowDate: "Feb 15, 2026" },
  { id: "BED-004", species: "Neem (Azadirachta indica)", sown: 12000, germinated: 9600, available: 8800, dispatched: 1800, mortality: 800, survival: 73, status: "monitoring", sowDate: "Mar 10, 2026" },
  { id: "BED-005", species: "Mahua (Madhuca longifolia)", sown: 10000, germinated: 5200, available: 4600, dispatched: 600, mortality: 600, survival: 46, status: "critical", sowDate: "Feb 28, 2026" },
];

const bedStatusConfig = {
  healthy: { bg: "#E8F5ED", color: "#1F6B3A", label: "Healthy", dot: "#10B981" },
  monitoring: { bg: "#FFFBEB", color: "#D97706", label: "Monitoring", dot: "#F59E0B" },
  critical: { bg: "#FEF2F2", color: "#DC2626", label: "Critical", dot: "#DC2626" },
};

interface NurseryDetailsProps {
  nurseryId: string;
  onBack: () => void;
  onSelectBed: (bedId: string) => void;
}

export function NurseryDetails({ nurseryId, onBack, onSelectBed }: NurseryDetailsProps) {
  const nursery = nurseryData.find((n) => n.id === nurseryId) || nurseryData[0];
  const [activeTab, setActiveTab] = useState<"overview" | "beds" | "dispatch" | "history">("overview");

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Sticky header */}
      <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="flex items-center justify-center rounded-xl p-2 border hover:bg-green-50 transition-colors" style={{ borderColor: "rgba(31,107,58,0.2)" }}>
            <ArrowLeft size={16} style={{ color: "#1F6B3A" }} />
          </button>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#1F2937" }}>{nursery.name}</div>
            <div className="flex items-center gap-2" style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>
              <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, background: nursery.status === "active" ? "#E8F5ED" : nursery.status === "critical" ? "#FEF2F2" : "#FFFBEB", color: nursery.status === "active" ? "#1F6B3A" : nursery.status === "critical" ? "#DC2626" : "#D97706" }}>
                {nursery.status === "active" ? "Active" : nursery.status === "critical" ? "Critical" : "Warning"}
              </span>
              <span>{nursery.id}</span>
              <span>·</span>
              <MapPin size={11} />
              <span>{nursery.location}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 rounded-xl px-3 py-2 border hover:bg-green-50 transition-colors" style={{ fontSize: 12, color: "#6B7280", borderColor: "rgba(31,107,58,0.2)" }}>
            <QrCode size={14} />
            QR Code
          </button>
          <button className="flex items-center gap-2 rounded-xl px-3 py-2 border hover:bg-green-50 transition-colors" style={{ fontSize: 12, color: "#6B7280", borderColor: "rgba(31,107,58,0.2)" }}>
            <BarChart3 size={14} />
            Analytics
          </button>
          <button className="flex items-center gap-2 rounded-xl px-4 py-2 text-white" style={{ background: "#1F6B3A", fontSize: 12 }}>
            <Edit size={14} />
            Edit Nursery
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 px-6 pt-4 border-b" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
        {(["overview", "beds", "dispatch", "history"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="px-4 py-2.5 capitalize transition-all"
            style={{
              fontSize: 13,
              fontWeight: activeTab === tab ? 600 : 400,
              color: activeTab === tab ? "#1F6B3A" : "#6B7280",
              borderBottom: `2px solid ${activeTab === tab ? "#1F6B3A" : "transparent"}`,
              marginBottom: -1,
            }}
          >
            {tab === "overview" ? "Overview" : tab === "beds" ? "Bed Management" : tab === "dispatch" ? "Dispatch" : "History"}
          </button>
        ))}
      </div>

      <div className="flex-1 p-6 overflow-y-auto">
        {activeTab === "overview" && (
          <div className="grid gap-5" style={{ gridTemplateColumns: "1fr 340px" }}>
            {/* Left: Info + Map + Charts */}
            <div className="flex flex-col gap-5">
              {/* Info cards */}
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>General Information</div>
                  {[
                    { label: "Nursery Code", value: nursery.id, icon: null },
                    { label: "Range", value: nursery.range, icon: null },
                    { label: "Area", value: nursery.area, icon: Ruler },
                    { label: "GPS", value: nursery.gps, icon: MapPin },
                    { label: "Scheme", value: nursery.scheme, icon: null },
                    { label: "Forester", value: nursery.forester, icon: User },
                    { label: "Manager", value: nursery.manager, icon: User },
                    { label: "Last Inspection", value: nursery.lastInspection, icon: Calendar },
                  ].map(({ label, value, icon: Icon }) => (
                    <div key={label} className="flex items-center justify-between py-2 border-b" style={{ borderColor: "rgba(31,107,58,0.05)" }}>
                      <span style={{ fontSize: 12, color: "#6B7280" }}>{label}</span>
                      <span style={{ fontSize: 12, fontWeight: 500, color: "#1F2937", display: "flex", alignItems: "center", gap: 4 }}>
                        {Icon && <Icon size={11} style={{ color: "#9CA3AF" }} />}
                        {value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Statistics</div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: "Total Beds", value: nursery.beds, color: "#1F6B3A", bg: "#E8F5ED", icon: Layers },
                      { label: "Species", value: nursery.species, color: "#D97706", bg: "#FFFBEB", icon: Leaf },
                      { label: "Stock", value: `${(nursery.stock / 1000).toFixed(0)}K`, color: "#2E8B57", bg: "#E8F5ED", icon: Leaf },
                      { label: "Survival", value: `${nursery.survival}%`, color: nursery.survival >= 80 ? "#1F6B3A" : "#DC2626", bg: nursery.survival >= 80 ? "#E8F5ED" : "#FEF2F2", icon: null },
                    ].map(({ label, value, color, bg, icon: Icon }) => (
                      <div key={label} className="rounded-xl p-3" style={{ background: bg }}>
                        <div style={{ fontSize: 22, fontWeight: 700, color, lineHeight: 1 }}>{value}</div>
                        <div style={{ fontSize: 11, color: "#6B7280", marginTop: 4 }}>{label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 rounded-xl p-3 flex flex-col gap-2" style={{ background: "#F7F9F7" }}>
                    <div style={{ fontSize: 12, fontWeight: 500, color: "#1F2937" }}>Stock Utilization</div>
                    <div style={{ height: 8, background: "#E8F0EA", borderRadius: 999, overflow: "hidden" }}>
                      <div style={{ width: `${Math.round(nursery.stock / nursery.capacity * 100)}%`, height: "100%", background: "#1F6B3A", borderRadius: 999 }} />
                    </div>
                    <div className="flex justify-between" style={{ fontSize: 11, color: "#6B7280" }}>
                      <span>{(nursery.stock / 1000).toFixed(0)}K stocked</span>
                      <span>{(nursery.capacity / 1000).toFixed(0)}K capacity</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Nursery map mock */}
              <div className="rounded-2xl border overflow-hidden" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
                <div className="px-5 py-3 border-b flex items-center justify-between" style={{ borderColor: "rgba(31,107,58,0.08)", background: "#fff" }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Nursery Map — Bed Layout</span>
                  <span style={{ fontSize: 11, color: "#1F6B3A" }}>● Geofence Active</span>
                </div>
                <div style={{ height: 220, position: "relative" }}>
                  <svg width="100%" height="100%" viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice">
                    <rect width="400" height="180" fill="#3D6B38" />
                    {/* Geofence boundary */}
                    <rect x="20" y="12" width="360" height="156" rx="4" fill="none" stroke="#1F6B3A" strokeWidth="2" strokeDasharray="6,3" opacity="0.9" />
                    {/* Bed grid */}
                    {[0, 1, 2, 3, 4].map((row) => [0, 1, 2].map((col) => (
                      <rect key={`${row}-${col}`} x={40 + col * 110} y={24 + row * 28} width={96} height={22} rx="3"
                        fill={row === 4 && col === 1 ? "#DC2626" : row === 1 && col === 2 ? "#D4A017" : "#2D6030"}
                        stroke="rgba(255,255,255,0.25)" strokeWidth="1" opacity={0.85}
                      />
                    )))}
                    {/* Labels */}
                    {["BED-001", "BED-002", "BED-003", "BED-004", "BED-005", "BED-006"].map((label, i) => (
                      <text key={label} x={88 + (i % 3) * 110} y={38 + Math.floor(i / 3) * 28} textAnchor="middle" fill="white" fontSize="7" opacity="0.9">{label}</text>
                    ))}
                    {/* Legend */}
                    <rect x="24" y="155" width="8" height="8" rx="1" fill="#2D6030" />
                    <text x="36" y="162" fill="white" fontSize="7" opacity="0.9">Healthy</text>
                    <rect x="80" y="155" width="8" height="8" rx="1" fill="#D4A017" />
                    <text x="92" y="162" fill="white" fontSize="7" opacity="0.9">Monitoring</text>
                    <rect x="148" y="155" width="8" height="8" rx="1" fill="#DC2626" />
                    <text x="160" y="162" fill="white" fontSize="7" opacity="0.9">Critical</text>
                    {/* Nursery label */}
                    <text x="200" y="175" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="8">{nursery.gps}</text>
                  </svg>
                </div>
              </div>

              {/* Survival trend chart */}
              <div className="rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Monthly Survival & Dispatch Trend</div>
                <ResponsiveContainer width="100%" height={160}>
                  <AreaChart data={monthlyStats}>
                    <defs>
                      <linearGradient id="ndet-survG" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1F6B3A" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#1F6B3A" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                    <YAxis yAxisId="left" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} domain={[40, 100]} tickFormatter={(v) => `${v}%`} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}K`} />
                    <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                    <Area key="survival" yAxisId="left" type="monotone" dataKey="survival" name="Survival %" stroke="#1F6B3A" strokeWidth={2} fill="url(#ndet-survG)" />
                    <Area key="dispatched" yAxisId="right" type="monotone" dataKey="dispatched" name="Dispatched" stroke="#D4A017" strokeWidth={1.5} fill="none" strokeDasharray="4 2" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Right: Quick bed summary */}
            <div className="flex flex-col gap-4">
              <div className="rounded-2xl border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
                <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Beds at a Glance</span>
                  <button onClick={() => setActiveTab("beds")} style={{ fontSize: 12, color: "#1F6B3A" }}>View all →</button>
                </div>
                <div className="flex flex-col gap-3 p-4">
                  {beds.slice(0, 5).map((bed) => {
                    const bsc = bedStatusConfig[bed.status as keyof typeof bedStatusConfig];
                    return (
                      <div
                        key={bed.id}
                        className="rounded-xl border p-3 cursor-pointer hover:shadow-sm transition-shadow"
                        style={{ borderColor: "rgba(31,107,58,0.1)" }}
                        onClick={() => onSelectBed(bed.id)}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{bed.id}</div>
                            <div style={{ fontSize: 11, color: "#6B7280" }}>{bed.species}</div>
                          </div>
                          <span className="rounded-full px-2 py-0.5 flex items-center gap-1" style={{ fontSize: 10, background: bsc.bg, color: bsc.color }}>
                            <div className="rounded-full" style={{ width: 5, height: 5, background: bsc.dot }} />
                            {bsc.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <div style={{ flex: 1, height: 5, background: "#F0F4F1", borderRadius: 999, overflow: "hidden" }}>
                            <div style={{ width: `${bed.survival}%`, height: "100%", background: bed.survival >= 80 ? "#1F6B3A" : bed.survival >= 65 ? "#D4A017" : "#DC2626", borderRadius: 999 }} />
                          </div>
                          <span style={{ fontSize: 11, fontWeight: 600, color: bed.survival >= 80 ? "#1F6B3A" : bed.survival >= 65 ? "#D97706" : "#DC2626" }}>{bed.survival}%</span>
                        </div>
                        <div className="flex gap-3" style={{ fontSize: 10, color: "#9CA3AF" }}>
                          <span>Sown: {(bed.sown / 1000).toFixed(0)}K</span>
                          <span>Available: {(bed.available / 1000).toFixed(0)}K</span>
                          <span>Dispatched: {(bed.dispatched / 1000).toFixed(0)}K</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quick actions */}
              <div className="rounded-2xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Quick Actions</div>
                <div className="flex flex-col gap-2">
                  {[
                    { label: "Schedule Inspection", icon: Calendar, color: "#1F6B3A" },
                    { label: "Raise Dispatch Indent", icon: Truck, color: "#2E8B57" },
                    { label: "Log Activity", icon: Layers, color: "#D97706" },
                    { label: "Report Health Issue", icon: AlertTriangle, color: "#DC2626" },
                    { label: "Generate QR Codes", icon: QrCode, color: "#7C3AED" },
                  ].map(({ label, icon: Icon, color }) => (
                    <button key={label} className="flex items-center gap-3 rounded-xl px-3 py-2.5 border hover:bg-green-50 transition-colors text-left" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
                      <div className="rounded-lg flex items-center justify-center" style={{ width: 28, height: 28, background: color + "15" }}>
                        <Icon size={13} style={{ color }} />
                      </div>
                      <span style={{ fontSize: 12, color: "#4B5563" }}>{label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "beds" && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 style={{ fontSize: 16, fontWeight: 600, color: "#1F2937" }}>Bed Management — {nursery.name}</h3>
              <button className="flex items-center gap-2 rounded-xl px-4 py-2 text-white text-sm" style={{ background: "#1F6B3A" }}>
                <Layers size={14} />
                Add Bed
              </button>
            </div>
            <div className="rounded-2xl border overflow-hidden" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
              <table className="w-full">
                <thead>
                  <tr style={{ background: "#FAFAFA", borderBottom: "1px solid rgba(31,107,58,0.08)" }}>
                    {["Bed ID", "Species", "Sowing Date", "Sown", "Germinated", "Available", "Dispatched", "Mortality", "Survival", "Status", ""].map((h) => (
                      <th key={h} className="text-left px-4 py-3" style={{ fontSize: 10, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {beds.map((bed) => {
                    const bsc = bedStatusConfig[bed.status as keyof typeof bedStatusConfig];
                    return (
                      <tr key={bed.id} onClick={() => onSelectBed(bed.id)} className="hover:bg-green-50 cursor-pointer transition-colors" style={{ borderBottom: "1px solid rgba(31,107,58,0.05)" }}>
                        <td className="px-4 py-3" style={{ fontSize: 12, fontFamily: "monospace", color: "#1F6B3A", fontWeight: 600 }}>{bed.id}</td>
                        <td className="px-4 py-3" style={{ fontSize: 12, color: "#1F2937" }}>{bed.species}</td>
                        <td className="px-4 py-3" style={{ fontSize: 11, color: "#9CA3AF" }}>{bed.sowDate}</td>
                        <td className="px-4 py-3" style={{ fontSize: 12, color: "#6B7280" }}>{bed.sown.toLocaleString()}</td>
                        <td className="px-4 py-3" style={{ fontSize: 12, color: "#6B7280" }}>{bed.germinated.toLocaleString()}</td>
                        <td className="px-4 py-3" style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{bed.available.toLocaleString()}</td>
                        <td className="px-4 py-3" style={{ fontSize: 12, color: "#6B7280" }}>{bed.dispatched.toLocaleString()}</td>
                        <td className="px-4 py-3" style={{ fontSize: 12, color: "#DC2626" }}>{bed.mortality.toLocaleString()}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div style={{ width: 44, height: 5, background: "#F0F4F1", borderRadius: 999, overflow: "hidden" }}>
                              <div style={{ width: `${bed.survival}%`, height: "100%", background: bed.survival >= 80 ? "#1F6B3A" : bed.survival >= 65 ? "#D4A017" : "#DC2626", borderRadius: 999 }} />
                            </div>
                            <span style={{ fontSize: 11, fontWeight: 600, color: bed.survival >= 80 ? "#1F6B3A" : bed.survival >= 65 ? "#D97706" : "#DC2626" }}>{bed.survival}%</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="rounded-full px-2 py-0.5 flex items-center gap-1 w-fit" style={{ fontSize: 10, background: bsc.bg, color: bsc.color }}>
                            <div className="rounded-full" style={{ width: 5, height: 5, background: bsc.dot }} />
                            {bsc.label}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <button className="p-1.5 rounded-lg hover:bg-green-100 transition-colors">
                            <Eye size={13} style={{ color: "#1F6B3A" }} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {(activeTab === "dispatch" || activeTab === "history") && (
          <div className="rounded-2xl border p-8 text-center" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <Truck size={36} style={{ color: "#D4A017", margin: "0 auto 12px" }} />
            <p style={{ fontSize: 14, color: "#6B7280" }}>
              {activeTab === "dispatch" ? "Dispatch workflows and indent management for this nursery." : "Full activity and audit history for this nursery."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
