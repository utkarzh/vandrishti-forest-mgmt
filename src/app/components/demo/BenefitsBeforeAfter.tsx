import { ArrowLeft, CheckCircle, XCircle, ArrowRight } from "lucide-react";

const benefits = [
  {
    icon: "💯",
    title: "100% Digital Operations",
    description: "Complete elimination of paper registers, manual reports, and physical data transfer. Every operation — from nursery watering to executive reporting — is digital.",
    metric: "Zero paper forms",
    color: "#1F6B3A",
  },
  {
    icon: "📵",
    title: "Offline-First Design",
    description: "Built for India's forest terrain. Field operations continue with zero connectivity. Data captured offline syncs automatically when network returns. No data ever lost.",
    metric: "Works in deep forest",
    color: "#D97706",
  },
  {
    icon: "🗺️",
    title: "GIS-Powered Decision Making",
    description: "Every data point — patrol paths, nursery locations, assets, incidents — is spatially aware. Decisions backed by real geographic intelligence, not just numbers.",
    metric: "847 km² mapped",
    color: "#7C3AED",
  },
  {
    icon: "🤖",
    title: "AI-Assisted Analytics",
    description: "Natural language querying, proactive recommendations, pattern detection, and automated report generation. AI reduces analytical workload by 40+ hours per month.",
    metric: "40+ hrs saved monthly",
    color: "#8B5CF6",
  },
  {
    icon: "⚡",
    title: "Real-Time Monitoring",
    description: "DFO sees live division status. Range Officers see guard locations. Supervisors receive instant alerts. Information flows in seconds, not days.",
    metric: "< 30 second updates",
    color: "#0891B2",
  },
  {
    icon: "🔐",
    title: "Role-Based Governance",
    description: "10 distinct roles with appropriate access. Complete audit trail. Every action logged. Accountability built into the platform architecture. Government-grade security.",
    metric: "10 roles, zero gaps",
    color: "#DC2626",
  },
  {
    icon: "🚀",
    title: "Future Expandability",
    description: "Modular architecture allows adding HR Management, Leave, Payroll, Vehicle Tracking, Drone Operations, and Citizen Engagement without rebuilding the platform.",
    metric: "7+ future modules ready",
    color: "#C8A45A",
  },
];

const beforeItems = [
  "Paper nursery registers updated manually",
  "Patrol data recorded in physical logbooks",
  "Asset condition unknown until physically inspected",
  "Reports compiled from multiple sources over days",
  "Disconnected spreadsheets across ranges",
  "Phone calls for incident coordination",
  "No visibility of patrol coverage gaps",
  "Manual data entry with transcription errors",
  "Information delay: days to reach DFO",
  "No wildlife movement tracking",
];

const afterItems = [
  "Real-time nursery dashboard with live survival rates",
  "GPS patrol automatically tracked on GIS map",
  "Asset health scores from mobile field inspections",
  "One-click report generation from live data",
  "Unified platform with centralized data warehouse",
  "Automated multi-level alert and task system",
  "AI-powered patrol coverage heatmap with gap detection",
  "Structured digital forms with validation",
  "Information flows in under 30 seconds to any device",
  "GIS-based wildlife movement intelligence database",
];

interface BenefitsBeforeAfterProps {
  onBack: () => void;
  view: "benefits" | "before-after";
}

