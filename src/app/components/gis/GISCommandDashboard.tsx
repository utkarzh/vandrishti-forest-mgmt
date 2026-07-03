import { useState } from "react";
import {
  Package, Route, Shield, CheckSquare, AlertTriangle,
  ClipboardList, TrendingUp, TrendingDown, Activity, Eye,
  MapPin, Zap, Radio, Clock
} from "lucide-react";
import { EnterpriseGISMap } from "./EnterpriseGISMap";

const kpiCards = [
  {
    label: "Forest Assets",
    value: "3,128",
    sub: "+42 this month",
    icon: Package,
    color: "#1F6B3A",
    bg: "#E8F5ED",
    trend: "up",
  },
  {
    label: "Road Network",
    value: "874 km",
    sub: "68% in good condition",
    icon: Route,
    color: "#2563EB",
    bg: "#EFF6FF",
    trend: "stable",
  },
  {
    label: "Patrol Coverage",
    value: "84%",
    sub: "↑ 3% from last week",
    icon: Shield,
    color: "#7C3AED",
    bg: "#F5F3FF",
    trend: "up",
  },
  {
    label: "Active Field Tasks",
    value: "178",
    sub: "62 due today",
    icon: CheckSquare,
    color: "#D97706",
    bg: "#FFFBEB",
    trend: "up",
  },
  {
    label: "Critical Assets",
    value: "24",
    sub: "Requires immediate action",
    icon: AlertTriangle,
    color: "#DC2626",
    bg: "#FEF2F2",
    trend: "down",
  },
  {
    label: "Pending Reviews",
    value: "39",
    sub: "14 overdue",
    icon: ClipboardList,
    color: "#0891B2",
    bg: "#ECFEFF",
    trend: "stable",
  },
];

const liveAlerts = [
  { id: 1, type: "Encroachment", location: "Padampur East — Beat 3", time: "8 min ago", severity: "high", officer: "Guard Arjun Das" },
  { id: 2, type: "Asset Offline", location: "Watch Tower — Barpali Range", time: "22 min ago", severity: "medium", officer: "RO Pradeep" },
  { id: 3, type: "Patrol Delay", location: "Sonepur South — Night Route", time: "45 min ago", severity: "medium", officer: "Guard Ravi Kumar" },
  { id: 4, type: "NDVI Alert", location: "Titilagarh North — Sector 7", time: "1h ago", severity: "low", officer: "Auto System" },
  { id: 5, type: "Gate Breach", location: "Check Gate NH353", time: "2h ago", severity: "high", officer: "Guard Suresh" },
];

const activeGuards = [
  { id: 1, name: "Arjun Das", beat: "Beat 3 — Padampur", status: "active", lastPing: "2 min", coverage: 78 },
  { id: 2, name: "Ravi Kumar", beat: "Beat 7 — Sonepur", status: "active", lastPing: "5 min", coverage: 91 },
  { id: 3, name: "Suresh Nayak", beat: "Beat 1 — Barpali", status: "delayed", lastPing: "18 min", coverage: 45 },
  { id: 4, name: "Binod Patel", beat: "Beat 5 — Titilagarh", status: "active", lastPing: "1 min", coverage: 88 },
  { id: 5, name: "Ganesh Meher", beat: "Beat 2 — Bargarh", status: "offline", lastPing: "2h", coverage: 0 },
];

const rangeStats = [
  { range: "Padampur", assets: 412, patrol: 82, roads: "124 km", tasks: 28 },
  { range: "Barpali", assets: 387, patrol: 91, roads: "98 km", tasks: 14 },
  { range: "Sonepur", assets: 334, patrol: 74, roads: "112 km", tasks: 42 },
  { range: "Titilagarh", assets: 298, patrol: 88, roads: "87 km", tasks: 19 },
  { range: "Bargarh", assets: 421, patrol: 79, roads: "134 km", tasks: 33 },
];

