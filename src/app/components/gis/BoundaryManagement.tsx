import { useState } from "react";
import { ChevronRight, Users, MapPin, AlertTriangle, Clock, Activity, X, Flag, Shield, Layers } from "lucide-react";

const boundaryTypes = [
  { id: "reserve", label: "Reserve Forest", color: "#1F6B3A", area: "1,248 sq km", perimeter: "284 km", officer: "DFO Raghunath Panigrahi", ranges: 5 },
  { id: "protected", label: "Protected Forest", color: "#2E8B57", area: "594 sq km", perimeter: "178 km", officer: "ACF Manoj Kumar", ranges: 3 },
  { id: "range_padampur", label: "Padampur Range", color: "#16A34A", area: "312 sq km", perimeter: "86 km", officer: "RO Pradeep Kumar", ranges: 4 },
  { id: "range_barpali", label: "Barpali Range", color: "#22C55E", area: "278 sq km", perimeter: "78 km", officer: "RO Suresh Nayak", ranges: 4 },
  { id: "range_sonepur", label: "Sonepur Range", color: "#4ADE80", area: "248 sq km", perimeter: "72 km", officer: "RO Binod Patel", ranges: 3 },
  { id: "range_titilagarh", label: "Titilagarh Range", color: "#86EFAC", area: "224 sq km", perimeter: "68 km", officer: "RO Ganesh Meher", ranges: 4 },
  { id: "range_bargarh", label: "Bargarh Range", color: "#134e4a", area: "186 sq km", perimeter: "62 km", officer: "RO Raju Pradhan", ranges: 3 },
  { id: "section_s1", label: "Section — Padampur North", color: "#6B7280", area: "78 sq km", perimeter: "38 km", officer: "Forester Arjun Das", ranges: 1 },
  { id: "section_s2", label: "Section — Barpali East", color: "#6B7280", area: "68 sq km", perimeter: "34 km", officer: "Forester Ravi Singh", ranges: 1 },
  { id: "beat_b1", label: "Beat — Padampur North 1", color: "#9CA3AF", area: "18 sq km", perimeter: "18 km", officer: "Guard Suresh Kumar", ranges: 1 },
  { id: "beat_b2", label: "Beat — Barpali East 2", color: "#9CA3AF", area: "16 sq km", perimeter: "16 km", officer: "Guard Ravi Kumar", ranges: 1 },
  { id: "compartment_c1", label: "Compartment — Block 12", color: "#D1D5DB", area: "4.2 sq km", perimeter: "8.4 km", officer: "Guard Arjun Das", ranges: 1 },
];

const violations = [
  { id: 1, type: "Encroachment", location: "Padampur East — Beat 3", date: "Jun 08, 2026", status: "Under Investigation", severity: "high" },
  { id: 2, type: "Illegal Felling", location: "Sonepur South — Compartment 7", date: "May 28, 2026", status: "FIR Filed", severity: "high" },
  { id: 3, type: "Boundary Pillar Missing", location: "Titilagarh — Section 4", date: "May 12, 2026", status: "Being Replaced", severity: "medium" },
  { id: 4, type: "Grazing Violation", location: "Barpali North — Beat 2", date: "Jun 03, 2026", status: "Warning Issued", severity: "low" },
];

const recentActivities = [
  { event: "Boundary inspection completed", user: "ACF Manoj Kumar", time: "2 days ago", icon: Shield },
  { event: "New encroachment marked", user: "Guard Arjun Das", time: "4 days ago", icon: AlertTriangle },
  { event: "Pillar restoration — Block 7", user: "Forester Suresh", time: "1 week ago", icon: Flag },
  { event: "Aerial survey updated", user: "GIS Team", time: "2 weeks ago", icon: Layers },
];

