import { useState } from "react";
import { Search, Filter, Plus, Download, Upload, MoreVertical, User, RefreshCw, Key, UserMinus, ArrowRight, CheckCircle } from "lucide-react";

const allUsers = [
  { id: "EMP-1001", name: "Rajesh Sharma", role: "DFO", range: "Division HQ", section: "—", status: "active", lastLogin: "Today 09:12", device: "Desktop", email: "r.sharma@odishaforest.in" },
  { id: "EMP-1002", name: "Priya Kumar", role: "Range Officer", range: "Redhakhol", section: "Section A", status: "active", lastLogin: "Today 08:45", device: "Mobile", email: "p.kumar@odishaforest.in" },
  { id: "EMP-1003", name: "Suresh Patel", role: "Forest Guard", range: "Badbahal", section: "Section B", status: "active", lastLogin: "Today 07:30", device: "Mobile", email: "s.patel@odishaforest.in" },
  { id: "EMP-1004", name: "Mukesh Singh", role: "Forester", range: "Charmal", section: "Section C", status: "inactive", lastLogin: "3 days ago", device: "Tablet", email: "m.singh@odishaforest.in" },
  { id: "EMP-1005", name: "Anita Nayak", role: "Nursery Manager", range: "Naktideul", section: "—", status: "active", lastLogin: "Today 10:00", device: "Desktop", email: "a.nayak@odishaforest.in" },
  { id: "EMP-1006", name: "Bikash Mishra", role: "GIS Administrator", range: "Division HQ", section: "—", status: "active", lastLogin: "Today 09:55", device: "Desktop", email: "b.mishra@odishaforest.in" },
  { id: "EMP-1007", name: "Ravi Behera", role: "Forest Guard", range: "Jujumura", section: "Section D", status: "suspended", lastLogin: "7 days ago", device: "Mobile", email: "r.behera@odishaforest.in" },
  { id: "EMP-1008", name: "Deepa Jena", role: "ACF", range: "Division HQ", section: "—", status: "active", lastLogin: "Yesterday 16:30", device: "Desktop", email: "d.jena@odishaforest.in" },
];

const roles = ["All Roles", "DFO", "ACF", "Range Officer", "Forester", "Forest Guard", "Nursery Manager", "GIS Administrator"];
const ranges = ["All Ranges", "Division HQ", "Redhakhol", "Badbahal", "Charmal", "Naktideul", "Jujumura"];
const statuses = ["All Status", "active", "inactive", "suspended"];

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, [string, string]> = {
    active: ["#ECFDF5", "#059669"],
    inactive: ["#F3F4F6", "#6B7280"],
    suspended: ["#FEF2F2", "#DC2626"],
  };
  const [bg, color] = map[status] || ["#F3F4F6", "#6B7280"];
  return (
    <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20, background: bg, color, textTransform: "capitalize" }}>
      {status}
    </span>
  );
}

function DeviceBadge({ device }: { device: string }) {
  const map: Record<string, string> = { Desktop: "#EFF6FF", Mobile: "#E8F5ED", Tablet: "#F5F3FF" };
  const colorMap: Record<string, string> = { Desktop: "#3B82F6", Mobile: "#1F6B3A", Tablet: "#8B5CF6" };
  return (
    <span style={{ fontSize: 10, fontWeight: 500, padding: "2px 7px", borderRadius: 20, background: map[device] || "#F3F4F6", color: colorMap[device] || "#6B7280" }}>
      {device}
    </span>
  );
}

