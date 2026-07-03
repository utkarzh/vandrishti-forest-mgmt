import { useState } from "react";
import { ArrowLeft, Camera, Clock, User, Droplets, Scissors, Bug, Leaf, MoveRight, Search, CheckCircle, AlertTriangle } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const germTrend = [
  { week: "W1", germinated: 6200, mortality: 180, survival: 92 },
  { week: "W2", germinated: 8400, mortality: 220, survival: 91 },
  { week: "W3", germinated: 11200, mortality: 280, survival: 90 },
  { week: "W4", germinated: 14600, mortality: 310, survival: 89 },
  { week: "W5", germinated: 16800, mortality: 340, survival: 89 },
  { week: "W6", germinated: 18400, mortality: 380, survival: 89 },
];

const activityTimeline = [
  { date: "Jun 10", type: "Watering", operator: "Suresh Kumar", remark: "Drip irrigation completed, 2 hrs", status: "done", icon: Droplets, color: "#3B82F6" },
  { date: "Jun 8", type: "Weeding", operator: "Anita Panda", remark: "Manual weeding completed, bed cleared", status: "done", icon: Scissors, color: "#10B981" },
  { date: "Jun 5", type: "Fertilization", operator: "Meena Nayak", remark: "NPK application 1.2 kg per 100 sqm", status: "done", icon: Leaf, color: "#D4A017" },
  { date: "Jun 1", type: "Health Assessment", operator: "Bijay Sahu (Forester)", remark: "Slight discoloration in sector 3, monitoring", status: "done", icon: CheckCircle, color: "#8B5CF6" },
  { date: "May 28", type: "Pest Control", operator: "Suresh Kumar", remark: "Neem-based spray applied to 60% of bed", status: "done", icon: Bug, color: "#DC2626" },
  { date: "Jun 14 (Scheduled)", type: "Watering", operator: "Assigned: Suresh Kumar", remark: "Next scheduled watering cycle", status: "upcoming", icon: Droplets, color: "#3B82F6" },
  { date: "Jun 18 (Scheduled)", type: "Root Pruning", operator: "Assigned: Anita Panda", remark: "Scheduled quarterly root pruning", status: "upcoming", icon: Scissors, color: "#10B981" },
];

const healthData = [
  { week: "W1", germination: 82, survival: 96, mortality: 2 },
  { week: "W2", germination: 86, survival: 93, mortality: 4 },
  { week: "W3", germination: 88, survival: 91, mortality: 5 },
  { week: "W4", germination: 90, survival: 89, mortality: 6 },
  { week: "W5", germination: 91, survival: 89, mortality: 6 },
];

interface BedManagementProps {
  bedId: string;
  onBack: () => void;
}

