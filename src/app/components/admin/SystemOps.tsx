import { useState } from "react";
import { Server, Database, HardDrive, RefreshCw, Smartphone, CheckCircle, AlertTriangle, Clock, Wifi, MoreVertical } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

const serverMetrics = [
  { label: "CPU Usage", value: 42, unit: "%", color: "#1F6B3A", threshold: 80 },
  { label: "RAM Usage", value: 68, unit: "%", color: "#3B82F6", threshold: 85 },
  { label: "Disk I/O", value: 24, unit: "%", color: "#8B5CF6", threshold: 70 },
  { label: "Network", value: 31, unit: "%", color: "#F59E0B", threshold: 90 },
];

const cpuTrend = Array.from({ length: 12 }, (_, i) => ({
  time: `${i * 2}:00`,
  cpu: Math.floor(35 + Math.random() * 20),
  ram: Math.floor(60 + Math.random() * 15),
}));

const backgroundJobs = [
  { id: "JOB-01", name: "Daily Database Backup", schedule: "02:00 daily", lastRun: "Today 02:00", duration: "14 min", status: "success", nextRun: "Tomorrow 02:00" },
  { id: "JOB-02", name: "AI Knowledge Sync", schedule: "Every 6 hrs", lastRun: "Today 08:00", duration: "22 min", status: "success", nextRun: "Today 14:00" },
  { id: "JOB-03", name: "Mobile Device Sync", schedule: "Every 30 min", lastRun: "Today 10:30", duration: "4 min", status: "success", nextRun: "Today 11:00" },
  { id: "JOB-04", name: "GIS Cache Refresh", schedule: "Every 4 hrs", lastRun: "Today 08:00", duration: "—", status: "running", nextRun: "Today 12:00" },
  { id: "JOB-05", name: "Report Generation", schedule: "06:00 daily", lastRun: "Today 06:00", duration: "8 min", status: "success", nextRun: "Tomorrow 06:00" },
  { id: "JOB-06", name: "Audit Log Archival", schedule: "Sunday 01:00", lastRun: "Sun 01:00", duration: "45 min", status: "success", nextRun: "Next Sunday" },
];

const mobileDevices = [
  { id: "DEV-082", user: "Guard Ravi Kumar", range: "Redhakhol", version: "v3.2.1", lastSync: "10 min ago", battery: 78, storage: 42, online: true },
  { id: "DEV-104", user: "Guard Suresh Singh", range: "Badbahal", version: "v3.2.1", lastSync: "25 min ago", battery: 45, storage: 68, online: true },
  { id: "DEV-091", user: "Guard Mukesh Rao", range: "Jujumura", version: "v3.1.8", lastSync: "3 hrs ago", battery: 12, storage: 82, online: false },
  { id: "DEV-118", user: "Forester Ankit", range: "Charmal", version: "v3.2.1", lastSync: "5 min ago", battery: 91, storage: 30, online: true },
  { id: "DEV-077", user: "Guard Pramod Das", range: "Naktideul", version: "v3.2.0", lastSync: "45 min ago", battery: 62, storage: 55, online: true },
];

const backups = [
  { name: "Daily Full Backup", date: "Today 02:14", size: "42.8 GB", status: "success", retention: "30 days" },
  { name: "Weekly Archive", date: "Sun 01:58", size: "186 GB", status: "success", retention: "12 months" },
  { name: "GIS Layer Backup", date: "Yesterday 03:00", size: "840 GB", status: "success", retention: "6 months" },
];

function GaugeBar({ value, threshold, color }: { value: number; threshold: number; color: string }) {
  const isHigh = value > threshold * 0.85;
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span style={{ fontSize: 11, color: "#6B7280" }}>{value}%</span>
        <span style={{ fontSize: 10, color: "#9CA3AF" }}>Threshold: {threshold}%</span>
      </div>
      <div className="rounded-full relative" style={{ height: 8, background: "#F3F4F6" }}>
        <div style={{ width: `${value}%`, height: "100%", background: isHigh ? "#EF4444" : color, borderRadius: 999, transition: "width 0.3s" }} />
        <div style={{ position: "absolute", top: 0, left: `${threshold}%`, width: 1, height: "100%", background: "#9CA3AF" }} />
      </div>
    </div>
  );
}

