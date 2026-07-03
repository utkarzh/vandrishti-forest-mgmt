import { useState } from "react";
import { Download, CheckCircle, Lock, Star, Package, Users, Car, Calendar, Truck, GraduationCap, FileWarning, Plane, Globe, ArrowRight } from "lucide-react";

const securityPolicies = [
  { label: "Minimum Password Length", value: "10 characters", type: "text" },
  { label: "Password Expiry", value: "90 days", type: "select", options: ["30 days", "60 days", "90 days", "Never"] },
  { label: "2FA Required", value: "Enabled", type: "toggle" },
  { label: "Session Timeout", value: "30 minutes", type: "select", options: ["15 min", "30 min", "60 min", "Never"] },
  { label: "Max Login Attempts", value: "5 attempts", type: "select", options: ["3 attempts", "5 attempts", "10 attempts"] },
  { label: "Device Encryption Required", value: "Enabled", type: "toggle" },
];

const localizationItems = [
  { key: "dashboard.welcome", english: "Welcome to VanDrishti", odia: "ଭ୍ୟାନ୍ ଦୃଷ୍ଟିକୁ ସ୍ୱାଗତ", status: "translated" },
  { key: "nursery.production", english: "Seedling Production", odia: "ଚାରା ଉତ୍ପାଦନ", status: "translated" },
  { key: "patrol.coverage", english: "Patrol Coverage", odia: "ଟହଲ ଆଚ୍ଛାଦନ", status: "translated" },
  { key: "asset.inspection", english: "Asset Inspection", odia: "ସ୍ଥିର ସ୍ଥିତି ଯାଞ୍ଚ", status: "translated" },
  { key: "report.executive", english: "Executive Report", odia: "—", status: "missing" },
  { key: "ai.recommendation", english: "AI Recommendation", odia: "—", status: "missing" },
];

const futureModules = [
  {
    id: "hrm", name: "Human Resource Management", description: "Employee records, service history, transfers, promotions, and appraisals for all forest staff.",
    category: "HR & Admin", icon: Users, color: "#3B82F6", bg: "#EFF6FF", status: "coming_soon", eta: "Q3 FY2025",
  },
  {
    id: "leave", name: "Leave Management", description: "Online leave applications, approval workflows, leave balance tracking, and reports for all employees.",
    category: "HR & Admin", icon: Calendar, color: "#8B5CF6", bg: "#F5F3FF", status: "coming_soon", eta: "Q3 FY2025",
  },
  {
    id: "vehicle", name: "Vehicle Management", description: "Fleet tracking, fuel logs, maintenance schedules, and GPS integration for all division vehicles.",
    category: "Operations", icon: Car, color: "#059669", bg: "#ECFDF5", status: "coming_soon", eta: "Q4 FY2025",
  },
  {
    id: "visitor", name: "Visitor Management", description: "Visitor gate pass, eco-tourism booking, research permit applications and digital register.",
    category: "Governance", icon: Users, color: "#F59E0B", bg: "#FFFBEB", status: "coming_soon", eta: "Q4 FY2025",
  },
  {
    id: "training", name: "Training Management", description: "Online training modules, certification tracking, skill assessment and CPD records for forest staff.",
    category: "HR & Admin", icon: GraduationCap, color: "#0284C7", bg: "#E0F2FE", status: "planned", eta: "Q1 FY2026",
  },
  {
    id: "offence", name: "Forest Offence Tracking", description: "FIR-based offence management, court case tracking, evidence management, and conviction records.",
    category: "Legal & Compliance", icon: FileWarning, color: "#DC2626", bg: "#FEF2F2", status: "planned", eta: "Q1 FY2026",
  },
  {
    id: "drone", name: "Drone Operations", description: "Drone flight planning, mission scheduling, orthomosaic processing and AI-based canopy analysis.",
    category: "Technology", icon: Plane, color: "#1F6B3A", bg: "#E8F5ED", status: "planned", eta: "Q2 FY2026",
  },
  {
    id: "payroll", name: "Payroll Integration", description: "Salary processing, allowance management, and integration with Odisha Treasury portal.",
    category: "Finance", icon: Package, color: "#7C3AED", bg: "#F5F3FF", status: "planned", eta: "Q2 FY2026",
  },
];

function StatusTag({ status }: { status: string }) {
  const map: Record<string, [string, string, string]> = {
    coming_soon: ["#FFFBEB", "#D97706", "Coming Soon"],
    planned: ["#F5F3FF", "#7C3AED", "Planned"],
    available: ["#ECFDF5", "#059669", "Available"],
  };
  const [bg, color, label] = map[status] || ["#F3F4F6", "#6B7280", status];
  return <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20, background: bg, color, textTransform: "uppercase", letterSpacing: 0.3 }}>{label}</span>;
}

