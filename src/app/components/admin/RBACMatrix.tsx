import { useState } from "react";
import { Shield, Check, X, Save, RotateCcw, Info } from "lucide-react";

const roles = ["DFO", "ACF", "Range Officer", "Forester", "Forest Guard", "Nursery Manager", "GIS Admin", "System Admin"];
const modules = ["Nursery", "GIS", "Assets", "Tasks", "Reports", "AI", "Users", "Settings", "Patrol", "Inspections"];
const permissions = ["View", "Create", "Edit", "Delete", "Approve", "Export", "Configure"];

const roleColors: Record<string, [string, string]> = {
  "DFO": ["#E8F5ED", "#1F6B3A"],
  "ACF": ["#ECFDF5", "#059669"],
  "Range Officer": ["#EFF6FF", "#3B82F6"],
  "Forester": ["#F5F3FF", "#8B5CF6"],
  "Forest Guard": ["#FFFBEB", "#D97706"],
  "Nursery Manager": ["#FEF3C7", "#B45309"],
  "GIS Admin": ["#E0F2FE", "#0284C7"],
  "System Admin": ["#FEF2F2", "#DC2626"],
};

const defaultMatrix: Record<string, Record<string, Record<string, boolean>>> = {
  "DFO": Object.fromEntries(modules.map(m => [m, Object.fromEntries(permissions.map(p => [p, true]))])),
  "ACF": Object.fromEntries(modules.map(m => [m, Object.fromEntries(permissions.map(p => [p, p !== "Configure"]))])),
  "Range Officer": Object.fromEntries(modules.map(m => [m, Object.fromEntries(permissions.map(p => [p, ["View", "Create", "Edit", "Export"].includes(p) && !["Users", "Settings"].includes(m)]))])),
  "Forester": Object.fromEntries(modules.map(m => [m, Object.fromEntries(permissions.map(p => [p, ["View", "Create"].includes(p) && !["Users", "Settings", "GIS"].includes(m)]))])),
  "Forest Guard": Object.fromEntries(modules.map(m => [m, Object.fromEntries(permissions.map(p => [p, p === "View" && ["Tasks", "Patrol"].includes(m)]))])),
  "Nursery Manager": Object.fromEntries(modules.map(m => [m, Object.fromEntries(permissions.map(p => [p, ["View", "Create", "Edit", "Export"].includes(p) && ["Nursery", "Tasks", "Reports"].includes(m)]))])),
  "GIS Admin": Object.fromEntries(modules.map(m => [m, Object.fromEntries(permissions.map(p => [p, ["View", "Create", "Edit", "Configure"].includes(p) && ["GIS", "Assets"].includes(m)]))])),
  "System Admin": Object.fromEntries(modules.map(m => [m, Object.fromEntries(permissions.map(p => [p, true]))])),
};

