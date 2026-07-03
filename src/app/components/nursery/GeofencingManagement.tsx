import { useState } from "react";
import { MapPin, AlertTriangle, CheckCircle, Clock, Settings, Shield } from "lucide-react";

const geofenceZones = [
  { id: "GF-N001", nursery: "Badbahal Central Nursery", radius: 200, status: "active", insideCount: 8, outsideCount: 0, pendingCount: 0, lastViolation: "None", coords: "21.183°N, 83.598°E" },
  { id: "GF-N002", nursery: "Jujumura Nursery", radius: 150, status: "active", insideCount: 5, outsideCount: 1, pendingCount: 0, lastViolation: "Jun 10 — 14:32", coords: "21.048°N, 83.472°E" },
  { id: "GF-N003", nursery: "Naktideul Nursery", radius: 120, status: "violation", insideCount: 2, outsideCount: 3, pendingCount: 2, lastViolation: "Jun 12 — 09:18 (Today)", coords: "20.927°N, 83.909°E" },
  { id: "GF-N004", nursery: "Charmal Nursery", radius: 180, status: "active", insideCount: 7, outsideCount: 0, pendingCount: 1, lastViolation: "Jun 8 — 11:05", coords: "20.297°N, 83.151°E" },
];

const violations = [
  { id: "VIO-001", nursery: "Naktideul Nursery", user: "Rekha Singh", type: "Activity Outside Geofence", time: "Jun 12, 09:18", distance: "480m from boundary", status: "pending", action: "GPS data uploaded from outside nursery boundary" },
  { id: "VIO-002", nursery: "Jujumura Nursery", user: "Anita Panda", type: "Photo Outside Geofence", time: "Jun 10, 14:32", distance: "85m from boundary", status: "approved", action: "Photo approved after manual review — field extension area" },
  { id: "VIO-003", nursery: "Naktideul Nursery", user: "Praveen Sahu", type: "Activity Outside Geofence", time: "Jun 12, 11:42", distance: "220m from boundary", status: "pending", action: "Inspection entry logged from outside boundary" },
];

