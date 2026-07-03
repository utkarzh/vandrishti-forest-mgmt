import { useState } from "react";
import {
  LayoutDashboard, Package, Flag, Camera, Shield,
  Cpu, BarChart3, Layers, WifiOff, FileText,
  ChevronLeft, ChevronRight, Bot, Sparkles, X, Send,
  Map
} from "lucide-react";
import { GISCommandDashboard } from "./gis/GISCommandDashboard";
import { AssetManagement } from "./gis/AssetManagement";
import { BoundaryManagement } from "./gis/BoundaryManagement";
import { OrthomosaicViewer } from "./gis/OrthomosaicViewer";
import { PatrolMonitoring } from "./gis/PatrolMonitoring";
import { EquipmentRegistry } from "./gis/EquipmentRegistry";
import { GISAnalytics } from "./gis/GISAnalytics";
import { LayerManagement } from "./gis/LayerManagement";
import { OfflineOperations } from "./gis/OfflineOperations";
import { GeospatialReporting } from "./gis/GeospatialReporting";
import { EnterpriseGISMap } from "./gis/EnterpriseGISMap";

const gisModules = [
  { id: "command", label: "GIS Command", icon: LayoutDashboard, badge: null },
  { id: "assets", label: "Asset Management", icon: Package, badge: "3,128" },
  { id: "boundaries", label: "Boundary Management", icon: Flag, badge: null },
  { id: "orthomosaic", label: "Orthomosaic Viewer", icon: Camera, badge: null },
  { id: "patrol", label: "Patrol Monitoring", icon: Shield, badge: "12" },
  { id: "equipment", label: "Equipment Registry", icon: Cpu, badge: null },
  { id: "analytics", label: "GIS Analytics", icon: BarChart3, badge: null },
  { id: "layers", label: "Layer Management", icon: Layers, badge: "19" },
  { id: "offline", label: "Offline Field Ops", icon: WifiOff, badge: "4" },
  { id: "reporting", label: "Geospatial Reports", icon: FileText, badge: null },
];

const aiSuggestions = [
  "Show roads needing repair",
  "List assets not inspected in 180 days",
  "Which range has most patrol coverage?",
  "Show critical watch towers",
  "Generate infrastructure condition report",
  "Show boundary violations this month",
];

const aiResponses: Record<string, string> = {
  "Show roads needing repair": "I found **18 roads** requiring attention:\n- **8 roads** in Critical condition (Titilagarh Range — 3, Sonepur — 2, Bargarh — 3)\n- **10 roads** classified as Poor\n\nTotal estimated repair length: **68 km**. Shall I generate a repair priority report?",
  "List assets not inspected in 180 days": "**42 assets** have not been inspected in the last 180+ days:\n- 12 Boundary Pillars\n- 8 Watch Towers\n- 6 SMC Structures\n- 16 Others\n\nOldest: Bargarh Watch Tower WT-003 (248 days). Want me to create inspection tasks?",
  "Which range has most patrol coverage?": "**Barpali Range** leads with **91% patrol coverage** this week:\n1. Barpali — 91%\n2. Titilagarh — 88%\n3. Padampur — 82%\n4. Bargarh — 79%\n5. Sonepur — 74%\n\nSonepur needs attention — it's 11% below target.",
  "Show critical watch towers": "**4 Watch Towers** are in critical/poor condition:\n1. WT-019 — Bargarh North (Critical, 248 days since inspection)\n2. WT-007 — Sonepur South (Poor, 180 days)\n3. WT-023 — Titilagarh East (Poor, 142 days)\n4. WT-031 — Padampur West (Fair, overdue)\n\nShall I switch to Asset Management to view details?",
};