export function RBACMatrix() {
  const [selectedRole, setSelectedRole] = useState("DFO");
  const [matrix, setMatrix] = useState(defaultMatrix);
  const [saved, setSaved] = useState(false);

  const toggle = (module: string, permission: string) => {
    setMatrix(prev => ({
      ...prev,
      [selectedRole]: {
        ...prev[selectedRole],
        [module]: {
          ...prev[selectedRole][module],
          [permission]: !prev[selectedRole][module]?.[permission],
        }
      }
    }));
    setSaved(false);
  };

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const [bg, color] = roleColors[selectedRole] || ["#F3F4F6", "#374151"];

  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>Role-Based Access Control</div>
            <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Configure module-level permissions for each role</div>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg"
              style={{ background: "#fff", border: "1px solid #E5E7EB", fontSize: 13, color: "#374151" }}>
              <RotateCcw size={13} />
              Reset to Default
            </button>
            <button onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-white"
              style={{ background: saved ? "#059669" : "linear-gradient(135deg, #1F6B3A, #2E8B57)", fontSize: 13 }}>
              {saved ? <><Check size={13} />Saved!</> : <><Save size={13} />Save Changes</>}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-5">
          {/* Role Selector */}
          <div className="rounded-xl p-4" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 12 }}>Roles</div>
            <div className="space-y-1">
              {roles.map(role => {
                const [rbg, rc] = roleColors[role] || ["#F3F4F6", "#374151"];
                return (
                  <button key={role} onClick={() => setSelectedRole(role)}
                    className="w-full text-left flex items-center gap-2 px-3 py-2.5 rounded-lg transition-all"
                    style={{ background: selectedRole === role ? rbg : "transparent", color: selectedRole === role ? rc : "#4B5563" }}>
                    <Shield size={13} style={{ color: selectedRole === role ? rc : "#9CA3AF" }} />
                    <span style={{ fontSize: 12.5, fontWeight: selectedRole === role ? 600 : 400 }}>{role}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Permission Matrix */}
          <div className="col-span-3 rounded-xl overflow-hidden" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div className="flex items-center gap-3 px-5 py-4" style={{ borderBottom: "1px solid #F3F4F6", background: bg }}>
              <Shield size={16} style={{ color }} />
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>{selectedRole}</div>
                <div style={{ fontSize: 11, color: "#6B7280" }}>Click cells to toggle permissions</div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ borderBottom: "1px solid #F3F4F6", background: "#FAFAFA" }}>
                    <th style={{ padding: "10px 16px", fontSize: 11, fontWeight: 600, color: "#9CA3AF", textAlign: "left", minWidth: 130 }}>Module</th>
                    {permissions.map(p => (
                      <th key={p} style={{ padding: "10px 12px", fontSize: 11, fontWeight: 600, color: "#9CA3AF", textAlign: "center", minWidth: 80 }}>
                        {p}
                      </th>
                    ))}
                    <th style={{ padding: "10px 12px", fontSize: 11, fontWeight: 600, color: "#9CA3AF", textAlign: "center" }}>All</th>
                  </tr>
                </thead>
                <tbody>
                  {modules.map(mod => {
                    const allOn = permissions.every(p => matrix[selectedRole]?.[mod]?.[p]);
                    return (
                      <tr key={mod} className="hover:bg-gray-50 transition-all" style={{ borderBottom: "1px solid #F9FAFB" }}>
                        <td style={{ padding: "10px 16px", fontSize: 13, fontWeight: 500, color: "#374151" }}>{mod}</td>
                        {permissions.map(perm => {
                          const enabled = matrix[selectedRole]?.[mod]?.[perm];
                          return (
                            <td key={perm} style={{ padding: "10px 12px", textAlign: "center" }}>
                              <button
                                onClick={() => toggle(mod, perm)}
                                className="inline-flex items-center justify-center rounded-md transition-all hover:scale-110"
                                style={{
                                  width: 28, height: 28,
                                  background: enabled ? "#E8F5ED" : "#F3F4F6",
                                  border: `1px solid ${enabled ? "#BBF7D0" : "#E5E7EB"}`,
                                }}>
                                {enabled
                                  ? <Check size={13} style={{ color: "#1F6B3A" }} />
                                  : <X size={12} style={{ color: "#D1D5DB" }} />
                                }
                              </button>
                            </td>
                          );
                        })}
                        <td style={{ padding: "10px 12px", textAlign: "center" }}>
                          <button
                            onClick={() => {
                              const newVal = !allOn;
                              setMatrix(prev => ({
                                ...prev,
                                [selectedRole]: { ...prev[selectedRole], [mod]: Object.fromEntries(permissions.map(p => [p, newVal])) }
                              }));
                            }}
                            className="text-xs px-2 py-1 rounded transition-all"
                            style={{ background: allOn ? "#1F6B3A" : "#F3F4F6", color: allOn ? "#fff" : "#6B7280", fontSize: 10, fontWeight: 600 }}>
                            {allOn ? "All On" : "All Off"}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="flex items-center gap-4 px-5 py-3" style={{ borderTop: "1px solid #F3F4F6", background: "#FAFAFA" }}>
              <Info size={13} style={{ color: "#9CA3AF" }} />
              <span style={{ fontSize: 11, color: "#9CA3AF" }}>Changes are logged in the audit trail. Effective immediately upon save.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