function Toggle({ enabled }: { enabled: boolean }) {
  return (
    <div className="relative rounded-full" style={{ width: 40, height: 22, background: enabled ? "#1F6B3A" : "#D1D5DB", cursor: "pointer" }}>
      <div className="absolute top-1 rounded-full" style={{ width: 14, height: 14, background: "#fff", left: enabled ? 22 : 4, transition: "left 0.2s" }} />
    </div>
  );
}

export function ModuleMarketplace() {
  const [activeSection, setActiveSection] = useState<"marketplace" | "security" | "localization">("marketplace");
  const [filter, setFilter] = useState("All");

  const categories = ["All", "HR & Admin", "Operations", "Governance", "Legal & Compliance", "Technology", "Finance"];
  const filtered = futureModules.filter(m => filter === "All" || m.category === filter);

  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-5">
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>Platform Administration</div>
          <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Module marketplace · Security center · Localization management</div>
        </div>

        {/* Section tabs */}
        <div className="flex gap-2">
          {[
            { id: "marketplace", label: "🛒 Module Marketplace" },
            { id: "security", label: "🔒 Security Center" },
            { id: "localization", label: "🌐 Localization" },
          ].map(t => (
            <button key={t.id} onClick={() => setActiveSection(t.id as any)}
              className="px-4 py-2 rounded-lg transition-all"
              style={{
                background: activeSection === t.id ? "#1F6B3A" : "#fff",
                color: activeSection === t.id ? "#fff" : "#374151",
                border: `1px solid ${activeSection === t.id ? "#1F6B3A" : "#E5E7EB"}`,
                fontSize: 13
              }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Module Marketplace */}
        {activeSection === "marketplace" && (
          <>
            <div className="flex gap-2 flex-wrap">
              {categories.map(c => (
                <button key={c} onClick={() => setFilter(c)}
                  className="px-3 py-1.5 rounded-lg text-sm transition-all"
                  style={{
                    background: filter === c ? "#E8F5ED" : "#fff",
                    color: filter === c ? "#1F6B3A" : "#374151",
                    border: `1px solid ${filter === c ? "#BBF7D0" : "#E5E7EB"}`,
                    fontSize: 12
                  }}>
                  {c}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4">
              {filtered.map(mod => {
                const Icon = mod.icon;
                return (
                  <div key={mod.id} className="rounded-xl p-5 transition-all hover:shadow-md"
                    style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                    <div className="flex items-start gap-4">
                      <div className="rounded-xl p-3 shrink-0" style={{ background: mod.bg }}>
                        <Icon size={24} style={{ color: mod.color }} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>{mod.name}</span>
                          <StatusTag status={mod.status} />
                        </div>
                        <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 6 }}>{mod.category} · ETA: {mod.eta}</div>
                        <div style={{ fontSize: 12, color: "#6B7280", lineHeight: 1.5 }}>{mod.description}</div>
                        <div className="flex items-center gap-3 mt-4">
                          <button className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all"
                            style={{ background: mod.status === "available" ? "#1F6B3A" : "#F3F4F6", color: mod.status === "available" ? "#fff" : "#9CA3AF", fontSize: 12 }}>
                            {mod.status === "available" ? <><Download size={12} />Install</> : <><Lock size={12} />Notify Me</>}
                          </button>
                          <button className="flex items-center gap-1 px-3 py-2 rounded-lg"
                            style={{ background: "#F3F4F6", color: "#374151", fontSize: 12 }}>
                            <ArrowRight size={12} />Learn More
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Security Center */}
        {activeSection === "security" && (
          <div className="grid grid-cols-2 gap-5">
            <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>Security Policies</div>
              <div className="space-y-4">
                {securityPolicies.map((p, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg" style={{ background: "#FAFAFA" }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500, color: "#374151" }}>{p.label}</div>
                      <div style={{ fontSize: 11, color: "#9CA3AF" }}>Current: {p.value}</div>
                    </div>
                    {p.type === "toggle" ? (
                      <Toggle enabled={p.value === "Enabled"} />
                    ) : p.type === "select" ? (
                      <select style={{ fontSize: 12, padding: "4px 8px", borderRadius: 8, border: "1px solid #E5E7EB", outline: "none", color: "#374151" }}>
                        {p.options?.map(o => <option key={o} selected={o === p.value}>{o}</option>)}
                      </select>
                    ) : (
                      <input defaultValue={p.value} style={{ fontSize: 12, padding: "4px 8px", borderRadius: 8, border: "1px solid #E5E7EB", outline: "none", color: "#374151", width: 120 }} />
                    )}
                  </div>
                ))}
              </div>
              <button className="mt-4 w-full py-2 rounded-lg text-white" style={{ background: "#1F6B3A", fontSize: 13 }}>Save Security Policies</button>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl p-5" style={{ background: "linear-gradient(135deg, #0F3D20, #1F6B3A)", boxShadow: "0 4px 20px rgba(31,107,58,0.2)" }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#fff", marginBottom: 12 }}>Security Score</div>
                <div style={{ fontSize: 48, fontWeight: 900, color: "#86EFAC" }}>94<span style={{ fontSize: 20 }}>/100</span></div>
                <div style={{ fontSize: 13, color: "#D1FAE5", marginTop: 4 }}>Excellent security posture</div>
                <div className="mt-4 space-y-2">
                  {[
                    { label: "Password Policy", score: 100 },
                    { label: "2FA Coverage", score: 78 },
                    { label: "Device Security", score: 92 },
                    { label: "Access Reviews", score: 88 },
                  ].map(s => (
                    <div key={s.label}>
                      <div className="flex justify-between mb-1">
                        <span style={{ fontSize: 11, color: "#D1FAE5" }}>{s.label}</span>
                        <span style={{ fontSize: 11, color: "#86EFAC", fontWeight: 600 }}>{s.score}%</span>
                      </div>
                      <div className="rounded-full" style={{ height: 4, background: "rgba(255,255,255,0.2)" }}>
                        <div style={{ width: `${s.score}%`, height: "100%", background: "#86EFAC", borderRadius: 999 }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl p-4" style={{ background: "#FFFBEB", border: "1px solid #FDE68A" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#92400E", marginBottom: 8 }}>Recommendations</div>
                <div className="space-y-2">
                  {["Enforce 2FA for all officer roles", "Review inactive accounts (45 days)", "Enable device encryption policy"].map((r, i) => (
                    <div key={i} style={{ fontSize: 12, color: "#78350F" }}>• {r}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Localization */}
        {activeSection === "localization" && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              {[
                { lang: "English", coverage: 100, flag: "🇬🇧", total: 2840, translated: 2840 },
                { lang: "Odia", coverage: 82, flag: "🇮🇳", total: 2840, translated: 2328 },
              ].map((l, i) => (
                <div key={i} className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                  <div className="flex items-center gap-2 mb-3">
                    <span style={{ fontSize: 24 }}>{l.flag}</span>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: "#111827" }}>{l.lang}</div>
                      <div style={{ fontSize: 11, color: "#9CA3AF" }}>{l.translated}/{l.total} strings</div>
                    </div>
                    <span style={{ marginLeft: "auto", fontSize: 18, fontWeight: 800, color: l.coverage === 100 ? "#1F6B3A" : "#D97706" }}>{l.coverage}%</span>
                  </div>
                  <div className="rounded-full" style={{ height: 8, background: "#F3F4F6" }}>
                    <div style={{ width: `${l.coverage}%`, height: "100%", background: l.coverage === 100 ? "#1F6B3A" : "#F59E0B", borderRadius: 999 }} />
                  </div>
                </div>
              ))}
              <div className="rounded-xl p-5 flex flex-col items-center justify-center"
                style={{ background: "#FAFAFA", border: "2px dashed #E5E7EB" }}>
                <Globe size={28} style={{ color: "#D1D5DB", marginBottom: 8 }} />
                <div style={{ fontSize: 13, color: "#9CA3AF" }}>Add Language</div>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <table className="w-full">
                <thead>
                  <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #F3F4F6" }}>
                    {["Translation Key", "English", "Odia", "Status"].map(h => (
                      <th key={h} style={{ padding: "10px 14px", fontSize: 11, fontWeight: 600, color: "#9CA3AF", textAlign: "left" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {localizationItems.map(item => (
                    <tr key={item.key} style={{ borderBottom: "1px solid #F9FAFB" }}>
                      <td style={{ padding: "11px 14px", fontSize: 11, fontFamily: "monospace", color: "#6B7280" }}>{item.key}</td>
                      <td style={{ padding: "11px 14px", fontSize: 13, color: "#374151" }}>{item.english}</td>
                      <td style={{ padding: "11px 14px", fontSize: 13, color: item.odia === "—" ? "#D1D5DB" : "#374151" }}>{item.odia}</td>
                      <td style={{ padding: "11px 14px" }}>
                        {item.status === "translated" ? (
                          <span style={{ fontSize: 10, background: "#ECFDF5", color: "#059669", padding: "2px 7px", borderRadius: 20, fontWeight: 600 }}>Translated</span>
                        ) : (
                          <button style={{ fontSize: 10, background: "#FEF2F2", color: "#DC2626", padding: "2px 7px", borderRadius: 20, fontWeight: 600 }}>Missing — Add</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
