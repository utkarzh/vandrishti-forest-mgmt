import { useState } from "react";
import { Search, Filter, Download, Shield, AlertTriangle, CheckCircle, Eye, User, Trash2, LogIn, FileText } from "lucide-react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const auditLogs = [
  { id: "AUD-4821", type: "Login", user: "Rajesh Sharma", role: "DFO", action: "Successful login from 192.168.1.10", module: "Auth", time: "Today 09:12", severity: "info", ip: "192.168.1.10" },
  { id: "AUD-4820", type: "Approval", user: "Deepa Jena", role: "ACF", action: "Approved nursery dispatch NUR-2401", module: "Nursery", time: "Today 09:08", severity: "info", ip: "192.168.1.14" },
  { id: "AUD-4819", type: "Update", user: "Bikash Mishra", role: "GIS Admin", action: "Updated layer LYR-03 boundary data", module: "GIS", time: "Today 08:55", severity: "info", ip: "192.168.1.22" },
  { id: "AUD-4818", type: "Failed Login", user: "Unknown", role: "—", action: "3 failed login attempts for admin account", module: "Auth", time: "Today 08:42", severity: "error", ip: "10.0.0.45" },
  { id: "AUD-4817", type: "Deletion", user: "Priya Kumar", role: "Range Officer", action: "Deleted task TSK-2291 (duplicate)", module: "Tasks", time: "Today 08:30", severity: "warning", ip: "192.168.1.28" },
  { id: "AUD-4816", type: "Export", user: "Rajesh Sharma", role: "DFO", action: "Exported Division Performance Report PDF", module: "Reports", time: "Today 08:15", severity: "info", ip: "192.168.1.10" },
  { id: "AUD-4815", type: "RBAC Change", user: "System Admin", role: "System Admin", action: "Updated permissions for Forester role in Assets module", module: "Settings", time: "Yesterday 17:30", severity: "warning", ip: "127.0.0.1" },
  { id: "AUD-4814", type: "AI Query", user: "Anita Nayak", role: "Nursery Manager", action: "AI query: 'Show mortality trend Nursery N-12'", module: "AI", time: "Yesterday 16:45", severity: "info", ip: "192.168.1.42" },
];

const complianceMetrics = [
  { label: "Audit Events Today", value: "284", color: "#3B82F6" },
  { label: "Policy Violations", value: "3", color: "#DC2626" },
  { label: "Failed Logins", value: "7", color: "#F59E0B" },
  { label: "Unauthorized Access", value: "0", color: "#10B981" },
  { label: "Data Exports", value: "12", color: "#8B5CF6" },
  { label: "Compliance Score", value: "97%", color: "#1F6B3A" },
];

const auditTrend = [
  { day: "Mon", logins: 48, approvals: 22, changes: 14, errors: 2 },
  { day: "Tue", logins: 52, approvals: 28, changes: 18, errors: 5 },
  { day: "Wed", logins: 44, approvals: 19, changes: 11, errors: 1 },
  { day: "Thu", logins: 58, approvals: 32, changes: 24, errors: 7 },
  { day: "Fri", logins: 62, approvals: 35, changes: 20, errors: 3 },
  { day: "Sat", logins: 28, approvals: 8, changes: 5, errors: 0 },
  { day: "Sun", logins: 14, approvals: 2, changes: 2, errors: 0 },
];

const typeIcons: Record<string, any> = {
  "Login": LogIn,
  "Failed Login": AlertTriangle,
  "Approval": CheckCircle,
  "Update": FileText,
  "Deletion": Trash2,
  "Export": Download,
  "RBAC Change": Shield,
  "AI Query": Eye,
};

const severityStyle: Record<string, [string, string]> = {
  info: ["#EFF6FF", "#3B82F6"],
  warning: ["#FFFBEB", "#D97706"],
  error: ["#FEF2F2", "#DC2626"],
};

