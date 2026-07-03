import {
  CheckSquare, Shield, Upload, AlertTriangle, MapPin,
  ChevronRight, Clock, Zap, QrCode, Camera, Map,
  Bell, Wifi, WifiOff, Battery, Leaf, Navigation,
  Activity, Package, TreePine, Radio
} from "lucide-react";

const todayTasks = [
  { id: 1, title: "Inspect Watch Tower WT-012", priority: "high", due: "10:00 AM", type: "Inspection", status: "pending" },
  { id: 2, title: "Patrol — Beat 3 North Route", priority: "high", due: "07:00 AM", type: "Patrol", status: "in_progress" },
  { id: 3, title: "Photo documentation — Road RD-041", priority: "medium", due: "02:00 PM", type: "Documentation", status: "pending" },
  { id: 4, title: "Nursery health check — Barpali", priority: "low", due: "04:00 PM", type: "Nursery", status: "pending" },
];

const recentActivity = [
  { text: "Patrol Beat 3 started", time: "06:42 AM", icon: Shield, color: "#1F6B3A" },
  { text: "Photo uploaded — WT-012", time: "Yesterday", icon: Camera, color: "#3B82F6" },
  { text: "Task submitted — BP-118", time: "Yesterday", icon: CheckSquare, color: "#10B981" },
];

const quickActions = [
  { label: "Start Patrol", icon: Shield, color: "#1F6B3A", bg: "#E8F5ED", screen: "patrol" },
  { label: "Scan QR", icon: QrCode, color: "#3B82F6", bg: "#EFF6FF", screen: "qr" },
  { label: "Capture", icon: Camera, color: "#D97706", bg: "#FFFBEB", screen: "capture" },
  { label: "Open Map", icon: Map, color: "#8B5CF6", bg: "#F5F3FF", screen: "map" },
  { label: "Upload", icon: Upload, color: "#0891B2", bg: "#ECFEFF", screen: "sync" },
  { label: "Emergency", icon: AlertTriangle, color: "#DC2626", bg: "#FEF2F2", screen: "emergency" },
];

interface HomeScreenProps {
  onNavigate: (screen: string) => void;
  isOffline: boolean;
  batteryLevel: number;
}

