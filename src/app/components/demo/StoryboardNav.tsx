import { useState } from "react";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";

interface StoryboardSection {
  id: string;
  title: string;
  icon: string;
  description: string;
  color: string;
  slides: { title: string; content: string; visual: string }[];
}

const sections: StoryboardSection[] = [
  {
    id: "overview",
    title: "Overview",
    icon: "🏛️",
    description: "Platform introduction and scope",
    color: "#1F6B3A",
    slides: [
      {
        title: "What is VanDrishti?",
        visual: "🌿",
        content: "VanDrishti is the Integrated Forest Management Platform for Odisha Forest Department — a complete digital operating system for Redhakhol Forest Division. It unifies Nursery Management, GIS Intelligence, Field Operations, Asset Tracking, and AI-Driven Decision Making into a single, connected platform accessible to all roles from DFO to Forest Guard.",
      },
      {
        title: "Problem Statement",
        visual: "📋",
        content: "Today, Redhakhol Forest Division operates on paper registers, manual reports, disconnected spreadsheets, and phone-based coordination. Information takes days to reach decision makers. Field observations are lost. Asset conditions are unknown. Patrol coverage is unmeasured. VanDrishti solves all of this — digitally, in real time.",
      },
      {
        title: "Platform Scope",
        visual: "📊",
        content: "8 Forest Ranges • 52 Nurseries • 200+ Field Staff • 43+ Assets • 847 km² Coverage • 10 User Roles • 6 Core Modules • Offline-First Mobile App • GIS-Powered Maps • AI Assistant • Real-Time Dashboards • Automated Reporting",
      },
    ],
  },
  {
    id: "nursery",
    title: "Nursery",
    icon: "🌱",
    description: "Seedling lifecycle management",
    color: "#16A34A",
    slides: [
      {
        title: "Nursery Digital Twin",
        visual: "🗺️",
        content: "Every nursery bed is mapped as a digital layer on GIS. Nursery managers see real-time status of each bed: species, count, age, survival rate, last watered. Color-coded alerts (Green/Yellow/Red) replace manual registers. Any change made in the field — watering, inspection, dispatch — instantly updates the central database.",
      },
      {
        title: "Seedling Dispatch System",
        visual: "📦",
        content: "The dispatch workflow is fully digital: AI recommends optimal seedling quantities per plantation block based on targets and survival rates → Digital challan generated → QR code for recipient confirmation → Inventory auto-deducted → Dispatch linked to plantation outcome tracking. End-to-end traceability from nursery bed to plantation block.",
      },
      {
        title: "Nursery Analytics",
        visual: "📈",
        content: "Automated reports track: Species-wise survival rates, bed utilization, watering compliance, seasonal performance trends. Automatic alerts when survival drops below threshold. Comparison across 52 nurseries in division. Forester performance metrics. One-click monthly report generation for ACF submission.",
      },
    ],
  },
  {
    id: "gis",
    title: "GIS",
    icon: "🗺️",
    description: "Spatial intelligence platform",
    color: "#7C3AED",
    slides: [
      {
        title: "Integrated GIS Platform",
        visual: "🌐",
        content: "Multi-layer GIS platform with: Forest boundary layers, plantation block polygons, patrol coverage heatmaps, asset location pins, wildlife movement tracks, encroachment detection zones, road network, water bodies, village boundaries. All layers are role-filtered — guards see what they need, DFO sees everything.",
      },
      {
        title: "Real-Time Patrol Heatmap",
        visual: "🔥",
        content: "Every GPS position logged during patrol is aggregated into a live heatmap. Division shows patrol density across all ranges — instantly identifying coverage gaps. Supervisors can redirect patrol resources to uncovered zones. 30-day, 90-day, and seasonal views. Integrated with performance KPIs.",
      },
      {
        title: "Advanced GIS Workflows",
        visual: "⚙️",
        content: "KML/GeoJSON import → Boundary editing with audit trail → Layer versioning → Orthomosaic upload (drone imagery) → Automated change detection → Export for SFRI and State HQ reporting. GIS Administrator manages dataset lifecycle. All changes logged with user ID and timestamp for accountability.",
      },
    ],
  },
  {
    id: "field",
    title: "Field Operations",
    icon: "🛡️",
    description: "Mobile patrol and field tools",
    color: "#D97706",
    slides: [
      {
        title: "Mobile-First Field App",
        visual: "📱",
        content: "Progressive Web App works on any Android smartphone. Designed for 2G networks and intermittent connectivity. Loads offline map tiles automatically when in network zone. Field guards need no training beyond using a smartphone. Large touch targets, simple navigation, works with sweaty or dirty hands. Fully supports Odia language.",
      },
      {
        title: "GPS Patrol Tracking",
        visual: "📍",
        content: "Patrol session started with one tap. GPS records position every 30 seconds. Pre-assigned route displayed on map. Checkpoint detection is automatic — guard just walks past. Patrol data syncs to supervisor dashboard when network available. Deviation alert sent if guard moves significantly off-assigned route. No manual input needed for basic patrol.",
      },
      {
        title: "Offline-First Architecture",
        visual: "💾",
        content: "All data captured offline is stored in encrypted local database. When connectivity returns, sync is automatic and silent. Conflict resolution is built-in. No data is ever lost. Offline map tiles pre-downloaded for division area. Asset inspection forms pre-cached. Task assignments pre-synced every morning. Guards can work confidently in deep forest without signal.",
      },
    ],
  },
  {
    id: "ai",
    title: "AI Intelligence",
    icon: "🤖",
    description: "Natural language insights",
    color: "#8B5CF6",
    slides: [
      {
        title: "Natural Language Queries",
        visual: "💬",
        content: "Officers can ask questions in plain language — no forms, no filters, no reports to navigate. 'Which nurseries need attention?' → AI queries all 52 nurseries and returns ranked list with context. 'Show me patrol gaps' → AI renders GIS map with highlighted uncovered zones. 'Generate monthly summary' → 12-page report in 30 seconds. Available in English and Odia.",
      },
      {
        title: "Proactive AI Recommendations",
        visual: "💡",
        content: "AI doesn't wait to be asked. It continuously analyzes data and surfaces proactive recommendations: Monsoon planting season approaching — pre-position seedlings now. Guard X hasn't taken leave in 90 days — compliance risk. Fire danger elevated in Range 3 based on weather data. Pattern detected: 4 watch tower radios from same faulty vendor batch. Each recommendation includes one-click action.",
      },
      {
        title: "AI-Powered Reporting",
        visual: "📋",
        content: "Automated report generation replaces manual compilation. Weekly briefings, monthly summaries, quarterly reviews, annual reports — all auto-generated from live data. AI adds narrative context, highlights anomalies, and formats for the specific audience (DFO vs ACF vs State HQ). Reports include embedded maps, charts, and statistical comparisons. Estimated time saving: 40 hours per month per division.",
      },
    ],
  },
  {
    id: "reports",
    title: "Reports",
    icon: "📊",
    description: "Analytics and reporting",
    color: "#0891B2",
    slides: [
      {
        title: "Unified Reporting Engine",
        visual: "📈",
        content: "All reports generated from a single unified data warehouse. No more collecting data from multiple sources, manual formatting, or copy-paste errors. One-click generation for: Daily patrol reports, Weekly division briefings, Monthly nursery performance, Quarterly asset reports, Annual plantation assessments, Compliance reports for State HQ and MoEFCC.",
      },
      {
        title: "Custom Analytics Dashboard",
        visual: "🎯",
        content: "Role-specific dashboards show the right metrics for each user: DFO sees division-level KPIs → Range Officer sees range performance → Nursery Manager sees bed and species analytics → Guard sees personal patrol history. Drill-down from summary to detail at every level. Chart types: line, bar, heatmap, pie, geographic.",
      },
      {
        title: "Export & Integration",
        visual: "🔗",
        content: "Reports exported as: PDF (formatted for government submission), Excel (for further analysis), CSV (for SFRI integration). Scheduled report delivery via email. API integration ready for State Forest Portal and e-District system. All reports with digital signature capability for compliance.",
      },
    ],
  },
  {
    id: "admin",
    title: "Administration",
    icon: "⚙️",
    description: "System governance",
    color: "#6B7280",
    slides: [
      {
        title: "Role-Based Access Control",
        visual: "🔐",
        content: "Granular permission system: 10 predefined roles with specific module access. DFO has read access across everything, write on approvals. Guard has mobile app access only. Custom roles can be created for temporary assignments. All access changes logged. Two-factor authentication for administrative users. Password policy enforcement.",
      },
      {
        title: "User & Hierarchy Management",
        visual: "👥",
        content: "Digital org chart mirrors physical hierarchy: Division → Range → Beat → Guard. Adding a new user takes 2 minutes. Transfer is a click — automatically updates access and routing. Guard's patrol data automatically aggregated to new range supervisor. Hierarchy changes take effect immediately across the platform.",
      },
      {
        title: "System Health & Audit",
        visual: "💊",
        content: "Real-time system health dashboard: Server uptime, database performance, API response times, mobile sync success rates, storage utilization. Complete audit log: Every data change, login, report generation logged with user and timestamp. Data backup every 4 hours. 99.5% uptime SLA. Government-grade data security and hosting.",
      },
    ],
  },
  {
    id: "future",
    title: "Future",
    icon: "🚀",
    description: "Expansion roadmap",
    color: "#C8A45A",
    slides: [
      {
        title: "Phase Rollout Plan",
        visual: "🗓️",
        content: "Phase 1: Core Platform (6 months) — Nursery, Field App, Basic GIS, Tasks, Reports. Phase 2: GIS & Mobile (9 months) — Advanced GIS, Offline mobile optimization, Asset management. Phase 3: AI Intelligence (12 months) — AI Assistant, Predictive analytics, Automated insights. Phase 4: Analytics (18 months) — Advanced analytics, State HQ integration. Phase 5: Future Modules (24+ months).",
      },
      {
        title: "Future Module Ecosystem",
        visual: "🌐",
        content: "Planned expansions: Human Resource Management (staff records, skills tracking) • Leave Management (digital leave applications) • Payroll integration with IFMS • Vehicle tracking (GPS for department vehicles) • Drone Operations management • Forest Offence Tracking (court cases, penalties) • Citizen Engagement (eco-tourism, forest complaint portal) • Wildlife database integration.",
      },
      {
        title: "Replication Potential",
        visual: "📍",
        content: "VanDrishti is designed for replication across all 19 forest divisions in Odisha. The platform architecture supports multi-division deployment with division-specific configuration, centralized state-level dashboards, cross-division analytics, and standardized reporting to MoEFCC. After Redhakhol success, rollout to all Odisha divisions within 24 months.",
      },
    ],
  },
];