function GISAIPanel({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([
    { role: "ai", text: "Hello! I'm the VanDrishti GIS Assistant. Ask me anything about forest assets, patrol coverage, boundaries, or infrastructure." }
  ]);
  const [input, setInput] = useState("");

  const handleSend = (text: string) => {
    const userMsg = text || input;
    if (!userMsg) return;
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setInput("");
    setTimeout(() => {
      const response = aiResponses[userMsg] || `I'm analyzing the GIS data for: **"${userMsg}"**\n\nThis query is being processed against the Redhakhol Forest Division database. Results will appear momentarily.`;
      setMessages((prev) => [...prev, { role: "ai", text: response }]);
    }, 800);
  };

  return (
    <div className="flex flex-col h-full" style={{ background: "#fff" }}>
      <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: "rgba(31,107,58,0.08)", background: "#F0F8F3" }}>
        <div className="flex items-center gap-2">
          <div className="rounded-xl flex items-center justify-center" style={{ width: 28, height: 28, background: "linear-gradient(135deg, #1F6B3A, #2E8B57)" }}>
            <Sparkles size={13} style={{ color: "#fff" }} />
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#1F2937" }}>VanDrishti AI</div>
            <div style={{ fontSize: 10, color: "#1F6B3A" }}>GIS Intelligence Assistant</div>
          </div>
        </div>
        <button onClick={onClose}>
          <X size={15} style={{ color: "#9CA3AF" }} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-3">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            {msg.role === "ai" && (
              <div className="rounded-xl flex items-center justify-center shrink-0 mr-2" style={{ width: 22, height: 22, background: "linear-gradient(135deg, #1F6B3A, #2E8B57)", alignSelf: "flex-end" }}>
                <Bot size={11} style={{ color: "#fff" }} />
              </div>
            )}
            <div
              className="rounded-2xl px-3 py-2"
              style={{
                maxWidth: "85%",
                background: msg.role === "user" ? "#1F6B3A" : "#F7F9F7",
                color: msg.role === "user" ? "#fff" : "#1F2937",
                fontSize: 11,
                lineHeight: 1.6,
              }}
            >
              {msg.text.split("\n").map((line, j) => (
                <div key={j}>
                  {line.replace(/\*\*(.*?)\*\*/g, "$1").split("**").map((part, k) => (
                    k % 2 === 1 ? <strong key={k}>{part}</strong> : <span key={k}>{part}</span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Suggestions */}
      <div className="px-3 pb-2">
        <div style={{ fontSize: 10, color: "#9CA3AF", marginBottom: 4 }}>Suggested queries:</div>
        <div className="flex flex-wrap gap-1">
          {aiSuggestions.slice(0, 3).map((s) => (
            <button
              key={s}
              onClick={() => handleSend(s)}
              className="rounded-full px-2.5 py-1 border hover:bg-green-50 transition-colors"
              style={{ fontSize: 9, color: "#1F6B3A", borderColor: "rgba(31,107,58,0.2)" }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="flex items-center gap-2 px-3 py-3 border-t" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend("")}
          placeholder="Ask about GIS data..."
          className="flex-1 rounded-xl border px-3 py-1.5 outline-none"
          style={{ fontSize: 11, color: "#1F2937", borderColor: "rgba(31,107,58,0.15)", background: "#F7F9F7" }}
        />
        <button
          onClick={() => handleSend("")}
          className="flex items-center justify-center rounded-xl"
          style={{ width: 32, height: 32, background: "#1F6B3A" }}
        >
          <Send size={13} style={{ color: "#fff" }} />
        </button>
      </div>
    </div>
  );
}

export function GISDashboard() {
  const [activeModule, setActiveModule] = useState("command");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showAI, setShowAI] = useState(false);

  const renderModule = () => {
    switch (activeModule) {
      case "command": return <GISCommandDashboard />;
      case "assets": return <AssetManagement />;
      case "boundaries": return <BoundaryManagement />;
      case "orthomosaic": return <OrthomosaicViewer />;
      case "patrol": return <PatrolMonitoring />;
      case "equipment": return <EquipmentRegistry />;
      case "analytics": return <GISAnalytics />;
      case "layers": return <LayerManagement />;
      case "offline": return <OfflineOperations />;
      case "reporting": return <GeospatialReporting />;
      default: return <GISCommandDashboard />;
    }
  };

  const activeModuleInfo = gisModules.find((m) => m.id === activeModule);

  return (
    <div className="flex h-full overflow-hidden" style={{ background: "#F7F9F7" }}>
      {/* GIS sub-sidebar */}
      <div
        className="flex flex-col border-r transition-all duration-300"
        style={{
          width: sidebarCollapsed ? 56 : 196,
          background: "#fff",
          borderColor: "rgba(31,107,58,0.1)",
          boxShadow: "2px 0 8px rgba(31,107,58,0.05)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center gap-2 px-3 py-3 border-b"
          style={{ borderColor: "rgba(31,107,58,0.1)", minHeight: 48 }}
        >
          <div className="flex items-center justify-center rounded-lg shrink-0" style={{ width: 28, height: 28, background: "linear-gradient(135deg, #1F6B3A, #2E8B57)" }}>
            <Map size={14} style={{ color: "#fff" }} />
          </div>
          {!sidebarCollapsed && (
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#1F6B3A" }}>GIS Platform</div>
              <div style={{ fontSize: 9, color: "#9CA3AF" }}>Redhakhol Division</div>
            </div>
          )}
        </div>

        {/* Modules */}
        <nav className="flex-1 overflow-y-auto py-2 px-1.5">
          {gisModules.map(({ id, label, icon: Icon, badge }) => {
            const active = activeModule === id;
            return (
              <button
                key={id}
                onClick={() => setActiveModule(id)}
                title={sidebarCollapsed ? label : undefined}
                className="w-full flex items-center gap-2 rounded-xl mb-0.5 transition-all duration-150"
                style={{
                  padding: sidebarCollapsed ? "8px 0" : "8px 10px",
                  justifyContent: sidebarCollapsed ? "center" : "flex-start",
                  background: active ? "#E8F5ED" : "transparent",
                }}
              >
                <Icon size={15} style={{ color: active ? "#1F6B3A" : "#9CA3AF", flexShrink: 0 }} />
                {!sidebarCollapsed && (
                  <>
                    <span style={{ fontSize: 11, fontWeight: active ? 600 : 400, color: active ? "#1F6B3A" : "#4B5563", flex: 1, textAlign: "left" }}>
                      {label}
                    </span>
                    {badge && (
                      <span className="rounded-full px-1.5 py-0.5" style={{ fontSize: 9, background: active ? "#1F6B3A" : "#E8F5ED", color: active ? "#fff" : "#1F6B3A" }}>
                        {badge}
                      </span>
                    )}
                  </>
                )}
              </button>
            );
          })}
        </nav>

        {/* AI toggle + collapse */}
        <div className="p-2 border-t" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
          <button
            onClick={() => setShowAI(!showAI)}
            className="w-full flex items-center gap-2 rounded-xl px-2 py-2 mb-1 transition-all"
            style={{
              background: showAI ? "linear-gradient(135deg, #1F6B3A, #2E8B57)" : "#F0F8F3",
              justifyContent: sidebarCollapsed ? "center" : "flex-start",
            }}
            title={sidebarCollapsed ? "AI Assistant" : undefined}
          >
            <Sparkles size={14} style={{ color: showAI ? "#fff" : "#1F6B3A", flexShrink: 0 }} />
            {!sidebarCollapsed && <span style={{ fontSize: 11, fontWeight: 600, color: showAI ? "#fff" : "#1F6B3A" }}>AI Assistant</span>}
          </button>
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="w-full flex items-center justify-center rounded-xl py-1.5 transition-all"
            style={{ background: "#F7F9F7", color: "#6B7280" }}
          >
            {sidebarCollapsed ? <ChevronRight size={14} /> : <><ChevronLeft size={14} /><span style={{ fontSize: 11, marginLeft: 4 }}>Collapse</span></>}
          </button>
        </div>
      </div>

      {/* Main content area */}
      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 overflow-hidden">
          {renderModule()}
        </div>

        {/* AI Panel */}
        {showAI && (
          <div
            className="border-l overflow-hidden"
            style={{ width: 300, borderColor: "rgba(31,107,58,0.1)" }}
          >
            <GISAIPanel onClose={() => setShowAI(false)} />
          </div>
        )}
      </div>
    </div>
  );
}
