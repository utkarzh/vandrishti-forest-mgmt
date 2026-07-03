import { useState } from "react";
import { AlertTriangle, Clock, TrendingUp, ChevronRight, ArrowUp, User, Bell, Check } from "lucide-react";
import { hierarchy } from "./taskData";

const escalations = [
  {
    id: "ESC-001", taskId: "T012", taskTitle: "Emergency: Illegal tree felling — Compartment C-45",
    trigger: "Emergency Task", currentLevel: "Forest Guard", targetLevel: "Forester",
    time: "2h ago", status: "active", priority: "critical",
    timeline: [
      { role: "Forest Guard", name: "Dinesh Nayak", time: "09:42", action: "Task created", done: true },
      { role: "Forester", name: "Bijay Sahu", time: "09:44", action: "Escalated — no response from guard", done: true },
      { role: "Range Officer", name: "Praveen Patel", time: "10:00", action: "Pending escalation", done: false },
    ],
  },
  {
    id: "ESC-002", taskId: "T008", taskTitle: "Water source inventory — Sonepur",
    trigger: "Missed Deadline", currentLevel: "Forester", targetLevel: "Range Officer",
    time: "5h ago", status: "active", priority: "medium",
    timeline: [
      { role: "Forest Guard", name: "Rekha Singh", time: "Jun 05", action: "Task due — not started", done: true },
      { role: "Forester", name: "Sanjay Behera", time: "Jun 06", action: "Escalated to forester", done: true },
      { role: "Range Officer", name: "Praveen Patel", time: "Jun 12", action: "Escalating further", done: false },
    ],
  },
  {
    id: "ESC-003", taskId: "T010", taskTitle: "Elephant corridor monitoring — June",
    trigger: "High Priority + No Activity", currentLevel: "Forester", targetLevel: "ACF",
    time: "1d ago", status: "resolved", priority: "critical",
    timeline: [
      { role: "Forester", name: "Sanjay Behera", time: "Jun 01", action: "Assigned", done: true },
      { role: "Range Officer", name: "Kavitha Rao", time: "Jun 05", action: "Escalated — no update", done: true },
      { role: "ACF", name: "Meena Nayak", time: "Jun 08", action: "Intervened — task resumed", done: true },
    ],
  },
];

const triggers = [
  { label: "Overdue", count: 12, color: "#DC2626", bg: "#FEF2F2", icon: Clock },
  { label: "High Priority", count: 7, color: "#F59E0B", bg: "#FFFBEB", icon: AlertTriangle },
  { label: "No Activity", count: 5, color: "#7C3AED", bg: "#FAF5FF", icon: TrendingUp },
  { label: "Rejected Submission", count: 3, color: "#2563EB", bg: "#EFF6FF", icon: ArrowUp },
  { label: "Missed Deadline", count: 8, color: "#6B7280", bg: "#F3F4F6", icon: Bell },
];

const priorityColors: Record<string, { bg: string; color: string }> = {
  critical: { bg: "#FEF2F2", color: "#DC2626" },
  high: { bg: "#FFFBEB", color: "#D97706" },
  medium: { bg: "#EFF6FF", color: "#2563EB" },
};