export function AuditCenter() {
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("All");
  const [moduleFilter, setModuleFilter] = useState("All");

  const filtered = auditLogs.filter(l => {
    const matchSearch = l.user.toLowerCase().includes(search.toLowerCase()) || l.action.toLowerCase().includes(search.toLowerCase()) || l.id.includes(search);
    const matchSev = severityFilter === "All" || l.severity === severityFilter.toLowerCase();
    const matchMod = moduleFilter === "All" || l.module === moduleFilter;
    return matchSearch && matchSev && matchMod;
  });

  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>Audit & Compliance Center</div>
            <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Full audit trail · Policy compliance · Security monitoring</div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg"
            style={{ background: "#fff", border: "1px solid #E5E7EB", fontSize: 13, color: "#374151" }}>
            <Download size={13} />Export Audit Log
          </button>
        </div>

        {/* Compliance Stats */}
        <div className="grid grid-cols-6 gap-3">
          {complianceMetrics.map((m, i) => (
            <div key={i} className="rounded-xl p-4" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: m.color }}>{m.value}</div>
              <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 3 }}>{m.label}</div>
            </div>
          ))}
        </div>

        {/* Audit Trend */}
        <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>Audit Activity — This Week</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={auditTrend} margin={{ left: -30 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Bar dataKey="logins" name="Logins" fill="#3B82F6" radius={[2, 2, 0, 0]} />
              <Bar dataKey="approvals" name="Approvals" fill="#1F6B3A" radius={[2, 2, 0, 0]} />
              <Bar dataKey="changes" name="Changes" fill="#F59E0B" radius={[2, 2, 0, 0]} />
              <Bar dataKey="errors" name="Errors" fill="#DC2626" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Filters + Log Table */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg px-3 py-2 flex-1" style={{ background: "#fff", border: "1px solid #E5E7EB" }}>
            <Search size={14} style={{ color: "#9CA3AF" }} />
            <input placeholder="Search logs…" value={search} onChange={e => setSearch(e.target.value)}
              style={{ border: "none", outline: "none", fontSize: 13, width: "100%", background: "transparent" }} />
          </div>
          {[
            { value: severityFilter, setter: setSeverityFilter, options: ["All", "Info", "Warning", "Error"] },
            { value: moduleFilter, setter: setModuleFilter, options: ["All", "Auth", "Nursery", "GIS", "Tasks", "Reports", "AI", "Settings"] },
          ].map((f, i) => (
            <select key={i} value={f.value} onChange={e => f.setter(e.target.value)}
              style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 8, padding: "8px 12px", fontSize: 13, color: "#374151", outline: "none" }}>
              {f.options.map(o => <option key={o}>{o}</option>)}
            </select>
          ))}
        </div>

        <div className="rounded-xl overflow-hidden" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <table className="w-full">
            <thead>
              <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #F3F4F6" }}>
                {["Event ID", "Type", "User", "Role", "Action", "Module", "IP", "Time", "Severity"].map(h => (
                  <th key={h} style={{ padding: "10px 12px", fontSize: 11, fontWeight: 600, color: "#9CA3AF", textAlign: "left" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(log => {
                const Icon = typeIcons[log.type] || FileText;
                const [sevBg, sevColor] = severityStyle[log.severity] || ["#F3F4F6", "#6B7280"];
                return (
                  <tr key={log.id} className="hover:bg-gray-50" style={{ borderBottom: "1px solid #F9FAFB" }}>
                    <td style={{ padding: "11px 12px", fontSize: 11, fontWeight: 700, color: "#9CA3AF", fontFamily: "monospace" }}>{log.id}</td>
                    <td style={{ padding: "11px 12px" }}>
                      <div className="flex items-center gap-1.5">
                        <Icon size={12} style={{ color: sevColor }} />
                        <span style={{ fontSize: 12, color: "#374151" }}>{log.type}</span>
                      </div>
                    </td>
                    <td style={{ padding: "11px 12px", fontSize: 12, fontWeight: 500, color: "#111827" }}>{log.user}</td>
                    <td style={{ padding: "11px 12px", fontSize: 11, color: "#6B7280" }}>{log.role}</td>
                    <td style={{ padding: "11px 12px", fontSize: 12, color: "#374151", maxWidth: 260 }}>{log.action}</td>
                    <td style={{ padding: "11px 12px" }}>
                      <span style={{ fontSize: 10, background: "#E8F5ED", color: "#1F6B3A", padding: "2px 6px", borderRadius: 20, fontWeight: 500 }}>{log.module}</span>
                    </td>
                    <td style={{ padding: "11px 12px", fontSize: 11, color: "#9CA3AF", fontFamily: "monospace" }}>{log.ip}</td>
                    <td style={{ padding: "11px 12px", fontSize: 11, color: "#9CA3AF" }}>{log.time}</td>
                    <td style={{ padding: "11px 12px" }}>
                      <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 7px", borderRadius: 20, background: sevBg, color: sevColor, textTransform: "capitalize" }}>
                        {log.severity}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="flex items-center justify-between px-5 py-3" style={{ borderTop: "1px solid #F3F4F6" }}>
            <span style={{ fontSize: 12, color: "#9CA3AF" }}>Showing {filtered.length} of {auditLogs.length} events</span>
            <button style={{ fontSize: 12, color: "#1F6B3A", fontWeight: 500 }}>Load More Events</button>
          </div>
        </div>
      </div>
    </div>
  );
}