export function HomeScreen({ onNavigate, isOffline, batteryLevel }: HomeScreenProps) {
  const completedCount = todayTasks.filter((t) => t.status === "completed").length;

  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      {/* Status banner */}
      {isOffline && (
        <div
          className="flex items-center gap-2 px-4 py-2"
          style={{ background: "#FFFBEB", borderBottom: "1px solid #FDE68A" }}
        >
          <WifiOff size={13} style={{ color: "#D97706" }} />
          <span style={{ fontSize: 11, fontWeight: 600, color: "#D97706" }}>Offline Mode — 4 items pending sync</span>
        </div>
      )}

      {/* Greeting card */}
      <div className="mx-3 mt-3 rounded-2xl p-4 overflow-hidden relative" style={{ background: "linear-gradient(135deg, #1F6B3A 0%, #2E8B57 100%)" }}>
        {/* Decorative circles */}
        <div className="absolute right-0 top-0 w-24 h-24 rounded-full opacity-10" style={{ background: "#fff", transform: "translate(30%, -30%)" }} />
        <div className="absolute right-8 bottom-0 w-16 h-16 rounded-full opacity-10" style={{ background: "#fff", transform: "translateY(40%)" }} />

        <div className="flex items-start justify-between relative z-10">
          <div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", marginBottom: 2 }}>Good morning,</div>
            <div style={{ fontSize: 17, fontWeight: 800, color: "#fff" }}>Arjun Das</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", marginTop: 1 }}>Forest Guard · FG-2341 · Beat 3</div>
          </div>
          <div className="rounded-xl flex items-center justify-center" style={{ width: 40, height: 40, background: "rgba(255,255,255,0.2)" }}>
            <Leaf size={20} style={{ color: "#fff" }} />
          </div>
        </div>

        <div className="flex gap-3 mt-4 relative z-10">
          <div className="flex-1 rounded-xl p-2.5" style={{ background: "rgba(255,255,255,0.15)" }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#fff" }}>7</div>
            <div style={{ fontSize: 9, color: "rgba(255,255,255,0.7)" }}>Tasks Today</div>
          </div>
          <div className="flex-1 rounded-xl p-2.5" style={{ background: "rgba(255,255,255,0.15)" }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#fff" }}>{completedCount}</div>
            <div style={{ fontSize: 9, color: "rgba(255,255,255,0.7)" }}>Completed</div>
          </div>
          <div className="flex-1 rounded-xl p-2.5" style={{ background: "rgba(255,255,255,0.15)" }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#fff" }}>2</div>
            <div style={{ fontSize: 9, color: "rgba(255,255,255,0.7)" }}>Pending Upload</div>
          </div>
        </div>
      </div>

      {/* Patrol status */}
      <div className="mx-3 mt-3 rounded-2xl border p-3" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full" style={{ background: "#10B981" }} />
          <span style={{ fontSize: 12, fontWeight: 700, color: "#1F2937" }}>Patrol In Progress</span>
          <span style={{ fontSize: 10, color: "#9CA3AF", marginLeft: "auto" }}>06:42 AM start</span>
        </div>
        <div className="flex items-center gap-4">
          {[
            { label: "Distance", value: "4.2 km", icon: Navigation },
            { label: "Duration", value: "1h 22m", icon: Clock },
            { label: "GPS", value: "Active", icon: Radio },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex items-center gap-1.5">
              <Icon size={11} style={{ color: "#1F6B3A" }} />
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#1F2937" }}>{value}</div>
                <div style={{ fontSize: 9, color: "#9CA3AF" }}>{label}</div>
              </div>
            </div>
          ))}
          <button
            onClick={() => onNavigate("patrol_active")}
            className="ml-auto rounded-xl px-3 py-1.5 flex items-center gap-1"
            style={{ background: "#1F6B3A", fontSize: 11, color: "#fff" }}
          >
            View
            <ChevronRight size={12} />
          </button>
        </div>
      </div>

      {/* Alert */}
      <div className="mx-3 mt-2 rounded-2xl border p-3 flex items-center gap-2" style={{ background: "#FEF2F2", borderColor: "#FECACA" }}>
        <AlertTriangle size={16} style={{ color: "#DC2626", flexShrink: 0 }} />
        <div className="flex-1">
          <div style={{ fontSize: 12, fontWeight: 700, color: "#DC2626" }}>Critical Alert</div>
          <div style={{ fontSize: 11, color: "#9CA3AF" }}>Encroachment reported — Padampur East Beat 3</div>
        </div>
        <ChevronRight size={14} style={{ color: "#DC2626" }} />
      </div>

      {/* Quick actions */}
      <div className="px-3 mt-4">
        <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 10 }}>
          Quick Actions
        </div>
        <div className="grid grid-cols-3 gap-2">
          {quickActions.map(({ label, icon: Icon, color, bg, screen }) => (
            <button
              key={label}
              onClick={() => onNavigate(screen)}
              className="rounded-2xl p-3 flex flex-col items-center gap-1.5 border active:scale-95 transition-transform"
              style={{ background: bg, borderColor: `${color}20` }}
            >
              <div className="rounded-xl flex items-center justify-center" style={{ width: 40, height: 40, background: `${color}18` }}>
                <Icon size={20} style={{ color }} />
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, color }}>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Today's tasks */}
      <div className="px-3 mt-4">
        <div className="flex items-center justify-between mb-2">
          <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em" }}>Today's Tasks</div>
          <button onClick={() => onNavigate("tasks")} style={{ fontSize: 11, color: "#1F6B3A", fontWeight: 600 }}>See all</button>
        </div>
        <div className="flex flex-col gap-2">
          {todayTasks.map((task) => (
            <button
              key={task.id}
              onClick={() => onNavigate("task_detail")}
              className="rounded-2xl border p-3 text-left flex items-center gap-3 active:bg-green-50 transition-colors"
              style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}
            >
              <div
                className="rounded-full shrink-0"
                style={{
                  width: 10,
                  height: 10,
                  background: task.priority === "high" ? "#EF4444" : task.priority === "medium" ? "#F59E0B" : "#9CA3AF",
                }}
              />
              <div className="flex-1 min-w-0">
                <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }} className="truncate">{task.title}</div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span style={{ fontSize: 10, color: "#9CA3AF" }}>{task.type}</span>
                  <span style={{ fontSize: 10, color: "#9CA3AF" }}>·</span>
                  <Clock size={9} style={{ color: "#9CA3AF" }} />
                  <span style={{ fontSize: 10, color: "#9CA3AF" }}>{task.due}</span>
                </div>
              </div>
              <span
                className="rounded-full px-2 py-0.5 shrink-0"
                style={{
                  fontSize: 9,
                  fontWeight: 600,
                  background: task.status === "in_progress" ? "#FFFBEB" : "#F3F4F6",
                  color: task.status === "in_progress" ? "#D97706" : "#6B7280",
                }}
              >
                {task.status === "in_progress" ? "Active" : "To Do"}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent activity */}
      <div className="px-3 mt-4 mb-4">
        <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>Recent Activity</div>
        {recentActivity.map((act, i) => (
          <div key={i} className="flex items-center gap-3 py-2 border-b" style={{ borderColor: "rgba(31,107,58,0.07)" }}>
            <div className="rounded-xl flex items-center justify-center shrink-0" style={{ width: 30, height: 30, background: `${act.color}15` }}>
              <act.icon size={14} style={{ color: act.color }} />
            </div>
            <span style={{ fontSize: 12, color: "#4B5563", flex: 1 }}>{act.text}</span>
            <span style={{ fontSize: 10, color: "#9CA3AF" }}>{act.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
