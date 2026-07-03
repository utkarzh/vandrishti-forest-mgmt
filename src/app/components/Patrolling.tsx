import { useState } from "react";
import { Shield, MapPin, Clock, User, Upload, CheckCircle, AlertTriangle, Navigation } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const patrols = [
  { id: "PT001", guard: "Suresh Kumar", range: "Barpali South", status: "active", coverage: 8.4, duration: "3h 12m", startTime: "06:30 AM", lastPing: "2 min ago", lat: "20.86°N", lng: "83.72°E" },
  { id: "PT002", guard: "Ramesh Biswal", range: "Padampur East", status: "completed", coverage: 12.1, duration: "4h 45m", startTime: "05:45 AM", lastPing: "Completed", lat: "20.70°N", lng: "83.95°E" },
  { id: "PT003", guard: "Anita Panda", range: "Sonepur North", status: "active", coverage: 6.2, duration: "2h 05m", startTime: "07:00 AM", lastPing: "8 min ago", lat: "20.93°N", lng: "83.84°E" },
  { id: "PT004", guard: "Bijay Majhi", range: "Titilagarh Forest", status: "not_started", coverage: 0, duration: "—", startTime: "Scheduled 09:00 AM", lastPing: "—", lat: "—", lng: "—" },
  { id: "PT005", guard: "Rekha Singh", range: "Salebhata Core", status: "active", coverage: 4.8, duration: "1h 40m", startTime: "07:45 AM", lastPing: "5 min ago", lat: "21.04°N", lng: "83.56°E" },
  { id: "PT006", guard: "Prakash Das", range: "Kantabanji Reserve", status: "completed", coverage: 9.6, duration: "4h 10m", startTime: "05:30 AM", lastPing: "Completed", lat: "20.61°N", lng: "83.45°E" },
];

const weeklyData = [
  { day: "Mon", coverage: 78, incidents: 2 },
  { day: "Tue", coverage: 82, incidents: 1 },
  { day: "Wed", coverage: 76, incidents: 3 },
  { day: "Thu", coverage: 88, incidents: 0 },
  { day: "Fri", coverage: 84, incidents: 1 },
  { day: "Sat", coverage: 91, incidents: 0 },
  { day: "Sun", coverage: 85, incidents: 2 },
];

const statusConfig = {
  active: { bg: "#E8F5ED", color: "#1F6B3A", dot: "#10B981", label: "Active", pulse: true },
  completed: { bg: "#EFF6FF", color: "#2563EB", dot: "#3B82F6", label: "Completed", pulse: false },
  not_started: { bg: "#F3F4F6", color: "#6B7280", dot: "#9CA3AF", label: "Scheduled", pulse: false },
};

const incidents = [
  { id: "INC001", type: "Illegal Logging Suspected", range: "Barpali South", reported: "08:14 AM", severity: "high", guard: "Suresh Kumar", status: "reported" },
  { id: "INC002", type: "Wild Animal Sighting", range: "Sonepur North", reported: "07:22 AM", severity: "medium", guard: "Anita Panda", status: "logged" },
  { id: "INC003", type: "Forest Fire Risk", range: "Padampur East", reported: "05:50 AM", severity: "high", guard: "Ramesh Biswal", status: "resolved" },
];