function BoundaryMapSVG({ selected }: { selected: string | null }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 100 80" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="btrees" patternUnits="userSpaceOnUse" width="2.5" height="2.5">
          <circle cx="1.25" cy="1.25" r="0.9" fill="#2D6030" opacity="0.4" />
        </pattern>
      </defs>
      <rect width="100" height="80" fill="#3D6B38" />
      <rect width="100" height="80" fill="url(#btrees)" />
      <ellipse cx="35" cy="30" rx="28" ry="20" fill="#1A3D1A" opacity="0.75" />
      <ellipse cx="70" cy="22" rx="22" ry="14" fill="#1E4D1E" opacity="0.7" />
      <ellipse cx="52" cy="56" rx="26" ry="16" fill="#1A3D1A" opacity="0.65" />

      {/* Compartment */}
      <rect x="20" y="18" width="14" height="10" rx="1" fill="none" stroke="#D1D5DB" strokeWidth="0.3" opacity="0.8" />
      <rect x="40" y="28" width="12" height="8" rx="1" fill="none" stroke="#D1D5DB" strokeWidth="0.3" opacity="0.8" />

      {/* Beat boundaries */}
      <rect x="10" y="8" width="38" height="28" fill="none" stroke="#9CA3AF" strokeWidth="0.4" strokeDasharray="0.8,0.5" opacity="0.7" />
      <rect x="52" y="8" width="38" height="28" fill="none" stroke="#9CA3AF" strokeWidth="0.4" strokeDasharray="0.8,0.5" opacity="0.7" />
      <rect x="10" y="40" width="38" height="32" fill="none" stroke="#9CA3AF" strokeWidth="0.4" strokeDasharray="0.8,0.5" opacity="0.7" />
      <rect x="52" y="40" width="38" height="32" fill="none" stroke="#9CA3AF" strokeWidth="0.4" strokeDasharray="0.8,0.5" opacity="0.7" />

      {/* Section boundaries */}
      <line x1="10" y1="22" x2="48" y2="22" stroke="#22C55E" strokeWidth="0.5" strokeDasharray="1,0.5" opacity="0.8" />
      <line x1="52" y1="22" x2="90" y2="22" stroke="#22C55E" strokeWidth="0.5" strokeDasharray="1,0.5" opacity="0.8" />

      {/* Range boundary */}
      <rect x="8" y="6" width="84" height="68" rx="2" fill="none" stroke={selected?.startsWith("range") ? "#16A34A" : "#16A34A"} strokeWidth={selected?.startsWith("range") ? "1" : "0.6"} strokeDasharray="2,0.8" opacity="0.9" />

      {/* Protected forest */}
      <rect x="4" y="3" width="92" height="74" rx="3" fill="none" stroke={selected === "protected" ? "#10B981" : "#2E8B57"} strokeWidth={selected === "protected" ? "1.2" : "0.7"} strokeDasharray="1.5,0.5" opacity="0.8" />

      {/* Reserve forest */}
      <rect x="1" y="1" width="98" height="78" rx="4" fill={selected === "reserve" ? "rgba(31,107,58,0.08)" : "none"} stroke="#1F6B3A" strokeWidth={selected === "reserve" ? "1.4" : "1"} opacity="0.95" />

      {/* Violation markers */}
      <g>
        <circle cx="62" cy="18" r="2" fill="#EF4444" opacity="0.9" stroke="#fff" strokeWidth="0.5" />
        <circle cx="38" cy="48" r="2" fill="#EF4444" opacity="0.9" stroke="#fff" strokeWidth="0.5" />
        <circle cx="72" cy="52" r="1.5" fill="#F59E0B" opacity="0.9" stroke="#fff" strokeWidth="0.5" />
        <circle cx="24" cy="32" r="1.5" fill="#F59E0B" opacity="0.9" stroke="#fff" strokeWidth="0.5" />
      </g>

      {/* Legend */}
      <g transform="translate(3, 62)">
        {[
          { color: "#1F6B3A", label: "Reserve Forest" },
          { color: "#2E8B57", label: "Protected Forest" },
          { color: "#16A34A", label: "Range Boundary" },
        ].map((item, i) => (
          <g key={i} transform={`translate(0, ${i * 4})`}>
            <line x1="0" y1="1.5" x2="4" y2="1.5" stroke={item.color} strokeWidth="0.8" />
            <text x="5" y="3" fill="rgba(255,255,255,0.85)" fontSize="2">{item.label}</text>
          </g>
        ))}
      </g>

      {/* Violations legend */}
      <g transform="translate(3, 50)">
        <circle cx="1.5" cy="1.5" r="1.5" fill="#EF4444" opacity="0.9" />
        <text x="4" y="3" fill="rgba(255,255,255,0.7)" fontSize="2">Violation</text>
      </g>
    </svg>
  );
}

