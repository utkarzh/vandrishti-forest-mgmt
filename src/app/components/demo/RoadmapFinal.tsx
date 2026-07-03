import { ArrowLeft, Check } from "lucide-react";

const phases = [
  {
    number: "01",
    title: "Core Platform",
    duration: "Months 1–6",
    status: "ready",
    color: "#1F6B3A",
    modules: ["Nursery Management", "Task Management", "Basic Reports", "User Management", "Mobile Field App"],
    description: "Foundation platform with core operational modules for nursery management, field task tracking, and basic reporting.",
  },
  {
    number: "02",
    title: "GIS & Mobile",
    duration: "Months 7–12",
    status: "ready",
    color: "#7C3AED",
    modules: ["GIS Dashboard", "Patrol Tracking", "Asset Management", "Offline Mobile", "Advanced Maps"],
    description: "Full GIS integration with GPS patrol tracking, asset lifecycle management, and optimized offline mobile experience.",
  },
  {
    number: "03",
    title: "AI Intelligence",
    duration: "Months 13–18",
    status: "ready",
    color: "#8B5CF6",
    modules: ["AI Assistant", "Natural Language Query", "Proactive Alerts", "AI Reports", "Predictive Analytics"],
    description: "AI-powered natural language interface, proactive recommendations engine, and automated report generation.",
  },
  {
    number: "04",
    title: "Advanced Analytics",
    duration: "Months 19–24",
    status: "planned",
    color: "#0891B2",
    modules: ["Executive Analytics", "State HQ Integration", "SFRI Integration", "Custom Dashboards", "API Platform"],
    description: "Deep analytics, state-level dashboards, integration with SFRI and government data systems.",
  },
  {
    number: "05",
    title: "Future Modules",
    duration: "Months 25+",
    status: "planned",
    color: "#C8A45A",
    modules: ["HR Management", "Leave & Payroll", "Vehicle Tracking", "Drone Ops", "Citizen Portal"],
    description: "Expansion into HR management, vehicle fleet tracking, drone operations, and citizen engagement portal.",
  },
];

const futureModules = [
  { icon: "👥", title: "Human Resource Management", description: "Staff records, skills matrix, training tracking, performance appraisals" },
  { icon: "🏖️", title: "Leave Management", description: "Digital leave applications, approval workflows, leave balance tracking" },
  { icon: "💰", title: "Payroll Integration", description: "IFMS integration, salary computation, allowance tracking" },
  { icon: "🚗", title: "Vehicle Tracking", description: "GPS tracking for department vehicles, fuel monitoring, maintenance records" },
  { icon: "🛸", title: "Drone Operations", description: "Drone mission planning, flight logs, aerial imagery management" },
  { icon: "⚖️", title: "Forest Offence Tracking", description: "FIR management, court case tracking, penalty collection, offender database" },
  { icon: "🌍", title: "Citizen Engagement", description: "Eco-tourism management, public grievance portal, forest awareness campaigns" },
  { icon: "📡", title: "Wildlife Database", description: "Species registry, sighting analytics, corridor mapping, population trends" },
];

interface RoadmapFinalProps {
  view: "roadmap" | "future" | "final";
  onBack: () => void;
}

