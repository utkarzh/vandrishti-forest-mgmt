import { useState } from "react";
import {
  LayoutDashboard, MessageSquare, Map, TreePine, Package,
  TrendingUp, FileText, BookOpen, FolderOpen, BarChart3,
  Sparkles, Plus, Bell, Search,
} from "lucide-react";
import { AIHomeDashboard } from "./ai/AIHomeDashboard";
import { AIChat } from "./ai/AIChat";
import { AIGISIntelligence } from "./ai/AIGISIntelligence";
import { AINurseryIntelligence } from "./ai/AINurseryIntelligence";
import { AIAssetIntelligence } from "./ai/AIAssetIntelligence";
import { AIPredictiveAnalytics } from "./ai/AIPredictiveAnalytics";
import { AIReportGeneration } from "./ai/AIReportGeneration";
import { AIDocumentIntelligence } from "./ai/AIDocumentIntelligence";
import { AIExecutiveInsights } from "./ai/AIExecutiveInsights";
import { knowledgeArticles } from "./ai/aiData";

const tabs = [
  { id: "home", label: "AI Home", icon: LayoutDashboard, badge: null },
  { id: "chat", label: "AI Assistant", icon: MessageSquare, badge: "184" },
  { id: "gis", label: "GIS Intelligence", icon: Map, badge: null },
  { id: "nursery", label: "Nursery AI", icon: TreePine, badge: "2" },
  { id: "assets", label: "Asset AI", icon: Package, badge: "38" },
  { id: "predictive", label: "Predictive", icon: TrendingUp, badge: null },
  { id: "reports", label: "Reports", icon: FileText, badge: null },
  { id: "knowledge", label: "Knowledge", icon: BookOpen, badge: null },
  { id: "documents", label: "Documents", icon: FolderOpen, badge: null },
  { id: "executive", label: "Executive", icon: BarChart3, badge: null },
];

function AIKnowledgeBase() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(knowledgeArticles.map((a) => a.category)))];
  const filtered = knowledgeArticles.filter((a) => {
    const mc = selectedCategory === "All" || a.category === selectedCategory;
    const ms = !search || a.title.toLowerCase().includes(search.toLowerCase());
    return mc && ms;
  });

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left filters */}
      <div className="border-r flex flex-col overflow-hidden" style={{ width: 220, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="px-4 py-4 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>AI Knowledge Base</div>
          <div style={{ fontSize: 11, color: "#9CA3AF" }}>Field procedures, circulars, SOPs</div>
        </div>
        <div className="p-3 flex flex-col gap-1">
          <div style={{ fontSize: 10, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", marginBottom: 4 }}>Categories</div>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCategory(c)}
              className="text-left rounded-lg px-2.5 py-1.5 transition-colors"
              style={{ fontSize: 11, background: selectedCategory === c ? "#E8F5ED" : "transparent", color: selectedCategory === c ? "#1F6B3A" : "#4B5563", fontWeight: selectedCategory === c ? 600 : 400 }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Right: Articles */}
      <div className="flex-1 p-5 overflow-y-auto flex flex-col gap-4" style={{ background: "#F7F9F7" }}>
        <div className="flex items-center gap-3 rounded-xl border px-3 py-2.5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.12)" }}>
          <Search size={13} style={{ color: "#9CA3AF" }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search procedures, circulars, SOPs..."
            className="flex-1 outline-none bg-transparent"
            style={{ fontSize: 13, color: "#4B5563" }}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {filtered.map((a) => (
            <div key={a.id} className="rounded-xl border p-4 hover:shadow-md transition-shadow cursor-pointer" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
              <div style={{ fontSize: 10, color: "#1F6B3A", fontWeight: 600, marginBottom: 4 }}>{a.category}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937", marginBottom: 6, lineHeight: 1.4 }}>{a.title}</div>
              <div className="flex items-center justify-between">
                <span style={{ fontSize: 10, color: "#9CA3AF" }}>{a.views} views · {a.updated}</span>
                <button style={{ fontSize: 10, color: "#1F6B3A" }}>Ask AI →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AIAssistant() {
  const [activeTab, setActiveTab] = useState("home");
  const [chatQuery, setChatQuery] = useState<string | undefined>();

  const handleNavigate = (module: string, query?: string) => {
    if (module === "chat" && query) setChatQuery(query);
    setActiveTab(module);
  };

  const renderContent = () => {
    switch (activeTab) {
      case "home": return <AIHomeDashboard onNavigate={handleNavigate} role="DFO" />;
      case "chat": return <AIChat key={chatQuery} initialQuery={chatQuery} />;
      case "gis": return <AIGISIntelligence />;
      case "nursery": return <AINurseryIntelligence />;
      case "assets": return <AIAssetIntelligence />;
      case "predictive": return <AIPredictiveAnalytics />;
      case "reports": return <AIReportGeneration />;
      case "knowledge": return <AIKnowledgeBase />;
      case "documents": return <AIDocumentIntelligence />;
      case "executive": return <AIExecutiveInsights />;
      default: return <AIHomeDashboard onNavigate={handleNavigate} role="DFO" />;
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Top navigation */}
      <div className="flex items-center border-b" style={{ borderColor: "rgba(31,107,58,0.08)", background: "#fff" }}>
        <div className="flex items-center overflow-x-auto flex-1" style={{ scrollbarWidth: "none" }}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setChatQuery(undefined); }}
                className="flex items-center gap-2 px-4 py-3.5 border-b-2 whitespace-nowrap transition-all shrink-0"
                style={{
                  fontSize: 12,
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? "#1F6B3A" : "#6B7280",
                  borderColor: isActive ? "#1F6B3A" : "transparent",
                  background: isActive ? "rgba(31,107,58,0.03)" : "transparent",
                }}
              >
                <tab.icon size={14} style={{ color: isActive ? "#1F6B3A" : "#9CA3AF" }} />
                {tab.label}
                {tab.badge && (
                  <span className="rounded-full px-1.5 py-0.5" style={{ fontSize: 9, fontWeight: 700, background: isActive ? "#1F6B3A" : "#F3F4F6", color: isActive ? "#fff" : "#6B7280" }}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2 px-4 shrink-0">
          <div className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 border" style={{ background: "#E8F5ED", borderColor: "rgba(31,107,58,0.2)" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#1F6B3A" }} />
            <span style={{ fontSize: 11, color: "#1F6B3A", fontWeight: 600 }}>All models online</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-xl px-2 py-1.5" style={{ background: "#F9FAFB", border: "1px solid rgba(31,107,58,0.1)" }}>
            <Sparkles size={11} style={{ color: "#1F6B3A" }} />
            <span style={{ fontSize: 10, color: "#6B7280" }}>Qwen · Gemma · Llama</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {renderContent()}
      </div>
    </div>
  );
}
