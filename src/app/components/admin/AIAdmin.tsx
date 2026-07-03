import { useState } from "react";
import { Brain, Zap, Database, CheckCircle, AlertCircle, Settings, RefreshCw, Activity } from "lucide-react";

const models = [
  {
    id: "qwen", name: "Qwen 2.5", provider: "Alibaba Cloud", status: "active", memory: 68, requests: 1240,
    avgResponse: "1.2s", accuracy: 94, useCase: "Forest operations Q&A, report summarization",
  },
  {
    id: "gemma", name: "Gemma 3", provider: "Google DeepMind", status: "standby", memory: 42, requests: 0,
    avgResponse: "0.9s", accuracy: 91, useCase: "Lightweight on-device inference for mobile",
  },
  {
    id: "llama", name: "LLaMA 3.2", provider: "Meta AI", status: "disabled", memory: 0, requests: 0,
    avgResponse: "1.8s", accuracy: 89, useCase: "Long-context document analysis and compliance",
  },
];

const knowledgeSources = [
  { id: "KS-01", name: "Nursery Records", records: 124800, indexed: 124800, lastSync: "Today 08:00", coverage: 100, status: "indexed" },
  { id: "KS-02", name: "Asset Registry", records: 3128, indexed: 3128, lastSync: "Today 08:00", coverage: 100, status: "indexed" },
  { id: "KS-03", name: "Inspection Reports", records: 8420, indexed: 8420, lastSync: "Yesterday", coverage: 100, status: "indexed" },
  { id: "KS-04", name: "Task Records", records: 42100, indexed: 41200, lastSync: "Today 08:00", coverage: 98, status: "indexing" },
  { id: "KS-05", name: "GIS Layers", records: 24, indexed: 20, lastSync: "3 days ago", coverage: 83, status: "partial" },
  { id: "KS-06", name: "Forest Documents", records: 1840, indexed: 1240, lastSync: "1 week ago", coverage: 67, status: "partial" },
];

const aiFeatures = [
  { name: "Natural Language Search", enabled: true, description: "Search using plain language queries" },
  { name: "Auto-Report Generation", enabled: true, description: "AI-generated daily and weekly reports" },
  { name: "Anomaly Detection", enabled: true, description: "Detect unusual patterns in operations" },
  { name: "Predictive Maintenance", enabled: false, description: "Predict asset maintenance needs" },
  { name: "Species Recognition (Camera)", enabled: false, description: "Identify species from field photos" },
  { name: "Conversational Assistant", enabled: true, description: "Chat-based query resolution" },
];

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, [string, string]> = {
    active: ["#ECFDF5", "#059669"],
    standby: ["#FFFBEB", "#D97706"],
    disabled: ["#F3F4F6", "#6B7280"],
    indexed: ["#ECFDF5", "#059669"],
    indexing: ["#EFF6FF", "#3B82F6"],
    partial: ["#FFFBEB", "#D97706"],
  };
  const [bg, color] = map[status] || ["#F3F4F6", "#6B7280"];
  return <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 20, background: bg, color, textTransform: "capitalize" }}>{status}</span>;
}

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: () => void }) {
  return (
    <button onClick={onChange} className="relative rounded-full transition-all"
      style={{ width: 40, height: 22, background: enabled ? "#1F6B3A" : "#D1D5DB" }}>
      <div className="absolute top-1 rounded-full transition-all"
        style={{ width: 14, height: 14, background: "#fff", left: enabled ? 22 : 4 }} />
    </button>
  );
}

