import { useState } from "react";
import { Check, X, RotateCcw, AlertTriangle, Image, MapPin, User, Clock, MessageSquare, ChevronRight } from "lucide-react";
import { TASKS, priorityConfig, statusConfig, categoryIcons } from "./taskData";

const pendingVerification = TASKS.filter((t) => t.status === "submitted");

const evidenceMock = [
  { name: "site_photo_1.jpg", type: "image", color: "#1F6B3A" },
  { name: "site_photo_2.jpg", type: "image", color: "#2563EB" },
  { name: "gps_track.gpx", type: "gps", color: "#7C3AED" },
  { name: "inspection_form.pdf", type: "pdf", color: "#DC2626" },
];

export function VerificationWorkflow() {
  const [selected, setSelected] = useState(pendingVerification[0]);
  const [decision, setDecision] = useState<string | null>(null);
  const [rejNote, setRejNote] = useState("");

  const task = selected;
  const pc = task ? priorityConfig[task.priority] : null;

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left: Queue */}
      <div className="border-r flex flex-col overflow-hidden" style={{ width: 280, borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
        <div className="px-4 py-4 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#1F2937" }}>Verification Queue</div>
          <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 1 }}>{pendingVerification.length} tasks awaiting review</div>
        </div>
        <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
          {pendingVerification.map((t) => {
            const isSelected = selected?.id === t.id;
            const pc = priorityConfig[t.priority];
            return (
              <button
                key={t.id}
                onClick={() => { setSelected(t); setDecision(null); }}
                className="text-left rounded-xl border p-3 transition-all"
                style={{
                  borderColor: isSelected ? "#1F6B3A" : "rgba(31,107,58,0.1)",
                  background: isSelected ? "#E8F5ED" : "#FAFAFA",
                  borderLeft: `3px solid ${pc.dot}`,
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937", marginBottom: 3 }}>{t.title.substring(0, 42)}...</div>
                <div className="flex items-center gap-2">
                  <span style={{ fontSize: 10, color: "#9CA3AF" }}>{t.assignee}</span>
                  <span className="ml-auto rounded-full px-1.5 py-0.5" style={{ fontSize: 9, background: pc.bg, color: pc.color }}>{pc.label}</span>
                </div>
                <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 2 }}>Due: {t.dueDate}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main: Side-by-side comparison */}
      {task && (
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="flex items-center gap-3 px-5 py-3.5 border-b" style={{ borderColor: "rgba(31,107,58,0.08)", background: "#fff" }}>
            <span style={{ fontSize: 15 }}>{categoryIcons[task.category]}</span>
            <div className="flex-1">
              <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>{task.title}</div>
              <div style={{ fontSize: 11, color: "#9CA3AF" }}>{task.id} · Submitted for verification</div>
            </div>
            {pc && <span className="rounded-full px-2.5 py-1" style={{ fontSize: 11, background: pc.bg, color: pc.color }}>{pc.label}</span>}
          </div>

          {/* Content: 2 columns */}
          <div className="flex-1 overflow-y-auto p-5 grid grid-cols-2 gap-5">
            {/* Left col: Task info */}
            <div className="flex flex-col gap-4">
              <div style={{ fontSize: 12, fontWeight: 700, color: "#4B5563", textTransform: "uppercase", letterSpacing: "0.04em" }}>Task</div>
              <div className="rounded-xl border p-4" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", marginBottom: 6 }}>Description</div>
                <div style={{ fontSize: 12, color: "#374151", lineHeight: 1.6 }}>{task.description}</div>
              </div>
              <div className="rounded-xl border p-4" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", marginBottom: 10 }}>Assignment Details</div>
                {[
                  { icon: User, label: "Assigned To", value: `${task.assignee} (${task.assigneeRole})` },
                  { icon: MapPin, label: "Location", value: task.location },
                  { icon: Clock, label: "Due Date", value: task.dueDate },
                ].map((d) => (
                  <div key={d.label} className="flex items-center gap-3 mb-3">
                    <d.icon size={13} style={{ color: "#9CA3AF" }} />
                    <div>
                      <div style={{ fontSize: 10, color: "#9CA3AF" }}>{d.label}</div>
                      <div style={{ fontSize: 12, color: "#1F2937" }}>{d.value}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border p-4" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", marginBottom: 8 }}>Checklist</div>
                {task.checklist.map((c, i) => (
                  <div key={i} className="flex items-center gap-2 mb-2">
                    <div className="rounded" style={{ width: 16, height: 16, background: c.done ? "#1F6B3A" : "#F3F4F6", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {c.done && <Check size={9} color="#fff" />}
                    </div>
                    <span style={{ fontSize: 11, color: c.done ? "#6B7280" : "#1F2937", textDecoration: c.done ? "line-through" : "none" }}>{c.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right col: Evidence + location */}
            <div className="flex flex-col gap-4">
              <div style={{ fontSize: 12, fontWeight: 700, color: "#4B5563", textTransform: "uppercase", letterSpacing: "0.04em" }}>Evidence</div>
              <div className="rounded-xl border p-4" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", marginBottom: 8 }}>Submitted Files</div>
                <div className="grid grid-cols-2 gap-2">
                  {evidenceMock.map((e, i) => (
                    <div key={i} className="rounded-lg overflow-hidden border" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
                      <div className="flex items-center justify-center" style={{ height: 70, background: `${e.color}15` }}>
                        <Image size={22} style={{ color: e.color, opacity: 0.5 }} />
                      </div>
                      <div className="p-1.5 border-t" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
                        <div style={{ fontSize: 9, color: "#6B7280" }}>{e.name}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border p-4" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", marginBottom: 8 }}>Geo-Validation</div>
                <div className="rounded-lg p-3 flex flex-col gap-2" style={{ background: "#E8F5ED" }}>
                  <div className="flex items-center justify-between">
                    <span style={{ fontSize: 11, color: "#6B7280" }}>GPS Verified</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: "#1F6B3A" }}>✅ Valid</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span style={{ fontSize: 11, color: "#6B7280" }}>Distance from target</span>
                    <span style={{ fontSize: 11, fontWeight: 600, color: "#4B5563" }}>82m</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span style={{ fontSize: 11, color: "#6B7280" }}>Allowed radius</span>
                    <span style={{ fontSize: 11, color: "#4B5563" }}>500m</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span style={{ fontSize: 11, color: "#6B7280" }}>Timestamp</span>
                    <span style={{ fontSize: 11, color: "#4B5563" }}>Jun 12, 09:14 AM</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border p-4" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", marginBottom: 6 }}>Field Notes</div>
                <div style={{ fontSize: 12, color: "#374151", lineHeight: 1.6 }}>
                  "All checklist items completed. Damage observed at checkpoint 3 — reported in form. GPS track uploaded. Requesting approval."
                </div>
                <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 4 }}>— {task.assignee}, {task.dueDate}</div>
              </div>
            </div>
          </div>

          {/* Action bar */}
          <div className="border-t px-5 py-4 flex items-center gap-3" style={{ borderColor: "rgba(31,107,58,0.08)", background: "#fff" }}>
            {decision === null ? (
              <>
                <button
                  onClick={() => setDecision("approve")}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white"
                  style={{ background: "linear-gradient(135deg,#1F6B3A,#2E8B57)", fontSize: 13 }}
                >
                  <Check size={14} /> Approve & Verify
                </button>
                <button
                  onClick={() => setDecision("rework")}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl border"
                  style={{ fontSize: 13, borderColor: "#D97706", color: "#D97706", background: "#FFFBEB" }}
                >
                  <RotateCcw size={14} /> Request Rework
                </button>
                <button
                  onClick={() => setDecision("reject")}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl border"
                  style={{ fontSize: 13, borderColor: "#DC2626", color: "#DC2626", background: "#FEF2F2" }}
                >
                  <X size={14} /> Reject
                </button>
                <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border ml-2" style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", color: "#6B7280" }}>
                  <AlertTriangle size={14} /> Escalate
                </button>
                <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border" style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", color: "#6B7280" }}>
                  <MessageSquare size={14} /> Comment
                </button>
              </>
            ) : (
              <div className="flex-1 flex items-center gap-3">
                <div className="flex-1 rounded-xl border px-3 py-2" style={{ borderColor: "rgba(31,107,58,0.15)", background: "#FAFAFA" }}>
                  <textarea
                    value={rejNote}
                    onChange={(e) => setRejNote(e.target.value)}
                    placeholder={decision === "approve" ? "Optional: Add verification note..." : "Required: Explain reason..."}
                    rows={2}
                    className="w-full outline-none resize-none bg-transparent"
                    style={{ fontSize: 12, color: "#374151" }}
                  />
                </div>
                <button className="px-4 py-2 rounded-xl text-white" style={{ background: decision === "approve" ? "#1F6B3A" : decision === "rework" ? "#D97706" : "#DC2626", fontSize: 12 }}>
                  Confirm {decision === "approve" ? "Approval" : decision === "rework" ? "Rework Request" : "Rejection"}
                </button>
                <button onClick={() => setDecision(null)} className="px-3 py-2 rounded-xl border" style={{ fontSize: 12, color: "#6B7280", borderColor: "rgba(31,107,58,0.15)" }}>
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
