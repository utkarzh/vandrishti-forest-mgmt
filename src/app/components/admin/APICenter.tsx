import { useState } from "react";
import { Code, Key, Webhook, Activity, Copy, RefreshCw, Plus, Eye, EyeOff, ExternalLink } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const apiEndpoints = [
  { method: "GET", path: "/api/v1/nurseries", description: "List all nurseries", calls: 1840, latency: "45ms", status: "healthy" },
  { method: "GET", path: "/api/v1/nurseries/{id}/seedlings", description: "Get seedling inventory", calls: 1240, latency: "62ms", status: "healthy" },
  { method: "POST", path: "/api/v1/tasks", description: "Create a new task", calls: 420, latency: "88ms", status: "healthy" },
  { method: "GET", path: "/api/v1/patrol/coverage", description: "Get patrol coverage data", calls: 980, latency: "120ms", status: "healthy" },
  { method: "GET", path: "/api/v1/assets", description: "List all assets", calls: 760, latency: "55ms", status: "healthy" },
  { method: "POST", path: "/api/v1/gis/layers/upload", description: "Upload a GIS layer", calls: 24, latency: "2.4s", status: "degraded" },
  { method: "GET", path: "/api/v1/reports/executive", description: "Executive report data", calls: 180, latency: "340ms", status: "healthy" },
];

const apiKeys = [
  { id: "AK-001", name: "Mobile App (Android)", created: "01 Jan 2024", lastUsed: "Today 10:30", calls: 128400, status: "active" },
  { id: "AK-002", name: "Web Dashboard", created: "01 Jan 2024", lastUsed: "Today 10:31", calls: 284000, status: "active" },
  { id: "AK-003", name: "Reporting Service", created: "15 Mar 2024", lastUsed: "Today 06:00", calls: 18200, status: "active" },
  { id: "AK-004", name: "GIS Integration (ArcGIS)", created: "10 Apr 2024", lastUsed: "Yesterday", calls: 4200, status: "active" },
  { id: "AK-005", name: "Legacy Import Tool", created: "01 Sep 2023", lastUsed: "45 days ago", calls: 120, status: "inactive" },
];

const webhooks = [
  { id: "WH-01", name: "Task Created Alert", url: "https://notify.example.com/tasks", events: ["task.created", "task.overdue"], status: "active", lastTriggered: "Today 09:42" },
  { id: "WH-02", name: "Geofence Violation", url: "https://alert.example.com/geofence", events: ["geofence.violated"], status: "active", lastTriggered: "Today 14:30" },
  { id: "WH-03", name: "Nursery Dispatch", url: "https://logistics.example.com/dispatch", events: ["dispatch.approved"], status: "active", lastTriggered: "Yesterday" },
];

const usageTrend = [
  { day: "Mon", calls: 18200 },
  { day: "Tue", calls: 22400 },
  { day: "Wed", calls: 19800 },
  { day: "Thu", calls: 28100 },
  { day: "Fri", calls: 31200 },
  { day: "Sat", calls: 12400 },
  { day: "Sun", calls: 8800 },
];

const methodColor: Record<string, [string, string]> = {
  GET: ["#EFF6FF", "#3B82F6"],
  POST: ["#ECFDF5", "#059669"],
  PUT: ["#FFFBEB", "#D97706"],
  DELETE: ["#FEF2F2", "#DC2626"],
};

type Section = "catalog" | "keys" | "webhooks" | "analytics";