export function Patrolling() {
  const [activeTab, setActiveTab] = useState<"live" | "routes" | "incidents">("live");

  return (
    <div className="flex flex-col h-full overflow-y-auto p-6 gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "#1F2937" }}>Patrolling & Field Operations</h1>
          <p style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>
            Live tracking · 3 guards active · 84% coverage today
          </p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 rounded-xl px-4 py-2 border" style={{ fontSize: 13, color: "#1F6B3A", borderColor: "rgba(31,107,58,0.25)", background: "#E8F5ED" }}>
            <Upload size={14} />
            Upload Route
          </button>
          <button className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-white" style={{ background: "#1F6B3A", fontSize: 13 }}>
            <Navigation size={14} />
            Dispatch Guard
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Active Guards", value: "3", color: "#1F6B3A", bg: "#E8F5ED", icon: Shield },
          { label: "Avg Coverage", value: "84%", color: "#2E8B57", bg: "#E8F5ED", icon: Navigation },
          { label: "Incidents Today", value: "3", color: "#DC2626", bg: "#FEF2F2", icon: AlertTriangle },
          { label: "Routes Completed", value: "2/6", color: "#3B82F6", bg: "#EFF6FF", icon: CheckCircle },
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

      {/* Tabs */}
      <div className="flex gap-1 border-b" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
        {(["live", "routes", "incidents"] as const).map((tab) => (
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
            {tab === "live" ? "Live Tracking" : tab === "routes" ? "Routes" : "Incidents"}
          </button>
        ))}
      </div>

      {activeTab === "live" && (
        <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 320px" }}>
          {/* Guard cards */}
          <div className="grid grid-cols-2 gap-3">
            {patrols.map((patrol) => {
              const sc = statusConfig[patrol.status as keyof typeof statusConfig];
              return (
                <div
                  key={patrol.id}
                  className="rounded-2xl border p-4 flex flex-col gap-3 cursor-pointer hover:shadow-md transition-shadow"
                  style={{ background: "#fff", borderColor: patrol.status === "active" ? "rgba(31,107,58,0.25)" : "rgba(31,107,58,0.1)" }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <div className="rounded-full flex items-center justify-center" style={{ width: 36, height: 36, background: "#E8F5ED" }}>
                        <User size={16} style={{ color: "#1F6B3A" }} />
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>{patrol.guard}</div>
                        <div style={{ fontSize: 11, color: "#6B7280" }}>{patrol.range}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 rounded-full px-2 py-1" style={{ background: sc.bg }}>
                      <div
                        className="rounded-full"
                        style={{
                          width: 6,
                          height: 6,
                          background: sc.dot,
                          animation: sc.pulse ? "pulse 2s infinite" : "none",
                        }}
                      />
                      <span style={{ fontSize: 10, color: sc.color, fontWeight: 500 }}>{sc.label}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: "Coverage", value: patrol.coverage > 0 ? `${patrol.coverage} km` : "—", icon: Navigation },
                      { label: "Duration", value: patrol.duration, icon: Clock },
                      { label: "Started", value: patrol.startTime, icon: Clock },
                      { label: "Last Ping", value: patrol.lastPing, icon: MapPin },
                    ].map(({ label, value, icon: Icon }) => (
                      <div key={label} className="rounded-lg p-2" style={{ background: "#F7F9F7" }}>
                        <div style={{ fontSize: 10, color: "#9CA3AF" }}>{label}</div>
                        <div style={{ fontSize: 12, fontWeight: 500, color: "#1F2937", marginTop: 1 }}>{value}</div>
                      </div>
                    ))}
                  </div>

                  {patrol.status === "active" && (
                    <div className="flex gap-2">
                      <button className="flex-1 rounded-lg py-1.5 border text-center" style={{ fontSize: 11, color: "#1F6B3A", borderColor: "rgba(31,107,58,0.25)" }}>
                        View on Map
                      </button>
                      <button className="flex-1 rounded-lg py-1.5 text-white text-center" style={{ fontSize: 11, background: "#1F6B3A" }}>
                        Contact
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Weekly chart */}
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Weekly Coverage Trend</div>
              <ResponsiveContainer width="100%" height={160}>
                <AreaChart data={weeklyData}>
                  <defs>
                    <linearGradient id="covGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1F6B3A" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#1F6B3A" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} domain={[60, 100]} tickFormatter={(v) => `${v}%`} />
                  <Tooltip formatter={(v: number) => [`${v}%`, "Coverage"]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                  <Area key="coverage" type="monotone" dataKey="coverage" stroke="#1F6B3A" strokeWidth={2} fill="url(#covGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Coverage by Range</div>
              {[
                { range: "Barpali", pct: 92, guards: 3 },
                { range: "Salebhata", pct: 91, guards: 2 },
                { range: "Titilagarh", pct: 85, guards: 2 },
                { range: "Padampur", pct: 78, guards: 2 },
                { range: "Sonepur", pct: 68, guards: 1 },
              ].map((r) => (
                <div key={r.range} className="flex items-center gap-3 py-2">
                  <span style={{ width: 70, fontSize: 12, color: "#6B7280" }}>{r.range}</span>
                  <div className="flex-1 rounded-full overflow-hidden" style={{ height: 6, background: "#F0F4F1" }}>
                    <div className="h-full rounded-full" style={{ width: `${r.pct}%`, background: r.pct >= 80 ? "#1F6B3A" : r.pct >= 70 ? "#D4A017" : "#DC2626" }} />
                  </div>
                  <span style={{ width: 36, fontSize: 11, fontWeight: 600, color: "#1F2937", textAlign: "right" }}>{r.pct}%</span>
                  <span style={{ fontSize: 10, color: "#9CA3AF" }}>{r.guards} guards</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "incidents" && (
        <div className="flex flex-col gap-3">
          {incidents.map((inc) => (
            <div
              key={inc.id}
              className="rounded-2xl border p-5"
              style={{
                background: "#fff",
                borderColor: inc.severity === "high" ? "#FECACA" : "rgba(31,107,58,0.1)",
                borderLeftWidth: 4,
                borderLeftColor: inc.severity === "high" ? "#DC2626" : "#D4A017",
              }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#1F2937" }}>{inc.type}</div>
                  <div style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>
                    {inc.range} · Reported by {inc.guard} at {inc.reported}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="rounded-full px-2 py-0.5"
                    style={{
                      fontSize: 11,
                      background: inc.severity === "high" ? "#FEF2F2" : "#FFFBEB",
                      color: inc.severity === "high" ? "#DC2626" : "#D97706",
                    }}
                  >
                    {inc.severity === "high" ? "High" : "Medium"} Severity
                  </span>
                  <span
                    className="rounded-full px-2 py-0.5"
                    style={{
                      fontSize: 11,
                      background: inc.status === "resolved" ? "#E8F5ED" : "#EFF6FF",
                      color: inc.status === "resolved" ? "#1F6B3A" : "#2563EB",
                    }}
                  >
                    {inc.status}
                  </span>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <button className="rounded-lg px-3 py-1.5 border" style={{ fontSize: 12, color: "#1F6B3A", borderColor: "rgba(31,107,58,0.25)" }}>
                  View Details
                </button>
                <button className="rounded-lg px-3 py-1.5 text-white" style={{ fontSize: 12, background: "#1F6B3A" }}>
                  Escalate
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "routes" && (
        <div className="rounded-2xl border p-6" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <p style={{ fontSize: 13, color: "#6B7280", textAlign: "center", padding: "40px 0" }}>
            Route management and planning view — upload GPX files, assign routes to guards, and track completion.
          </p>
        </div>
      )}

      <style>{`@keyframes pulse { 0%,100%{ opacity:1;} 50%{ opacity:0.4;} }`}</style>
    </div>
  );
}