export function AIAdmin() {
  const [features, setFeatures] = useState(aiFeatures);
  const [activeModel, setActiveModel] = useState("qwen");

  const toggleFeature = (name: string) => {
    setFeatures(prev => prev.map(f => f.name === name ? { ...f, enabled: !f.enabled } : f));
  };

  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-5">
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>AI Administration</div>
          <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Model governance · Knowledge sources · Feature configuration</div>
        </div>

        {/* Model Cards */}
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 12 }}>AI Models</div>
          <div className="grid grid-cols-3 gap-4">
            {models.map(model => (
              <div key={model.id} className="rounded-xl p-5 transition-all"
                style={{
                  background: model.status === "active" ? "linear-gradient(135deg, #0F3D20, #1F6B3A)" : "#fff",
                  border: `1px solid ${model.status === "active" ? "#1F6B3A" : "#F3F4F6"}`,
                  boxShadow: "0 1px 8px rgba(0,0,0,0.06)"
                }}>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: model.status === "active" ? "#fff" : "#111827" }}>{model.name}</div>
                    <div style={{ fontSize: 11, color: model.status === "active" ? "#86EFAC" : "#9CA3AF" }}>{model.provider}</div>
                  </div>
                  <StatusBadge status={model.status} />
                </div>

                {model.status !== "disabled" && (
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {[
                      { label: "Memory", value: `${model.memory}%` },
                      { label: "Requests", value: model.requests.toLocaleString() },
                      { label: "Avg Response", value: model.avgResponse },
                      { label: "Accuracy", value: `${model.accuracy}%` },
                    ].map(stat => (
                      <div key={stat.label} className="rounded-lg p-2 text-center"
                        style={{ background: model.status === "active" ? "rgba(255,255,255,0.1)" : "#F9FAFB" }}>
                        <div style={{ fontSize: 13, fontWeight: 700, color: model.status === "active" ? "#fff" : "#111827" }}>{stat.value}</div>
                        <div style={{ fontSize: 10, color: model.status === "active" ? "#86EFAC" : "#9CA3AF" }}>{stat.label}</div>
                      </div>
                    ))}
                  </div>
                )}

                <div style={{ fontSize: 11, color: model.status === "active" ? "#D1FAE5" : "#9CA3AF", marginBottom: 12 }}>
                  {model.useCase}
                </div>

                <div className="flex gap-2">
                  {model.status === "active" ? (
                    <>
                      <button className="flex-1 py-1.5 rounded-lg text-white" style={{ background: "rgba(255,255,255,0.2)", fontSize: 11 }}>
                        Configure
                      </button>
                      <button className="flex-1 py-1.5 rounded-lg" style={{ background: "#FEF2F2", color: "#DC2626", fontSize: 11 }}>
                        Disable
                      </button>
                    </>
                  ) : model.status === "standby" ? (
                    <button className="flex-1 py-1.5 rounded-lg text-white" style={{ background: "#1F6B3A", fontSize: 11 }}>
                      Switch to Active
                    </button>
                  ) : (
                    <button className="flex-1 py-1.5 rounded-lg text-white" style={{ background: "#6B7280", fontSize: 11 }}>
                      Enable Model
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Knowledge Sources + Features */}
        <div className="grid grid-cols-2 gap-5">
          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Database size={15} style={{ color: "#3B82F6" }} />
                <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Knowledge Sources</span>
              </div>
              <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg"
                style={{ background: "#EFF6FF", color: "#3B82F6", fontSize: 12 }}>
                <RefreshCw size={11} />Sync All
              </button>
            </div>
            <div className="space-y-3">
              {knowledgeSources.map(ks => (
                <div key={ks.id}>
                  <div className="flex items-center justify-between mb-1">
                    <span style={{ fontSize: 12.5, fontWeight: 500, color: "#374151" }}>{ks.name}</span>
                    <div className="flex items-center gap-2">
                      <span style={{ fontSize: 11, color: "#9CA3AF" }}>{ks.indexed.toLocaleString()}/{ks.records.toLocaleString()}</span>
                      <StatusBadge status={ks.status} />
                    </div>
                  </div>
                  <div className="rounded-full" style={{ height: 5, background: "#F3F4F6" }}>
                    <div style={{ width: `${ks.coverage}%`, height: "100%", background: ks.coverage === 100 ? "#1F6B3A" : ks.coverage >= 80 ? "#F59E0B" : "#DC2626", borderRadius: 999 }} />
                  </div>
                  <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 2 }}>Last sync: {ks.lastSync} · Coverage: {ks.coverage}%</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div className="flex items-center gap-2 mb-4">
              <Zap size={15} style={{ color: "#F59E0B" }} />
              <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>AI Features</span>
            </div>
            <div className="space-y-3">
              {features.map(feature => (
                <div key={feature.name} className="flex items-center justify-between p-3 rounded-xl"
                  style={{ background: feature.enabled ? "#F0FDF4" : "#FAFAFA", border: `1px solid ${feature.enabled ? "#BBF7D0" : "#F3F4F6"}` }}>
                  <div className="flex-1">
                    <div style={{ fontSize: 13, fontWeight: 500, color: feature.enabled ? "#111827" : "#6B7280" }}>{feature.name}</div>
                    <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2 }}>{feature.description}</div>
                  </div>
                  <Toggle enabled={feature.enabled} onChange={() => toggleFeature(feature.name)} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
