import { useState } from "react";
import { ArrowRight, Plus, Settings, CheckCircle, Bell, Zap, ChevronRight, Save, Eye } from "lucide-react";

const workflows = [
  {
    id: "WF-01", name: "Task Approval Flow", trigger: "Task Created", status: "active",
    steps: ["Field Officer Creates", "Forester Reviews", "Range Officer Approves", "System Notifies"],
    sla: "48 hrs", escalation: "72 hrs",
  },
  {
    id: "WF-02", name: "Inspection Verification", trigger: "Inspection Submitted", status: "active",
    steps: ["Guard Submits", "Beat Officer Verifies", "Section Officer Confirms"],
    sla: "24 hrs", escalation: "36 hrs",
  },
  {
    id: "WF-03", name: "Asset Maintenance Approval", trigger: "Maintenance Request", status: "active",
    steps: ["Submit Request", "Technical Review", "Budget Check", "RFO Approves", "Work Order"],
    sla: "72 hrs", escalation: "96 hrs",
  },
  {
    id: "WF-04", name: "Nursery Dispatch Approval", trigger: "Dispatch Initiated", status: "active",
    steps: ["Nursery Manager", "Range Officer", "GIS Verification", "Final Approval"],
    sla: "36 hrs", escalation: "48 hrs",
  },
  {
    id: "WF-05", name: "Geofence Violation", trigger: "Violation Detected", status: "active",
    steps: ["Auto-detected", "Officer Notified", "Supervisor Review", "Resolution Record"],
    sla: "2 hrs", escalation: "4 hrs",
  },
];

const notificationChannels = [
  { id: "app", label: "In-App", icon: "🔔", enabled: true, color: "#1F6B3A" },
  { id: "sms", label: "SMS", icon: "📱", enabled: true, color: "#3B82F6" },
  { id: "email", label: "Email", icon: "📧", enabled: true, color: "#8B5CF6" },
  { id: "push", label: "Push Notification", icon: "📲", enabled: false, color: "#F59E0B" },
];

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: () => void }) {
  return (
    <button onClick={onChange}
      className="relative rounded-full transition-all"
      style={{ width: 40, height: 22, background: enabled ? "#1F6B3A" : "#D1D5DB" }}>
      <div className="absolute top-1 rounded-full transition-all"
        style={{ width: 14, height: 14, background: "#fff", left: enabled ? 22 : 4 }} />
    </button>
  );
}

function WorkflowDiagram({ steps }: { steps: string[] }) {
  return (
    <div className="flex items-center gap-1 flex-wrap mt-3">
      {steps.map((step, i) => (
        <div key={i} className="flex items-center gap-1">
          <div className="rounded-lg px-2 py-1" style={{ background: "#E8F5ED", border: "1px solid #BBF7D0" }}>
            <div style={{ fontSize: 10, color: "#1F6B3A", fontWeight: 500, whiteSpace: "nowrap" }}>{step}</div>
          </div>
          {i < steps.length - 1 && <ArrowRight size={10} style={{ color: "#9CA3AF", flexShrink: 0 }} />}
        </div>
      ))}
    </div>
  );
}

