import { useState } from "react";
import {
  LayoutDashboard, KanbanSquare, Map, FileText, GitBranch, ShieldCheck,
  AlertTriangle, BarChart3, Smartphone, TrendingUp, Plus, Search, Bell,
  Filter,
} from "lucide-react";
import { TaskDashboard } from "./tasks/TaskDashboard";
import { TaskBoard } from "./tasks/TaskBoard";
import { TaskMapView } from "./tasks/TaskMapView";
import { TaskDetails } from "./tasks/TaskDetails";
import { AssignmentWorkflow } from "./tasks/AssignmentWorkflow";
import { VerificationWorkflow } from "./tasks/VerificationWorkflow";
import { EscalationSystem } from "./tasks/EscalationSystem";
import { WorkloadAnalytics } from "./tasks/WorkloadAnalytics";
import { FieldTaskExecution } from "./tasks/FieldTaskExecution";
import { PerformanceMonitoring } from "./tasks/PerformanceMonitoring";
import { Task } from "./tasks/taskData";
import { TaskCreationWizard } from "./tasks/TaskCreationWizard";

const tabs = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, badge: null },
  { id: "board", label: "Task Board", icon: KanbanSquare, badge: "178" },
  { id: "map", label: "GIS Map", icon: Map, badge: null },
  { id: "assignment", label: "Assignment", icon: GitBranch, badge: "12" },
  { id: "verification", label: "Verification", icon: ShieldCheck, badge: "31" },
  { id: "escalation", label: "Escalation", icon: AlertTriangle, badge: "7" },
  { id: "workload", label: "Workload", icon: BarChart3, badge: null },
  { id: "field", label: "Field Exec", icon: Smartphone, badge: null },
  { id: "performance", label: "Performance", icon: TrendingUp, badge: null },
];

export function Tasks() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showWizard, setShowWizard] = useState(false);

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setActiveTab("details");
  };

  const handleBack = () => {
    setSelectedTask(null);
    setActiveTab("board");
  };

  const renderContent = () => {
    if (showWizard) return <TaskCreationWizard onClose={() => setShowWizard(false)} />;
    switch (activeTab) {
      case "dashboard": return <TaskDashboard />;
      case "board": return <TaskBoard onTaskClick={handleTaskClick} />;
      case "map": return <TaskMapView onTaskClick={handleTaskClick} />;
      case "details": return selectedTask ? <TaskDetails task={selectedTask} onBack={handleBack} /> : <TaskBoard onTaskClick={handleTaskClick} />;
      case "assignment": return <AssignmentWorkflow />;
      case "verification": return <VerificationWorkflow />;
      case "escalation": return <EscalationSystem />;
      case "workload": return <WorkloadAnalytics />;
      case "field": return <FieldTaskExecution />;
      case "performance": return <PerformanceMonitoring />;
      default: return <TaskDashboard />;
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Top nav bar */}
      <div className="flex items-center border-b" style={{ borderColor: "rgba(31,107,58,0.08)", background: "#fff" }}>
        {/* Module tabs */}
        <div className="flex items-center overflow-x-auto flex-1" style={{ scrollbarWidth: "none" }}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setShowWizard(false); }}
                className="flex items-center gap-2 px-4 py-3.5 border-b-2 whitespace-nowrap transition-all shrink-0"
                style={{
                  fontSize: 12,
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? "#1F6B3A" : "#6B7280",
                  borderColor: isActive ? "#1F6B3A" : "transparent",
                  background: isActive ? "rgba(31,107,58,0.03)" : "transparent",
                }}
              >
                <tab.icon size={14} style={{ color: isActive ? "#1F6B3A" : "#9CA3AF" }} />
                {tab.label}
                {tab.badge && (
                  <span
                    className="rounded-full px-1.5 py-0.5 ml-0.5"
                    style={{
                      fontSize: 9,
                      fontWeight: 700,
                      background: isActive ? "#1F6B3A" : "#F3F4F6",
                      color: isActive ? "#fff" : "#6B7280",
                    }}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2 px-4 shrink-0">
          <div className="flex items-center gap-2 rounded-xl px-3 py-2 border" style={{ background: "#F9FAFB", borderColor: "rgba(31,107,58,0.12)" }}>
            <Search size={12} style={{ color: "#9CA3AF" }} />
            <input placeholder="Search tasks..." className="bg-transparent outline-none" style={{ fontSize: 12, width: 140, color: "#4B5563" }} />
          </div>
          <button className="p-2 rounded-xl border relative" style={{ borderColor: "rgba(31,107,58,0.12)", background: "#fff" }}>
            <Bell size={14} style={{ color: "#6B7280" }} />
            <div className="absolute top-1 right-1 rounded-full" style={{ width: 6, height: 6, background: "#DC2626" }} />
          </button>
          <button
            onClick={() => { setShowWizard(true); }}
            className="flex items-center gap-2 rounded-xl px-4 py-2 text-white"
            style={{ background: "linear-gradient(135deg,#1F6B3A,#2E8B57)", fontSize: 12 }}
          >
            <Plus size={13} /> New Task
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {renderContent()}
      </div>
    </div>
  );
}
