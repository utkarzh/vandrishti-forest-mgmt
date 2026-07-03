import { useState } from "react";
import { ChevronDown, User, ArrowDown, ArrowRight, RotateCcw, X, Send, AlertTriangle } from "lucide-react";
import { hierarchy, TASKS } from "./taskData";

const actions = [
  { id: "forward", label: "Forward Task", color: "#1F6B3A", bg: "#E8F5ED", icon: ArrowDown, desc: "Delegate to next level" },
  { id: "delegate", label: "Delegate Task", color: "#2563EB", bg: "#EFF6FF", icon: ArrowRight, desc: "Assign to another officer" },
  { id: "reassign", label: "Reassign Task", color: "#D97706", bg: "#FFFBEB", icon: RotateCcw, desc: "Change the assignee" },
  { id: "reject", label: "Reject Task", color: "#DC2626", bg: "#FEF2F2", icon: X, desc: "Send back with reason" },
  { id: "clarify", label: "Return for Clarification", color: "#7C3AED", bg: "#FAF5FF", icon: Send, desc: "Request more info" },
];

const pendingAssignments = [
  { id: "T002", title: "Quarterly nursery inspection — Salebhata", from: "Rajendra Panda (DFO)", to: "Meena Nayak (ACF)", time: "2h ago", priority: "high" },
  { id: "T011", title: "Boundary pillar verification — Western boundary", from: "Meena Nayak (ACF)", to: "Kavitha Rao (RO)", time: "4h ago", priority: "medium" },
  { id: "T006", title: "Road maintenance — Titilagarh-Patnagarh", from: "Bijay Sahu (Forester)", to: "Dipak Sahoo (Forester)", time: "1d ago", priority: "medium" },
];

