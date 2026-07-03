import { useState } from "react";
import { MapPin, X, User, Calendar, ShieldCheck, MessageSquare, Image, Navigation } from "lucide-react";
import { TASKS, Task, priorityConfig, statusConfig, categoryIcons } from "./taskData";

const markerColor: Record<string, string> = {
  critical: "#DC2626",
  high: "#F59E0B",
  medium: "#3B82F6",
  low: "#9CA3AF",
  completed: "#1F6B3A",
  verified: "#15803D",
};

function getColor(task: Task) {
  if (task.status === "completed" || task.status === "verified") return markerColor[task.status];
  return markerColor[task.priority];
}

function MapPlaceholder({ tasks, selected, onSelect }: { tasks: Task[]; selected: Task | null; onSelect: (t: Task) => void }) {
  const minLat = 20.0, maxLat = 21.5, minLng = 83.0, maxLng = 84.1;

  const toX = (lng: number) => ((lng - minLng) / (maxLng - minLng)) * 100;
  const toY = (lat: number) => (1 - (lat - minLat) / (maxLat - minLat)) * 100;

  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden" style={{ background: "linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 30%, #a5d6a7 60%, #81c784 100%)" }}>
      {/* Grid lines */}
      <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.15 }}>
        {[...Array(8)].map((_, i) => (
          <line key={`h${i}`} x1="0" y1={`${(i / 7) * 100}%`} x2="100%" y2={`${(i / 7) * 100}%`} stroke="#1F6B3A" strokeWidth="1" />
        ))}
        {[...Array(8)].map((_, i) => (
          <line key={`v${i}`} x1={`${(i / 7) * 100}%`} y1="0" x2={`${(i / 7) * 100}%`} y2="100%" stroke="#1F6B3A" strokeWidth="1" />
        ))}
      </svg>

      {/* Forest areas */}
      <div className="absolute rounded-full opacity-20" style={{ left: "20%", top: "25%", width: 120, height: 80, background: "#2E8B57" }} />
      <div className="absolute rounded-full opacity-20" style={{ left: "55%", top: "40%", width: 100, height: 70, background: "#2E8B57" }} />
      <div className="absolute rounded-full opacity-20" style={{ left: "35%", top: "60%", width: 90, height: 60, background: "#2E8B57" }} />

      {/* River */}
      <svg className="absolute inset-0 w-full h-full">
        <path d="M 10% 20% Q 40% 50% 70% 80%" stroke="#60a5fa" strokeWidth="3" fill="none" opacity="0.5" />
      </svg>

      {/* Label */}
      <div className="absolute top-2 left-2 rounded-lg px-2 py-1" style={{ background: "rgba(255,255,255,0.85)", fontSize: 10, color: "#1F6B3A", fontWeight: 600 }}>
        Bolangir Division — Forest Task Map
      </div>

      {/* Compass */}
      <div className="absolute top-2 right-2 rounded-full flex items-center justify-center" style={{ width: 28, height: 28, background: "rgba(255,255,255,0.85)" }}>
        <Navigation size={14} style={{ color: "#1F6B3A" }} />
      </div>

      {/* Task markers */}
      {tasks.map((task) => {
        const x = toX(task.lng);
        const y = toY(task.lat);
        const color = getColor(task);
        const isSelected = selected?.id === task.id;
        return (
          <button
            key={task.id}
            onClick={() => onSelect(task)}
            style={{
              position: "absolute",
              left: `${x}%`,
              top: `${y}%`,
              transform: "translate(-50%, -100%)",
              zIndex: isSelected ? 20 : 10,
            }}
          >
            <div className="flex flex-col items-center" style={{ filter: isSelected ? "drop-shadow(0 4px 8px rgba(0,0,0,0.3))" : "drop-shadow(0 2px 4px rgba(0,0,0,0.2))" }}>
              <div
                className="rounded-full flex items-center justify-center border-2 border-white transition-all"
                style={{
                  width: isSelected ? 28 : 22,
                  height: isSelected ? 28 : 22,
                  background: color,
                  fontSize: isSelected ? 13 : 10,
                }}
              >
                {categoryIcons[task.category]}
              </div>
              <div style={{ width: 0, height: 0, borderLeft: "5px solid transparent", borderRight: "5px solid transparent", borderTop: `6px solid ${color}` }} />
            </div>
            {isSelected && (
              <div
                className="absolute rounded-lg px-2 py-1 whitespace-nowrap"
                style={{ bottom: "100%", left: "50%", transform: "translateX(-50%)", background: "#1F2937", color: "#fff", fontSize: 10, marginBottom: 4 }}
              >
                {task.title.substring(0, 30)}...
              </div>
            )}
          </button>
        );
      })}

      {/* Legend */}
      <div className="absolute bottom-2 left-2 rounded-lg p-2" style={{ background: "rgba(255,255,255,0.9)" }}>
        <div style={{ fontSize: 9, fontWeight: 600, color: "#4B5563", marginBottom: 4 }}>LEGEND</div>
        {[
          { color: "#DC2626", label: "Critical" },
          { color: "#F59E0B", label: "High" },
          { color: "#3B82F6", label: "Normal" },
          { color: "#1F6B3A", label: "Completed" },
        ].map((l) => (
          <div key={l.label} className="flex items-center gap-1.5 mb-1">
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: l.color }} />
            <span style={{ fontSize: 9, color: "#6B7280" }}>{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface TaskMapViewProps {
  onTaskClick: (task: Task) => void;
}

export function TaskMapView({ onTaskClick }: TaskMapViewProps) {
  const [selected, setSelected] = useState<Task | null>(null);
  const [filterStatus, setFilterStatus] = useState("all");

  const filtered = TASKS.filter((t) => filterStatus === "all" || t.status === filterStatus);

  return (
    <div className="flex h-full gap-0 overflow-hidden">
      {/* Map area */}
      <div className="flex-1 flex flex-col p-4 gap-3">
        {/* Controls */}
        <div className="flex items-center gap-3">
          <span style={{ fontSize: 12, color: "#6B7280" }}>Show:</span>
          {["all", "in_progress", "submitted", "todo", "completed"].map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className="px-2 py-1 rounded-lg border transition-all"
              style={{
                fontSize: 11,
                background: filterStatus === s ? "#E8F5ED" : "#fff",
                color: filterStatus === s ? "#1F6B3A" : "#6B7280",
                borderColor: filterStatus === s ? "rgba(31,107,58,0.3)" : "rgba(31,107,58,0.1)",
              }}
            >
              {s === "all" ? "All Tasks" : s.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
            </button>
          ))}
          <div style={{ fontSize: 11, color: "#9CA3AF", marginLeft: "auto" }}>
            {filtered.length} tasks on map
          </div>
        </div>

        {/* Map */}
        <div className="flex-1 rounded-xl overflow-hidden border" style={{ borderColor: "rgba(31,107,58,0.12)" }}>
          <MapPlaceholder tasks={filtered} selected={selected} onSelect={setSelected} />
        </div>
      </div>

      {/* Side panel */}
      <div className="border-l overflow-y-auto" style={{ width: 320, borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
        {selected ? (
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <span style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Task Details</span>
              <button onClick={() => setSelected(null)} className="p-1 rounded-lg hover:bg-gray-100 transition-colors">
                <X size={14} style={{ color: "#6B7280" }} />
              </button>
            </div>

            {/* Category + priority */}
            <div className="flex items-center gap-2 mb-3">
              <span style={{ fontSize: 18 }}>{categoryIcons[selected.category]}</span>
              <span style={{ fontSize: 11, color: "#6B7280" }}>{selected.category}</span>
              <span className="ml-auto rounded-full px-2 py-0.5" style={{ fontSize: 10, background: priorityConfig[selected.priority].bg, color: priorityConfig[selected.priority].color }}>
                {priorityConfig[selected.priority].label}
              </span>
            </div>

            <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 6, lineHeight: 1.4 }}>{selected.title}</div>
            <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 12, lineHeight: 1.5 }}>{selected.description}</div>

            {/* Status */}
            <div className="rounded-lg p-2 mb-3 flex items-center gap-2" style={{ background: statusConfig[selected.status].bg }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: statusConfig[selected.status].color }} />
              <span style={{ fontSize: 11, fontWeight: 600, color: statusConfig[selected.status].color }}>{statusConfig[selected.status].label}</span>
            </div>

            {/* Details */}
            <div className="flex flex-col gap-3 mb-4">
              <div className="flex items-center gap-2">
                <User size={13} style={{ color: "#9CA3AF" }} />
                <div>
                  <div style={{ fontSize: 10, color: "#9CA3AF" }}>Assignee</div>
                  <div style={{ fontSize: 12, color: "#4B5563" }}>{selected.assignee} · {selected.assigneeRole}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={13} style={{ color: "#9CA3AF" }} />
                <div>
                  <div style={{ fontSize: 10, color: "#9CA3AF" }}>Location</div>
                  <div style={{ fontSize: 12, color: "#4B5563" }}>{selected.location}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={13} style={{ color: "#9CA3AF" }} />
                <div>
                  <div style={{ fontSize: 10, color: "#9CA3AF" }}>Due Date</div>
                  <div style={{ fontSize: 12, color: "#4B5563" }}>{selected.dueDate}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={13} style={{ color: "#9CA3AF" }} />
                <div>
                  <div style={{ fontSize: 10, color: "#9CA3AF" }}>Verification Officer</div>
                  <div style={{ fontSize: 12, color: "#4B5563" }}>{selected.verificationOfficer}</div>
                </div>
              </div>
            </div>

            {/* Geo validation */}
            <div className="rounded-xl border p-3 mb-4" style={{ borderColor: "rgba(31,107,58,0.12)", background: "#FAFAFA" }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: "#1F2937", marginBottom: 8 }}>📍 Geo-Validation</div>
              <div className="flex flex-col gap-2">
                {[
                  { label: "Target Location", value: `${selected.lat.toFixed(4)}°N, ${selected.lng.toFixed(4)}°E` },
                  { label: "Allowed Radius", value: "500m" },
                  { label: "Validation Status", value: selected.progress > 0 ? "Valid ✓" : "Pending", color: selected.progress > 0 ? "#1F6B3A" : "#D97706" },
                ].map((r) => (
                  <div key={r.label} className="flex items-center justify-between">
                    <span style={{ fontSize: 10, color: "#9CA3AF" }}>{r.label}</span>
                    <span style={{ fontSize: 10, fontWeight: 600, color: r.color || "#4B5563" }}>{r.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1 rounded-lg px-2 py-1" style={{ background: "#F3F4F6" }}>
                <Image size={10} style={{ color: "#6B7280" }} />
                <span style={{ fontSize: 10, color: "#6B7280" }}>{selected.attachments} files</span>
              </div>
              <div className="flex items-center gap-1 rounded-lg px-2 py-1" style={{ background: "#F3F4F6" }}>
                <MessageSquare size={10} style={{ color: "#6B7280" }} />
                <span style={{ fontSize: 10, color: "#6B7280" }}>{selected.comments} comments</span>
              </div>
            </div>

            <button
              onClick={() => onTaskClick(selected)}
              className="w-full py-2 rounded-xl text-white transition-all"
              style={{ background: "linear-gradient(135deg,#1F6B3A,#2E8B57)", fontSize: 12 }}
            >
              Open Full Task Details
            </button>
          </div>
        ) : (
          <div className="p-4">
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Tasks on Map</div>
            <div className="flex flex-col gap-2">
              {filtered.map((task) => {
                const pc = priorityConfig[task.priority];
                return (
                  <button
                    key={task.id}
                    onClick={() => setSelected(task)}
                    className="text-left rounded-xl border p-3 hover:bg-green-50 transition-colors"
                    style={{ borderColor: "rgba(31,107,58,0.1)", borderLeft: `3px solid ${getColor(task)}` }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span style={{ fontSize: 12 }}>{categoryIcons[task.category]}</span>
                      <span style={{ fontSize: 11, fontWeight: 600, color: "#1F2937" }}>{task.title.substring(0, 35)}...</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span style={{ fontSize: 10, color: "#9CA3AF" }}>{task.location}</span>
                      <span style={{ fontSize: 10, background: pc.bg, color: pc.color, borderRadius: 999, padding: "1px 6px" }}>{pc.label}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
