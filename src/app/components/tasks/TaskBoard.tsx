import { useState } from "react";
import { Plus, User, Calendar, MapPin, Paperclip, MessageSquare } from "lucide-react";
import { TASKS, Task, TaskStatus, priorityConfig, statusConfig, categoryIcons } from "./taskData";

const COLUMNS: { status: TaskStatus; label: string }[] = [
  { status: "todo", label: "To Do" },
  { status: "assigned", label: "Assigned" },
  { status: "in_progress", label: "In Progress" },
  { status: "submitted", label: "Submitted" },
  { status: "verified", label: "Verified" },
  { status: "completed", label: "Completed" },
];

interface TaskCardProps {
  task: Task;
  onDragStart: (id: string) => void;
  onClick: (task: Task) => void;
}

function TaskCard({ task, onDragStart, onClick }: TaskCardProps) {
  const pc = priorityConfig[task.priority];
  return (
    <div
      draggable
      onDragStart={() => onDragStart(task.id)}
      onClick={() => onClick(task)}
      className="rounded-xl border p-3 cursor-grab active:cursor-grabbing hover:shadow-md transition-all"
      style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)", borderLeft: `3px solid ${pc.dot}` }}
    >
      {/* Category + priority */}
      <div className="flex items-center justify-between mb-2">
        <span style={{ fontSize: 14 }}>{categoryIcons[task.category]}</span>
        <span className="rounded-full px-1.5 py-0.5 flex items-center gap-1" style={{ fontSize: 10, background: pc.bg, color: pc.color }}>
          <div style={{ width: 4, height: 4, borderRadius: "50%", background: pc.dot }} />
          {pc.label}
        </span>
      </div>

      {/* Title */}
      <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937", lineHeight: 1.4, marginBottom: 6 }}>{task.title}</div>

      {/* Location */}
      <div className="flex items-center gap-1 mb-2" style={{ fontSize: 10, color: "#9CA3AF" }}>
        <MapPin size={9} />{task.location}
      </div>

      {/* Progress */}
      {task.progress > 0 && (
        <div className="mb-2">
          <div className="flex items-center justify-between mb-0.5">
            <span style={{ fontSize: 9, color: "#9CA3AF" }}>Progress</span>
            <span style={{ fontSize: 9, color: "#6B7280" }}>{task.progress}%</span>
          </div>
          <div style={{ height: 4, background: "#F0F4F1", borderRadius: 4, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${task.progress}%`, background: task.progress === 100 ? "#1F6B3A" : "#2563EB", borderRadius: 4 }} />
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-1.5">
          <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#E8F5ED", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <User size={9} style={{ color: "#1F6B3A" }} />
          </div>
          <span style={{ fontSize: 10, color: "#6B7280" }}>{task.assignee.split(" ")[0]}</span>
        </div>
        <div className="flex items-center gap-2" style={{ fontSize: 10, color: "#9CA3AF" }}>
          {task.attachments > 0 && (
            <span className="flex items-center gap-0.5"><Paperclip size={9} />{task.attachments}</span>
          )}
          {task.comments > 0 && (
            <span className="flex items-center gap-0.5"><MessageSquare size={9} />{task.comments}</span>
          )}
          <span className="flex items-center gap-0.5" style={{ color: task.status === "todo" && task.dueDate < "Jun 12, 2026" ? "#DC2626" : "#9CA3AF" }}>
            <Calendar size={9} />{task.dueDate.replace(", 2026", "")}
          </span>
        </div>
      </div>
    </div>
  );
}

interface TaskBoardProps {
  onTaskClick: (task: Task) => void;
}

export function TaskBoard({ onTaskClick }: TaskBoardProps) {
  const [tasks, setTasks] = useState<Task[]>(TASKS);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [overStatus, setOverStatus] = useState<TaskStatus | null>(null);
  const [filterPriority, setFilterPriority] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  const handleDrop = (targetStatus: TaskStatus) => {
    if (!draggingId) return;
    setTasks((prev) => prev.map((t) => t.id === draggingId ? { ...t, status: targetStatus } : t));
    setDraggingId(null);
    setOverStatus(null);
  };

  const filteredTasks = tasks.filter((t) => {
    const p = filterPriority === "all" || t.priority === filterPriority;
    const c = filterCategory === "all" || t.category === filterCategory;
    return p && c;
  });

  const categories = Array.from(new Set(TASKS.map((t) => t.category)));

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Filters */}
      <div className="flex items-center gap-3 px-6 py-3 border-b" style={{ borderColor: "rgba(31,107,58,0.08)", background: "#fff" }}>
        <span style={{ fontSize: 12, color: "#6B7280" }}>Filter:</span>
        <select
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
          className="rounded-lg px-2 py-1 border outline-none"
          style={{ fontSize: 12, color: "#4B5563", borderColor: "rgba(31,107,58,0.15)", background: "#fff" }}
        >
          <option value="all">All Priorities</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="rounded-lg px-2 py-1 border outline-none"
          style={{ fontSize: 12, color: "#4B5563", borderColor: "rgba(31,107,58,0.15)", background: "#fff", maxWidth: 180 }}
        >
          <option value="all">All Categories</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <div className="ml-auto flex items-center gap-2">
          <div style={{ fontSize: 11, color: "#9CA3AF" }}>Drag cards to move between columns</div>
        </div>
      </div>

      {/* Board */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden p-4">
        <div className="flex gap-3 h-full" style={{ minWidth: 1100 }}>
          {COLUMNS.map(({ status, label }) => {
            const sc = statusConfig[status];
            const colTasks = filteredTasks.filter((t) => t.status === status);
            const isOver = overStatus === status;
            return (
              <div
                key={status}
                className="flex flex-col rounded-2xl overflow-hidden transition-all"
                style={{
                  width: 200,
                  minWidth: 200,
                  background: isOver ? "rgba(31,107,58,0.04)" : "#FAFAFA",
                  border: isOver ? "2px dashed rgba(31,107,58,0.4)" : "1px solid rgba(31,107,58,0.08)",
                }}
                onDragOver={(e) => { e.preventDefault(); setOverStatus(status); }}
                onDragLeave={() => setOverStatus(null)}
                onDrop={() => handleDrop(status)}
              >
                {/* Column header */}
                <div className="px-3 py-3 flex items-center justify-between border-b" style={{ borderColor: "rgba(31,107,58,0.06)", background: "#fff" }}>
                  <div className="flex items-center gap-2">
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: sc.color }} />
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{label}</span>
                  </div>
                  <span className="rounded-full px-1.5 py-0.5" style={{ fontSize: 10, background: sc.bg, color: sc.color }}>{colTasks.length}</span>
                </div>

                {/* Cards */}
                <div className="flex flex-col gap-2 p-2 overflow-y-auto flex-1">
                  {colTasks.map((task) => (
                    <TaskCard key={task.id} task={task} onDragStart={setDraggingId} onClick={onTaskClick} />
                  ))}
                  {colTasks.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-8 gap-2" style={{ color: "#D1D5DB" }}>
                      <div style={{ fontSize: 24 }}>📋</div>
                      <div style={{ fontSize: 11 }}>No tasks</div>
                    </div>
                  )}
                </div>

                {/* Add task */}
                <div className="p-2 border-t" style={{ borderColor: "rgba(31,107,58,0.06)" }}>
                  <button className="w-full flex items-center justify-center gap-1 py-2 rounded-lg hover:bg-green-50 transition-colors" style={{ fontSize: 11, color: "#9CA3AF" }}>
                    <Plus size={11} /> Add task
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
