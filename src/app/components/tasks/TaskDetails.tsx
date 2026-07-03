import { useState } from "react";
import {
  ArrowLeft, MapPin, User, Calendar, Clock, ShieldCheck, CheckSquare, Square,
  Paperclip, MessageSquare, Image, FileText, Send, ChevronRight, AlertTriangle,
  Check, X, RotateCcw,
} from "lucide-react";
import { Task, priorityConfig, statusConfig, categoryIcons } from "./taskData";

const activityLog = [
  { time: "Jun 12, 09:42", user: "Rajendra Panda (DFO)", action: "Escalated priority to Critical", icon: AlertTriangle, color: "#DC2626" },
  { time: "Jun 12, 09:15", user: "Bijay Sahu (Forester)", action: "Submitted for verification", icon: ShieldCheck, color: "#7C3AED" },
  { time: "Jun 12, 08:50", user: "Suresh Kumar (FG)", action: "Uploaded 3 photos as evidence", icon: Image, color: "#2563EB" },
  { time: "Jun 12, 08:30", user: "Suresh Kumar (FG)", action: "Started task execution", icon: Clock, color: "#D97706" },
  { time: "Jun 11, 17:00", user: "Bijay Sahu (Forester)", action: "Assigned to Suresh Kumar", icon: User, color: "#1F6B3A" },
  { time: "Jun 11, 16:45", user: "Meena Nayak (ACF)", action: "Created task", icon: CheckSquare, color: "#6B7280" },
];

const evidenceItems = [
  { name: "site_photo_1.jpg", type: "image", size: "2.4 MB", time: "08:52" },
  { name: "site_photo_2.jpg", type: "image", size: "1.8 MB", time: "08:55" },
  { name: "gps_track.gpx", type: "file", size: "128 KB", time: "09:10" },
  { name: "inspection_form.pdf", type: "pdf", size: "540 KB", time: "09:14" },
];

const comments = [
  { user: "Meena Nayak", role: "ACF", time: "Jun 11, 16:50", text: "Please ensure GPS validation at each checkpoint. This is high priority.", avatar: "MN" },
  { user: "Suresh Kumar", role: "Forest Guard", time: "Jun 12, 08:31", text: "Started patrol. Weather is clear. Will cover all 5 checkpoints by noon.", avatar: "SK" },
  { user: "Bijay Sahu", role: "Forester", time: "Jun 12, 09:00", text: "Good progress. Make sure to capture damage at checkpoint 3 as per last week's report.", avatar: "BS" },
];

interface TaskDetailsProps {
  task: Task;
  onBack: () => void;
}

