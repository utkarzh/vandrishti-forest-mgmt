import { useState } from "react";
import { Bell, Shield, Globe, Database, Smartphone, Users, Save } from "lucide-react";

const sections = [
  { id: "general", label: "General", icon: Globe },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security & Access", icon: Shield },
  { id: "data", label: "Data & Sync", icon: Database },
  { id: "mobile", label: "Mobile App", icon: Smartphone },
  { id: "roles", label: "Role Permissions", icon: Users },
];

export function Settings() {
  const [activeSection, setActiveSection] = useState("general");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left nav */}
      <div className="flex flex-col border-r py-6" style={{ width: 220, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="px-5 mb-4" style={{ fontSize: 11, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.05em" }}>
          Settings
        </div>
        {sections.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveSection(id)}
            className="flex items-center gap-3 mx-3 px-3 py-2.5 rounded-xl transition-all"
            style={{
              background: activeSection === id ? "#E8F5ED" : "transparent",
              color: activeSection === id ? "#1F6B3A" : "#6B7280",
            }}
          >
            <Icon size={15} />
            <span style={{ fontSize: 13, fontWeight: activeSection === id ? 600 : 400 }}>{label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col overflow-y-auto p-8">
        {activeSection === "general" && (
          <div className="max-w-xl flex flex-col gap-6">
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 700, color: "#1F2937" }}>General Settings</h2>
              <p style={{ fontSize: 13, color: "#6B7280", marginTop: 4 }}>Platform configuration for Redhakhol Forest Division</p>
            </div>

            {[
              { label: "Division Name", value: "Redhakhol Forest Division", type: "text" },
              { label: "Division Code", value: "RFD-2024-OD", type: "text" },
              { label: "State", value: "Odisha", type: "text" },
              { label: "Headquarters", value: "Sambalpur, Odisha 768001", type: "text" },
              { label: "Contact Email", value: "dfo.redhakhol@offd.gov.in", type: "email" },
            ].map((field) => (
              <div key={field.label}>
                <label style={{ fontSize: 13, fontWeight: 500, color: "#374151", display: "block", marginBottom: 6 }}>
                  {field.label}
                </label>
                <input
                  type={field.type}
                  defaultValue={field.value}
                  className="w-full rounded-xl px-4 py-2.5 border outline-none focus:border-green-500 transition-colors"
                  style={{ fontSize: 13, color: "#1F2937", borderColor: "rgba(31,107,58,0.2)", background: "#F7F9F7" }}
                />
              </div>
            ))}

            <div>
              <label style={{ fontSize: 13, fontWeight: 500, color: "#374151", display: "block", marginBottom: 6 }}>
                Default Language
              </label>
              <select className="w-full rounded-xl px-4 py-2.5 border outline-none" style={{ fontSize: 13, color: "#1F2937", borderColor: "rgba(31,107,58,0.2)", background: "#F7F9F7" }}>
                <option>English</option>
                <option>Odia (ଓଡ଼ିଆ)</option>
                <option>Hindi</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: 13, fontWeight: 500, color: "#374151", display: "block", marginBottom: 6 }}>
                Timezone
              </label>
              <select className="w-full rounded-xl px-4 py-2.5 border outline-none" style={{ fontSize: 13, color: "#1F2937", borderColor: "rgba(31,107,58,0.2)", background: "#F7F9F7" }}>
                <option>IST (UTC +5:30) — Asia/Kolkata</option>
              </select>
            </div>
          </div>
        )}

        {activeSection === "notifications" && (
          <div className="max-w-xl flex flex-col gap-6">
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 700, color: "#1F2937" }}>Notification Settings</h2>
              <p style={{ fontSize: 13, color: "#6B7280", marginTop: 4 }}>Configure alert and notification preferences</p>
            </div>
            {[
              { label: "Critical Alerts", desc: "Immediate alerts for critical incidents", enabled: true },
              { label: "Task Reminders", desc: "Reminders for due and overdue tasks", enabled: true },
              { label: "Daily Reports", desc: "Automated daily summary reports", enabled: false },
              { label: "Nursery Health Alerts", desc: "Low survival rate notifications", enabled: true },
              { label: "Asset Maintenance Due", desc: "Upcoming maintenance schedule alerts", enabled: true },
              { label: "Patrol Coverage Alerts", desc: "Below-threshold patrol coverage warnings", enabled: false },
            ].map((n, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b" style={{ borderColor: "rgba(31,107,58,0.06)" }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "#1F2937" }}>{n.label}</div>
                  <div style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>{n.desc}</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked={n.enabled} className="sr-only" />
                  <div
                    className="rounded-full transition-all"
                    style={{ width: 40, height: 22, background: n.enabled ? "#1F6B3A" : "#D1D5DB", position: "relative" }}
                  >
                    <div
                      className="absolute top-0.5 rounded-full bg-white transition-all"
                      style={{ width: 18, height: 18, left: n.enabled ? 20 : 2 }}
                    />
                  </div>
                </label>
              </div>
            ))}
          </div>
        )}

        {(activeSection === "security" || activeSection === "data" || activeSection === "mobile" || activeSection === "roles") && (
          <div className="max-w-xl">
            <h2 style={{ fontSize: 18, fontWeight: 700, color: "#1F2937" }}>
              {sections.find((s) => s.id === activeSection)?.label}
            </h2>
            <p style={{ fontSize: 13, color: "#6B7280", marginTop: 4 }}>
              Configure {sections.find((s) => s.id === activeSection)?.label.toLowerCase()} settings for VanDrishti platform.
            </p>
            <div className="mt-8 rounded-2xl border p-8 flex flex-col items-center gap-3" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#F7F9F7", borderStyle: "dashed" }}>
              {(() => { const sec = sections.find((s) => s.id === activeSection); return sec ? <sec.icon size={32} style={{ color: "#9CA3AF" }} /> : null; })()}
              <p style={{ fontSize: 14, color: "#6B7280" }}>This settings section is available in production</p>
            </div>
          </div>
        )}

        {/* Save button */}
        <div className="mt-8">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 rounded-xl px-6 py-2.5 text-white transition-all"
            style={{ background: saved ? "#10B981" : "linear-gradient(135deg,#1F6B3A,#2E8B57)", fontSize: 13 }}
          >
            <Save size={15} />
            {saved ? "Saved!" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
