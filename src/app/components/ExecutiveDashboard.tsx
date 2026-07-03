import { useState } from "react";
import {
  LayoutDashboard, BarChart3, TreePine, Map, Shield, Package,
  Building2, Leaf, CheckCircle, FileText, ChevronDown
} from "lucide-react";
import { CommandCenter } from "./executive/CommandCenter";
import { DivisionPerformance } from "./executive/DivisionPerformance";
import { NurseryAnalytics } from "./executive/NurseryAnalytics";
import { ForestOperations } from "./executive/ForestOperations";
import { PatrolIntelligence } from "./executive/PatrolIntelligence";
import { AssetHealth } from "./executive/AssetHealth";
import { InfrastructureDashboard } from "./executive/InfrastructureDashboard";
import { EnvironmentalMonitoring } from "./executive/EnvironmentalMonitoring";
import { ComplianceDashboard } from "./executive/ComplianceDashboard";
import { ReportCenter } from "./executive/ReportCenter";

const tabs = [
  { id: "command", label: "Command Center", icon: LayoutDashboard, badge: "12", badgeColor: "#DC2626" },
  { id: "division", label: "Division Performance", icon: BarChart3 },
  { id: "nursery", label: "Nursery Analytics", icon: TreePine },
  { id: "operations", label: "Forest Operations", icon: Map },
  { id: "patrol", label: "Patrol Intelligence", icon: Shield },
  { id: "assets", label: "Asset Health", icon: Package },
  { id: "infra", label: "Infrastructure", icon: Building2 },
  { id: "environment", label: "Environmental", icon: Leaf },
  { id: "compliance", label: "Compliance", icon: CheckCircle },
  { id: "reports", label: "Report Center", icon: FileText },
];

interface ExecutiveDashboardProps {
  role?: string;
}

export function ExecutiveDashboard({ role = "DFO" }: ExecutiveDashboardProps) {
  const [activeTab, setActiveTab] = useState("command");

  const renderContent = () => {
    switch (activeTab) {
      case "command": return <CommandCenter />;
      case "division": return <DivisionPerformance />;
      case "nursery": return <NurseryAnalytics />;
      case "operations": return <ForestOperations />;
      case "patrol": return <PatrolIntelligence />;
      case "assets": return <AssetHealth />;
      case "infra": return <InfrastructureDashboard />;
      case "environment": return <EnvironmentalMonitoring />;
      case "compliance": return <ComplianceDashboard />;
      case "reports": return <ReportCenter />;
      default: return null;
    }
  };

  const activeTabData = tabs.find(t => t.id === activeTab);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Executive Tab Bar */}
      <div
        className="flex items-center gap-0 px-2 overflow-x-auto shrink-0"
        style={{
          background: "linear-gradient(135deg, #0F3D20 0%, #1A5C30 100%)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          minHeight: 52,
        }}
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex items-center gap-2 px-4 py-3 transition-all shrink-0 relative"
              style={{
                background: active ? "rgba(255,255,255,0.12)" : "transparent",
                color: active ? "#fff" : "rgba(255,255,255,0.6)",
                fontSize: 12,
                fontWeight: active ? 600 : 400,
                borderBottom: active ? "2px solid #86EFAC" : "2px solid transparent",
              }}
            >
              <Icon size={13} />
              <span>{tab.label}</span>
              {tab.badge && (
                <span style={{
                  fontSize: 9, fontWeight: 700, padding: "1px 5px",
                  background: tab.badgeColor || "#DC2626", color: "#fff", borderRadius: 20, lineHeight: 1.4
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