export function BenefitsBeforeAfter({ onBack, view }: BenefitsBeforeAfterProps) {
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
        className="flex items-center justify-between px-6 py-4"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
      >
        <button
          onClick={onBack}
          style={{ color: "rgba(255,255,255,0.4)", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}
        >
          <ArrowLeft size={15} /> Back
        </button>
        <div style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>
          {view === "benefits" ? "Key Platform Benefits" : "Before vs After VanDrishti"}
        </div>
        <div style={{ width: 60 }} />
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-6">
        {view === "benefits" ? (
          <>
            <div className="text-center mb-8">
              <div style={{ color: "#C8A45A", fontSize: 12, fontWeight: 600, letterSpacing: "1px", textTransform: "uppercase", marginBottom: 8 }}>Why VanDrishti</div>
              <h2 style={{ color: "#fff", fontSize: 28, fontWeight: 800, letterSpacing: "-0.5px", marginBottom: 8 }}>Built for Forest Operations</h2>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14 }}>Every feature designed for the specific needs of Odisha Forest Department</p>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: 16,
              }}
            >
              {benefits.map((b) => (
                <div
                  key={b.title}
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: `1px solid ${b.color}25`,
                    borderRadius: 14,
                    padding: 20,
                  }}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 12,
                        background: b.color + "20",
                        border: `1px solid ${b.color}40`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 22,
                        flexShrink: 0,
                      }}
                    >
                      {b.icon}
                    </div>
                    <div>
                      <div style={{ color: "#fff", fontWeight: 700, fontSize: 15, marginBottom: 2 }}>{b.title}</div>
                      <div
                        style={{
                          background: b.color + "20",
                          color: b.color,
                          padding: "2px 8px",
                          borderRadius: 4,
                          fontSize: 10,
                          fontWeight: 600,
                          display: "inline-block",
                        }}
                      >
                        {b.metric}
                      </div>
                    </div>
                  </div>
                  <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 13, lineHeight: 1.6 }}>{b.description}</p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="text-center mb-8">
              <div style={{ color: "#C8A45A", fontSize: 12, fontWeight: 600, letterSpacing: "1px", textTransform: "uppercase", marginBottom: 8 }}>Transformation</div>
              <h2 style={{ color: "#fff", fontSize: 28, fontWeight: 800, letterSpacing: "-0.5px", marginBottom: 8 }}>The Redhakhol Digital Transformation</h2>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14 }}>Comparing today's operations with VanDrishti-powered operations</p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 24,
              }}
            >
              {/* Before */}
              <div
                style={{
                  background: "rgba(220,38,38,0.05)",
                  border: "1px solid rgba(220,38,38,0.2)",
                  borderRadius: 16,
                  padding: 24,
                }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div style={{ fontSize: 24 }}>📋</div>
                  <div>
                    <div style={{ color: "#F87171", fontWeight: 700, fontSize: 18 }}>Before VanDrishti</div>
                    <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 12 }}>Current manual operations</div>
                  </div>
                </div>
                {beforeItems.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 mb-3">
                    <XCircle size={16} style={{ color: "#F87171", flexShrink: 0, marginTop: 1 }} />
                    <span style={{ color: "rgba(255,255,255,0.55)", fontSize: 13, lineHeight: 1.5 }}>{item}</span>
                  </div>
                ))}
              </div>

              {/* After */}
              <div
                style={{
                  background: "rgba(31,107,58,0.08)",
                  border: "1px solid rgba(31,107,58,0.3)",
                  borderRadius: 16,
                  padding: 24,
                }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div style={{ fontSize: 24 }}>🌿</div>
                  <div>
                    <div style={{ color: "#4ADE80", fontWeight: 700, fontSize: 18 }}>With VanDrishti</div>
                    <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 12 }}>Digital-first operations</div>
                  </div>
                </div>
                {afterItems.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 mb-3">
                    <CheckCircle size={16} style={{ color: "#4ADE80", flexShrink: 0, marginTop: 1 }} />
                    <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, lineHeight: 1.5 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary metrics */}
            <div
              className="mt-6 p-6 rounded-2xl"
              style={{
                background: "rgba(200,164,90,0.08)",
                border: "1px solid rgba(200,164,90,0.2)",
              }}
            >
              <div style={{ color: "#C8A45A", fontWeight: 700, fontSize: 15, marginBottom: 16, textAlign: "center" }}>Expected Impact Metrics</div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: 16,
                  textAlign: "center",
                }}
              >
                {[
                  { value: "80%", label: "Reduction in manual reporting time" },
                  { value: "3x", label: "Faster incident response" },
                  { value: "95%", label: "Data accuracy vs manual entry" },
                  { value: "40+", label: "Hours saved per month per officer" },
                ].map((m) => (
                  <div key={m.label}>
                    <div style={{ color: "#C8A45A", fontWeight: 800, fontSize: 28, letterSpacing: "-1px" }}>{m.value}</div>
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, marginTop: 4 }}>{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
