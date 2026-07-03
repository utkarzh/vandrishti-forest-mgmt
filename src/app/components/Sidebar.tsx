import { useState } from "react";
import {
  LayoutDashboard, TreePine, Map, Package, Shield, CheckSquare,
  Bot, BarChart3, Users, Settings, ChevronLeft, ChevronRight,
  Leaf, Smartphone, Crown, Terminal
} from "lucide-react";

const navGroups = [
  {
    label: "Executive",
    items: [
      { id: "executive", label: "Executive Command", icon: Crown, badge: "NEW" },
    ]
  },
  {
    label: "Operations",
    items: [
      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
      { id: "nursery", label: "Nursery Management", icon: TreePine },
      { id: "gis", label: "GIS Dashboard", icon: Map },
      { id: "assets", label: "Assets", icon: Package },
      { id: "patrolling", label: "Patrolling", icon: Shield },
      { id: "tasks", label: "Tasks", icon: CheckSquare },
      { id: "field", label: "Field Staff App", icon: Smartphone },
    ]
  },
  {
    label: "Intelligence",
    items: [
      { id: "ai", label: "AI Assistant", icon: Bot },
      { id: "reports", label: "Reports", icon: BarChart3 },
    ]
  },
  {
    label: "Admin",
    items: [
      { id: "sysadmin", label: "System Admin", icon: Terminal, badge: "NEW" },
      { id: "users", label: "Users", icon: Users },
      { id: "settings", label: "Settings", icon: Settings },
    ]
  },
];

// flat list for backwards-compat
const navItems = navGroups.flatMap(g => g.items);

interface SidebarProps {
  activeModule: string;
  onNavigate: (id: string) => void;
}

export function Sidebar({ activeModule, onNavigate }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className="flex flex-col h-full transition-all duration-300 ease-in-out border-r"
      style={{
        width: collapsed ? "72px" : "240px",
        background: "#fff",
        borderColor: "rgba(31,107,58,0.1)",
        boxShadow: "2px 0 12px rgba(31,107,58,0.06)",
      }}
    >
      {/* Logo */}
      <div
        className="flex items-center gap-3 px-4 py-5 border-b"
        style={{ borderColor: "rgba(31,107,58,0.1)", minHeight: "72px" }}
      >
        <div
          className="flex items-center justify-center rounded-xl shrink-0"
          style={{ width: 36, height: 36, background: "linear-gradient(135deg, #1F6B3A, #2E8B57)" }}
        >
          <Leaf size={18} color="#fff" />
        </div>
        {!collapsed && (
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#1F6B3A", lineHeight: 1.2 }}>
              VanDrishti
            </div>
            <div style={{ fontSize: 10, color: "#6B7280", lineHeight: 1.2 }}>
              Forest Management
            </div>
          </div>
        )}
      </div>

      {/* Nav items */}
      <nav className="flex-1 overflow-y-auto py-3 px-2">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-2">
            {!collapsed && (
              <div style={{ fontSize: 10, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: 0.8, padding: "4px 12px 2px", marginBottom: 2 }}>
                {group.label}
              </div>
            )}
            {group.items.map(({ id, label, icon: Icon, badge }: any) => {
              const active = activeModule === id;
              return (
                <button
                  key={id}
                  onClick={() => onNavigate(id)}
                  className="w-full flex items-center gap-3 rounded-lg mb-0.5 transition-all duration-150"
                  style={{
                    padding: collapsed ? "10px 0" : "9px 12px",
                    justifyContent: collapsed ? "center" : "flex-start",
                    background: active ? (id === "executive" ? "#1F6B3A" : "#E8F5ED") : "transparent",
                    color: active ? (id === "executive" ? "#fff" : "#1F6B3A") : "#4B5563",
                  }}
                  title={collapsed ? label : undefined}
                >
                  <Icon
                    size={16}
                    style={{
                      color: active ? (id === "executive" ? "#fff" : "#1F6B3A") : "#9CA3AF",
                      transition: "color 0.15s",
                      flexShrink: 0
                    }}
                  />
                  {!collapsed && (
                    <>
                      <span style={{ fontSize: 12.5, fontWeight: active ? 600 : 400, color: active ? (id === "executive" ? "#fff" : "#1F6B3A") : "#4B5563", whiteSpace: "nowrap", flex: 1 }}>
                        {label}
                      </span>
                      {badge && !active && (
                        <span style={{ fontSize: 9, fontWeight: 700, background: "#1F6B3A", color: "#fff", padding: "1px 5px", borderRadius: 20 }}>
                          {badge}
                        </span>
                      )}
                      {active && !badge && (
                        <div className="rounded-full" style={{ width: 5, height: 5, background: id === "executive" ? "#86EFAC" : "#1F6B3A" }} />
                      )}
                    </>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Collapse toggle */}
      <div className="p-3 border-t" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center rounded-lg py-2 transition-all"
          style={{ background: "#F0F8F3", color: "#1F6B3A" }}
        >
          {collapsed ? <ChevronRight size={16} /> : (
            <div className="flex items-center gap-2">
              <ChevronLeft size={16} />
              <span style={{ fontSize: 12 }}>Collapse</span>
            </div>
          )}
        </button>
      </div>
    </aside>
  );
}