export function BoundaryManagement() {
  const [selected, setSelected] = useState<string | null>("reserve");
  const selectedBoundary = boundaryTypes.find((b) => b.id === selected);

  const getBoundaryCategory = (id: string) => {
    if (id === "reserve" || id === "protected") return "Forest Type";
    if (id.startsWith("range")) return "Range";
    if (id.startsWith("section")) return "Section";
    if (id.startsWith("beat")) return "Beat";
    return "Compartment";
  };

  return (
    <div className="flex h-full overflow-hidden" style={{ background: "#F7F9F7" }}>
      {/* Boundary list */}
      <div className="flex flex-col border-r" style={{ width: 260, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="px-4 py-4 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>Boundary Layers</div>
          <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2 }}>Redhakhol Forest Division</div>
        </div>
        <div className="flex-1 overflow-y-auto py-2 px-2">
          {(["Forest Type", "Range", "Section", "Beat", "Compartment"] as const).map((cat) => {
            const items = boundaryTypes.filter((b) => getBoundaryCategory(b.id) === cat);
            return (
              <div key={cat} className="mb-1">
                <div className="px-3 py-1" style={{ fontSize: 9, fontWeight: 700, color: "#1F6B3A", textTransform: "uppercase", letterSpacing: "0.06em" }}>{cat}</div>
                {items.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setSelected(b.id === selected ? null : b.id)}
                    className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 mb-0.5 transition-all text-left"
                    style={{
                      background: selected === b.id ? "#E8F5ED" : "transparent",
                    }}
                  >
                    <div className="rounded shrink-0" style={{ width: 10, height: 10, background: b.color, border: "1px solid rgba(0,0,0,0.1)" }} />
                    <span style={{ fontSize: 12, fontWeight: selected === b.id ? 600 : 400, color: selected === b.id ? "#1F6B3A" : "#4B5563", flex: 1 }}>{b.label}</span>
                    <ChevronRight size={12} style={{ color: "#9CA3AF" }} />
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Map */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 relative" style={{ minHeight: 0 }}>
          <BoundaryMapSVG selected={selected} />
          {/* Overlay badge */}
          {selectedBoundary && (
            <div
              className="absolute top-3 left-1/2 -translate-x-1/2 rounded-xl px-4 py-2 border shadow-lg"
              style={{ background: "rgba(255,255,255,0.95)", borderColor: "rgba(31,107,58,0.2)" }}
            >
              <div style={{ fontSize: 12, fontWeight: 700, color: "#1F2937", textAlign: "center" }}>{selectedBoundary.label}</div>
              <div className="flex items-center gap-4 mt-1">
                <span style={{ fontSize: 11, color: "#6B7280" }}>Area: <strong style={{ color: "#1F2937" }}>{selectedBoundary.area}</strong></span>
                <span style={{ fontSize: 11, color: "#6B7280" }}>Perimeter: <strong style={{ color: "#1F2937" }}>{selectedBoundary.perimeter}</strong></span>
              </div>
            </div>
          )}
        </div>

        {/* Bottom violation bar */}
        <div className="border-t p-4" style={{ borderColor: "rgba(31,107,58,0.08)", background: "#fff" }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937", marginBottom: 8 }}>Recent Violations</div>
          <div className="grid grid-cols-4 gap-2">
            {violations.map((v) => (
              <div
                key={v.id}
                className="rounded-xl px-3 py-2 border"
                style={{
                  borderColor: v.severity === "high" ? "#FECACA" : v.severity === "medium" ? "#FDE68A" : "rgba(31,107,58,0.1)",
                  background: v.severity === "high" ? "#FEF2F2" : v.severity === "medium" ? "#FFFBEB" : "#F7F9F7",
                }}
              >
                <div className="flex items-center gap-1 mb-1">
                  <AlertTriangle size={10} style={{ color: v.severity === "high" ? "#DC2626" : v.severity === "medium" ? "#D97706" : "#6B7280" }} />
                  <span style={{ fontSize: 11, fontWeight: 600, color: v.severity === "high" ? "#DC2626" : v.severity === "medium" ? "#D97706" : "#6B7280" }}>{v.type}</span>
                </div>
                <div style={{ fontSize: 10, color: "#6B7280" }}>{v.location}</div>
                <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 2 }}>{v.status}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detail panel */}
      {selectedBoundary && (
        <div
          className="flex flex-col border-l overflow-hidden"
          style={{ width: 300, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}
        >
          <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: "rgba(31,107,58,0.08)", background: "#F0F8F3" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>{selectedBoundary.label}</div>
              <div style={{ fontSize: 10, color: "#1F6B3A" }}>Boundary Details</div>
            </div>
            <button onClick={() => setSelected(null)}>
              <X size={15} style={{ color: "#9CA3AF" }} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {/* Key stats */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              {[
                { label: "Area", value: selectedBoundary.area, icon: MapPin },
                { label: "Perimeter", value: selectedBoundary.perimeter, icon: Flag },
                { label: "Sub-ranges", value: String(selectedBoundary.ranges), icon: Layers },
                { label: "Violations", value: "4", icon: AlertTriangle },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="rounded-xl p-3 border" style={{ background: "#F7F9F7", borderColor: "rgba(31,107,58,0.1)" }}>
                  <Icon size={12} style={{ color: "#1F6B3A", marginBottom: 4 }} />
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#1F2937" }}>{value}</div>
                  <div style={{ fontSize: 10, color: "#6B7280" }}>{label}</div>
                </div>
              ))}
            </div>

            {/* Jurisdiction */}
            <div className="mb-4">
              <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>Jurisdiction</div>
              <div className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 border" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#F7F9F7" }}>
                <div className="rounded-full flex items-center justify-center" style={{ width: 32, height: 32, background: "#E8F5ED" }}>
                  <Users size={14} style={{ color: "#1F6B3A" }} />
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{selectedBoundary.officer}</div>
                  <div style={{ fontSize: 10, color: "#6B7280" }}>Officer Responsible</div>
                </div>
              </div>
            </div>

            {/* Recent activities */}
            <div className="mb-4">
              <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>Recent Activities</div>
              {recentActivities.map((act, i) => (
                <div key={i} className="flex items-start gap-2.5 py-2 border-b" style={{ borderColor: "rgba(31,107,58,0.07)" }}>
                  <div className="rounded-lg flex items-center justify-center shrink-0" style={{ width: 24, height: 24, background: "#E8F5ED" }}>
                    <act.icon size={11} style={{ color: "#1F6B3A" }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 500, color: "#1F2937" }}>{act.event}</div>
                    <div style={{ fontSize: 10, color: "#6B7280" }}>{act.user}</div>
                    <div style={{ fontSize: 10, color: "#9CA3AF" }}>{act.time}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Area trend */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>Coverage Trend</div>
              <div className="rounded-xl p-3 border" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#F7F9F7" }}>
                <div className="flex items-end gap-1" style={{ height: 50 }}>
                  {[78, 82, 80, 85, 83, 87, 84].map((v, i) => (
                    <div key={i} className="flex-1 rounded-t" style={{ height: `${v}%`, background: i === 6 ? "#1F6B3A" : "#E8F5ED" }} />
                  ))}
                </div>
                <div className="flex justify-between mt-1">
                  {["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m) => (
                    <span key={m} style={{ fontSize: 9, color: "#9CA3AF" }}>{m}</span>
                  ))}
                </div>
                <div style={{ fontSize: 10, color: "#1F6B3A", marginTop: 4, fontWeight: 600 }}>↑ 8.2% coverage increase since Jan 2026</div>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <button className="flex-1 py-2 rounded-xl text-xs font-medium" style={{ background: "#1F6B3A", color: "#fff" }}>
                <Activity size={12} className="inline mr-1" />
                View on Map
              </button>
              <button className="flex-1 py-2 rounded-xl text-xs font-medium border" style={{ color: "#1F6B3A", borderColor: "rgba(31,107,58,0.2)" }}>
                Export KML
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
