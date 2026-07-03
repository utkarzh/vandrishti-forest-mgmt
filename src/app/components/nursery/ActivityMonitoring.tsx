import { useState } from "react";
import { Plus, Calendar, User, CheckCircle, Clock, AlertTriangle, Droplets, Scissors, Leaf, Bug, MoveRight, Eye, Camera, Filter } from "lucide-react";

const activityTypes = [
  { id: "watering", label: "Watering", icon: Droplets, color: "#3B82F6" },
  { id: "weeding", label: "Weeding", icon: Scissors, color: "#10B981" },
  { id: "fertilization", label: "Fertilization", icon: Leaf, color: "#D4A017" },
  { id: "pruning", label: "Root Pruning", icon: Scissors, color: "#8B5CF6" },
  { id: "pest", label: "Pest Control", icon: Bug, color: "#DC2626" },
  { id: "shifting", label: "Shifting", icon: MoveRight, color: "#6B7280" },
  { id: "inspection", label: "Inspection", icon: Eye, color: "#1F6B3A" },
];

const activities = [
  { id: "ACT-0124", nursery: "Badbahal Central", bed: "BED-001", type: "Watering", date: "Jun 10, 2026", operator: "Suresh Kumar", role: "Forest Guard", qty: "120 litres", status: "completed", photos: 2, remarks: "Drip irrigation completed. Soil moisture adequate." },
  { id: "ACT-0123", nursery: "Jujumura Nursery", bed: "BED-003", type: "Weeding", date: "Jun 9, 2026", operator: "Anita Panda", role: "Nursery Manager", qty: "Manual — 0.18 ha", status: "completed", photos: 1, remarks: "Manual weeding completed. Bed cleared of invasive grass." },
  { id: "ACT-0122", nursery: "Charmal Nursery", bed: "BED-006", type: "Pest Control", date: "Jun 8, 2026", operator: "Praveen Sahu", role: "Forester", qty: "4.2 L neem spray", status: "completed", photos: 3, remarks: "Early-stage aphid attack. Neem oil spray applied." },
  { id: "ACT-0121", nursery: "Badbahal Central", bed: "BED-002", type: "Fertilization", date: "Jun 7, 2026", operator: "Meena Nayak", role: "ACF", qty: "2.4 kg NPK", status: "completed", photos: 1, remarks: "Basal fertilizer applied before irrigation cycle." },
  { id: "ACT-0120", nursery: "Redhakhol Nursery", bed: "BED-004", type: "Watering", date: "Jun 5, 2026", operator: "Bijay Sahu", role: "Forester", qty: "85 litres", status: "overdue", photos: 0, remarks: "Pending — overdue by 5 days. Water pump malfunction reported." },
  { id: "ACT-0119", nursery: "Naktideul Nursery", bed: "BED-002", type: "Inspection", date: "Jun 3, 2026", operator: "Rekha Singh", role: "Nursery Manager", qty: "Full bed survey", status: "completed", photos: 4, remarks: "Survival rate critically low (48%). Escalated to Range Officer." },
  { id: "ACT-SCH-01", nursery: "Badbahal Central", bed: "BED-001", type: "Watering", date: "Jun 14, 2026", operator: "Suresh Kumar", role: "Forest Guard", qty: "Scheduled", status: "scheduled", photos: 0, remarks: "Next irrigation cycle — automated schedule." },
  { id: "ACT-SCH-02", nursery: "Jujumura Nursery", bed: "BED-003", type: "Root Pruning", date: "Jun 18, 2026", operator: "Anita Panda", role: "Nursery Manager", qty: "Scheduled", status: "scheduled", photos: 0, remarks: "Quarterly root pruning as per protocol." },
];

const statusConfig = {
  completed: { bg: "#E8F5ED", color: "#1F6B3A", label: "Completed", icon: CheckCircle },
  overdue: { bg: "#FEF2F2", color: "#DC2626", label: "Overdue", icon: AlertTriangle },
  scheduled: { bg: "#EFF6FF", color: "#2563EB", label: "Scheduled", icon: Clock },
};

const actTypeConfig: Record<string, { color: string; icon: typeof Droplets }> = {
  Watering: { color: "#3B82F6", icon: Droplets },
  Weeding: { color: "#10B981", icon: Scissors },
  Fertilization: { color: "#D4A017", icon: Leaf },
  "Pest Control": { color: "#DC2626", icon: Bug },
  Inspection: { color: "#1F6B3A", icon: Eye },
  "Root Pruning": { color: "#8B5CF6", icon: Scissors },
  Shifting: { color: "#6B7280", icon: MoveRight },
};

