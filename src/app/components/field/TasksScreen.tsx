import { useState } from "react";
import {
  Clock, MapPin, ChevronRight, Search, Filter,
  AlertTriangle, CheckCircle, Circle, ArrowRight,
  Camera, MessageSquare, Navigation, User, Shield,
  Package, TreePine, FileText, CheckSquare
} from "lucide-react";

const tasks = [
  { id: 1, title: "Inspect Watch Tower WT-012", priority: "high", due: "Today 10:00 AM", range: "Padampur", type: "Inspection", status: "pending", distance: "1.2 km", supervisor: "RO Pradeep Kumar", description: "Quarterly structural inspection of Watch Tower WT-012. Check foundation, handrails, ladder safety, and lighting." },
  { id: 2, title: "Patrol — Beat 3 North Route", priority: "high", due: "Today 06:00 AM", range: "Padampur", type: "Patrol", status: "in_progress", distance: "Active", supervisor: "RO Pradeep Kumar", description: "Complete morning patrol of Beat 3 North route. Record all observations, photograph suspicious activity." },
  { id: 3, title: "Road documentation — RD-041", priority: "medium", due: "Today 02:00 PM", range: "Barpali", type: "Documentation", status: "pending", distance: "3.4 km", supervisor: "RO Suresh Nayak", description: "Photograph and document condition of forest road RD-041 for maintenance planning." },
  { id: 4, title: "Nursery health check — Barpali", priority: "low", due: "Today 04:00 PM", range: "Barpali", type: "Nursery", status: "pending", distance: "5.1 km", supervisor: "Forester Ravi Singh", description: "Inspect seedling health across all 12 beds. Record any pest damage or disease signs." },
  { id: 5, title: "Boundary pillar survey — BP-241", priority: "medium", due: "Tomorrow", range: "Barpali", type: "Survey", status: "pending", distance: "2.8 km", supervisor: "RO Suresh Nayak", description: "Verify GPS coordinates and physical condition of boundary pillar BP-241." },
  { id: 6, title: "QR scan — SMC Check Dam", priority: "low", due: "Tomorrow", range: "Padampur", type: "QR Scan", status: "pending", distance: "0.8 km", supervisor: "RO Pradeep Kumar", description: "Scan asset QR and record current condition of SMC check dam SM-031." },
  { id: 7, title: "Submitted: Patrol Beat 2 (Jun 11)", priority: "medium", due: "Jun 11", range: "Padampur", type: "Patrol", status: "submitted", distance: "—", supervisor: "RO Pradeep Kumar", description: "Completed and submitted." },
];

const statusConfig = {
  pending: { label: "To Do", bg: "#F3F4F6", text: "#6B7280", icon: Circle },
  in_progress: { label: "In Progress", bg: "#FFFBEB", text: "#D97706", icon: ArrowRight },
  submitted: { label: "Submitted", bg: "#EFF6FF", text: "#2563EB", icon: CheckSquare },
  verified: { label: "Verified", bg: "#E8F5ED", text: "#1F6B3A", icon: CheckCircle },
  completed: { label: "Completed", bg: "#E8F5ED", text: "#1F6B3A", icon: CheckCircle },
};

const typeIcons: Record<string, typeof Clock> = {
  Patrol: Shield,
  Inspection: Package,
  Nursery: TreePine,
  Documentation: Camera,
  Survey: MapPin,
  "QR Scan": FileText,
};

interface TasksScreenProps {
  onNavigate: (screen: string) => void;
}