export function APICenter() {
  const [section, setSection] = useState<Section>("catalog");
  const [showKey, setShowKey] = useState<string | null>(null);

  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>API & Integration Center</div>
            <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>API catalog · Authentication · Webhooks · Usage analytics · OpenAPI docs</div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-white"
            style={{ background: "linear-gradient(135deg, #1F6B3A, #2E8B57)", fontSize: 13 }}>
            <ExternalLink size={13} />Open API Docs
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Total Endpoints", value: "48", color: "#1F6B3A", bg: "#E8F5ED" },
            { label: "API Keys Active", value: "4", color: "#3B82F6", bg: "#EFF6FF" },
            { label: "Calls Today", value: "31.2K", color: "#8B5CF6", bg: "#F5F3FF" },
            { label: "Avg Latency", value: "88ms", color: "#F59E0B", bg: "#FFFBEB" },
          ].map((s, i) => (
            <div key={i} className="rounded-xl p-4" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 3 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Section Tabs */}
        <div className="flex gap-2">
          {(["catalog", "keys", "webhooks", "analytics"] as Section[]).map(s => (
            <button key={s} onClick={() => setSection(s)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all"
              style={{
                background: section === s ? "#1F6B3A" : "#fff",
                color: section === s ? "#fff" : "#374151",
                border: `1px solid ${section === s ? "#1F6B3A" : "#E5E7EB"}`,
                fontSize: 13
              }}>
              {s === "catalog" ? <><Code size={13} />API Catalog</> :
               s === "keys" ? <><Key size={13} />API Keys</> :
               s === "webhooks" ? <><Webhook size={13} />Webhooks</> :
               <><Activity size={13} />Analytics</>}
            </button>
          ))}
        </div>

        {section === "catalog" && (
          <div className="rounded-xl overflow-hidden" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div className="px-5 py-4 flex items-center justify-between" style={{ borderBottom: "1px solid #F3F4F6" }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>API Endpoints</span>
              <span style={{ fontSize: 12, background: "#E8F5ED", color: "#1F6B3A", padding: "2px 8px", borderRadius: 20 }}>v1 · REST</span>
            </div>
            <div className="divide-y" style={{ borderColor: "#F9FAFB" }}>
              {apiEndpoints.map((ep, i) => {
                const [mbg, mc] = methodColor[ep.method] || ["#F3F4F6", "#374151"];
                return (
                  <div key={i} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-all">
                    <span style={{ fontSize: 11, fontWeight: 700, padding: "3px 8px", borderRadius: 6, background: mbg, color: mc, minWidth: 44, textAlign: "center" }}>
                      {ep.method}
                    </span>
                    <code style={{ fontSize: 13, color: "#374151", flex: 1, fontFamily: "monospace" }}>{ep.path}</code>
                    <span style={{ fontSize: 12, color: "#9CA3AF", flex: 1 }}>{ep.description}</span>
                    <span style={{ fontSize: 12, color: "#6B7280" }}>{ep.calls.toLocaleString()} calls/day</span>
                    <span style={{ fontSize: 12, color: ep.status === "healthy" ? "#059669" : "#D97706" }}>{ep.latency}</span>
                    <span style={{
                      fontSize: 10, fontWeight: 600, padding: "2px 7px", borderRadius: 20,
                      background: ep.status === "healthy" ? "#ECFDF5" : "#FFFBEB",
                      color: ep.status === "healthy" ? "#059669" : "#D97706"
                    }}>{ep.status}</span>
                    <button style={{ fontSize: 12, color: "#3B82F6" }}>Try</button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {section === "keys" && (
          <div className="space-y-3">
            <div className="flex justify-end">
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-white" style={{ background: "#1F6B3A", fontSize: 13 }}>
                <Plus size={13} />Generate New Key
              </button>
            </div>
            {apiKeys.map(k => (
              <div key={k.id} className="rounded-xl p-5 flex items-center gap-5"
                style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div className="rounded-xl p-3" style={{ background: "#E8F5ED" }}>
                  <Key size={20} style={{ color: "#1F6B3A" }} />
                </div>
                <div className="flex-1">
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>{k.name}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <code style={{ fontSize: 12, color: "#9CA3AF", fontFamily: "monospace" }}>
                      {showKey === k.id ? `vd_live_sk_${k.id}_xxxxxxxxxxxx` : "vd_live_sk_••••••••••••"}
                    </code>
                    <button onClick={() => setShowKey(showKey === k.id ? null : k.id)}>
                      {showKey === k.id ? <EyeOff size={12} style={{ color: "#9CA3AF" }} /> : <Eye size={12} style={{ color: "#9CA3AF" }} />}
                    </button>
                    <button><Copy size={12} style={{ color: "#9CA3AF" }} /></button>
                  </div>
                </div>
                <div className="text-right">
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>{k.calls.toLocaleString()}</div>
                  <div style={{ fontSize: 10, color: "#9CA3AF" }}>Total calls</div>
                </div>
                <div className="text-right">
                  <div style={{ fontSize: 12, color: "#6B7280" }}>{k.lastUsed}</div>
                  <div style={{ fontSize: 10, color: "#9CA3AF" }}>Last used</div>
                </div>
                <span style={{
                  fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20,
                  background: k.status === "active" ? "#ECFDF5" : "#F3F4F6",
                  color: k.status === "active" ? "#059669" : "#6B7280"
                }}>{k.status}</span>
                <button className="px-3 py-1.5 rounded-lg" style={{ background: "#FEF2F2", color: "#DC2626", fontSize: 12 }}>Revoke</button>
              </div>
            ))}
          </div>
        )}

        {section === "webhooks" && (
          <div className="space-y-3">
            {webhooks.map(wh => (
              <div key={wh.id} className="rounded-xl p-5"
                style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>{wh.name}</div>
                    <code style={{ fontSize: 12, color: "#9CA3AF", fontFamily: "monospace" }}>{wh.url}</code>
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 20, background: "#ECFDF5", color: "#059669" }}>Active</span>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  {wh.events.map(e => (
                    <span key={e} style={{ fontSize: 11, background: "#E8F5ED", color: "#1F6B3A", padding: "2px 8px", borderRadius: 20, fontFamily: "monospace" }}>{e}</span>
                  ))}
                  <span style={{ fontSize: 11, color: "#9CA3AF", marginLeft: 8 }}>Last: {wh.lastTriggered}</span>
                </div>
                <div className="flex gap-2 mt-3">
                  <button className="px-3 py-1.5 rounded-lg" style={{ background: "#EFF6FF", color: "#3B82F6", fontSize: 12 }}>Test</button>
                  <button className="px-3 py-1.5 rounded-lg" style={{ background: "#F3F4F6", color: "#374151", fontSize: 12 }}>Edit</button>
                  <button className="px-3 py-1.5 rounded-lg" style={{ background: "#FEF2F2", color: "#DC2626", fontSize: 12 }}>Delete</button>
                </div>
              </div>
            ))}
            <button className="w-full py-3 rounded-xl border-dashed flex items-center justify-center gap-2"
              style={{ border: "2px dashed #E5E7EB", color: "#9CA3AF", fontSize: 13 }}>
              <Plus size={14} />Add Webhook
            </button>
          </div>
        )}

        {section === "analytics" && (
          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>API Usage — This Week</div>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={usageTrend} margin={{ left: -10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}K`} />
                <Tooltip formatter={(v: number) => [`${v.toLocaleString()} calls`]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Bar dataKey="calls" name="API Calls" fill="#1F6B3A" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