export function WorkflowConfig() {
  const [selectedWF, setSelectedWF] = useState(workflows[0]);
  const [channels, setChannels] = useState(notificationChannels);

  const toggleChannel = (id: string) => {
    setChannels(prev => prev.map(c => c.id === id ? { ...c, enabled: !c.enabled } : c));
  };

  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>Workflow Configuration</div>
            <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Configure approval flows · Escalation rules · Notification channels</div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-white"
            style={{ background: "linear-gradient(135deg, #1F6B3A, #2E8B57)", fontSize: 13 }}>
            <Plus size={13} />New Workflow
          </button>
        </div>

        <div className="grid grid-cols-3 gap-5">
          {/* Workflow List */}
          <div className="rounded-xl p-4" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 12 }}>
              Workflows ({workflows.length})
            </div>
            <div className="space-y-2">
              {workflows.map(wf => (
                <button key={wf.id} onClick={() => setSelectedWF(wf)}
                  className="w-full text-left p-3 rounded-xl transition-all"
                  style={{
                    background: selectedWF.id === wf.id ? "#E8F5ED" : "#FAFAFA",
                    border: `1px solid ${selectedWF.id === wf.id ? "#BBF7D0" : "#F3F4F6"}`
                  }}>
                  <div className="flex items-center justify-between">
                    <span style={{ fontSize: 12.5, fontWeight: 600, color: selectedWF.id === wf.id ? "#1F6B3A" : "#111827" }}>{wf.name}</span>
                    <span style={{ fontSize: 10, background: "#ECFDF5", color: "#059669", padding: "1px 6px", borderRadius: 20, fontWeight: 500 }}>
                      Active
                    </span>
                  </div>
                  <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 3 }}>SLA: {wf.sla} · {wf.steps.length} steps</div>
                </button>
              ))}
            </div>
          </div>

          {/* Workflow Detail */}
          <div className="col-span-2 space-y-4">
            <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>{selectedWF.name}</div>
                  <div style={{ fontSize: 12, color: "#6B7280" }}>Trigger: {selectedWF.trigger}</div>
                </div>
                <div className="flex gap-2">
                  <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg" style={{ background: "#EFF6FF", color: "#3B82F6", fontSize: 12 }}>
                    <Eye size={12} />Preview
                  </button>
                  <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg" style={{ background: "#E8F5ED", color: "#1F6B3A", fontSize: 12 }}>
                    <Settings size={12} />Edit
                  </button>
                  <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-white" style={{ background: "#1F6B3A", fontSize: 12 }}>
                    <Save size={12} />Save
                  </button>
                </div>
              </div>

              {/* Visual Flow */}
              <div style={{ fontSize: 12, fontWeight: 500, color: "#374151", marginBottom: 12 }}>Approval Flow</div>
              <div className="flex items-stretch gap-3 overflow-x-auto pb-3">
                {selectedWF.steps.map((step, i) => (
                  <div key={i} className="flex items-center gap-3 shrink-0">
                    <div className="rounded-xl p-4 text-center" style={{ background: "#F0FDF4", border: "1px solid #BBF7D0", minWidth: 120 }}>
                      <div className="flex items-center justify-center rounded-full mx-auto mb-2"
                        style={{ width: 28, height: 28, background: "#1F6B3A", color: "#fff", fontSize: 12, fontWeight: 700 }}>
                        {i + 1}
                      </div>
                      <div style={{ fontSize: 11, color: "#1F6B3A", fontWeight: 500 }}>{step}</div>
                    </div>
                    {i < selectedWF.steps.length - 1 && (
                      <ArrowRight size={18} style={{ color: "#BBF7D0", flexShrink: 0 }} />
                    )}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-3 mt-4">
                <div className="rounded-lg p-3" style={{ background: "#ECFDF5" }}>
                  <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 4 }}>SLA Duration</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: "#059669" }}>{selectedWF.sla}</div>
                </div>
                <div className="rounded-lg p-3" style={{ background: "#FFFBEB" }}>
                  <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 4 }}>Escalation At</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: "#D97706" }}>{selectedWF.escalation}</div>
                </div>
                <div className="rounded-lg p-3" style={{ background: "#EFF6FF" }}>
                  <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 4 }}>Total Steps</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: "#3B82F6" }}>{selectedWF.steps.length}</div>
                </div>
              </div>
            </div>

            {/* Notification Channels */}
            <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div className="flex items-center gap-2 mb-4">
                <Bell size={15} style={{ color: "#F59E0B" }} />
                <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Notification Channels</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {channels.map(ch => (
                  <div key={ch.id} className="flex items-center justify-between p-4 rounded-xl"
                    style={{ background: ch.enabled ? "#FAFAFA" : "#F9FAFB", border: `1px solid ${ch.enabled ? "#E5E7EB" : "#F3F4F6"}` }}>
                    <div className="flex items-center gap-3">
                      <span style={{ fontSize: 20 }}>{ch.icon}</span>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{ch.label}</div>
                        <div style={{ fontSize: 11, color: ch.enabled ? "#059669" : "#9CA3AF" }}>
                          {ch.enabled ? "Enabled" : "Disabled"}
                        </div>
                      </div>
                    </div>
                    <Toggle enabled={ch.enabled} onChange={() => toggleChannel(ch.id)} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