export function UserManagement() {
  const [search, setSearch] = useState("");
  const [selectedRole, setSelectedRole] = useState("All Roles");
  const [selectedRange, setSelectedRange] = useState("All Ranges");
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [actionMenu, setActionMenu] = useState<string | null>(null);

  const filtered = allUsers.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.id.includes(search);
    const matchRole = selectedRole === "All Roles" || u.role === selectedRole;
    const matchRange = selectedRange === "All Ranges" || u.range === selectedRange;
    const matchStatus = selectedStatus === "All Status" || u.status === selectedStatus;
    return matchSearch && matchRole && matchRange && matchStatus;
  });

  const toggleUser = (id: string) => setSelectedUsers(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);

  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>User Management</div>
            <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>624 total users · 211 online · Manage roles, access and devices</div>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg"
              style={{ background: "#fff", border: "1px solid #E5E7EB", fontSize: 13, color: "#374151" }}>
              <Upload size={13} />
              Bulk Import
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg"
              style={{ background: "#fff", border: "1px solid #E5E7EB", fontSize: 13, color: "#374151" }}>
              <Download size={13} />
              Export
            </button>
            <button onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-white"
              style={{ background: "linear-gradient(135deg, #1F6B3A, #2E8B57)", fontSize: 13 }}>
              <Plus size={13} />
              Add User
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "#fff", border: "1px solid #E5E7EB", flex: 1, minWidth: 200 }}>
            <Search size={14} style={{ color: "#9CA3AF" }} />
            <input placeholder="Search by name or ID…" value={search} onChange={e => setSearch(e.target.value)}
              style={{ border: "none", outline: "none", fontSize: 13, width: "100%", background: "transparent", color: "#374151" }} />
          </div>
          {[
            { value: selectedRole, setter: setSelectedRole, options: roles },
            { value: selectedRange, setter: setSelectedRange, options: ranges },
            { value: selectedStatus, setter: setSelectedStatus, options: statuses },
          ].map((f, i) => (
            <select key={i} value={f.value} onChange={e => f.setter(e.target.value)}
              style={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 8, padding: "8px 12px", fontSize: 13, color: "#374151", outline: "none" }}>
              {f.options.map(o => <option key={o}>{o}</option>)}
            </select>
          ))}
          {selectedUsers.length > 0 && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: "#E8F5ED", border: "1px solid #BBF7D0" }}>
              <span style={{ fontSize: 12, color: "#1F6B3A", fontWeight: 600 }}>{selectedUsers.length} selected</span>
              <button style={{ fontSize: 11, color: "#DC2626", background: "#FEF2F2", padding: "1px 7px", borderRadius: 12 }}>Bulk Deactivate</button>
              <button style={{ fontSize: 11, color: "#3B82F6", background: "#EFF6FF", padding: "1px 7px", borderRadius: 12 }}>Transfer</button>
            </div>
          )}
        </div>

        {/* Table */}
        <div className="rounded-xl overflow-hidden" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <table className="w-full">
            <thead>
              <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #F3F4F6" }}>
                <th style={{ padding: "12px 16px", textAlign: "left" }}>
                  <input type="checkbox" onChange={e => setSelectedUsers(e.target.checked ? filtered.map(u => u.id) : [])}
                    checked={selectedUsers.length === filtered.length && filtered.length > 0} />
                </th>
                {["Employee ID", "Name & Email", "Role", "Range", "Section", "Status", "Last Login", "Device", "Actions"].map(h => (
                  <th key={h} style={{ padding: "12px 14px", fontSize: 11, fontWeight: 600, color: "#9CA3AF", textAlign: "left" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(user => (
                <tr key={user.id} className="hover:bg-gray-50 transition-all" style={{ borderBottom: "1px solid #F9FAFB" }}>
                  <td style={{ padding: "12px 16px" }}>
                    <input type="checkbox" checked={selectedUsers.includes(user.id)} onChange={() => toggleUser(user.id)} />
                  </td>
                  <td style={{ padding: "12px 14px" }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#9CA3AF" }}>{user.id}</div>
                  </td>
                  <td style={{ padding: "12px 14px" }}>
                    <div className="flex items-center gap-2">
                      <div className="rounded-full flex items-center justify-center" style={{ width: 30, height: 30, background: "#E8F5ED", flexShrink: 0 }}>
                        <User size={13} style={{ color: "#1F6B3A" }} />
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{user.name}</div>
                        <div style={{ fontSize: 11, color: "#9CA3AF" }}>{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "12px 14px" }}>
                    <span style={{ fontSize: 12, background: "#E8F5ED", color: "#1F6B3A", padding: "2px 8px", borderRadius: 20, fontWeight: 500 }}>
                      {user.role}
                    </span>
                  </td>
                  <td style={{ padding: "12px 14px", fontSize: 12, color: "#374151" }}>{user.range}</td>
                  <td style={{ padding: "12px 14px", fontSize: 12, color: "#374151" }}>{user.section}</td>
                  <td style={{ padding: "12px 14px" }}><StatusBadge status={user.status} /></td>
                  <td style={{ padding: "12px 14px", fontSize: 12, color: "#6B7280" }}>{user.lastLogin}</td>
                  <td style={{ padding: "12px 14px" }}><DeviceBadge device={user.device} /></td>
                  <td style={{ padding: "12px 14px" }}>
                    <div className="flex items-center gap-1 relative">
                      <button className="p-1.5 rounded hover:bg-gray-100" title="Reset Password"><Key size={13} style={{ color: "#6B7280" }} /></button>
                      <button className="p-1.5 rounded hover:bg-gray-100" title="Transfer User"><ArrowRight size={13} style={{ color: "#6B7280" }} /></button>
                      <button className="p-1.5 rounded hover:bg-gray-100" title="Deactivate"><UserMinus size={13} style={{ color: "#DC2626" }} /></button>
                      <button onClick={() => setActionMenu(actionMenu === user.id ? null : user.id)} className="p-1.5 rounded hover:bg-gray-100">
                        <MoreVertical size={13} style={{ color: "#6B7280" }} />
                      </button>
                      {actionMenu === user.id && (
                        <div className="absolute right-0 top-7 rounded-lg shadow-lg z-10" style={{ background: "#fff", border: "1px solid #E5E7EB", minWidth: 160 }}>
                          {["View Profile", "Edit Details", "Assign Role", "Transfer", "Reset Password", "Suspend", "Delete"].map(action => (
                            <button key={action} onClick={() => setActionMenu(null)}
                              className="w-full text-left px-3 py-2 hover:bg-gray-50 transition-all"
                              style={{ fontSize: 12, color: action === "Delete" || action === "Suspend" ? "#DC2626" : "#374151" }}>
                              {action}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex items-center justify-between px-5 py-3" style={{ borderTop: "1px solid #F3F4F6" }}>
            <span style={{ fontSize: 12, color: "#9CA3AF" }}>Showing {filtered.length} of {allUsers.length} users</span>
            <div className="flex gap-2">
              {[1, 2, 3, "...", 8].map((p, i) => (
                <button key={i} className="px-3 py-1 rounded" style={{ background: p === 1 ? "#1F6B3A" : "#F3F4F6", color: p === 1 ? "#fff" : "#374151", fontSize: 12 }}>
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Add User Modal */}
        {showAddModal && (
          <div className="fixed inset-0 flex items-center justify-center z-50" style={{ background: "rgba(0,0,0,0.4)" }}>
            <div className="rounded-2xl p-6 w-full max-w-md" style={{ background: "#fff", boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#111827", marginBottom: 20 }}>Add New User</div>
              <div className="space-y-4">
                {[
                  { label: "Full Name", placeholder: "Enter full name" },
                  { label: "Employee ID", placeholder: "EMP-XXXX" },
                  { label: "Email Address", placeholder: "user@odishaforest.in" },
                  { label: "Mobile Number", placeholder: "+91 XXXXXXXXXX" },
                ].map(field => (
                  <div key={field.label}>
                    <label style={{ fontSize: 12, fontWeight: 500, color: "#374151", display: "block", marginBottom: 6 }}>{field.label}</label>
                    <input placeholder={field.placeholder}
                      style={{ width: "100%", padding: "8px 12px", borderRadius: 8, border: "1px solid #E5E7EB", fontSize: 13, outline: "none", color: "#374151" }} />
                  </div>
                ))}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Role", options: ["Select Role", ...roles.slice(1)] },
                    { label: "Range", options: ["Select Range", ...ranges.slice(1)] },
                  ].map(sel => (
                    <div key={sel.label}>
                      <label style={{ fontSize: 12, fontWeight: 500, color: "#374151", display: "block", marginBottom: 6 }}>{sel.label}</label>
                      <select style={{ width: "100%", padding: "8px 12px", borderRadius: 8, border: "1px solid #E5E7EB", fontSize: 13, outline: "none", color: "#374151" }}>
                        {sel.options.map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setShowAddModal(false)} className="flex-1 py-2 rounded-lg" style={{ background: "#F3F4F6", fontSize: 13, color: "#374151" }}>
                  Cancel
                </button>
                <button onClick={() => setShowAddModal(false)} className="flex-1 py-2 rounded-lg text-white"
                  style={{ background: "linear-gradient(135deg, #1F6B3A, #2E8B57)", fontSize: 13 }}>
                  Create User
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
