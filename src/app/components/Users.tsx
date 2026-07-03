import { useState } from "react";
import { Search, Plus, User, Shield, CheckCircle, Clock, Filter } from "lucide-react";

const users = [
  { id: "U001", name: "Rajendra Panda", role: "DFO", division: "Redhakhol", email: "r.panda@offd.gov.in", phone: "+91 94370 12XXX", status: "active", lastLogin: "Today 08:30", tasks: 12 },
  { id: "U002", name: "Meena Nayak", role: "ACF", division: "Redhakhol", email: "m.nayak@offd.gov.in", phone: "+91 94380 34XXX", status: "active", lastLogin: "Today 09:14", tasks: 18 },
  { id: "U003", name: "Praveen Patel", role: "Range Officer", division: "Barpali Range", email: "p.patel@offd.gov.in", phone: "+91 94390 56XXX", status: "active", lastLogin: "Today 07:55", tasks: 24 },
  { id: "U004", name: "Bijay Sahu", role: "Forester", division: "Titilagarh Range", email: "b.sahu@offd.gov.in", phone: "+91 94400 78XXX", status: "active", lastLogin: "Yesterday", tasks: 31 },
  { id: "U005", name: "Suresh Kumar", role: "Forest Guard", division: "Barpali South", email: "s.kumar@offd.gov.in", phone: "+91 94410 90XXX", status: "active", lastLogin: "Today 06:30", tasks: 8 },
  { id: "U006", name: "Anita Panda", role: "Nursery Manager", division: "Sonepur Range", email: "a.panda@offd.gov.in", phone: "+91 94420 12XXX", status: "inactive", lastLogin: "3 days ago", tasks: 14 },
  { id: "U007", name: "Rekha Singh", role: "Nursery Manager", division: "Kantabanji Range", email: "r.singh@offd.gov.in", phone: "+91 94430 34XXX", status: "active", lastLogin: "Today 08:45", tasks: 19 },
  { id: "U008", name: "Dipak Sahoo", role: "Forester", division: "Titilagarh Range", email: "d.sahoo@offd.gov.in", phone: "+91 94440 56XXX", status: "active", lastLogin: "Today 07:20", tasks: 22 },
];

const roleColors: Record<string, { bg: string; color: string }> = {
  "DFO": { bg: "#E8F5ED", color: "#1F6B3A" },
  "ACF": { bg: "#E8F5ED", color: "#2E8B57" },
  "Range Officer": { bg: "#EFF6FF", color: "#2563EB" },
  "Forester": { bg: "#F5F3FF", color: "#7C3AED" },
  "Forest Guard": { bg: "#FFFBEB", color: "#D97706" },
  "Nursery Manager": { bg: "#FFF0F0", color: "#DC2626" },
};

const roleOrder = ["DFO", "ACF", "Range Officer", "Forester", "Forest Guard", "Nursery Manager"];

export function Users() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const filtered = users.filter((u) => {
    const ms = !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.role.toLowerCase().includes(search.toLowerCase());
    const mr = roleFilter === "all" || u.role === roleFilter;
    return ms && mr;
  });

  const roleCounts = roleOrder.map((r) => ({ role: r, count: users.filter((u) => u.role === r).length }));

  return (
    <div className="flex flex-col h-full overflow-y-auto p-6 gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "#1F2937" }}>User Management</h1>
          <p style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>
            {users.length} users · {users.filter((u) => u.status === "active").length} active
          </p>
        </div>
        <button className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-white" style={{ background: "linear-gradient(135deg,#1F6B3A,#2E8B57)", fontSize: 13 }}>
          <Plus size={15} />
          Add User
        </button>
      </div>

      {/* Role breakdown cards */}
      <div className="grid grid-cols-6 gap-3">
        {roleCounts.map(({ role, count }) => {
          const rc = roleColors[role];
          return (
            <div
              key={role}
              onClick={() => setRoleFilter(roleFilter === role ? "all" : role)}
              className="rounded-xl border p-3 cursor-pointer hover:shadow-sm transition-all"
              style={{
                background: roleFilter === role ? rc.bg : "#fff",
                borderColor: roleFilter === role ? rc.color + "40" : "rgba(31,107,58,0.1)",
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 700, color: rc.color }}>{count}</div>
              <div style={{ fontSize: 11, color: "#6B7280", marginTop: 1 }}>{role}</div>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-xl px-3 py-2 border flex-1 max-w-sm" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.15)" }}>
          <Search size={14} style={{ color: "#9CA3AF" }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or role..."
            className="flex-1 bg-transparent outline-none"
            style={{ fontSize: 13, color: "#4B5563" }}
          />
        </div>
        <button className="flex items-center gap-1.5 rounded-xl px-3 py-2 border" style={{ fontSize: 12, color: "#6B7280", borderColor: "rgba(31,107,58,0.15)", background: "#fff" }}>
          <Filter size={13} />
          Status filter
        </button>
      </div>

      {/* Users table */}
      <div className="rounded-2xl border overflow-hidden" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <table className="w-full">
          <thead>
            <tr style={{ background: "#FAFAFA", borderBottom: "1px solid rgba(31,107,58,0.08)" }}>
              {["User", "Role", "Division / Range", "Contact", "Status", "Last Login", "Active Tasks", ""].map((h) => (
                <th key={h} className="text-left px-5 py-3" style={{ fontSize: 11, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((user) => {
              const rc = roleColors[user.role];
              return (
                <tr key={user.id} className="hover:bg-green-50 cursor-pointer transition-colors" style={{ borderBottom: "1px solid rgba(31,107,58,0.05)" }}>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex items-center justify-center rounded-full"
                        style={{ width: 36, height: 36, background: rc.bg }}
                      >
                        <User size={16} style={{ color: rc.color }} />
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500, color: "#1F2937" }}>{user.name}</div>
                        <div style={{ fontSize: 11, color: "#9CA3AF" }}>{user.id} · {user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full px-2 py-0.5" style={{ fontSize: 11, background: rc.bg, color: rc.color }}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-5 py-4" style={{ fontSize: 12, color: "#6B7280" }}>{user.division}</td>
                  <td className="px-5 py-4" style={{ fontSize: 12, color: "#6B7280" }}>{user.phone}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5">
                      <div
                        className="rounded-full"
                        style={{ width: 7, height: 7, background: user.status === "active" ? "#10B981" : "#9CA3AF" }}
                      />
                      <span style={{ fontSize: 12, color: user.status === "active" ? "#1F6B3A" : "#9CA3AF" }}>
                        {user.status === "active" ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4" style={{ fontSize: 12, color: "#6B7280" }}>
                    <div className="flex items-center gap-1">
                      <Clock size={11} />
                      {user.lastLogin}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full px-2 py-0.5" style={{ fontSize: 11, background: "#F0F4F1", color: "#4B5563" }}>
                      {user.tasks} tasks
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button className="px-2 py-1 rounded-lg border hover:bg-green-100 transition-colors" style={{ fontSize: 11, color: "#1F6B3A", borderColor: "rgba(31,107,58,0.2)" }}>
                        Edit
                      </button>
                      <button className="px-2 py-1 rounded-lg border hover:bg-red-50 transition-colors" style={{ fontSize: 11, color: "#DC2626", borderColor: "rgba(220,38,38,0.2)" }}>
                        Suspend
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
