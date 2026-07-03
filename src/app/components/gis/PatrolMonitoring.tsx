import { useState } from "react";
import {
  Radio, MapPin, Clock, Camera, AlertTriangle, CheckCircle,
  Play, Download, ChevronRight, Activity, Users, Shield,
  Navigation, Thermometer, Eye, X
} from "lucide-react";

const guards = [
  { id: 1, name: "Arjun Das", badge: "FG-2341", beat: "Beat 3 — Padampur North", status: "active", coverage: 82, distance: "12.4 km", duration: "4h 22m", startTime: "06:00", lastPing: "2 min ago", incidents: 0, photos: 4, battery: 78, gpsAccuracy: "3m" },
  { id: 2, name: "Ravi Kumar", badge: "FG-2187", beat: "Beat 7 — Sonepur South", status: "active", coverage: 91, distance: "9.8 km", duration: "3h 58m", startTime: "06:30", lastPing: "1 min ago", incidents: 1, photos: 7, battery: 52, gpsAccuracy: "4m" },
  { id: 3, name: "Suresh Nayak", badge: "FG-2204", beat: "Beat 1 — Barpali West", status: "delayed", coverage: 45, distance: "4.2 km", duration: "5h 10m", startTime: "05:30", lastPing: "22 min ago", incidents: 0, photos: 2, battery: 31, gpsAccuracy: "8m" },
  { id: 4, name: "Binod Patel", badge: "FG-2356", beat: "Beat 5 — Titilagarh Central", status: "active", coverage: 88, distance: "11.2 km", duration: "4h 15m", startTime: "06:00", lastPing: "5 min ago", incidents: 0, photos: 6, battery: 64, gpsAccuracy: "2m" },
  { id: 5, name: "Ganesh Meher", badge: "FG-2098", beat: "Beat 2 — Bargarh East", status: "offline", coverage: 0, distance: "0 km", duration: "—", startTime: "—", lastPing: "2h ago", incidents: 0, photos: 0, battery: 0, gpsAccuracy: "—" },
  { id: 6, name: "Pratap Singh", badge: "FG-2412", beat: "Beat 4 — Padampur South", status: "active", coverage: 74, distance: "8.6 km", duration: "3h 45m", startTime: "06:15", lastPing: "3 min ago", incidents: 2, photos: 9, battery: 89, gpsAccuracy: "3m" },
];

const patrolRoutes = [
  { id: 1, name: "Day Route — Padampur North", type: "day", length: "18 km", guards: 2, status: "active" },
  { id: 2, name: "Night Route — Sonepur Core", type: "night", length: "12 km", guards: 1, status: "active" },
  { id: 3, name: "Elephant Monitoring — Barpali", type: "elephant", length: "24 km", guards: 2, status: "active" },
  { id: 4, name: "Perimeter — Titilagarh", type: "day", length: "22 km", guards: 1, status: "pending" },
];

const statusColors: Record<string, { bg: string; text: string; dot: string }> = {
  active: { bg: "#E8F5ED", text: "#1F6B3A", dot: "#10B981" },
  delayed: { bg: "#FFFBEB", text: "#D97706", dot: "#F59E0B" },
  offline: { bg: "#F3F4F6", text: "#6B7280", dot: "#9CA3AF" },
};

