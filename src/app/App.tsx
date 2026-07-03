import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import { Dashboard } from "./components/Dashboard";
import { NurseryManagement } from "./components/NurseryManagement";
import { GISDashboard } from "./components/GISDashboard";
import { Assets } from "./components/Assets";
import { Patrolling } from "./components/Patrolling";
import { Tasks } from "./components/Tasks";
import { AIAssistant } from "./components/AIAssistant";
import { Reports } from "./components/Reports";
import { Users } from "./components/Users";
import { ExecutiveDashboard } from "./components/ExecutiveDashboard";
import { SystemAdmin } from "./components/SystemAdmin";
import { Settings } from "./components/Settings";
import { AIFloatingWidget } from "./components/AIFloatingWidget";
import { FieldStaffApp } from "./components/FieldStaffApp";
import { DemoMode } from "./components/demo/DemoMode";

const moduleLabels: Record<string, string> = {
  executive: "Executive Command Center",
  sysadmin: "System Administration",
  dashboard: "Dashboard",
  nursery: "Nursery Management",
  gis: "GIS Dashboard",
  assets: "Assets",
  patrolling: "Patrolling",
  tasks: "Tasks",
  ai: "AI Assistant",
  reports: "Reports",
  users: "Users",
  settings: "Settings",
  field: "Field Staff App",
};

export default function App() {
  const [isDemoMode, setIsDemoMode] = useState(true);
  const [activeModule, setActiveModule] = useState("dashboard");
  const [currentRole, setCurrentRole] = useState("DFO");

  const handleEnterPlatform = (module?: string) => {
    if (module) setActiveModule(module);
    setIsDemoMode(false);
  };

  const renderModule = () => {
    switch (activeModule) {
      case "executive": return <ExecutiveDashboard role={currentRole} />;
      case "sysadmin": return <SystemAdmin />;
      case "dashboard": return <Dashboard role={currentRole} />;
      case "nursery": return <NurseryManagement />;
      case "gis": return <GISDashboard />;
      case "assets": return <Assets />;
      case "patrolling": return <Patrolling />;
      case "tasks": return <Tasks />;
      case "ai": return <AIAssistant />;
      case "reports": return <Reports />;
      case "users": return <Users />;
      case "settings": return <Settings />;
      case "field": return <FieldStaffApp />;
      default: return null;
    }
  };

  if (isDemoMode) {
    return (
      <div className="relative w-screen h-screen overflow-hidden">
        <DemoMode onEnterPlatform={handleEnterPlatform} />
      </div>
    );
  }

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{
        background: "#F7F9F7",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      {/* MARKER-MAKE-KIT-INVOKED */}
      {/* MARKER-MAKE-KIT-DISCOVERY-READ */}

      {/* Sidebar */}
      <Sidebar activeModule={activeModule} onNavigate={setActiveModule} />

      {/* Main area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <TopBar currentRole={currentRole} onRoleChange={setCurrentRole} />

        {/* Breadcrumb bar */}
        <div
          className="flex items-center gap-2 px-6 py-2"
          style={{
            background: "#fff",
            borderBottom: "1px solid rgba(31,107,58,0.08)",
            fontSize: 12,
            color: "#9CA3AF",
          }}
        >
          <button
            onClick={() => setIsDemoMode(true)}
            style={{
              color: "#1F6B3A",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 12,
              fontWeight: 500,
              padding: 0,
            }}
          >
            VanDrishti Demo
          </button>
          <span>/</span>
          <span style={{ color: "#1F6B3A", fontWeight: 500 }}>
            {moduleLabels[activeModule] || activeModule}
          </span>
          <div style={{ marginLeft: "auto" }}>
            <button
              onClick={() => setIsDemoMode(true)}
              style={{
                background: "rgba(31,107,58,0.08)",
                border: "1px solid rgba(31,107,58,0.2)",
                color: "#1F6B3A",
                padding: "3px 12px",
                borderRadius: 6,
                fontSize: 11,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              ← Back to Demo
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden" style={{ background: "#F7F9F7" }}>
          {renderModule()}
        </div>
      </div>

      {/* Floating AI — hidden on AI page */}
      {activeModule !== "ai" && (
        <AIFloatingWidget onOpenFull={() => setActiveModule("ai")} activeModule={activeModule} />
      )}
    </div>
  );
}