export function BedManagement({ bedId, onBack }: BedManagementProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "activities" | "health" | "photos">("overview");

  const bedInfo = {
    id: bedId,
    species: "Sal (Shorea robusta)",
    botanicalName: "Shorea robusta",
    sowDate: "Mar 1, 2026",
    nursery: "Badbahal Central Nursery",
    sown: 20000,
    germinated: 18400,
    available: 17850,
    dispatched: 4200,
    mortality: 550,
    survival: 89,
    area: "0.18 ha",
    section: "Block A, Row 1-4",
    status: "healthy",
    nextActivity: "Watering — Jun 14",
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="flex items-center justify-center rounded-xl p-2 border hover:bg-green-50 transition-colors" style={{ borderColor: "rgba(31,107,58,0.2)" }}>
            <ArrowLeft size={16} style={{ color: "#1F6B3A" }} />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span style={{ fontSize: 18, fontWeight: 700, color: "#1F2937" }}>{bedId}</span>
              <span className="rounded-full px-2 py-0.5" style={{ fontSize: 11, background: "#E8F5ED", color: "#1F6B3A" }}>Healthy</span>
            </div>
            <div style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>{bedInfo.species} · {bedInfo.nursery}</div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 rounded-xl px-3 py-2 border" style={{ fontSize: 12, color: "#6B7280", borderColor: "rgba(31,107,58,0.2)" }}>
            <Camera size={14} />
            Add Photo
          </button>
          <button className="flex items-center gap-2 rounded-xl px-3 py-2 text-white" style={{ background: "#1F6B3A", fontSize: 12 }}>
            <Leaf size={14} />
            Log Activity
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 px-6 pt-3 border-b" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
        {(["overview", "activities", "health", "photos"] as const).map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)} className="px-4 py-2 capitalize transition-all" style={{ fontSize: 13, fontWeight: activeTab === tab ? 600 : 400, color: activeTab === tab ? "#1F6B3A" : "#6B7280", borderBottom: `2px solid ${activeTab === tab ? "#1F6B3A" : "transparent"}`, marginBottom: -1 }}>
            {tab === "overview" ? "Overview" : tab === "activities" ? "Activity Log" : tab === "health" ? "Health Monitoring" : "Photos"}
          </button>
        ))}
      </div>

      <div className="flex-1 p-6">
        {activeTab === "overview" && (
          <div className="grid gap-5" style={{ gridTemplateColumns: "1fr 300px" }}>
            <div className="flex flex-col gap-5">
              {/* Stats */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Sown", value: bedInfo.sown.toLocaleString(), color: "#6B7280", bg: "#F7F9F7" },
                  { label: "Germinated", value: bedInfo.germinated.toLocaleString(), color: "#2E8B57", bg: "#E8F5ED" },
                  { label: "Available", value: bedInfo.available.toLocaleString(), color: "#1F6B3A", bg: "#E8F5ED" },
                  { label: "Dispatched", value: bedInfo.dispatched.toLocaleString(), color: "#7C3AED", bg: "#F5F3FF" },
                  { label: "Mortality", value: bedInfo.mortality.toLocaleString(), color: "#DC2626", bg: "#FEF2F2" },
                  { label: "Survival", value: `${bedInfo.survival}%`, color: "#1F6B3A", bg: "#E8F5ED" },
                ].map(({ label, value, color, bg }) => (
                  <div key={label} className="rounded-xl p-4" style={{ background: bg, border: "1px solid rgba(31,107,58,0.08)" }}>
                    <div style={{ fontSize: 22, fontWeight: 700, color, lineHeight: 1 }}>{value}</div>
                    <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 4 }}>{label}</div>
                  </div>
                ))}
              </div>

              {/* Growth progress */}
              <div className="rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Growth Progress Trend</div>
                <ResponsiveContainer width="100%" height={180}>
                  <LineChart data={germTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                    <XAxis dataKey="week" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}K`} />
                    <Tooltip formatter={(v: number, n: string) => [n === "survival" ? `${v}%` : `${(v / 1000).toFixed(1)}K`, n]} contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                    <Line key="germinated" type="monotone" dataKey="germinated" name="Germinated" stroke="#2E8B57" strokeWidth={2} dot={false} />
                    <Line key="mortality" type="monotone" dataKey="mortality" name="Mortality" stroke="#DC2626" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Bed Info */}
              <div className="rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Bed Information</div>
                <div className="grid grid-cols-2 gap-x-8">
                  {[
                    { label: "Bed ID", value: bedId },
                    { label: "Species (Common)", value: "Sal" },
                    { label: "Botanical Name", value: "Shorea robusta" },
                    { label: "Odia Name", value: "ଶାଳ" },
                    { label: "Sowing Date", value: bedInfo.sowDate },
                    { label: "Section", value: bedInfo.section },
                    { label: "Area", value: bedInfo.area },
                    { label: "Next Activity", value: bedInfo.nextActivity },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between py-2 border-b" style={{ borderColor: "rgba(31,107,58,0.06)" }}>
                      <span style={{ fontSize: 12, color: "#6B7280" }}>{label}</span>
                      <span style={{ fontSize: 12, fontWeight: 500, color: "#1F2937" }}>{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right panel */}
            <div className="flex flex-col gap-4">
              {/* Recent activity */}
              <div className="rounded-2xl border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
                <div className="px-4 py-3 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Recent Activities</span>
                </div>
                <div className="flex flex-col gap-2 p-3">
                  {activityTimeline.slice(0, 4).map((a, i) => (
                    <div key={i} className="flex items-start gap-2.5 p-2.5 rounded-xl" style={{ background: a.status === "upcoming" ? "#F7F9F7" : "transparent" }}>
                      <div className="rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ width: 24, height: 24, background: a.color + "15" }}>
                        <a.icon size={11} style={{ color: a.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div style={{ fontSize: 12, fontWeight: 500, color: "#1F2937" }}>{a.type}</div>
                        <div style={{ fontSize: 10, color: "#6B7280", marginTop: 1 }}>{a.remark}</div>
                        <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 1 }}>{a.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Alerts */}
              <div className="rounded-2xl border p-4" style={{ background: "#FFFBEB", borderColor: "#FDE68A" }}>
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle size={14} style={{ color: "#D97706" }} />
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Monitoring Notes</span>
                </div>
                <p style={{ fontSize: 12, color: "#6B7280", lineHeight: 1.5 }}>
                  Slight discoloration detected in Sector 3 on Jun 1. Forester has flagged for weekly monitoring. No pest/disease confirmed yet.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "activities" && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 style={{ fontSize: 16, fontWeight: 600, color: "#1F2937" }}>Activity Log — {bedId}</h3>
              <button className="flex items-center gap-2 rounded-xl px-4 py-2 text-white text-sm" style={{ background: "#1F6B3A" }}>
                Schedule Activity
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {activityTimeline.map((a, i) => (
                <div
                  key={i}
                  className="rounded-2xl border p-4 flex gap-4"
                  style={{
                    background: a.status === "upcoming" ? "#F0F8F3" : "#fff",
                    borderColor: a.status === "upcoming" ? "rgba(31,107,58,0.2)" : "rgba(31,107,58,0.1)",
                    borderStyle: a.status === "upcoming" ? "dashed" : "solid",
                  }}
                >
                  <div className="flex flex-col items-center gap-1">
                    <div className="rounded-xl flex items-center justify-center" style={{ width: 40, height: 40, background: a.color + "15" }}>
                      <a.icon size={18} style={{ color: a.color }} />
                    </div>
                    {i < activityTimeline.length - 1 && <div style={{ width: 1, flex: 1, background: "rgba(31,107,58,0.1)", minHeight: 20 }} />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600, color: "#1F2937" }}>{a.type}</div>
                        <div className="flex items-center gap-3 mt-1" style={{ fontSize: 12, color: "#6B7280" }}>
                          <span className="flex items-center gap-1"><User size={11} />{a.operator}</span>
                          <span className="flex items-center gap-1"><Clock size={11} />{a.date}</span>
                        </div>
                      </div>
                      <span
                        className="rounded-full px-2 py-0.5"
                        style={{ fontSize: 10, background: a.status === "upcoming" ? "#E8F5ED" : "#F3F4F6", color: a.status === "upcoming" ? "#1F6B3A" : "#6B7280" }}
                      >
                        {a.status === "upcoming" ? "Scheduled" : "Completed"}
                      </span>
                    </div>
                    <p style={{ fontSize: 12, color: "#6B7280", marginTop: 6, lineHeight: 1.5 }}>{a.remark}</p>
                    {a.status === "done" && (
                      <div className="flex items-center gap-2 mt-3">
                        <button className="flex items-center gap-1.5 rounded-lg px-2.5 py-1 border" style={{ fontSize: 11, color: "#4B5563", borderColor: "rgba(31,107,58,0.2)" }}>
                          <Camera size={11} />
                          View Photos
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "health" && (
          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Germination Rate", value: "91%", target: "≥85%", ok: true },
                { label: "Survival Rate", value: "89%", target: "≥85%", ok: true },
                { label: "Mortality Rate", value: "6%", target: "≤10%", ok: true },
                { label: "Disease Incidence", value: "None", target: "0%", ok: true },
                { label: "Pest Incidence", value: "Low", target: "Nil", ok: false },
                { label: "Vigour Rating", value: "4.2/5", target: "≥4.0", ok: true },
              ].map(({ label, value, target, ok }) => (
                <div key={label} className="rounded-xl border p-4" style={{ background: "#fff", borderColor: ok ? "rgba(31,107,58,0.1)" : "#FECACA" }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: ok ? "#1F6B3A" : "#DC2626" }}>{value}</div>
                  <div style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>{label}</div>
                  <div style={{ fontSize: 11, color: ok ? "#9CA3AF" : "#DC2626", marginTop: 4 }}>Target: {target}</div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Health Metrics Over Time</div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={healthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                  <XAxis dataKey="week" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
                  <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                  <Bar key="germination" dataKey="germination" name="Germination %" fill="#2E8B57" radius={[3, 3, 0, 0]} />
                  <Bar key="survival" dataKey="survival" name="Survival %" fill="#1F6B3A" radius={[3, 3, 0, 0]} />
                  <Bar key="mortality" dataKey="mortality" name="Mortality %" fill="#DC2626" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === "photos" && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 style={{ fontSize: 16, fontWeight: 600, color: "#1F2937" }}>Field Photos — {bedId}</h3>
              <button className="flex items-center gap-2 rounded-xl px-4 py-2 text-white text-sm" style={{ background: "#1F6B3A" }}>
                <Camera size={14} />
                Upload Photo
              </button>
            </div>
            <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
              {[
                { label: "Jun 10 — Watering", type: "activity" },
                { label: "Jun 8 — After Weeding", type: "activity" },
                { label: "Jun 5 — Fertilization", type: "activity" },
                { label: "Jun 1 — Health Check", type: "health" },
                { label: "May 28 — Pest Spray", type: "activity" },
                { label: "May 20 — Full Bed View", type: "overview" },
              ].map((ph, i) => (
                <div key={i} className="rounded-xl overflow-hidden border cursor-pointer hover:shadow-md transition-shadow" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
                  <div className="flex items-center justify-center" style={{ height: 120, background: `hsl(${130 + i * 15},${40 - i * 3}%,${35 + i * 4}%)` }}>
                    <Camera size={28} style={{ color: "rgba(255,255,255,0.4)" }} />
                  </div>
                  <div className="p-2.5" style={{ background: "#fff" }}>
                    <div style={{ fontSize: 11, fontWeight: 500, color: "#1F2937" }}>{ph.label}</div>
                    <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 1, textTransform: "capitalize" }}>{ph.type}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