export function EscalationSystem() {
  const [selected, setSelected] = useState(escalations[0]);

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left: Trigger stats + escalation list */}
      <div className="border-r flex flex-col gap-0 overflow-hidden" style={{ width: 300, borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
        {/* Trigger summary */}
        <div className="p-4 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937", marginBottom: 10 }}>Escalation Triggers</div>
          <div className="flex flex-col gap-2">
            {triggers.map((t) => (
              <div key={t.label} className="flex items-center gap-3 rounded-lg px-3 py-2" style={{ background: t.bg }}>
                <t.icon size={13} style={{ color: t.color }} />
                <span style={{ fontSize: 11, color: t.color, flex: 1 }}>{t.label}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: t.color }}>{t.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Escalation list */}
        <div className="flex-1 overflow-y-auto p-3">
          <div style={{ fontSize: 11, fontWeight: 600, color: "#9CA3AF", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.04em" }}>Active Escalations</div>
          {escalations.map((e) => {
            const pc = priorityColors[e.priority] || priorityColors.medium;
            const isSelected = selected.id === e.id;
            return (
              <button
                key={e.id}
                onClick={() => setSelected(e)}
                className="w-full text-left rounded-xl border p-3 mb-2 transition-all"
                style={{
                  borderColor: isSelected ? "#DC2626" : "rgba(31,107,58,0.1)",
                  background: isSelected ? "#FEF2F2" : "#FAFAFA",
                  borderLeft: `3px solid ${pc.color}`,
                }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span style={{ fontSize: 10, fontWeight: 600, color: pc.color }}>{e.trigger}</span>
                  <span className="rounded-full px-1.5 py-0.5" style={{ fontSize: 9, background: e.status === "resolved" ? "#E8F5ED" : "#FEF2F2", color: e.status === "resolved" ? "#1F6B3A" : "#DC2626" }}>
                    {e.status === "resolved" ? "Resolved" : "Active"}
                  </span>
                </div>
                <div style={{ fontSize: 11, fontWeight: 600, color: "#1F2937", marginBottom: 3 }}>{e.taskTitle.substring(0, 42)}...</div>
                <div style={{ fontSize: 10, color: "#9CA3AF" }}>{e.id} · {e.time}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Escalation detail */}
      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#1F2937" }}>Escalation Detail</div>
            <div style={{ fontSize: 11, color: "#9CA3AF" }}>{selected.id} · {selected.taskId}</div>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="rounded-full px-3 py-1"
              style={{
                fontSize: 11,
                fontWeight: 600,
                background: selected.status === "resolved" ? "#E8F5ED" : "#FEF2F2",
                color: selected.status === "resolved" ? "#1F6B3A" : "#DC2626",
              }}
            >
              {selected.status === "resolved" ? "✅ Resolved" : "🔴 Active"}
            </span>
          </div>
        </div>

        {/* Task card */}
        <div className="rounded-xl border p-4" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 8 }}>{selected.taskTitle}</div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 rounded-lg px-3 py-1.5" style={{ background: "#FEF2F2" }}>
              <AlertTriangle size={12} style={{ color: "#DC2626" }} />
              <span style={{ fontSize: 11, color: "#DC2626", fontWeight: 600 }}>Trigger: {selected.trigger}</span>
            </div>
            <div style={{ fontSize: 11, color: "#9CA3AF" }}>
              <span style={{ color: "#4B5563" }}>Currently at: </span>
              <span style={{ fontWeight: 600, color: "#D97706" }}>{selected.currentLevel}</span>
            </div>
            <div style={{ fontSize: 11, color: "#9CA3AF" }}>
              <span style={{ color: "#4B5563" }}>Escalating to: </span>
              <span style={{ fontWeight: 600, color: "#DC2626" }}>{selected.targetLevel}</span>
            </div>
          </div>
        </div>

        {/* Escalation path visualization */}
        <div className="rounded-xl border p-5" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", marginBottom: 16 }}>Escalation Path</div>
          <div className="flex items-start gap-0">
            {hierarchy.map((h, i) => {
              const isActive = h.role === selected.currentLevel;
              const isTarget = h.role === selected.targetLevel;
              const isPast = hierarchy.findIndex((x) => x.role === selected.currentLevel) > i;
              return (
                <div key={h.role} className="flex items-center">
                  <div className="flex flex-col items-center gap-2">
                    <div
                      className="rounded-2xl p-3 flex flex-col items-center gap-1 transition-all"
                      style={{
                        background: isActive ? "#FEF2F2" : isTarget ? "#FFFBEB" : isPast ? h.bg : "#F9FAFB",
                        border: isActive ? "2px solid #DC2626" : isTarget ? "2px solid #D97706" : "1px solid rgba(31,107,58,0.1)",
                        minWidth: 90,
                      }}
                    >
                      <div className="rounded-full flex items-center justify-center" style={{ width: 32, height: 32, background: isActive ? "#DC2626" : isTarget ? "#D97706" : isPast ? h.color : "#E5E7EB" }}>
                        <User size={14} color={isPast || isActive || isTarget ? "#fff" : "#9CA3AF"} />
                      </div>
                      <div style={{ fontSize: 10, fontWeight: 700, color: isActive ? "#DC2626" : isTarget ? "#D97706" : isPast ? h.color : "#9CA3AF", textAlign: "center" }}>{h.role}</div>
                      <div style={{ fontSize: 9, color: "#9CA3AF", textAlign: "center" }}>{h.name.split(" ")[0]}</div>
                    </div>
                    {isActive && <div style={{ fontSize: 9, color: "#DC2626", fontWeight: 700 }}>CURRENT</div>}
                    {isTarget && <div style={{ fontSize: 9, color: "#D97706", fontWeight: 700 }}>ESCALATING TO</div>}
                  </div>
                  {i < hierarchy.length - 1 && (
                    <ChevronRight size={16} style={{ color: "#D1D5DB", margin: "0 4px", marginTop: -20 }} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Timeline */}
        <div className="rounded-xl border p-5" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", marginBottom: 16 }}>Escalation Timeline</div>
          <div className="flex flex-col gap-0">
            {selected.timeline.map((step, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                  <div
                    className="rounded-full flex items-center justify-center"
                    style={{ width: 24, height: 24, background: step.done ? "#1F6B3A" : "#F3F4F6", flexShrink: 0 }}
                  >
                    {step.done ? <Check size={11} color="#fff" /> : <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#D1D5DB" }} />}
                  </div>
                  {i < selected.timeline.length - 1 && <div style={{ width: 2, height: 28, background: step.done ? "#E8F5ED" : "#F3F4F6", marginTop: 2 }} />}
                </div>
                <div className="pb-4">
                  <div style={{ fontSize: 12, fontWeight: 600, color: step.done ? "#1F2937" : "#9CA3AF" }}>{step.role}: {step.action}</div>
                  <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 1 }}>{step.name} · {step.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        {selected.status === "active" && (
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white" style={{ background: "#DC2626", fontSize: 12 }}>
              <ArrowUp size={13} /> Escalate to {selected.targetLevel}
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border" style={{ fontSize: 12, borderColor: "#1F6B3A", color: "#1F6B3A", background: "#E8F5ED" }}>
              <Check size={13} /> Mark Resolved
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border" style={{ fontSize: 12, borderColor: "rgba(31,107,58,0.2)", color: "#6B7280" }}>
              <Bell size={13} /> Send Notification
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