export function RoadmapFinal({ view, onBack }: RoadmapFinalProps) {
  if (view === "final") {
    return (
      <div
        className="w-full h-full flex flex-col overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #050D06 0%, #0A1F0F 70%, #071A0C 100%)",
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {/* Ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(31,107,58,0.15) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 flex-1 flex flex-col overflow-y-auto">
          {/* Back */}
          <div className="px-6 py-4">
            <button
              onClick={onBack}
              style={{ color: "rgba(255,255,255,0.4)", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}
            >
              <ArrowLeft size={15} /> Back
            </button>
          </div>

          {/* Hero */}
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center py-12">
            <div
              style={{
                background: "rgba(200,164,90,0.12)",
                border: "1px solid rgba(200,164,90,0.3)",
                borderRadius: 100,
                padding: "6px 20px",
                color: "#C8A45A",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "1px",
                textTransform: "uppercase",
                marginBottom: 24,
              }}
            >
              🌿 Ready for Deployment
            </div>

            <h1
              style={{
                fontSize: "clamp(36px, 5vw, 64px)",
                fontWeight: 800,
                color: "#fff",
                letterSpacing: "-2px",
                lineHeight: 1,
                marginBottom: 12,
              }}
            >
              VanDrishti
            </h1>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "clamp(14px, 1.5vw, 18px)", marginBottom: 6 }}>
              The Digital Forest Operating System
            </p>
            <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 14, maxWidth: 500, lineHeight: 1.6, marginBottom: 48 }}>
              Empowering Odisha Forest Department with GIS Intelligence, AI-Assisted Decision Making, and Modern Forest Management
            </p>

            {/* Highlights grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 16,
                maxWidth: 720,
                width: "100%",
                marginBottom: 48,
              }}
            >
              {[
                { icon: "🏛️", title: "Government Ready", desc: "Designed for Odisha Forest Dept governance and compliance requirements" },
                { icon: "🔒", title: "Secure & Reliable", desc: "99.5% uptime SLA, AES-256 encryption, role-based access, full audit logs" },
                { icon: "📱", title: "Field-Proven Design", desc: "Optimized for low-connectivity forest terrain, offline-first architecture" },
                { icon: "🤖", title: "AI-Powered", desc: "Natural language queries, proactive recommendations, automated reporting" },
                { icon: "🗺️", title: "GIS-Native", desc: "Every data point spatially aware — from guard positions to nursery beds" },
                { icon: "🚀", title: "Scalable Platform", desc: "Ready to expand to all 19 Odisha divisions and future module ecosystem" },
              ].map((h) => (
                <div
                  key={h.title}
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 12,
                    padding: 16,
                    textAlign: "left",
                  }}
                >
                  <div style={{ fontSize: 20, marginBottom: 8 }}>{h.icon}</div>
                  <div style={{ color: "#fff", fontWeight: 600, fontSize: 13, marginBottom: 4 }}>{h.title}</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, lineHeight: 1.5 }}>{h.desc}</div>
                </div>
              ))}
            </div>

            {/* Success metrics */}
            <div
              style={{
                background: "rgba(31,107,58,0.1)",
                border: "1px solid rgba(31,107,58,0.25)",
                borderRadius: 16,
                padding: 24,
                maxWidth: 600,
                width: "100%",
                marginBottom: 40,
              }}
            >
              <div style={{ color: "#4ADE80", fontWeight: 700, fontSize: 14, marginBottom: 16, textAlign: "center" }}>
                Projected Success Metrics · Year 1
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", textAlign: "center", gap: 12 }}>
                {[
                  { value: "100%", label: "Digital operations" },
                  { value: "80%", label: "Faster reporting" },
                  { value: "3x", label: "Decision speed" },
                  { value: "19", label: "Divisions scalable" },
                ].map((m) => (
                  <div key={m.label}>
                    <div style={{ color: "#fff", fontWeight: 800, fontSize: 24, letterSpacing: "-0.5px" }}>{m.value}</div>
                    <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 10, marginTop: 2 }}>{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div
              style={{
                background: "linear-gradient(135deg, #1F6B3A, #2E8B57)",
                borderRadius: 12,
                padding: "16px 40px",
                color: "#fff",
                fontWeight: 700,
                fontSize: 16,
                letterSpacing: "-0.3px",
                boxShadow: "0 12px 40px rgba(31,107,58,0.4)",
                cursor: "default",
              }}
            >
              🌿 VanDrishti — Redhakhol Forest Division · 2025
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (view === "future") {
    return (
      <div
        className="w-full h-full flex flex-col overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #050D06 0%, #0A1F0F 100%)",
          fontFamily: "'Inter', sans-serif",
        }}
      >
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
        >
          <button
            onClick={onBack}
            style={{ color: "rgba(255,255,255,0.4)", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}
          >
            <ArrowLeft size={15} /> Back
          </button>
          <div style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>Future Expansion</div>
          <div style={{ width: 60 }} />
        </div>

        <div className="flex-1 overflow-y-auto px-8 py-6">
          <div className="text-center mb-8">
            <div style={{ color: "#C8A45A", fontSize: 12, fontWeight: 600, letterSpacing: "1px", textTransform: "uppercase", marginBottom: 8 }}>Ecosystem Vision</div>
            <h2 style={{ color: "#fff", fontSize: 26, fontWeight: 800, letterSpacing: "-0.5px", marginBottom: 8 }}>The Complete Forest Digital Ecosystem</h2>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>VanDrishti grows with Odisha Forest Department's evolving needs</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
            {futureModules.map((m) => (
              <div
                key={m.title}
                style={{
                  background: "rgba(200,164,90,0.06)",
                  border: "1px solid rgba(200,164,90,0.15)",
                  borderRadius: 12,
                  padding: 18,
                }}
              >
                <div style={{ fontSize: 24, marginBottom: 10 }}>{m.icon}</div>
                <div style={{ color: "#fff", fontWeight: 600, fontSize: 14, marginBottom: 6 }}>{m.title}</div>
                <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 12, lineHeight: 1.5 }}>{m.description}</div>
                <div
                  style={{
                    marginTop: 12,
                    background: "rgba(200,164,90,0.1)",
                    border: "1px solid rgba(200,164,90,0.2)",
                    borderRadius: 4,
                    padding: "3px 10px",
                    color: "#C8A45A",
                    fontSize: 10,
                    fontWeight: 600,
                    display: "inline-block",
                  }}
                >
                  Phase 5 · 24+ months
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Roadmap view
  return (
    <div
      className="w-full h-full flex flex-col overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #050D06 0%, #0A1F0F 100%)",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div
        className="flex items-center justify-between px-6 py-4"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
      >
        <button
          onClick={onBack}
          style={{ color: "rgba(255,255,255,0.4)", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}
        >
          <ArrowLeft size={15} /> Back
        </button>
        <div style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>Implementation Roadmap</div>
        <div style={{ width: 60 }} />
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="text-center mb-8">
          <div style={{ color: "#C8A45A", fontSize: 12, fontWeight: 600, letterSpacing: "1px", textTransform: "uppercase", marginBottom: 8 }}>Deployment Plan</div>
          <h2 style={{ color: "#fff", fontSize: 26, fontWeight: 800, letterSpacing: "-0.5px" }}>5-Phase Rollout Strategy</h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute"
            style={{
              left: 28,
              top: 0,
              bottom: 0,
              width: 2,
              background: "linear-gradient(to bottom, #1F6B3A, #C8A45A)",
              opacity: 0.3,
            }}
          />

          {phases.map((phase, i) => (
            <div key={phase.number} className="relative flex gap-6 mb-6">
              {/* Node */}
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  background: phase.color + "20",
                  border: `2px solid ${phase.color}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  zIndex: 1,
                  boxShadow: `0 0 20px ${phase.color}30`,
                }}
              >
                <span style={{ color: phase.color, fontWeight: 800, fontSize: 14 }}>{phase.number}</span>
              </div>

              {/* Content */}
              <div
                style={{
                  flex: 1,
                  background: "rgba(255,255,255,0.03)",
                  border: `1px solid ${phase.color}20`,
                  borderRadius: 14,
                  padding: 20,
                }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div style={{ color: "#fff", fontWeight: 700, fontSize: 17 }}>{phase.title}</div>
                  <div
                    style={{
                      background: phase.color + "20",
                      color: phase.color,
                      padding: "2px 10px",
                      borderRadius: 4,
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  >
                    {phase.duration}
                  </div>
                  {phase.status === "ready" && (
                    <div style={{ background: "rgba(74,222,128,0.15)", color: "#4ADE80", padding: "2px 10px", borderRadius: 4, fontSize: 11, fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
                      <Check size={10} /> Prototype Ready
                    </div>
                  )}
                </div>
                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, marginBottom: 12, lineHeight: 1.5 }}>{phase.description}</p>
                <div className="flex flex-wrap gap-2">
                  {phase.modules.map((m) => (
                    <span
                      key={m}
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        color: "rgba(255,255,255,0.55)",
                        padding: "3px 10px",
                        borderRadius: 4,
                        fontSize: 11,
                        fontWeight: 500,
                      }}
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