export function GeofencingManagement() {
  const [selectedZone, setSelectedZone] = useState<typeof geofenceZones[0] | null>(null);

  return (
    <div className="flex flex-col h-full overflow-y-auto p-6 gap-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#1F2937" }}>Geofencing Management</h2>
          <p style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>GPS-based boundary enforcement for field activity verification</p>
        </div>
        <button className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-white" style={{ background: "#1F6B3A", fontSize: 13 }}>
          <Settings size={15} />
          Configure Zones
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Active Geofences", value: "42", icon: Shield, color: "#1F6B3A", bg: "#E8F5ED" },
          { label: "Staff Inside Fence", value: "22", icon: CheckCircle, color: "#10B981", bg: "#ECFDF5" },
          { label: "Outside Fence", value: "4", icon: AlertTriangle, color: "#DC2626", bg: "#FEF2F2" },
          { label: "Pending Approvals", value: "3", icon: Clock, color: "#D97706", bg: "#FFFBEB" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border p-4 flex items-center gap-3" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div className="rounded-xl flex items-center justify-center" style={{ width: 40, height: 40, background: s.bg }}>
              <s.icon size={18} style={{ color: s.color }} />
            </div>
            <div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#1F2937" }}>{s.value}</div>
              <div style={{ fontSize: 11, color: "#6B7280" }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 340px" }}>
        {/* Map + Zone list */}
        <div className="flex flex-col gap-4">
          {/* Map */}
          <div className="rounded-2xl border overflow-hidden" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
            <div className="px-5 py-3 border-b flex items-center justify-between" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Nursery Geofence Map</span>
              <div className="flex items-center gap-3 text-xs" style={{ color: "#6B7280" }}>
                <div className="flex items-center gap-1"><div style={{ width: 10, height: 10, borderRadius: 2, background: "#1F6B3A", opacity: 0.6 }} />Active</div>
                <div className="flex items-center gap-1"><div style={{ width: 10, height: 10, borderRadius: 2, background: "#DC2626", opacity: 0.6 }} />Violation</div>
                <div className="flex items-center gap-1"><div className="rounded-full" style={{ width: 8, height: 8, background: "#D4A017" }} />Staff location</div>
              </div>
            </div>
            <div style={{ height: 300, position: "relative" }}>
              <svg width="100%" height="100%" viewBox="0 0 600 260" preserveAspectRatio="xMidYMid slice">
                <rect width="600" height="260" fill="#2D5A27" />
                {/* Nursery geofences */}
                {[
                  { cx: 160, cy: 90, r: 55, label: "Badbahal", status: "active" },
                  { cx: 310, cy: 140, r: 45, label: "Jujumura", status: "active" },
                  { cx: 460, cy: 80, r: 40, label: "Naktideul", status: "violation" },
                  { cx: 420, cy: 190, r: 50, label: "Charmal", status: "active" },
                ].map((z) => (
                  <g key={z.label}>
                    <circle cx={z.cx} cy={z.cy} r={z.r}
                      fill={z.status === "violation" ? "rgba(220,38,38,0.2)" : "rgba(31,107,58,0.2)"}
                      stroke={z.status === "violation" ? "#DC2626" : "#1F6B3A"}
                      strokeWidth="2" strokeDasharray="6,3"
                    />
                    <circle cx={z.cx} cy={z.cy} r="6" fill={z.status === "violation" ? "#DC2626" : "#1F6B3A"} />
                    <text x={z.cx} y={z.cy + z.r + 14} textAnchor="middle" fill="white" fontSize="9" opacity="0.9">{z.label}</text>
                    {/* Staff dots */}
                    {[1, 2].map((d) => (
                      <circle key={d} cx={z.cx + (d % 2 === 0 ? 18 : -14)} cy={z.cy + (d % 2 === 0 ? -12 : 8)} r="4" fill="#D4A017" stroke="white" strokeWidth="1" />
                    ))}
                  </g>
                ))}
                {/* Violation indicator */}
                <circle cx={510} cy={60} r="4" fill="#DC2626" stroke="white" strokeWidth="1" opacity="0.9">
                  <animate attributeName="r" values="4;8;4" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />
                </circle>
                <text x="460" y="240" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="8">Redhakhol Division · GPS Tracking Active</text>
              </svg>
            </div>
          </div>

          {/* Zone table */}
          <div className="rounded-2xl border overflow-hidden" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <table className="w-full">
              <thead>
                <tr style={{ background: "#FAFAFA", borderBottom: "1px solid rgba(31,107,58,0.08)" }}>
                  {["Zone ID", "Nursery", "Radius", "Inside", "Outside", "Pending", "Last Violation", "Status", ""].map((h) => (
                    <th key={h} className="text-left px-4 py-3" style={{ fontSize: 10, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {geofenceZones.map((z) => (
                  <tr key={z.id} onClick={() => setSelectedZone(z)} className="hover:bg-green-50 cursor-pointer transition-colors" style={{ borderBottom: "1px solid rgba(31,107,58,0.05)" }}>
                    <td className="px-4 py-3" style={{ fontSize: 11, fontFamily: "monospace", color: "#9CA3AF" }}>{z.id}</td>
                    <td className="px-4 py-3" style={{ fontSize: 12, fontWeight: 500, color: "#1F2937" }}>{z.nursery}</td>
                    <td className="px-4 py-3" style={{ fontSize: 12, color: "#6B7280" }}>{z.radius}m</td>
                    <td className="px-4 py-3"><span style={{ fontSize: 12, color: "#1F6B3A", fontWeight: 600 }}>{z.insideCount}</span></td>
                    <td className="px-4 py-3"><span style={{ fontSize: 12, color: z.outsideCount > 0 ? "#DC2626" : "#6B7280", fontWeight: z.outsideCount > 0 ? 600 : 400 }}>{z.outsideCount}</span></td>
                    <td className="px-4 py-3"><span style={{ fontSize: 12, color: z.pendingCount > 0 ? "#D97706" : "#6B7280" }}>{z.pendingCount}</span></td>
                    <td className="px-4 py-3" style={{ fontSize: 11, color: "#9CA3AF" }}>{z.lastViolation}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full px-2 py-0.5 flex items-center gap-1 w-fit" style={{ fontSize: 10, background: z.status === "active" ? "#E8F5ED" : "#FEF2F2", color: z.status === "active" ? "#1F6B3A" : "#DC2626" }}>
                        <div className="rounded-full" style={{ width: 5, height: 5, background: z.status === "active" ? "#10B981" : "#DC2626" }} />
                        {z.status === "active" ? "Active" : "Violation"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button className="px-2 py-1 rounded-lg border hover:bg-green-100 transition-colors" style={{ fontSize: 11, color: "#1F6B3A", borderColor: "rgba(31,107,58,0.2)" }}>Configure</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Violations */}
        <div className="flex flex-col gap-4">
          <div className="rounded-2xl border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div className="px-4 py-4 border-b flex items-center justify-between" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
              <div className="flex items-center gap-2">
                <AlertTriangle size={14} style={{ color: "#DC2626" }} />
                <span style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Pending Approvals</span>
                <span className="rounded-full px-1.5 py-0.5" style={{ fontSize: 10, background: "#FEF2F2", color: "#DC2626" }}>{violations.filter((v) => v.status === "pending").length}</span>
              </div>
            </div>
            <div className="flex flex-col gap-3 p-4">
              {violations.map((v, i) => (
                <div key={i} className="rounded-xl border p-4" style={{ background: v.status === "pending" ? "#FEF2F2" : "#F7F9F7", borderColor: v.status === "pending" ? "#FECACA" : "rgba(31,107,58,0.1)" }}>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{v.type}</div>
                      <div style={{ fontSize: 11, color: "#6B7280", marginTop: 1 }}>{v.nursery}</div>
                    </div>
                    <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, background: v.status === "pending" ? "#FEF2F2" : "#E8F5ED", color: v.status === "pending" ? "#DC2626" : "#1F6B3A" }}>
                      {v.status === "pending" ? "Pending" : "Approved"}
                    </span>
                  </div>
                  <p style={{ fontSize: 11, color: "#6B7280", marginBottom: 8 }}>{v.action}</p>
                  <div className="flex items-center gap-2" style={{ fontSize: 10, color: "#9CA3AF" }}>
                    <MapPin size={10} />
                    <span>{v.distance}</span>
                    <span>·</span>
                    <span>{v.time}</span>
                  </div>
                  {v.status === "pending" && (
                    <div className="flex gap-2 mt-3">
                      <button className="flex-1 rounded-lg py-1.5 border text-sm" style={{ fontSize: 11, color: "#6B7280", borderColor: "rgba(0,0,0,0.12)" }}>Reject</button>
                      <button className="flex-1 rounded-lg py-1.5 text-white text-sm" style={{ fontSize: 11, background: "#1F6B3A" }}>Approve</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Rules */}
          <div className="rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Location Validation Rules</div>
            {[
              { rule: "Activity must be logged within geofence", enforced: true },
              { rule: "Photos must be geotagged within boundary", enforced: true },
              { rule: "Captures outside fence need ACF approval", enforced: true },
              { rule: "GPS accuracy threshold: ±15 metres", enforced: true },
              { rule: "Offline mode allows 4-hour capture window", enforced: false },
            ].map(({ rule, enforced }) => (
              <div key={rule} className="flex items-start gap-2 py-2 border-b last:border-0" style={{ borderColor: "rgba(31,107,58,0.06)" }}>
                <div className="rounded-full mt-1 shrink-0" style={{ width: 6, height: 6, background: enforced ? "#10B981" : "#9CA3AF" }} />
                <span style={{ fontSize: 12, color: "#4B5563" }}>{rule}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