export function GISCommandDashboard() {
  const [selectedAlert, setSelectedAlert] = useState<number | null>(null);

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ background: "#F7F9F7" }}>
      {/* KPI Cards row */}
      <div className="px-5 py-4 grid grid-cols-6 gap-3 shrink-0">
        {kpiCards.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl p-4 border cursor-pointer hover:shadow-md transition-all"
            style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="rounded-xl p-2" style={{ background: kpi.bg }}>
                <kpi.icon size={16} style={{ color: kpi.color }} />
              </div>
              {kpi.trend === "up" ? (
                <TrendingUp size={12} style={{ color: "#10B981" }} />
              ) : kpi.trend === "down" ? (
                <TrendingDown size={12} style={{ color: "#EF4444" }} />
              ) : (
                <Activity size={12} style={{ color: "#9CA3AF" }} />
              )}
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#1F2937", lineHeight: 1 }}>{kpi.value}</div>
            <div style={{ fontSize: 11, color: "#6B7280", marginTop: 4 }}>{kpi.label}</div>
            <div style={{ fontSize: 10, color: kpi.trend === "down" ? "#EF4444" : "#10B981", marginTop: 3 }}>{kpi.sub}</div>
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="flex flex-1 gap-4 px-5 pb-4 overflow-hidden">
        {/* Map (center) */}
        <div className="flex-1 rounded-2xl overflow-hidden border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.12)", minHeight: 0 }}>
          <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ background: "#10B981" }} />
              <span style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Live GIS Map — Redhakhol Forest Division</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 rounded-lg px-2.5 py-1" style={{ background: "#E8F5ED", fontSize: 11, color: "#1F6B3A" }}>
                <Radio size={11} />
                Live — 12 Guards Active
              </div>
              <div className="flex items-center gap-1" style={{ fontSize: 11, color: "#9CA3AF" }}>
                <Clock size={11} />
                Updated 30s ago
              </div>
            </div>
          </div>
          <div style={{ height: "calc(100% - 49px)" }}>
            <EnterpriseGISMap />
          </div>
        </div>

        {/* Right panels */}
        <div className="flex flex-col gap-3 overflow-hidden" style={{ width: 300 }}>
          {/* Live Alerts */}
          <div className="rounded-2xl border overflow-hidden" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
              <div className="flex items-center gap-2">
                <Zap size={13} style={{ color: "#DC2626" }} />
                <span style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Live Alerts</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-xs" style={{ background: "#FEF2F2", color: "#DC2626" }}>{liveAlerts.filter((a) => a.severity === "high").length} Critical</span>
            </div>
            <div className="overflow-y-auto" style={{ maxHeight: 210 }}>
              {liveAlerts.map((alert) => (
                <div
                  key={alert.id}
                  onClick={() => setSelectedAlert(alert.id === selectedAlert ? null : alert.id)}
                  className="px-4 py-2.5 border-b cursor-pointer hover:bg-green-50 transition-colors"
                  style={{ borderColor: "rgba(31,107,58,0.06)" }}
                >
                  <div className="flex items-center gap-2 mb-0.5">
                    <div
                      className="rounded-full"
                      style={{
                        width: 6,
                        height: 6,
                        background: alert.severity === "high" ? "#DC2626" : alert.severity === "medium" ? "#D97706" : "#6B7280",
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{alert.type}</span>
                    <span style={{ fontSize: 10, color: "#9CA3AF", marginLeft: "auto" }}>{alert.time}</span>
                  </div>
                  <div style={{ fontSize: 11, color: "#6B7280", paddingLeft: 14 }}>{alert.location}</div>
                  {selectedAlert === alert.id && (
                    <div className="mt-1.5 flex gap-2 pl-3.5">
                      <button className="rounded-lg px-2.5 py-1 text-xs" style={{ background: "#E8F5ED", color: "#1F6B3A" }}>View on Map</button>
                      <button className="rounded-lg px-2.5 py-1 text-xs" style={{ background: "#FEF2F2", color: "#DC2626" }}>Escalate</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Active Guards */}
          <div className="rounded-2xl border overflow-hidden flex-1" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)", minHeight: 0 }}>
            <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
              <div className="flex items-center gap-2">
                <Eye size={13} style={{ color: "#1F6B3A" }} />
                <span style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Field Personnel</span>
              </div>
              <span style={{ fontSize: 11, color: "#6B7280" }}>{activeGuards.filter((g) => g.status === "active").length} active</span>
            </div>
            <div className="overflow-y-auto p-3 flex flex-col gap-2" style={{ maxHeight: 180 }}>
              {activeGuards.map((guard) => (
                <div key={guard.id} className="flex items-center gap-2.5 rounded-xl px-3 py-2" style={{ background: "#F7F9F7" }}>
                  <div
                    className="rounded-full flex items-center justify-center shrink-0"
                    style={{
                      width: 28,
                      height: 28,
                      background: guard.status === "active" ? "#E8F5ED" : guard.status === "delayed" ? "#FFFBEB" : "#FEF2F2",
                    }}
                  >
                    <span style={{ fontSize: 11, fontWeight: 700, color: guard.status === "active" ? "#1F6B3A" : guard.status === "delayed" ? "#D97706" : "#DC2626" }}>
                      {guard.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div style={{ fontSize: 11, fontWeight: 600, color: "#1F2937" }}>{guard.name}</div>
                    <div style={{ fontSize: 10, color: "#9CA3AF" }} className="truncate">{guard.beat}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div
                      className="rounded-full px-1.5 py-0.5"
                      style={{
                        fontSize: 9,
                        background: guard.status === "active" ? "#E8F5ED" : guard.status === "delayed" ? "#FFFBEB" : "#F3F4F6",
                        color: guard.status === "active" ? "#1F6B3A" : guard.status === "delayed" ? "#D97706" : "#6B7280",
                      }}
                    >
                      {guard.status}
                    </div>
                    <div style={{ fontSize: 9, color: "#9CA3AF", marginTop: 2 }}>{guard.lastPing}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Range summary */}
          <div className="rounded-2xl border overflow-hidden" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div className="px-4 py-3 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
              <div className="flex items-center gap-2">
                <MapPin size={13} style={{ color: "#1F6B3A" }} />
                <span style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Range Summary</span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full" style={{ fontSize: 10 }}>
                <thead>
                  <tr style={{ background: "#F7F9F7" }}>
                    {["Range", "Assets", "Patrol%", "Tasks"].map((h) => (
                      <th key={h} className="px-3 py-2 text-left" style={{ color: "#6B7280", fontWeight: 600 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rangeStats.map((r) => (
                    <tr key={r.range} className="border-t hover:bg-green-50 transition-colors" style={{ borderColor: "rgba(31,107,58,0.06)" }}>
                      <td className="px-3 py-2" style={{ fontWeight: 500, color: "#1F2937" }}>{r.range}</td>
                      <td className="px-3 py-2" style={{ color: "#6B7280" }}>{r.assets}</td>
                      <td className="px-3 py-2">
                        <span style={{ color: r.patrol >= 80 ? "#10B981" : r.patrol >= 60 ? "#D97706" : "#EF4444", fontWeight: 600 }}>{r.patrol}%</span>
                      </td>
                      <td className="px-3 py-2" style={{ color: "#6B7280" }}>{r.tasks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
