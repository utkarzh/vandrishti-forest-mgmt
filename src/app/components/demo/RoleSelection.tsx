import { ArrowLeft, ArrowRight } from "lucide-react";

interface Role {
  id: string;
  title: string;
  icon: string;
  responsibilities: string[];
  modules: string[];
  dailyActivities: string[];
  kpis: string[];
  color: string;
}

const roles: Role[] = [
  {
    id: "dfo",
    title: "DFO",
    icon: "👨‍💼",
    responsibilities: ["Divisional oversight", "Strategic decisions", "Resource allocation", "Policy compliance"],
    modules: ["Executive Dashboard", "GIS Command", "AI Analytics", "Reports"],
    dailyActivities: ["Review division performance", "Approve critical tasks", "Monitor alerts", "Generate briefings"],
    kpis: ["Plantation survival >75%", "Patrol coverage >80%", "Task completion >90%"],
    color: "#1F6B3A",
  },
  {
    id: "acf",
    title: "ACF",
    icon: "🏛️",
    responsibilities: ["Range coordination", "Forester supervision", "Compliance monitoring", "Budget oversight"],
    modules: ["Dashboard", "Tasks", "Reports", "Assets"],
    dailyActivities: ["Review range reports", "Approve maintenance tasks", "Coordinate field teams"],
    kpis: ["Range targets met", "Asset uptime >85%", "Report submissions 100%"],
    color: "#2563EB",
  },
  {
    id: "range-officer",
    title: "Range Officer",
    icon: "🌲",
    responsibilities: ["Range management", "Guard supervision", "Asset maintenance", "Incident response"],
    modules: ["GIS Dashboard", "Assets", "Patrolling", "Tasks"],
    dailyActivities: ["Assign patrol routes", "Inspect assets", "Manage incidents", "Field coordination"],
    kpis: ["Patrol hours met", "Asset condition >80%", "Incident response <2hr"],
    color: "#059669",
  },
  {
    id: "forester",
    title: "Forester",
    icon: "🌳",
    responsibilities: ["Plantation management", "Nursery supervision", "Species monitoring", "Seedling dispatch"],
    modules: ["Nursery Management", "Tasks", "Reports", "GIS"],
    dailyActivities: ["Check nursery beds", "Record activities", "Monitor survival rates", "Generate dispatch plans"],
    kpis: ["Seedling survival >80%", "Dispatch on schedule", "Bed utilization >90%"],
    color: "#7C3AED",
  },
  {
    id: "forest-guard",
    title: "Forest Guard",
    icon: "🛡️",
    responsibilities: ["Field patrolling", "Incident reporting", "Asset inspection", "Wildlife monitoring"],
    modules: ["Field App", "Patrolling", "Tasks"],
    dailyActivities: ["Start GPS patrol", "Record observations", "Photo capture", "Submit daily report"],
    kpis: ["Patrol km completed", "Incidents reported", "Tasks completed 100%"],
    color: "#D97706",
  },
  {
    id: "nursery-manager",
    title: "Nursery Manager",
    icon: "🌱",
    responsibilities: ["Bed management", "Species inventory", "Watering schedules", "Quality control"],
    modules: ["Nursery Management", "Tasks", "Reports"],
    dailyActivities: ["Check bed status", "Record watering", "Inspect seedlings", "Approve dispatches"],
    kpis: ["Bed occupancy >85%", "Survival rate >80%", "Dispatch accuracy 100%"],
    color: "#16A34A",
  },
  {
    id: "gis-admin",
    title: "GIS Administrator",
    icon: "🗺️",
    responsibilities: ["Map data management", "Layer publishing", "Boundary updates", "Spatial analysis"],
    modules: ["GIS Dashboard", "Reports", "Assets"],
    dailyActivities: ["Upload KML layers", "Update boundaries", "Publish datasets", "Generate spatial reports"],
    kpis: ["Data freshness <24hr", "Layer availability 99%", "Coverage accuracy >95%"],
    color: "#0891B2",
  },
  {
    id: "sys-admin",
    title: "System Administrator",
    icon: "⚙️",
    responsibilities: ["User management", "System health", "Configuration", "Security monitoring"],
    modules: ["System Admin", "Users", "Settings"],
    dailyActivities: ["Monitor system health", "Manage user access", "Review security logs"],
    kpis: ["Uptime >99.5%", "User onboarding <1hr", "Security incidents 0"],
    color: "#6B7280",
  },
];

interface RoleSelectionProps {
  onBack: () => void;
  onSelectRole: (roleId: string) => void;
}

export function RoleSelection({ onBack, onSelectRole }: RoleSelectionProps) {
  return (
    <div
      className="w-full h-full flex flex-col overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #050D06 0%, #0A1F0F 100%)",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-8 py-5"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
      >
        <button
          onClick={onBack}
          className="flex items-center gap-2"
          style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, background: "none", border: "none", cursor: "pointer" }}
        >
          <ArrowLeft size={16} /> Back
        </button>
        <div className="text-center">
          <div style={{ color: "#fff", fontWeight: 700, fontSize: 18 }}>Select Your Role</div>
          <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 12 }}>Choose a role to begin your guided journey</div>
        </div>
        <div style={{ width: 60 }} />
      </div>

      {/* Roles grid */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 16,
          }}
        >
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => onSelectRole(role.id)}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 14,
                padding: 20,
                textAlign: "left",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)";
                (e.currentTarget as HTMLElement).style.borderColor = role.color + "50";
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.03)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              }}
            >
              {/* Role header */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 10,
                    background: role.color + "20",
                    border: `1px solid ${role.color}40`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                    flexShrink: 0,
                  }}
                >
                  {role.icon}
                </div>
                <div>
                  <div style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>{role.title}</div>
                  <div style={{ color: role.color, fontSize: 11, fontWeight: 500 }}>{role.modules.length} Modules</div>
                </div>
                <ArrowRight size={14} style={{ color: "rgba(255,255,255,0.25)", marginLeft: "auto" }} />
              </div>

              {/* KPIs */}
              <div className="mb-3">
                <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 10, fontWeight: 600, letterSpacing: "0.8px", textTransform: "uppercase", marginBottom: 6 }}>Key KPIs</div>
                {role.kpis.map((kpi) => (
                  <div key={kpi} className="flex items-center gap-2 mb-1">
                    <div style={{ width: 4, height: 4, borderRadius: "50%", background: role.color, flexShrink: 0 }} />
                    <span style={{ color: "rgba(255,255,255,0.55)", fontSize: 11 }}>{kpi}</span>
                  </div>
                ))}
              </div>

              {/* Modules */}
              <div className="flex flex-wrap gap-1 mt-3">
                {role.modules.map((m) => (
                  <span
                    key={m}
                    style={{
                      background: role.color + "15",
                      color: role.color,
                      padding: "2px 8px",
                      borderRadius: 4,
                      fontSize: 10,
                      fontWeight: 500,
                    }}
                  >
                    {m}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