export function SystemOps() {
  const [deviceAction, setDeviceAction] = useState<string | null>(null);

  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-5">
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>System Operations</div>
          <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Server health · Database · Background jobs · Mobile devices · Backup & recovery</div>
        </div>

        {/* Server Stats */}
        <div className="grid grid-cols-4 gap-4">
          {serverMetrics.map((m, i) => (
            <div key={i} className="rounded-xl p-4" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div className="flex items-center justify-between mb-3">
                <span style={{ fontSize: 12, color: "#374151", fontWeight: 500 }}>{m.label}</span>
                <Server size={13} style={{ color: m.color }} />
              </div>
              <div style={{ fontSize: 24, fontWeight: 800, color: m.value > m.threshold * 0.85 ? "#DC2626" : m.color }}>{m.value}%</div>
              <GaugeBar value={m.value} threshold={m.threshold} color={m.color} />
            </div>
          ))}
        </div>

        {/* CPU/RAM Trend + Jobs */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>CPU & RAM — Last 24 Hours</div>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={cpuTrend} margin={{ left: -30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="time" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Line type="monotone" dataKey="cpu" stroke="#1F6B3A" strokeWidth={2} dot={false} name="CPU %" />
                <Line type="monotone" dataKey="ram" stroke="#3B82F6" strokeWidth={2} dot={false} name="RAM %" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 12 }}>Background Jobs</div>
            <div className="space-y-2">
              {backgroundJobs.map(job => (
                <div key={job.id} className="flex items-center gap-3 p-2 rounded-lg" style={{ background: "#FAFAFA" }}>
                  {job.status === "success" && <CheckCircle size={13} style={{ color: "#059669", flexShrink: 0 }} />}
                  {job.status === "running" && <RefreshCw size={13} style={{ color: "#3B82F6", flexShrink: 0 }} className="animate-spin" />}
                  {job.status === "failed" && <AlertTriangle size={13} style={{ color: "#DC2626", flexShrink: 0 }} />}
                  <div className="flex-1 min-w-0">
                    <div style={{ fontSize: 12, fontWeight: 500, color: "#374151", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{job.name}</div>
                    <div style={{ fontSize: 10, color: "#9CA3AF" }}>{job.lastRun} · Next: {job.nextRun}</div>
                  </div>
                  <span style={{ fontSize: 10, color: "#9CA3AF" }}>{job.duration}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Devices */}
        <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Smartphone size={15} style={{ color: "#3B82F6" }} />
              <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Mobile Device Management</span>
              <span style={{ fontSize: 11, background: "#E8F5ED", color: "#1F6B3A", padding: "1px 7px", borderRadius: 20, fontWeight: 600 }}>
                {mobileDevices.filter(d => d.online).length} online
              </span>
            </div>
            <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg"
              style={{ background: "#EFF6FF", color: "#3B82F6", fontSize: 12 }}>
              <RefreshCw size={11} />Force Sync All
            </button>
          </div>
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid #F3F4F6" }}>
                {["Device", "Assigned User", "Range", "App Version", "Last Sync", "Battery", "Storage", "Status", "Actions"].map(h => (
                  <th key={h} style={{ padding: "8px 10px", fontSize: 11, fontWeight: 600, color: "#9CA3AF", textAlign: "left" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mobileDevices.map(d => (
                <tr key={d.id} style={{ borderBottom: "1px solid #F9FAFB" }}>
                  <td style={{ padding: "10px", fontSize: 12, fontWeight: 700, color: "#374151" }}>{d.id}</td>
                  <td style={{ padding: "10px", fontSize: 12, color: "#374151" }}>{d.user}</td>
                  <td style={{ padding: "10px", fontSize: 12, color: "#6B7280" }}>{d.range}</td>
                  <td style={{ padding: "10px" }}>
                    <span style={{ fontSize: 11, fontFamily: "monospace", background: d.version === "v3.2.1" ? "#E8F5ED" : "#FFFBEB", color: d.version === "v3.2.1" ? "#1F6B3A" : "#D97706", padding: "1px 6px", borderRadius: 12 }}>
                      {d.version}
                    </span>
                  </td>
                  <td style={{ padding: "10px", fontSize: 11, color: "#9CA3AF" }}>{d.lastSync}</td>
                  <td style={{ padding: "10px" }}>
                    <div className="flex items-center gap-1.5">
                      <div className="rounded-full" style={{ height: 5, width: 40, background: "#F3F4F6" }}>
                        <div style={{ height: "100%", width: `${d.battery}%`, background: d.battery < 20 ? "#DC2626" : "#1F6B3A", borderRadius: 999 }} />
                      </div>
                      <span style={{ fontSize: 10, color: d.battery < 20 ? "#DC2626" : "#6B7280" }}>{d.battery}%</span>
                    </div>
                  </td>
                  <td style={{ padding: "10px" }}>
                    <div className="flex items-center gap-1.5">
                      <div className="rounded-full" style={{ height: 5, width: 40, background: "#F3F4F6" }}>
                        <div style={{ height: "100%", width: `${d.storage}%`, background: d.storage > 70 ? "#F59E0B" : "#3B82F6", borderRadius: 999 }} />
                      </div>
                      <span style={{ fontSize: 10, color: "#6B7280" }}>{d.storage}%</span>
                    </div>
                  </td>
                  <td style={{ padding: "10px" }}>
                    <div className="flex items-center gap-1.5">
                      <div style={{ width: 7, height: 7, borderRadius: "50%", background: d.online ? "#10B981" : "#D1D5DB" }} />
                      <span style={{ fontSize: 11, color: d.online ? "#059669" : "#9CA3AF" }}>{d.online ? "Online" : "Offline"}</span>
                    </div>
                  </td>
                  <td style={{ padding: "10px" }}>
                    <div className="flex gap-1">
                      <button className="px-2 py-1 rounded text-white" style={{ background: "#3B82F6", fontSize: 10 }}>Sync</button>
                      <button className="px-2 py-1 rounded" style={{ background: "#FEF2F2", color: "#DC2626", fontSize: 10 }}>Logout</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Backup */}
        <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <div className="flex items-center justify-between mb-4">
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Backup & Recovery</div>
            <button className="px-3 py-1.5 rounded-lg text-white" style={{ background: "#1F6B3A", fontSize: 12 }}>Run Backup Now</button>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {backups.map((b, i) => (
              <div key={i} className="rounded-xl p-4" style={{ background: "#F0FDF4", border: "1px solid #BBF7D0" }}>
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle size={14} style={{ color: "#059669" }} />
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{b.name}</span>
                </div>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#1F6B3A", marginBottom: 4 }}>{b.size}</div>
                <div style={{ fontSize: 11, color: "#6B7280" }}>{b.date}</div>
                <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 2 }}>Retention: {b.retention}</div>
                <button className="mt-3 w-full py-1.5 rounded-lg" style={{ background: "#fff", border: "1px solid #BBF7D0", color: "#1F6B3A", fontSize: 11 }}>
                  Restore
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