interface StoryboardNavProps {
  onBack: () => void;
}

export function StoryboardNav({ onBack }: StoryboardNavProps) {
  const [activeSection, setActiveSection] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);

  const section = sections[activeSection];
  const slide = section.slides[activeSlide];

  const goNextSlide = () => {
    if (activeSlide < section.slides.length - 1) {
      setActiveSlide(activeSlide + 1);
    } else if (activeSection < sections.length - 1) {
      setActiveSection(activeSection + 1);
      setActiveSlide(0);
    }
  };

  const goPrevSlide = () => {
    if (activeSlide > 0) {
      setActiveSlide(activeSlide - 1);
    } else if (activeSection > 0) {
      setActiveSection(activeSection - 1);
      setActiveSlide(sections[activeSection - 1].slides.length - 1);
    }
  };

  const totalSlides = sections.reduce((a, s) => a + s.slides.length, 0);
  const currentSlideGlobal = sections.slice(0, activeSection).reduce((a, s) => a + s.slides.length, 0) + activeSlide + 1;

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
        <div style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>Interactive Storyboard</div>
        <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 12 }}>{currentSlideGlobal} / {totalSlides}</div>
      </div>

      {/* Progress bar */}
      <div style={{ height: 2, background: "rgba(255,255,255,0.06)" }}>
        <div
          style={{
            height: "100%",
            background: section.color,
            width: `${(currentSlideGlobal / totalSlides) * 100}%`,
            transition: "width 0.4s ease",
          }}
        />
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Section tabs */}
        <div
          className="w-48 flex-shrink-0 py-4 px-2 overflow-y-auto"
          style={{ borderRight: "1px solid rgba(255,255,255,0.06)" }}
        >
          {sections.map((s, i) => (
            <button
              key={s.id}
              onClick={() => { setActiveSection(i); setActiveSlide(0); }}
              style={{
                width: "100%",
                textAlign: "left",
                background: i === activeSection ? s.color + "15" : "transparent",
                border: i === activeSection ? `1px solid ${s.color}30` : "1px solid transparent",
                borderRadius: 8,
                padding: "9px 10px",
                marginBottom: 2,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span style={{ fontSize: 16 }}>{s.icon}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ color: i === activeSection ? "#fff" : "rgba(255,255,255,0.5)", fontSize: 12, fontWeight: i === activeSection ? 600 : 400 }}>{s.title}</div>
                <div style={{ color: "rgba(255,255,255,0.25)", fontSize: 10 }}>{s.slides.length} slides</div>
              </div>
              {i === activeSection && <ChevronRight size={12} style={{ color: s.color, flexShrink: 0 }} />}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col overflow-hidden p-6">
          {/* Slide tabs */}
          <div className="flex gap-2 mb-5">
            {section.slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveSlide(i)}
                style={{
                  flex: 1,
                  padding: "8px 12px",
                  background: i === activeSlide ? section.color + "20" : "rgba(255,255,255,0.03)",
                  border: i === activeSlide ? `1px solid ${section.color}40` : "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 8,
                  color: i === activeSlide ? "#fff" : "rgba(255,255,255,0.35)",
                  fontSize: 12,
                  fontWeight: i === activeSlide ? 600 : 400,
                  cursor: "pointer",
                }}
              >
                {i + 1}
              </button>
            ))}
          </div>

          {/* Main slide */}
          <div
            className="flex-1 rounded-2xl flex flex-col overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${section.color}10 0%, rgba(10,31,15,0.5) 100%)`,
              border: `1px solid ${section.color}20`,
            }}
          >
            <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: 20,
                  background: section.color + "20",
                  border: `1px solid ${section.color}40`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 32,
                  marginBottom: 24,
                }}
              >
                {slide.visual}
              </div>
              <div style={{ color: section.color, fontSize: 11, fontWeight: 600, letterSpacing: "1px", textTransform: "uppercase", marginBottom: 10 }}>
                {section.title} · Slide {activeSlide + 1}
              </div>
              <h2 style={{ color: "#fff", fontSize: 24, fontWeight: 700, letterSpacing: "-0.5px", marginBottom: 16 }}>
                {slide.title}
              </h2>
              <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 15, lineHeight: 1.8, maxWidth: 600 }}>
                {slide.content}
              </p>
            </div>

            <div
              className="flex items-center justify-between p-5"
              style={{ borderTop: `1px solid ${section.color}15` }}
            >
              <button
                onClick={goPrevSlide}
                disabled={activeSection === 0 && activeSlide === 0}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "rgba(255,255,255,0.5)",
                  padding: "8px 16px",
                  borderRadius: 7,
                  fontSize: 13,
                  cursor: activeSection === 0 && activeSlide === 0 ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  opacity: activeSection === 0 && activeSlide === 0 ? 0.4 : 1,
                }}
              >
                <ArrowLeft size={14} /> Previous
              </button>

              <div className="flex gap-1">
                {section.slides.map((_, i) => (
                  <div
                    key={i}
                    style={{
                      width: i === activeSlide ? 20 : 6,
                      height: 6,
                      borderRadius: 3,
                      background: i === activeSlide ? section.color : "rgba(255,255,255,0.15)",
                      transition: "all 0.3s ease",
                      cursor: "pointer",
                    }}
                    onClick={() => setActiveSlide(i)}
                  />
                ))}
              </div>

              <button
                onClick={goNextSlide}
                disabled={activeSection === sections.length - 1 && activeSlide === section.slides.length - 1}
                style={{
                  background: `linear-gradient(135deg, ${section.color}, ${section.color}CC)`,
                  border: "none",
                  color: "#fff",
                  padding: "8px 16px",
                  borderRadius: 7,
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                Next <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