export function AssignmentWorkflow() {
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [selectedTask, setSelectedTask] = useState(TASKS[0]);
  const [note, setNote] = useState("");

  return (
    <div className="flex h-full overflow-hidden gap-0">
      {/* Left: Hierarchy Visualizer */}
      <div className="border-r p-6 flex flex-col gap-5 overflow-y-auto" style={{ width: 280, borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#1F2937" }}>Assignment Hierarchy</div>
          <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2 }}>Odisha Forest Department chain of command</div>
        </div>
        <div className="flex flex-col items-center gap-0">
          {hierarchy.map((h, i) => (
            <div key={h.role} className="flex flex-col items-center">
              <div
                className="rounded-2xl border-2 p-4 w-full flex items-center gap-3 transition-all"
                style={{ borderColor: h.color, background: h.bg, boxShadow: `0 2px 8px ${h.color}18` }}
              >
                <div className="rounded-full flex items-center justify-center" style={{ width: 36, height: 36, background: h.color }}>
                  <User size={16} color="#fff" />
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: h.color }}>{h.role}</div>
                  <div style={{ fontSize: 11, color: "#6B7280" }}>{h.name}</div>
                </div>
              </div>
              {i < hierarchy.length - 1 && (
                <div className="flex flex-col items-center my-1">
                  <div style={{ width: 2, height: 12, background: `linear-gradient(${hierarchy[i].color}, ${hierarchy[i + 1].color})` }} />
                  <ArrowDown size={12} style={{ color: hierarchy[i + 1].color }} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="rounded-xl border p-3" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#FAFAFA" }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#4B5563", marginBottom: 8 }}>Delegation Stats — Today</div>
          {[
            { label: "Forwarded", value: 8, color: "#1F6B3A" },
            { label: "Delegated", value: 5, color: "#2563EB" },
            { label: "Reassigned", value: 3, color: "#D97706" },
            { label: "Rejected", value: 1, color: "#DC2626" },
          ].map((s) => (
            <div key={s.label} className="flex items-center justify-between mb-1.5">
              <span style={{ fontSize: 11, color: "#6B7280" }}>{s.label}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: s.color }}>{s.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Middle: Pending assignments + action panel */}
      <div className="flex-1 flex flex-col overflow-hidden p-6 gap-5">
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#1F2937" }}>Pending Assignments</div>
          <div style={{ fontSize: 11, color: "#9CA3AF" }}>Tasks awaiting delegation or action</div>
        </div>

        {/* Task selector */}
        <div className="flex flex-col gap-3 overflow-y-auto" style={{ maxHeight: 280 }}>
          {TASKS.filter((t) => t.status === "todo" || t.status === "assigned").map((task) => {
            const isSelected = selectedTask.id === task.id;
            return (
              <button
                key={task.id}
                onClick={() => setSelectedTask(task)}
                className="text-left rounded-xl border p-4 transition-all"
                style={{
                  borderColor: isSelected ? "#1F6B3A" : "rgba(31,107,58,0.1)",
                  background: isSelected ? "#E8F5ED" : "#fff",
                  boxShadow: isSelected ? "0 0 0 2px rgba(31,107,58,0.15)" : "none",
                }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{task.title}</span>
                  <span style={{ fontSize: 10, color: "#9CA3AF" }}>{task.id}</span>
                </div>
                <div className="flex items-center gap-3" style={{ fontSize: 11, color: "#6B7280" }}>
                  <span>📍 {task.location}</span>
                  <span>👤 {task.assigneeRole}</span>
                  <span>📅 {task.dueDate}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Action buttons */}
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", marginBottom: 10 }}>Select Action for "{selectedTask.title.substring(0, 40)}..."</div>
          <div className="grid grid-cols-5 gap-2">
            {actions.map((a) => (
              <button
                key={a.id}
                onClick={() => setSelectedAction(a.id === selectedAction ? null : a.id)}
                className="flex flex-col items-center gap-2 rounded-xl border p-3 transition-all hover:shadow-md"
                style={{
                  background: selectedAction === a.id ? a.bg : "#fff",
                  borderColor: selectedAction === a.id ? `${a.color}50` : "rgba(31,107,58,0.1)",
                  boxShadow: selectedAction === a.id ? `0 0 0 2px ${a.color}30` : "none",
                }}
              >
                <div className="rounded-lg flex items-center justify-center" style={{ width: 32, height: 32, background: a.bg }}>
                  <a.icon size={14} style={{ color: a.color }} />
                </div>
                <span style={{ fontSize: 10, fontWeight: 600, color: a.color, textAlign: "center" }}>{a.label}</span>
                <span style={{ fontSize: 9, color: "#9CA3AF", textAlign: "center" }}>{a.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Action form */}
        {selectedAction && (
          <div className="rounded-xl border p-4" style={{ borderColor: "rgba(31,107,58,0.12)", background: "#FAFAFA" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937", marginBottom: 10 }}>
              {actions.find((a) => a.id === selectedAction)?.label} — Confirmation
            </div>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label style={{ fontSize: 10, color: "#9CA3AF", display: "block", marginBottom: 4 }}>Assign To</label>
                <select className="w-full rounded-lg border px-3 py-2 outline-none" style={{ fontSize: 12, borderColor: "rgba(31,107,58,0.15)", background: "#fff" }}>
                  {hierarchy.map((h) => <option key={h.role}>{h.name} ({h.role})</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 10, color: "#9CA3AF", display: "block", marginBottom: 4 }}>Priority Override</label>
                <select className="w-full rounded-lg border px-3 py-2 outline-none" style={{ fontSize: 12, borderColor: "rgba(31,107,58,0.15)", background: "#fff" }}>
                  <option>Keep current</option>
                  <option>Escalate to Critical</option>
                  <option>Set to High</option>
                  <option>Set to Medium</option>
                </select>
              </div>
            </div>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Add note or reason (required for reject/clarify)..."
              className="w-full rounded-lg border px-3 py-2 outline-none resize-none"
              rows={3}
              style={{ fontSize: 12, borderColor: "rgba(31,107,58,0.15)", background: "#fff", color: "#374151" }}
            />
            <div className="flex items-center justify-end gap-2 mt-3">
              <button onClick={() => setSelectedAction(null)} className="px-4 py-2 rounded-lg border" style={{ fontSize: 12, borderColor: "rgba(31,107,58,0.15)", color: "#6B7280" }}>
                Cancel
              </button>
              <button className="px-4 py-2 rounded-lg text-white" style={{ fontSize: 12, background: "linear-gradient(135deg,#1F6B3A,#2E8B57)" }}>
                Confirm Action
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Right: Recent assignment trail */}
      <div className="border-l p-5 flex flex-col gap-4 overflow-y-auto" style={{ width: 260, borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Recent Activity</div>
        {pendingAssignments.map((a) => (
          <div key={a.id} className="rounded-xl border p-3" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#FAFAFA" }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#1F2937", marginBottom: 4 }}>{a.title.substring(0, 40)}...</div>
            <div className="flex flex-col gap-1">
              <div style={{ fontSize: 10, color: "#9CA3AF" }}>From: <span style={{ color: "#4B5563" }}>{a.from}</span></div>
              <div style={{ fontSize: 10, color: "#9CA3AF" }}>To: <span style={{ color: "#1F6B3A", fontWeight: 600 }}>{a.to}</span></div>
            </div>
            <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 4 }}>{a.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