export function TaskDetails({ task, onBack }: TaskDetailsProps) {
  const [comment, setComment] = useState("");
  const [checklist, setChecklist] = useState(task.checklist.map((c) => ({ ...c })));
  const [activeTab, setActiveTab] = useState<"overview" | "checklist" | "evidence" | "comments" | "activity">("overview");

  const pc = priorityConfig[task.priority];
  const sc = statusConfig[task.status];
  const doneCount = checklist.filter((c) => c.done).length;
  const checklistPct = Math.round((doneCount / checklist.length) * 100);

  const toggleCheck = (i: number) => {
    setChecklist((prev) => prev.map((c, idx) => idx === i ? { ...c, done: !c.done } : c));
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center gap-3 px-6 py-4 border-b" style={{ borderColor: "rgba(31,107,58,0.08)", background: "#fff" }}>
          <button onClick={onBack} className="p-2 rounded-lg hover:bg-green-50 transition-colors">
            <ArrowLeft size={16} style={{ color: "#6B7280" }} />
          </button>
          <div className="flex items-center gap-2">
            <span style={{ fontSize: 16 }}>{categoryIcons[task.category]}</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#1F2937" }}>{task.title}</div>
              <div style={{ fontSize: 11, color: "#9CA3AF" }}>{task.id} · {task.category} · {task.range} Range</div>
            </div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <span className="rounded-full px-2.5 py-1 flex items-center gap-1.5" style={{ fontSize: 11, background: pc.bg, color: pc.color }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: pc.dot }} />
              {pc.label}
            </span>
            <span className="rounded-full px-2.5 py-1" style={{ fontSize: 11, background: sc.bg, color: sc.color }}>{sc.label}</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-0 border-b px-6" style={{ borderColor: "rgba(31,107,58,0.08)", background: "#fff" }}>
          {([
            { id: "overview", label: "Overview" },
            { id: "checklist", label: `Checklist (${doneCount}/${checklist.length})` },
            { id: "evidence", label: `Evidence (${evidenceItems.length})` },
            { id: "comments", label: `Comments (${comments.length})` },
            { id: "activity", label: "Activity Log" },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="px-4 py-3 border-b-2 transition-all"
              style={{
                fontSize: 12,
                fontWeight: activeTab === tab.id ? 600 : 400,
                color: activeTab === tab.id ? "#1F6B3A" : "#6B7280",
                borderColor: activeTab === tab.id ? "#1F6B3A" : "transparent",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === "overview" && (
            <div className="flex flex-col gap-5">
              {/* Description */}
              <div className="rounded-xl border p-4" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", marginBottom: 6 }}>Task Description</div>
                <div style={{ fontSize: 13, color: "#374151", lineHeight: 1.6 }}>{task.description}</div>
              </div>

              {/* Key info grid */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: User, label: "Assignee", value: `${task.assignee} (${task.assigneeRole})` },
                  { icon: User, label: "Supervisor", value: task.supervisor },
                  { icon: ShieldCheck, label: "Verification Officer", value: task.verificationOfficer },
                  { icon: Calendar, label: "Due Date", value: task.dueDate },
                  { icon: MapPin, label: "Location", value: task.location },
                  { icon: MapPin, label: "Range", value: `${task.range} Forest Range` },
                ].map((info) => (
                  <div key={info.label} className="flex items-start gap-3 rounded-xl border p-3" style={{ borderColor: "rgba(31,107,58,0.08)", background: "#FAFAFA" }}>
                    <div className="rounded-lg flex items-center justify-center" style={{ width: 28, height: 28, background: "#E8F5ED", flexShrink: 0 }}>
                      <info.icon size={13} style={{ color: "#1F6B3A" }} />
                    </div>
                    <div>
                      <div style={{ fontSize: 10, color: "#9CA3AF" }}>{info.label}</div>
                      <div style={{ fontSize: 12, color: "#1F2937", fontWeight: 500 }}>{info.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Progress */}
              <div className="rounded-xl border p-4" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
                <div className="flex items-center justify-between mb-3">
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#4B5563" }}>Overall Progress</span>
                  <span style={{ fontSize: 20, fontWeight: 700, color: "#1F6B3A" }}>{task.progress}%</span>
                </div>
                <div style={{ height: 8, background: "#F0F4F1", borderRadius: 8, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${task.progress}%`, background: "linear-gradient(90deg, #1F6B3A, #2E8B57)", borderRadius: 8, transition: "width 0.5s" }} />
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span style={{ fontSize: 10, color: "#9CA3AF" }}>Checklist: {checklistPct}%</span>
                  <span style={{ fontSize: 10, color: "#9CA3AF" }}>Evidence: {task.attachments} files</span>
                </div>
              </div>

              {/* Geo info */}
              <div className="rounded-xl border p-4" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", marginBottom: 8 }}>📍 Location & Geo-Validation</div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Latitude", value: `${task.lat.toFixed(4)}°N` },
                    { label: "Longitude", value: `${task.lng.toFixed(4)}°E` },
                    { label: "Geo-Status", value: task.progress > 0 ? "✅ Valid" : "⏳ Pending" },
                  ].map((g) => (
                    <div key={g.label} className="rounded-lg p-2" style={{ background: "#F9FAFB" }}>
                      <div style={{ fontSize: 10, color: "#9CA3AF" }}>{g.label}</div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{g.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "checklist" && (
            <div className="flex flex-col gap-4">
              <div className="rounded-xl border p-4" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
                <div className="flex items-center justify-between mb-4">
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#4B5563" }}>Task Checklist</div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#1F6B3A" }}>{doneCount} / {checklist.length} complete</span>
                </div>
                <div style={{ height: 6, background: "#F0F4F1", borderRadius: 6, overflow: "hidden", marginBottom: 16 }}>
                  <div style={{ height: "100%", width: `${checklistPct}%`, background: "#1F6B3A", borderRadius: 6, transition: "width 0.3s" }} />
                </div>
                <div className="flex flex-col gap-2">
                  {checklist.map((item, i) => (
                    <button
                      key={i}
                      onClick={() => toggleCheck(i)}
                      className="flex items-center gap-3 rounded-xl border p-3 text-left hover:bg-green-50 transition-colors"
                      style={{ borderColor: item.done ? "rgba(31,107,58,0.2)" : "rgba(31,107,58,0.08)", background: item.done ? "#F0FDF4" : "#fff" }}
                    >
                      <div className="rounded flex items-center justify-center shrink-0" style={{ width: 20, height: 20, background: item.done ? "#1F6B3A" : "#F3F4F6", borderRadius: 4 }}>
                        {item.done ? <Check size={11} color="#fff" /> : <div />}
                      </div>
                      <span style={{ fontSize: 13, color: item.done ? "#6B7280" : "#1F2937", textDecoration: item.done ? "line-through" : "none" }}>
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "evidence" && (
            <div className="flex flex-col gap-4">
              <div className="rounded-xl border p-4" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", marginBottom: 12 }}>Evidence Gallery</div>
                <div className="grid grid-cols-2 gap-3">
                  {evidenceItems.map((e, i) => (
                    <div key={i} className="rounded-xl border overflow-hidden" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
                      <div className="flex items-center justify-center" style={{ height: 100, background: e.type === "image" ? "linear-gradient(135deg, #E8F5ED, #C8E6C9)" : "#F3F4F6" }}>
                        {e.type === "image" ? <Image size={32} style={{ color: "#1F6B3A", opacity: 0.5 }} /> : e.type === "pdf" ? <FileText size={32} style={{ color: "#DC2626", opacity: 0.5 }} /> : <Paperclip size={32} style={{ color: "#6B7280", opacity: 0.5 }} />}
                      </div>
                      <div className="p-2 border-t" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
                        <div style={{ fontSize: 11, fontWeight: 500, color: "#1F2937" }}>{e.name}</div>
                        <div style={{ fontSize: 10, color: "#9CA3AF" }}>{e.size} · {e.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border-2 border-dashed flex flex-col items-center justify-center py-8 gap-2 cursor-pointer hover:bg-green-50 transition-colors" style={{ borderColor: "rgba(31,107,58,0.2)" }}>
                <Paperclip size={20} style={{ color: "#9CA3AF" }} />
                <div style={{ fontSize: 12, color: "#6B7280" }}>Add photos, videos, documents, or voice notes</div>
              </div>
            </div>
          )}

          {activeTab === "comments" && (
            <div className="flex flex-col gap-4">
              {comments.map((c, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="rounded-full flex items-center justify-center shrink-0" style={{ width: 32, height: 32, background: "#E8F5ED", fontSize: 11, fontWeight: 600, color: "#1F6B3A" }}>{c.avatar}</div>
                  <div className="flex-1 rounded-xl border p-3" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
                    <div className="flex items-center justify-between mb-1">
                      <span style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{c.user}</span>
                      <div className="flex items-center gap-2">
                        <span style={{ fontSize: 10, color: "#9CA3AF" }}>{c.role}</span>
                        <span style={{ fontSize: 10, color: "#9CA3AF" }}>{c.time}</span>
                      </div>
                    </div>
                    <div style={{ fontSize: 12, color: "#4B5563", lineHeight: 1.5 }}>{c.text}</div>
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-3 rounded-xl border p-3" style={{ borderColor: "rgba(31,107,58,0.12)", background: "#fff" }}>
                <input
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Write a comment..."
                  className="flex-1 outline-none bg-transparent"
                  style={{ fontSize: 13, color: "#374151" }}
                />
                <button className="rounded-lg p-2 text-white transition-all" style={{ background: "#1F6B3A" }}>
                  <Send size={13} />
                </button>
              </div>
            </div>
          )}

          {activeTab === "activity" && (
            <div className="flex flex-col gap-0">
              {activityLog.map((a, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex flex-col items-center">
                    <div className="rounded-full flex items-center justify-center" style={{ width: 28, height: 28, background: `${a.color}18`, flexShrink: 0 }}>
                      <a.icon size={12} style={{ color: a.color }} />
                    </div>
                    {i < activityLog.length - 1 && <div style={{ width: 1, height: 32, background: "rgba(31,107,58,0.12)", marginTop: 4 }} />}
                  </div>
                  <div className="pb-6">
                    <div style={{ fontSize: 12, color: "#1F2937", fontWeight: 500 }}>{a.action}</div>
                    <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 2 }}>{a.user} · {a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right action panel */}
      <div className="border-l flex flex-col gap-4 p-4 overflow-y-auto" style={{ width: 240, borderColor: "rgba(31,107,58,0.1)", background: "#FAFAFA" }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#4B5563" }}>Actions</div>
        {[
          { label: "Approve & Verify", color: "#1F6B3A", bg: "#E8F5ED", icon: Check },
          { label: "Request Rework", color: "#D97706", bg: "#FFFBEB", icon: RotateCcw },
          { label: "Reject Task", color: "#DC2626", bg: "#FEF2F2", icon: X },
        ].map((a) => (
          <button
            key={a.label}
            className="w-full flex items-center gap-2 rounded-xl border px-3 py-2.5 transition-all hover:shadow-sm"
            style={{ background: a.bg, borderColor: `${a.color}30`, color: a.color, fontSize: 12, fontWeight: 500 }}
          >
            <a.icon size={13} />
            {a.label}
          </button>
        ))}

        <div className="border-t pt-4" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", marginBottom: 8 }}>Assignment Chain</div>
          {[
            { role: "DFO", name: "R. Panda", color: "#1F6B3A" },
            { role: "ACF", name: "M. Nayak", color: "#2563EB" },
            { role: "Range Officer", name: "P. Patel", color: "#7C3AED" },
            { role: "Forester", name: "B. Sahu", color: "#D97706" },
            { role: "Forest Guard", name: "S. Kumar", color: "#6B7280", active: true },
          ].map((h, i) => (
            <div key={h.role} className="flex items-center gap-2 mb-2">
              <div className="rounded-full flex items-center justify-center" style={{ width: 24, height: 24, background: `${h.color}18`, border: h.active ? `2px solid ${h.color}` : "none", flexShrink: 0 }}>
                <User size={10} style={{ color: h.color }} />
              </div>
              <div>
                <div style={{ fontSize: 10, color: h.color, fontWeight: h.active ? 700 : 400 }}>{h.role}</div>
                <div style={{ fontSize: 9, color: "#9CA3AF" }}>{h.name}</div>
              </div>
              {h.active && <div className="ml-auto rounded-full" style={{ width: 6, height: 6, background: h.color }} />}
            </div>
          ))}
        </div>

        <div className="border-t pt-4" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", marginBottom: 8 }}>Related</div>
          <div className="flex flex-col gap-2">
            <button className="flex items-center gap-2 text-left rounded-lg p-2 hover:bg-white transition-colors" style={{ fontSize: 11, color: "#6B7280" }}>
              <ChevronRight size={12} /> View in GIS Map
            </button>
            <button className="flex items-center gap-2 text-left rounded-lg p-2 hover:bg-white transition-colors" style={{ fontSize: 11, color: "#6B7280" }}>
              <ChevronRight size={12} /> Related Asset
            </button>
            <button className="flex items-center gap-2 text-left rounded-lg p-2 hover:bg-white transition-colors" style={{ fontSize: 11, color: "#6B7280" }}>
              <ChevronRight size={12} /> Linked Nursery
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