function PatrolMapSVG({ selectedGuard }: { selectedGuard: typeof guards[0] | null }) {
  const guardPositions = [
    { g: 1, x: 20, y: 30, route: "10,20 20,30" },
    { g: 2, x: 44, y: 36, route: "38,28 44,36" },
    { g: 3, x: 70, y: 24, route: "60,12 70,24" },
    { g: 4, x: 52, y: 70, route: "44,62 52,70" },
    { g: 5, x: 26, y: 66, route: "" },
    { g: 6, x: 78, y: 38, route: "70,28 78,38" },
  ];

  return (
    <svg width="100%" height="100%" viewBox="0 0 100 80" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="ptrees" patternUnits="userSpaceOnUse" width="2.5" height="2.5">
          <circle cx="1.25" cy="1.25" r="0.9" fill="#2D6030" opacity="0.4" />
        </pattern>
        <radialGradient id="heatSpot" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#EF4444" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#EF4444" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="100" height="80" fill="#3D6B38" />
      <rect width="100" height="80" fill="url(#ptrees)" />
      <ellipse cx="35" cy="28" rx="28" ry="20" fill="#1A3D1A" opacity="0.75" />
      <ellipse cx="70" cy="22" rx="22" ry="14" fill="#1E4D1E" opacity="0.7" />
      <ellipse cx="52" cy="58" rx="26" ry="16" fill="#1A3D1A" opacity="0.65" />
      <path d="M0,42 Q28,40 52,44 Q76,48 100,46" stroke="#C8B89A" strokeWidth="0.8" fill="none" opacity="0.7" />
      <path d="M52,0 Q50,22 52,44 Q54,62 52,80" stroke="#C8B89A" strokeWidth="0.6" fill="none" opacity="0.7" />
      <rect x="8" y="6" width="84" height="68" rx="2" fill="none" stroke="#1F6B3A" strokeWidth="0.6" strokeDasharray="2,0.8" opacity="0.8" />

      {/* Patrol route trails */}
      <polyline points="10,20 20,30 32,24 44,36 52,32" fill="none" stroke="#3B82F6" strokeWidth="0.7" opacity="0.8" />
      <polyline points="60,12 70,24 78,36 82,50 76,62" fill="none" stroke="#3B82F6" strokeWidth="0.7" opacity="0.8" />
      <polyline points="14,58 26,66 40,62 52,70 66,68 78,72" fill="none" stroke="#3B82F6" strokeWidth="0.7" opacity="0.8" />
      <polyline points="65,22 70,24 75,30 78,38" fill="none" stroke="#3B82F6" strokeWidth="0.7" opacity="0.8" />

      {/* Night patrol */}
      <polyline points="10,40 22,50 36,44 48,56 58,48" fill="none" stroke="#6366F1" strokeWidth="0.5" strokeDasharray="0.8,0.8" opacity="0.8" />

      {/* Elephant route */}
      <polyline points="5,50 15,42 25,48 35,40 45,46 55,38 65,44 75,36" fill="none" stroke="#D97706" strokeWidth="0.5" strokeDasharray="1.2,0.6" opacity="0.8" />

      {/* Heatmap coverage */}
      <ellipse cx="35" cy="28" rx="20" ry="14" fill="url(#heatSpot)" opacity="0.3" />

      {/* Guard positions */}
      {guardPositions.map((gp) => {
        const guard = guards.find((g) => g.id === gp.g);
        if (!guard) return null;
        const isSelected = selectedGuard?.id === gp.g;
        const sc = statusColors[guard.status];
        return (
          <g key={gp.g}>
            <circle cx={gp.x} cy={gp.y} r={isSelected ? 8 : 5} fill="none" stroke={sc.dot} strokeWidth="0.3" opacity="0.3" />
            <circle cx={gp.x} cy={gp.y} r={isSelected ? 5 : 3} fill="none" stroke={sc.dot} strokeWidth="0.3" opacity="0.5" />
            <circle cx={gp.x} cy={gp.y} r="2" fill={sc.dot} stroke="#fff" strokeWidth="0.5" opacity={guard.status === "offline" ? 0.4 : 1} />
            {isSelected && (
              <text x={gp.x + 3} y={gp.y - 3} fill="#fff" fontSize="2.5" fontWeight="600">{guard.name.split(" ")[0]}</text>
            )}
          </g>
        );
      })}

      {/* Legend */}
      <g transform="translate(3, 60)">
        {[
          { color: "#3B82F6", label: "Day Patrol", dash: false },
          { color: "#6366F1", label: "Night Patrol", dash: true },
          { color: "#D97706", label: "Elephant Route", dash: true },
        ].map((item, i) => (
          <g key={i} transform={`translate(0, ${i * 4})`}>
            <line x1="0" y1="1.5" x2="5" y2="1.5" stroke={item.color} strokeWidth="0.8" strokeDasharray={item.dash ? "0.8,0.4" : "none"} />
            <text x="6" y="3" fill="rgba(255,255,255,0.7)" fontSize="1.8">{item.label}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

export function PatrolMonitoring() {
  const [selectedGuard, setSelectedGuard] = useState<typeof guards[0] | null>(null);
  const [activeTab, setActiveTab] = useState<"live" | "routes" | "analytics">("live");

  const activeCount = guards.filter((g) => g.status === "active").length;
  const delayedCount = guards.filter((g) => g.status === "delayed").length;

  return (
    <div className="flex h-full overflow-hidden" style={{ background: "#F7F9F7" }}>
      {/* Left panel */}
      <div className="flex flex-col border-r" style={{ width: 300, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="px-4 py-3 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div className="flex items-center justify-between mb-2">
            <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>Patrol Personnel</div>
            <div className="flex items-center gap-1.5 rounded-lg px-2 py-0.5" style={{ background: "#E8F5ED", fontSize: 11, color: "#1F6B3A" }}>
              <Radio size={10} />
              Live
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Active", value: activeCount, color: "#10B981" },
              { label: "Delayed", value: delayedCount, color: "#F59E0B" },
              { label: "Offline", value: guards.filter((g) => g.status === "offline").length, color: "#9CA3AF" },
            ].map(({ label, value, color }) => (
              <div key={label} className="rounded-xl p-2 text-center" style={{ background: "#F7F9F7" }}>
                <div style={{ fontSize: 18, fontWeight: 800, color }}>{value}</div>
                <div style={{ fontSize: 10, color: "#6B7280" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          {(["live", "routes", "analytics"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="flex-1 py-2 capitalize transition-all"
              style={{
                fontSize: 11,
                fontWeight: activeTab === tab ? 600 : 400,
                color: activeTab === tab ? "#1F6B3A" : "#6B7280",
                borderBottom: activeTab === tab ? "2px solid #1F6B3A" : "2px solid transparent",
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "live" && (
          <div className="flex-1 overflow-y-auto p-2">
            {guards.map((guard) => {
              const sc = statusColors[guard.status];
              return (
                <div
                  key={guard.id}
                  onClick={() => setSelectedGuard(selectedGuard?.id === guard.id ? null : guard)}
                  className="rounded-xl px-3 py-2.5 mb-1.5 border cursor-pointer transition-all"
                  style={{
                    borderColor: selectedGuard?.id === guard.id ? "#1F6B3A" : "rgba(31,107,58,0.08)",
                    background: selectedGuard?.id === guard.id ? "#E8F5ED" : "#F7F9F7",
                  }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <div className="rounded-full" style={{ width: 8, height: 8, background: sc.dot, flexShrink: 0 }} />
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{guard.name}</span>
                    <span style={{ fontSize: 10, color: "#9CA3AF", marginLeft: "auto" }}>{guard.badge}</span>
                  </div>
                  <div style={{ fontSize: 10, color: "#6B7280", marginBottom: 4 }}>{guard.beat}</div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <Navigation size={9} style={{ color: "#9CA3AF" }} />
                      <span style={{ fontSize: 10, color: "#6B7280" }}>{guard.distance}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={9} style={{ color: "#9CA3AF" }} />
                      <span style={{ fontSize: 10, color: "#6B7280" }}>{guard.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Camera size={9} style={{ color: "#9CA3AF" }} />
                      <span style={{ fontSize: 10, color: "#6B7280" }}>{guard.photos}</span>
                    </div>
                    {guard.incidents > 0 && (
                      <div className="flex items-center gap-1">
                        <AlertTriangle size={9} style={{ color: "#EF4444" }} />
                        <span style={{ fontSize: 10, color: "#EF4444" }}>{guard.incidents}</span>
                      </div>
                    )}
                  </div>
                  {/* Coverage bar */}
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex-1 rounded-full overflow-hidden" style={{ height: 3, background: "#E5E7EB" }}>
                      <div style={{ width: `${guard.coverage}%`, height: "100%", background: sc.dot }} />
                    </div>
                    <span style={{ fontSize: 9, color: sc.text, fontWeight: 600 }}>{guard.coverage}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "routes" && (
          <div className="flex-1 overflow-y-auto p-2">
            {patrolRoutes.map((route) => (
              <div key={route.id} className="rounded-xl p-3 mb-1.5 border" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#F7F9F7" }}>
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className="rounded-full"
                    style={{
                      width: 8,
                      height: 8,
                      background: route.type === "day" ? "#3B82F6" : route.type === "night" ? "#6366F1" : "#D97706",
                    }}
                  />
                  <span style={{ fontSize: 11, fontWeight: 600, color: "#1F2937" }}>{route.name}</span>
                </div>
                <div className="flex gap-3" style={{ fontSize: 10, color: "#6B7280" }}>
                  <span>{route.length}</span>
                  <span>{route.guards} guard{route.guards > 1 ? "s" : ""}</span>
                  <span style={{ color: route.status === "active" ? "#10B981" : "#D97706" }}>{route.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "analytics" && (
          <div className="flex-1 overflow-y-auto p-3">
            <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 8 }}>Coverage by Beat (Today)</div>
            {guards.map((guard) => (
              <div key={guard.id} className="mb-2">
                <div className="flex justify-between mb-1" style={{ fontSize: 10, color: "#6B7280" }}>
                  <span>{guard.name.split(" ")[0]}</span>
                  <span style={{ fontWeight: 600, color: guard.coverage > 70 ? "#10B981" : guard.coverage > 40 ? "#F59E0B" : "#EF4444" }}>{guard.coverage}%</span>
                </div>
                <div className="rounded-full overflow-hidden" style={{ height: 5, background: "#E5E7EB" }}>
                  <div style={{ width: `${guard.coverage}%`, height: "100%", background: guard.coverage > 70 ? "#10B981" : guard.coverage > 40 ? "#F59E0B" : "#EF4444" }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Map */}
      <div className="flex-1 relative overflow-hidden" style={{ minHeight: 0 }}>
        <PatrolMapSVG selectedGuard={selectedGuard} />

        {/* Coverage stats overlay */}
        <div
          className="absolute top-3 right-3 rounded-xl p-3 border"
          style={{ background: "rgba(255,255,255,0.95)", borderColor: "rgba(31,107,58,0.2)", minWidth: 150 }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, color: "#1F2937", marginBottom: 6 }}>Division Coverage</div>
          {[
            { label: "Padampur", value: 82 },
            { label: "Barpali", value: 91 },
            { label: "Sonepur", value: 74 },
            { label: "Titilagarh", value: 88 },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center gap-2 mb-1">
              <span style={{ fontSize: 10, color: "#6B7280", width: 56 }}>{label}</span>
              <div className="flex-1 rounded-full overflow-hidden" style={{ height: 4, background: "#E5E7EB" }}>
                <div style={{ width: `${value}%`, height: "100%", background: value >= 80 ? "#10B981" : "#F59E0B" }} />
              </div>
              <span style={{ fontSize: 10, fontWeight: 600, color: value >= 80 ? "#10B981" : "#F59E0B" }}>{value}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Guard detail panel */}
      {selectedGuard && (
        <div
          className="flex flex-col border-l overflow-hidden"
          style={{ width: 300, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}
        >
          <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: "rgba(31,107,58,0.08)", background: "#F0F8F3" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>{selectedGuard.name}</div>
              <div style={{ fontSize: 10, color: "#6B7280" }}>{selectedGuard.badge} · {selectedGuard.beat}</div>
            </div>
            <button onClick={() => setSelectedGuard(null)}>
              <X size={15} style={{ color: "#9CA3AF" }} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            {/* Status badge */}
            <div className="flex items-center gap-2 mb-4">
              <div
                className="rounded-full px-3 py-1.5 flex items-center gap-1.5"
                style={{ background: statusColors[selectedGuard.status].bg, fontSize: 12, fontWeight: 600, color: statusColors[selectedGuard.status].text }}
              >
                <div className="rounded-full" style={{ width: 6, height: 6, background: statusColors[selectedGuard.status].dot }} />
                {selectedGuard.status.charAt(0).toUpperCase() + selectedGuard.status.slice(1)}
              </div>
              <span style={{ fontSize: 11, color: "#9CA3AF" }}>Last ping: {selectedGuard.lastPing}</span>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              {[
                { label: "Distance", value: selectedGuard.distance, icon: Navigation },
                { label: "Duration", value: selectedGuard.duration, icon: Clock },
                { label: "Photos", value: String(selectedGuard.photos), icon: Camera },
                { label: "GPS Accuracy", value: selectedGuard.gpsAccuracy, icon: MapPin },
                { label: "Battery", value: selectedGuard.battery ? `${selectedGuard.battery}%` : "—", icon: Activity },
                { label: "Coverage", value: `${selectedGuard.coverage}%`, icon: Shield },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="rounded-xl p-2.5 border" style={{ background: "#F7F9F7", borderColor: "rgba(31,107,58,0.1)" }}>
                  <Icon size={11} style={{ color: "#1F6B3A", marginBottom: 3 }} />
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#1F2937" }}>{value}</div>
                  <div style={{ fontSize: 10, color: "#6B7280" }}>{label}</div>
                </div>
              ))}
            </div>

            {/* Route map */}
            <div className="rounded-xl overflow-hidden border mb-4" style={{ height: 140, borderColor: "rgba(31,107,58,0.15)" }}>
              <svg width="100%" height="100%" viewBox="0 0 100 80" preserveAspectRatio="xMidYMid slice">
                <rect width="100" height="80" fill="#3D6B38" />
                <rect width="100" height="80" fill="url(#ptrees)" />
                <ellipse cx="50" cy="40" rx="35" ry="25" fill="#1A3D1A" opacity="0.7" />
                <polyline points="20,60 30,50 45,55 60,40 70,45 80,32 85,20" fill="none" stroke="#3B82F6" strokeWidth="1" opacity="0.9" />
                <circle cx="20" cy="60" r="2" fill="#10B981" stroke="#fff" strokeWidth="0.5" />
                <circle cx="85" cy="20" r="2" fill="#EF4444" stroke="#fff" strokeWidth="0.5" />
                <text x="20" y="55" fill="rgba(255,255,255,0.7)" fontSize="3">Start</text>
                <text x="72" y="18" fill="rgba(255,255,255,0.7)" fontSize="3">Current</text>
              </svg>
            </div>

            {/* Route playback */}
            <div className="rounded-xl p-3 border mb-4" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#F7F9F7" }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: "#1F2937", marginBottom: 8 }}>Route Playback</div>
              <div className="flex items-center gap-2 mb-2">
                <button className="flex items-center justify-center rounded-lg" style={{ width: 28, height: 28, background: "#1F6B3A" }}>
                  <Play size={12} style={{ color: "#fff" }} />
                </button>
                <div className="flex-1 rounded-full overflow-hidden" style={{ height: 4, background: "#E5E7EB" }}>
                  <div style={{ width: "62%", height: "100%", background: "#1F6B3A" }} />
                </div>
                <span style={{ fontSize: 10, color: "#6B7280" }}>62%</span>
              </div>
              <div className="flex justify-between" style={{ fontSize: 10, color: "#9CA3AF" }}>
                <span>{selectedGuard.startTime}</span>
                <span>Now</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2">
              <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium" style={{ background: "#1F6B3A", color: "#fff" }}>
                <Eye size={14} />
                Track Live
              </button>
              <button className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs border" style={{ color: "#4B5563", borderColor: "rgba(31,107,58,0.2)" }}>
                <Download size={12} />
                Export KML Track
              </button>
              {selectedGuard.incidents > 0 && (
                <button className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs" style={{ background: "#FEF2F2", color: "#DC2626" }}>
                  <AlertTriangle size={12} />
                  View {selectedGuard.incidents} Incident{selectedGuard.incidents > 1 ? "s" : ""}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
