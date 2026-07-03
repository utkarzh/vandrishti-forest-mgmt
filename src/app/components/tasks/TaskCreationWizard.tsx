import { useState } from "react";
import { X, Check, MapPin, User, Paperclip, ChevronRight, ChevronLeft } from "lucide-react";
import { hierarchy } from "./taskData";

const categories = [
  "Patrolling", "Nursery Activity", "Asset Inspection", "Road Maintenance",
  "Watch Tower Inspection", "Boundary Verification", "Fire Monitoring",
  "Elephant Monitoring", "Plantation Monitoring", "Infrastructure Maintenance",
  "Administrative Task", "Emergency Task",
];

const categoryIcons: Record<string, string> = {
  "Patrolling": "🥾", "Nursery Activity": "🌱", "Asset Inspection": "🔍",
  "Road Maintenance": "🛣️", "Watch Tower Inspection": "🗼", "Boundary Verification": "📍",
  "Fire Monitoring": "🔥", "Elephant Monitoring": "🐘", "Plantation Monitoring": "🌳",
  "Infrastructure Maintenance": "🏗️", "Administrative Task": "📋", "Emergency Task": "🚨",
};

const steps = [
  { id: 1, label: "Task Info", icon: "📋" },
  { id: 2, label: "Location", icon: "📍" },
  { id: 3, label: "Assignment", icon: "👤" },
  { id: 4, label: "Attachments", icon: "📎" },
  { id: 5, label: "Review", icon: "✅" },
];

interface TaskCreationWizardProps {
  onClose: () => void;
}