export function TasksScreen({ onNavigate }: TasksScreenProps) {
  const [activeFilter, setActiveFilter] = useState<"all" | "pending" | "in_progress" | "submitted">("all");
  const [search, setSearch] = useState("");
  const [selectedTask, setSelectedTask] = useState<typeof tasks[0] | null>(null);

  const filtered = tasks.filter((t) => {
    const matchFilter = activeFilter === "all" || t.status === activeFilter;
    const matchSearch = !search || t.title.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  if (selectedTask) {
    return <TaskDetailScreen task={selectedTask} onBack={() => setSelectedTask(null)} onNavigate={onNavigate} />;
  }

  return (
    <div className="flex flex-col h-full" style={{ background: "#F7F9F7" }}>
      {/* Search */}
      <div className="px-3 pt-3 pb-2">
        <div className="flex items-center gap-2 rounded-2xl border px-3 py-2.5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.15)" }}>
          <Search size={15} style={{ color: "#9CA3AF" }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks..."
            className="flex-1 outline-none bg-transparent"
            style={{ fontSize: 13, color: "#1F2937" }}
          />
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1.5 px-3 pb-2">
        {(["all", "pending", "in_progress", "submitted"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className="rounded-xl px-3 py-1.5 transition-all"
            style={{
              fontSize: 11,
              fontWeight: activeFilter === f ? 700 : 400,
              background: activeFilter === f ? "#1F6B3A" : "#fff",
              color: activeFilter === f ? "#fff" : "#6B7280",
              border: "1px solid",
              borderColor: activeFilter === f ? "#1F6B3A" : "rgba(31,107,58,0.12)",
            }}
          >
            {f === "all" ? "All" : f === "in_progress" ? "Active" : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
        <span className="ml-auto rounded-full px-2 py-1" style={{ fontSize: 11, background: "#E8F5ED", color: "#1F6B3A", fontWeight: 600, alignSelf: "center" }}>
          {filtered.length}
        </span>
      </div>

      {/* Task list */}
      <div className="flex-1 overflow-y-auto px-3 flex flex-col gap-2 pb-3">
        {filtered.map((task) => {
          const sc = statusConfig[task.status as keyof typeof statusConfig] || statusConfig.pending;
          const Icon = typeIcons[task.type] || CheckSquare;
          return (
            <button
              key={task.id}
              onClick={() => setSelectedTask(task)}
              className="rounded-2xl border text-left overflow-hidden active:scale-98 transition-transform"
              style={{ background: "#fff", borderColor: task.priority === "high" && task.status === "pending" ? "rgba(239,68,68,0.2)" : "rgba(31,107,58,0.1)" }}
            >
              {task.priority === "high" && task.status !== "submitted" && (
                <div className="h-1" style={{ background: "linear-gradient(90deg, #EF4444, #F59E0B)" }} />
              )}
              <div className="p-3">
                <div className="flex items-start gap-2.5">
                  <div className="rounded-xl flex items-center justify-center shrink-0" style={{ width: 36, height: 36, background: task.status === "in_progress" ? "#FFFBEB" : "#F0F8F3" }}>
                    <Icon size={17} style={{ color: task.status === "in_progress" ? "#D97706" : "#1F6B3A" }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }} className="truncate">{task.title}</div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <MapPin size={10} style={{ color: "#9CA3AF" }} />
                      <span style={{ fontSize: 11, color: "#9CA3AF" }}>{task.range}</span>
                      <span style={{ fontSize: 11, color: "#9CA3AF" }}>·</span>
                      <span style={{ fontSize: 11, color: "#9CA3AF" }}>{task.distance}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <span className="rounded-full px-2 py-0.5" style={{ fontSize: 9, fontWeight: 600, background: sc.bg, color: sc.text }}>
                      {sc.label}
                    </span>
                    {task.priority === "high" && task.status !== "submitted" && (
                      <AlertTriangle size={11} style={{ color: "#EF4444" }} />
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 mt-2">
                  <Clock size={10} style={{ color: "#9CA3AF" }} />
                  <span style={{ fontSize: 10, color: task.due.includes("Today") ? "#D97706" : "#9CA3AF", fontWeight: task.due.includes("Today") ? 600 : 400 }}>
                    {task.due}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TaskDetailScreen({ task, onBack, onNavigate }: { task: typeof tasks[0]; onBack: () => void; onNavigate: (screen: string) => void }) {
  const sc = statusConfig[task.status as keyof typeof statusConfig] || statusConfig.pending;
  const Icon = typeIcons[task.type] || CheckSquare;

  const steps = [
    { label: "Open Task", done: true },
    { label: "Navigate to Location", done: task.status !== "pending" },
    { label: "GPS Validation", done: task.status === "in_progress" || task.status === "submitted" },
    { label: "Capture Evidence", done: task.status === "submitted" },
    { label: "Submit", done: task.status === "submitted" },
    { label: "Verified", done: false },
  ];

  return (
    <div className="flex flex-col h-full" style={{ background: "#F7F9F7" }}>
      {/* Header */}
      <div className="px-4 pt-3 pb-4" style={{ background: "#fff", borderBottom: "1px solid rgba(31,107,58,0.1)" }}>
        <button onClick={onBack} style={{ fontSize: 12, color: "#1F6B3A", fontWeight: 600, marginBottom: 10 }}>← Back to Tasks</button>
        <div className="flex items-start gap-3">
          <div className="rounded-2xl flex items-center justify-center shrink-0" style={{ width: 44, height: 44, background: "#E8F5ED" }}>
            <Icon size={22} style={{ color: "#1F6B3A" }} />
          </div>
          <div className="flex-1">
            <div style={{ fontSize: 15, fontWeight: 700, color: "#1F2937", lineHeight: 1.3 }}>{task.title}</div>
            <div className="flex items-center gap-2 mt-1">
              <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, fontWeight: 700, background: sc.bg, color: sc.text }}>{sc.label}</span>
              {task.priority === "high" && (
                <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, fontWeight: 700, background: "#FEF2F2", color: "#DC2626" }}>High Priority</span>
              )}
            </div>
          </div>
        </div>

        {/* Progress steps */}
        <div className="flex items-center gap-0 mt-4 overflow-x-auto pb-1">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center" style={{ minWidth: 0, flex: 1 }}>
              <div className="flex flex-col items-center" style={{ flex: "0 0 auto" }}>
                <div
                  className="rounded-full flex items-center justify-center"
                  style={{ width: 22, height: 22, background: step.done ? "#1F6B3A" : "#E5E7EB" }}
                >
                  {step.done ? <CheckCircle size={12} style={{ color: "#fff" }} /> : <Circle size={12} style={{ color: "#9CA3AF" }} />}
                </div>
                <div style={{ fontSize: 8, color: step.done ? "#1F6B3A" : "#9CA3AF", marginTop: 3, textAlign: "center", whiteSpace: "nowrap" }}>{step.label}</div>
              </div>
              {i < steps.length - 1 && (
                <div className="flex-1 h-0.5 -mt-3" style={{ background: steps[i + 1].done ? "#1F6B3A" : "#E5E7EB", minWidth: 8 }} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3">
        {/* Description */}
        <div className="rounded-2xl p-3 border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 6 }}>Description</div>
          <div style={{ fontSize: 13, color: "#4B5563", lineHeight: 1.6 }}>{task.description}</div>
        </div>

        {/* Details grid */}
        <div className="rounded-2xl p-3 border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <div className="grid grid-cols-2 gap-y-3">
            {[
              { label: "Range", value: task.range, icon: MapPin },
              { label: "Due", value: task.due, icon: Clock },
              { label: "Distance", value: task.distance, icon: Navigation },
              { label: "Supervisor", value: task.supervisor.split(" ").slice(0, 2).join(" "), icon: User },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="flex items-center gap-2">
                <Icon size={13} style={{ color: "#1F6B3A" }} />
                <div>
                  <div style={{ fontSize: 9, color: "#9CA3AF" }}>{label}</div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#1F2937" }}>{value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Map mini */}
        <div className="rounded-2xl overflow-hidden border" style={{ height: 100, borderColor: "rgba(31,107,58,0.1)" }}>
          <svg width="100%" height="100%" viewBox="0 0 100 60" preserveAspectRatio="xMidYMid slice">
            <rect width="100" height="60" fill="#3D6B38" />
            <ellipse cx="50" cy="30" rx="35" ry="22" fill="#1A3D1A" opacity="0.75" />
            <circle cx="50" cy="30" r="4" fill="#8B5CF6" stroke="#fff" strokeWidth="1" />
            <circle cx="35" cy="42" r="3" fill="#3B82F6" stroke="#fff" strokeWidth="0.8" />
            <line x1="35" y1="42" x2="50" y2="30" stroke="#fff" strokeWidth="0.5" strokeDasharray="1.5,0.8" opacity="0.6" />
            <text x="50" y="22" fill="rgba(255,255,255,0.8)" fontSize="3.5" textAnchor="middle">{task.title.split(" ").slice(0, 3).join(" ")}</text>
            <text x="35" y="53" fill="rgba(255,255,255,0.6)" fontSize="2.5" textAnchor="middle">You</text>
          </svg>
        </div>

        {/* Evidence section */}
        <div className="rounded-2xl p-3 border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 8 }}>Evidence</div>
          <div className="grid grid-cols-3 gap-2 mb-2">
            {[1, 2].map((n) => (
              <div key={n} className="rounded-xl aspect-square flex items-center justify-center border" style={{ background: "#F7F9F7", borderColor: "rgba(31,107,58,0.1)" }}>
                <Camera size={18} style={{ color: "#D1D5DB" }} />
              </div>
            ))}
            <button onClick={() => onNavigate("capture")} className="rounded-xl aspect-square flex flex-col items-center justify-center gap-1 border" style={{ borderColor: "rgba(31,107,58,0.2)", background: "#F0F8F3", borderStyle: "dashed" }}>
              <Camera size={16} style={{ color: "#1F6B3A" }} />
              <span style={{ fontSize: 9, color: "#1F6B3A", fontWeight: 600 }}>Add</span>
            </button>
          </div>
        </div>

        {/* Comments */}
        <div className="rounded-2xl p-3 border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 8 }}>Add Note</div>
          <div className="flex items-center gap-2 rounded-xl border px-3 py-2.5" style={{ borderColor: "rgba(31,107,58,0.15)", background: "#F7F9F7" }}>
            <MessageSquare size={14} style={{ color: "#9CA3AF" }} />
            <span style={{ fontSize: 12, color: "#9CA3AF" }}>Type a note...</span>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="px-4 py-3 border-t" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
        <div className="flex gap-2">
          <button onClick={() => onNavigate("gps_validation")} className="flex-1 py-3.5 rounded-2xl text-sm font-semibold" style={{ background: "#1F6B3A", color: "#fff" }}>
            {task.status === "pending" ? "Navigate & Start" : task.status === "in_progress" ? "Submit Completion" : "View Details"}
          </button>
        </div>
      </div>
    </div>
  );
}
