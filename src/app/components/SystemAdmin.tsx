import { useState } from "react";
import {
  LayoutDashboard, Users, Shield, GitBranch, Database,
  Workflow, Map, Brain, FileSearch, Server, Code, Package
} from "lucide-react";
import { AdminDashboard } from "./admin/AdminDashboard";
import { UserManagement } from "./admin/UserManagement";
import { RBACMatrix } from "./admin/RBACMatrix";
import { OrgHierarchy } from "./admin/OrgHierarchy";
import { MasterData } from "./admin/MasterData";
import { WorkflowConfig } from "./admin/WorkflowConfig";
import { GISAdmin } from "./admin/GISAdmin";
import { AIAdmin } from "./admin/AIAdmin";
import { AuditCenter } from "./admin/AuditCenter";
import { SystemOps } from "./admin/SystemOps";
import { APICenter } from "./admin/APICenter";
import { ModuleMarketplace } from "./admin/ModuleMarketplace";

const tabs = [
  { id: "dashboard", label: "Admin Dashboard", icon: LayoutDashboard },
  { id: "users", label: "User Management", icon: Users, badge: "624" },
  { id: "rbac", label: "RBAC", icon: Shield },
  { id: "org", label: "Org Hierarchy", icon: GitBranch },
  { id: "master", label: "Master Data", icon: Database },
  { id: "workflow", label: "Workflow Config", icon: Workflow },
  { id: "gis", label: "GIS Admin", icon: Map },
  { id: "ai", label: "AI Admin", icon: Brain },
  { id: "audit", label: "Audit Center", icon: FileSearch },
  { id: "system", label: "System Ops", icon: Server },
  { id: "api", label: "API Center", icon: Code },
  { id: "marketplace", label: "Marketplace", icon: Package },
];

export function SystemAdmin() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard": return <AdminDashboard />;
      case "users": return <UserManagement />;
      case "rbac": return <RBACMatrix />;
      case "org": return <OrgHierarchy />;
      case "master": return <MasterData />;
      case "workflow": return <WorkflowConfig />;
      case "gis": return <GISAdmin />;
      case "ai": return <AIAdmin />;
      case "audit": return <AuditCenter />;
      case "system": return <SystemOps />;
      case "api": return <APICenter />;
      case "marketplace": return <ModuleMarketplace />;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Tab Bar */}
      <div
        className="flex items-center overflow-x-auto shrink-0"
        style={{
          background: "linear-gradient(135deg, #1A1A2E 0%, #16213E 100%)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          minHeight: 52,
        }}
      >
        {tabs.map(tab => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex items-center gap-2 px-4 py-3 transition-all shrink-0"
              style={{
                background: active ? "rgba(255,255,255,0.1)" : "transparent",
                color: active ? "#fff" : "rgba(255,255,255,0.55)",
                fontSize: 12,
                fontWeight: active ? 600 : 400,
                borderBottom: active ? "2px solid #60A5FA" : "2px solid transparent",
              }}
            >
              <Icon size={13} />
              <span>{tab.label}</span>
              {tab.badge && (
                <span style={{
                  fontSize: 9, fontWeight: 700, padding: "1px 5px",
                  background: "#3B82F6", color: "#fff", borderRadius: 20, lineHeight: 1.4
                }}>
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {renderContent()}
      </div>
    </div>
  );
}