export function TaskCreationWizard({ onClose }: TaskCreationWizardProps) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    title: "", description: "", category: "", priority: "medium", dueDate: "",
    location: "", range: "", assignee: "", supervisor: "", verificationOfficer: "",
    notes: "",
  });

  const update = (field: string, value: string) => setForm((f) => ({ ...f, [field]: value }));
  const canNext = () => {
    if (step === 1) return form.title && form.category && form.priority && form.dueDate;
    if (step === 2) return form.range;
    if (step === 3) return form.assignee;
    return true;
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left: Step indicator */}
      <div className="border-r flex flex-col p-6 gap-4" style={{ width: 220, borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#1F2937" }}>Create New Task</div>
        <div style={{ fontSize: 11, color: "#9CA3AF" }}>Fill in the details to create and assign a new forest operation task</div>
        <div className="flex flex-col gap-3 mt-4">
          {steps.map((s, i) => {
            const done = step > s.id;
            const active = step === s.id;
            return (
              <div key={s.id} className="flex items-center gap-3">
                <div className="flex flex-col items-center">
                  <div
                    className="rounded-full flex items-center justify-center"
                    style={{
                      width: 32, height: 32,
                      background: done ? "#1F6B3A" : active ? "#EFF6FF" : "#F3F4F6",
                      border: active ? "2px solid #2563EB" : done ? "none" : "2px solid #E5E7EB",
                    }}
                  >
                    {done ? <Check size={14} color="#fff" /> : <span style={{ fontSize: 14 }}>{s.icon}</span>}
                  </div>
                  {i < steps.length - 1 && (
                    <div style={{ width: 2, height: 24, background: done ? "#1F6B3A" : "#E5E7EB", marginTop: 4 }} />
                  )}
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: active ? 700 : 500, color: done ? "#1F6B3A" : active ? "#2563EB" : "#9CA3AF" }}>
                    Step {s.id}
                  </div>
                  <div style={{ fontSize: 11, color: active ? "#4B5563" : "#9CA3AF" }}>{s.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Form content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6">
          {step === 1 && (
            <div className="flex flex-col gap-5 max-w-xl">
              <div style={{ fontSize: 16, fontWeight: 700, color: "#1F2937" }}>📋 Task Information</div>

              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", display: "block", marginBottom: 6 }}>Task Title *</label>
                <input
                  value={form.title}
                  onChange={(e) => update("title", e.target.value)}
                  placeholder="e.g. Morning patrol — Barpali North sector"
                  className="w-full rounded-xl border px-4 py-3 outline-none"
                  style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", background: "#fff", color: "#1F2937" }}
                />
              </div>

              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", display: "block", marginBottom: 6 }}>Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => update("description", e.target.value)}
                  placeholder="Detailed task instructions..."
                  rows={3}
                  className="w-full rounded-xl border px-4 py-3 outline-none resize-none"
                  style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", background: "#fff", color: "#1F2937" }}
                />
              </div>

              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", display: "block", marginBottom: 8 }}>Category *</label>
                <div className="grid grid-cols-3 gap-2">
                  {categories.map((c) => (
                    <button
                      key={c}
                      onClick={() => update("category", c)}
                      className="flex items-center gap-2 rounded-xl border p-3 text-left transition-all"
                      style={{
                        borderColor: form.category === c ? "#1F6B3A" : "rgba(31,107,58,0.12)",
                        background: form.category === c ? "#E8F5ED" : "#FAFAFA",
                        boxShadow: form.category === c ? "0 0 0 2px rgba(31,107,58,0.15)" : "none",
                      }}
                    >
                      <span style={{ fontSize: 14 }}>{categoryIcons[c]}</span>
                      <span style={{ fontSize: 10, color: form.category === c ? "#1F6B3A" : "#4B5563", fontWeight: form.category === c ? 600 : 400 }}>{c}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", display: "block", marginBottom: 6 }}>Priority *</label>
                  <select
                    value={form.priority}
                    onChange={(e) => update("priority", e.target.value)}
                    className="w-full rounded-xl border px-4 py-3 outline-none"
                    style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", background: "#fff", color: "#1F2937" }}
                  >
                    <option value="critical">🔴 Critical</option>
                    <option value="high">🟠 High</option>
                    <option value="medium">🔵 Medium</option>
                    <option value="low">⚪ Low</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", display: "block", marginBottom: 6 }}>Due Date *</label>
                  <input
                    type="date"
                    value={form.dueDate}
                    onChange={(e) => update("dueDate", e.target.value)}
                    className="w-full rounded-xl border px-4 py-3 outline-none"
                    style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", background: "#fff", color: "#1F2937" }}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-5 max-w-xl">
              <div style={{ fontSize: 16, fontWeight: 700, color: "#1F2937" }}>📍 Location</div>

              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", display: "block", marginBottom: 6 }}>Range *</label>
                <select
                  value={form.range}
                  onChange={(e) => update("range", e.target.value)}
                  className="w-full rounded-xl border px-4 py-3 outline-none"
                  style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", background: "#fff", color: "#1F2937" }}
                >
                  <option value="">Select range...</option>
                  {["Barpali", "Sonepur", "Titilagarh", "Padampur", "Salebhata", "Bolangir", "HQ"].map((r) => (
                    <option key={r} value={r}>{r} Range</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", display: "block", marginBottom: 6 }}>Specific Location</label>
                <input
                  value={form.location}
                  onChange={(e) => update("location", e.target.value)}
                  placeholder="e.g. Compartment C-45, Northern boundary pillar 12..."
                  className="w-full rounded-xl border px-4 py-3 outline-none"
                  style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", background: "#fff", color: "#1F2937" }}
                />
              </div>

              {/* Map placeholder */}
              <div className="rounded-xl overflow-hidden border" style={{ borderColor: "rgba(31,107,58,0.15)", height: 240, background: "linear-gradient(135deg, #e8f5e9, #c8e6c9)" }}>
                <div className="flex items-center justify-center h-full flex-col gap-2" style={{ color: "#4B5563" }}>
                  <div style={{ fontSize: 32 }}>🗺️</div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>Click to select location on map</div>
                  <div style={{ fontSize: 11, color: "#9CA3AF" }}>or enter coordinates manually</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Select Asset", placeholder: "Search assets...", icon: "🏗️" },
                  { label: "Select Nursery", placeholder: "Search nurseries...", icon: "🌱" },
                ].map((f) => (
                  <div key={f.label}>
                    <label style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", display: "block", marginBottom: 6 }}>{f.label}</label>
                    <div className="flex items-center gap-2 rounded-xl border px-3 py-3" style={{ borderColor: "rgba(31,107,58,0.15)", background: "#fff" }}>
                      <span>{f.icon}</span>
                      <input placeholder={f.placeholder} className="bg-transparent outline-none flex-1" style={{ fontSize: 13, color: "#4B5563" }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-5 max-w-xl">
              <div style={{ fontSize: 16, fontWeight: 700, color: "#1F2937" }}>👤 Assignment</div>

              {[
                { label: "Assign To *", field: "assignee", placeholder: "Select officer...", icon: "👤" },
                { label: "Supervisor", field: "supervisor", placeholder: "Select supervisor...", icon: "🎯" },
                { label: "Verification Officer", field: "verificationOfficer", placeholder: "Select verifying officer...", icon: "✅" },
              ].map((f) => (
                <div key={f.field}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", display: "block", marginBottom: 6 }}>{f.label}</label>
                  <select
                    value={form[f.field as keyof typeof form]}
                    onChange={(e) => update(f.field, e.target.value)}
                    className="w-full rounded-xl border px-4 py-3 outline-none"
                    style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", background: "#fff", color: "#1F2937" }}
                  >
                    <option value="">{f.placeholder}</option>
                    {hierarchy.map((h) => (
                      <option key={h.name} value={h.name}>{h.name} ({h.role})</option>
                    ))}
                    <option value="Suresh Kumar">Suresh Kumar (Forest Guard)</option>
                    <option value="Anita Panda">Anita Panda (Forest Guard)</option>
                    <option value="Dinesh Nayak">Dinesh Nayak (Forest Guard)</option>
                    <option value="Rekha Singh">Rekha Singh (Forester)</option>
                    <option value="Dipak Sahoo">Dipak Sahoo (Forester)</option>
                  </select>
                </div>
              ))}

              {/* Hierarchy chain preview */}
              <div className="rounded-xl border p-4" style={{ borderColor: "rgba(31,107,58,0.12)", background: "#FAFAFA" }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", marginBottom: 10 }}>Assignment Chain Preview</div>
                <div className="flex items-center gap-2 flex-wrap">
                  {hierarchy.map((h, i) => (
                    <div key={h.role} className="flex items-center gap-2">
                      <div className="rounded-xl border px-3 py-2" style={{ borderColor: `${h.color}30`, background: h.bg }}>
                        <div style={{ fontSize: 10, fontWeight: 600, color: h.color }}>{h.role}</div>
                        <div style={{ fontSize: 9, color: "#9CA3AF" }}>{h.name}</div>
                      </div>
                      {i < hierarchy.length - 1 && <ChevronRight size={12} style={{ color: "#D1D5DB" }} />}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="flex flex-col gap-5 max-w-xl">
              <div style={{ fontSize: 16, fontWeight: 700, color: "#1F2937" }}>📎 Attachments & Instructions</div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Photos", icon: "📷", desc: "Attach reference photos" },
                  { label: "Documents", icon: "📄", desc: "PDF, Word, Excel" },
                  { label: "Maps", icon: "🗺️", desc: "Shapefiles, KML, PDF maps" },
                  { label: "Instructions", icon: "📝", desc: "Standard operating procedures" },
                ].map((a) => (
                  <div key={a.label} className="rounded-xl border-2 border-dashed p-4 flex flex-col items-center gap-2 cursor-pointer hover:bg-green-50 transition-colors" style={{ borderColor: "rgba(31,107,58,0.2)" }}>
                    <span style={{ fontSize: 24 }}>{a.icon}</span>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#4B5563" }}>{a.label}</div>
                    <div style={{ fontSize: 10, color: "#9CA3AF", textAlign: "center" }}>{a.desc}</div>
                  </div>
                ))}
              </div>

              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#4B5563", display: "block", marginBottom: 6 }}>Field Instructions</label>
                <textarea
                  value={form.notes}
                  onChange={(e) => update("notes", e.target.value)}
                  placeholder="Special instructions for the field officer..."
                  rows={4}
                  className="w-full rounded-xl border px-4 py-3 outline-none resize-none"
                  style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", background: "#fff", color: "#1F2937" }}
                />
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="flex flex-col gap-5 max-w-xl">
              <div style={{ fontSize: 16, fontWeight: 700, color: "#1F2937" }}>✅ Review & Publish</div>

              <div className="rounded-2xl border p-5" style={{ borderColor: "rgba(31,107,58,0.15)", background: "#fff" }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937", marginBottom: 16 }}>{form.title || "Untitled Task"}</div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Category", value: form.category || "Not set" },
                    { label: "Priority", value: form.priority },
                    { label: "Due Date", value: form.dueDate || "Not set" },
                    { label: "Range", value: form.range || "Not set" },
                    { label: "Assigned To", value: form.assignee || "Not set" },
                    { label: "Supervisor", value: form.supervisor || "Not set" },
                    { label: "Verifying Officer", value: form.verificationOfficer || "Not set" },
                    { label: "Location", value: form.location || "Not specified" },
                  ].map((r) => (
                    <div key={r.label} className="flex flex-col gap-1">
                      <span style={{ fontSize: 10, color: "#9CA3AF" }}>{r.label}</span>
                      <span style={{ fontSize: 12, fontWeight: 500, color: "#1F2937" }}>{r.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border p-4" style={{ borderColor: "rgba(31,107,58,0.12)", background: "#E8F5ED" }}>
                <div className="flex items-center gap-2 mb-2">
                  <Check size={14} style={{ color: "#1F6B3A" }} />
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#1F6B3A" }}>Ready to publish</span>
                </div>
                <div style={{ fontSize: 11, color: "#4B5563" }}>
                  This task will be created and a notification sent to the assigned officer.
                  It will appear in the Task Board under "Assigned".
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer nav */}
        <div className="border-t px-6 py-4 flex items-center gap-3" style={{ borderColor: "rgba(31,107,58,0.08)", background: "#fff" }}>
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border"
            style={{ fontSize: 12, borderColor: "rgba(31,107,58,0.15)", color: "#6B7280" }}
          >
            <X size={13} className="inline mr-1" /> Cancel
          </button>
          <div className="flex-1" />
          {step > 1 && (
            <button
              onClick={() => setStep((s) => s - 1)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border"
              style={{ fontSize: 12, borderColor: "rgba(31,107,58,0.2)", color: "#4B5563" }}
            >
              <ChevronLeft size={13} /> Back
            </button>
          )}
          <button
            onClick={() => step < 5 ? setStep((s) => s + 1) : onClose()}
            disabled={!canNext()}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white transition-all"
            style={{
              background: canNext() ? "linear-gradient(135deg,#1F6B3A,#2E8B57)" : "#E5E7EB",
              color: canNext() ? "#fff" : "#9CA3AF",
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            {step === 5 ? (
              <><Check size={13} /> Publish Task</>
            ) : (
              <>Next <ChevronRight size={13} /></>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