export function ActivityMonitoring() {
  const [filter, setFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  const filtered = activities.filter((a) => {
    const ms = filter === "all" || a.status === filter;
    const mt = typeFilter === "all" || a.type === typeFilter;
    return ms && mt;
  });

  const overdueCount = activities.filter((a) => a.status === "overdue").length;

  return (
    <div className="flex flex-col h-full overflow-y-auto p-6 gap-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#1F2937" }}>Activity Monitoring</h2>
          <p style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Track and schedule nursery activities across all beds</p>
        </div>
        <div className="flex gap-2">
          {overdueCount > 0 && (
            <div className="flex items-center gap-2 rounded-xl px-3 py-2 border" style={{ background: "#FEF2F2", borderColor: "#FECACA" }}>
              <AlertTriangle size={14} style={{ color: "#DC2626" }} />
              <span style={{ fontSize: 12, color: "#DC2626", fontWeight: 600 }}>{overdueCount} Overdue</span>
            </div>
          )}
          <button onClick={() => setShowScheduleModal(true)} className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-white" style={{ background: "linear-gradient(135deg,#1F6B3A,#2E8B57)", fontSize: 13 }}>
            <Plus size={15} />
            Schedule Activity
          </button>
        </div>
      </div>

      {/* Activity type tiles */}
      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(7, 1fr)" }}>
        {activityTypes.map((at) => {
          const count = activities.filter((a) => a.type === at.label).length;
          return (
            <button
              key={at.id}
              onClick={() => setTypeFilter(typeFilter === at.label ? "all" : at.label)}
              className="rounded-xl border p-3 flex flex-col items-center gap-2 transition-all hover:shadow-sm"
              style={{
                background: typeFilter === at.label ? at.color + "15" : "#fff",
                borderColor: typeFilter === at.label ? at.color + "50" : "rgba(31,107,58,0.1)",
              }}
            >
              <div className="rounded-lg flex items-center justify-center" style={{ width: 32, height: 32, background: at.color + "20" }}>
                <at.icon size={15} style={{ color: at.color }} />
              </div>
              <div style={{ fontSize: 11, fontWeight: 500, color: "#1F2937", textAlign: "center" }}>{at.label}</div>
              <div className="rounded-full px-1.5 py-0.5" style={{ fontSize: 10, background: "#F3F4F6", color: "#6B7280" }}>{count}</div>
            </button>
          );
        })}
      </div>

      {/* Status filters */}
      <div className="flex items-center gap-2">
        {[["all", "All Activities"], ["completed", "Completed"], ["overdue", "Overdue"], ["scheduled", "Scheduled"]].map(([v, l]) => (
          <button key={v} onClick={() => setFilter(v)} className="rounded-lg px-3 py-1.5 border transition-all" style={{ fontSize: 12, background: filter === v ? "#E8F5ED" : "#fff", color: filter === v ? "#1F6B3A" : "#6B7280", borderColor: filter === v ? "rgba(31,107,58,0.3)" : "rgba(31,107,58,0.1)", fontWeight: filter === v ? 600 : 400 }}>
            {l}
          </button>
        ))}
        <div className="ml-auto" style={{ fontSize: 12, color: "#9CA3AF" }}>
          Showing {filtered.length} of {activities.length} activities
        </div>
      </div>

      {/* Activity table */}
      <div className="rounded-2xl border overflow-hidden" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <table className="w-full">
          <thead>
            <tr style={{ background: "#FAFAFA", borderBottom: "1px solid rgba(31,107,58,0.08)" }}>
              {["Activity ID", "Type", "Nursery / Bed", "Date", "Operator", "Quantity Used", "Status", "Photos", "Remarks", ""].map((h) => (
                <th key={h} className="text-left px-4 py-3" style={{ fontSize: 10, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((act) => {
              const sc = statusConfig[act.status as keyof typeof statusConfig];
              const atc = actTypeConfig[act.type] || { color: "#6B7280", icon: Eye };
              return (
                <tr key={act.id} className="hover:bg-green-50 cursor-pointer transition-colors" style={{ borderBottom: "1px solid rgba(31,107,58,0.05)" }}>
                  <td className="px-4 py-3" style={{ fontSize: 11, fontFamily: "monospace", color: "#9CA3AF" }}>{act.id}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="rounded-lg flex items-center justify-center" style={{ width: 26, height: 26, background: atc.color + "15" }}>
                        <atc.icon size={12} style={{ color: atc.color }} />
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 500, color: "#1F2937" }}>{act.type}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div style={{ fontSize: 12, color: "#1F2937" }}>{act.nursery}</div>
                    <div style={{ fontSize: 10, color: "#9CA3AF", fontFamily: "monospace" }}>{act.bed}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1" style={{ fontSize: 12, color: act.status === "overdue" ? "#DC2626" : "#6B7280" }}>
                      <Calendar size={11} />
                      {act.date}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="rounded-full flex items-center justify-center" style={{ width: 22, height: 22, background: "#E8F5ED" }}>
                        <User size={10} style={{ color: "#1F6B3A" }} />
                      </div>
                      <div>
                        <div style={{ fontSize: 12, color: "#1F2937" }}>{act.operator}</div>
                        <div style={{ fontSize: 10, color: "#9CA3AF" }}>{act.role}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3" style={{ fontSize: 12, color: "#6B7280" }}>{act.qty}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, background: sc.bg, color: sc.color }}>{sc.label}</span>
                  </td>
                  <td className="px-4 py-3">
                    {act.photos > 0 ? (
                      <button className="flex items-center gap-1 rounded-lg px-2 py-1 border hover:bg-green-50 transition-colors" style={{ fontSize: 11, color: "#1F6B3A", borderColor: "rgba(31,107,58,0.2)" }}>
                        <Camera size={11} />
                        {act.photos}
                      </button>
                    ) : (
                      <span style={{ fontSize: 11, color: "#9CA3AF" }}>—</span>
                    )}
                  </td>
                  <td className="px-4 py-3" style={{ fontSize: 11, color: "#6B7280", maxWidth: 200 }}>
                    <div className="truncate">{act.remarks}</div>
                  </td>
                  <td className="px-4 py-3">
                    <button className="p-1.5 rounded-lg hover:bg-green-100 transition-colors">
                      <Eye size={13} style={{ color: "#1F6B3A" }} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Schedule modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.4)" }}>
          <div className="rounded-2xl border p-6 shadow-2xl" style={{ background: "#fff", width: 480, borderColor: "rgba(31,107,58,0.2)" }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#1F2937", marginBottom: 20 }}>Schedule New Activity</div>
            <div className="flex flex-col gap-4">
              {[
                { label: "Activity Type", el: <select className="w-full rounded-xl px-3 py-2.5 border outline-none" style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", background: "#F7F9F7" }}>{activityTypes.map((a) => <option key={a.id}>{a.label}</option>)}</select> },
                { label: "Nursery", el: <select className="w-full rounded-xl px-3 py-2.5 border outline-none" style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", background: "#F7F9F7" }}><option>Badbahal Central Nursery</option><option>Jujumura Nursery</option><option>Charmal Nursery</option></select> },
                { label: "Bed", el: <input type="text" placeholder="e.g. BED-001" className="w-full rounded-xl px-3 py-2.5 border outline-none" style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", background: "#F7F9F7" }} /> },
                { label: "Scheduled Date", el: <input type="date" className="w-full rounded-xl px-3 py-2.5 border outline-none" style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", background: "#F7F9F7" }} /> },
                { label: "Assign Operator", el: <select className="w-full rounded-xl px-3 py-2.5 border outline-none" style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", background: "#F7F9F7" }}><option>Suresh Kumar</option><option>Anita Panda</option><option>Meena Nayak</option></select> },
                { label: "Remarks", el: <textarea rows={2} className="w-full rounded-xl px-3 py-2.5 border outline-none resize-none" style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", background: "#F7F9F7" }} /> },
              ].map(({ label, el }) => (
                <div key={label}>
                  <label style={{ fontSize: 12, fontWeight: 500, color: "#374151", display: "block", marginBottom: 6 }}>{label}</label>
                  {el}
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowScheduleModal(false)} className="flex-1 rounded-xl py-2.5 border" style={{ fontSize: 13, color: "#6B7280", borderColor: "rgba(31,107,58,0.2)" }}>Cancel</button>
              <button onClick={() => setShowScheduleModal(false)} className="flex-1 rounded-xl py-2.5 text-white" style={{ background: "#1F6B3A", fontSize: 13 }}>Schedule</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
