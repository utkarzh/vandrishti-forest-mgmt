import { useState } from "react";
import {
  MapPin, Camera, Check, Upload, Navigation, Mic, FileText,
  AlertTriangle, Wifi, WifiOff, Battery, Signal, ChevronLeft,
} from "lucide-react";
import { TASKS, categoryIcons, priorityConfig, statusConfig } from "./taskData";

const steps = [
  { id: 1, label: "Assigned",        short: "Assigned" },
  { id: 2, label: "Start Patrol",    short: "Start" },
  { id: 3, label: "GPS Validation",  short: "GPS" },
  { id: 4, label: "Evidence Capture",short: "Evidence" },
  { id: 5, label: "Review",          short: "Review" },
  { id: 6, label: "Submit",          short: "Submit" },
];

const myTasks = TASKS.filter(
  (t) => t.assignee === "Suresh Kumar" || t.assigneeRole === "Forest Guard"
).slice(0, 5);

const geoMeta = {
  valid:   { color: "#16A34A", bg: "rgba(22,163,74,0.08)",  border: "rgba(22,163,74,0.22)",  label: "Within Geofence",  mark: "✓" },
  near:    { color: "#D97706", bg: "rgba(217,119,6,0.08)",  border: "rgba(217,119,6,0.22)",  label: "Near Boundary",   mark: "⚠" },
  invalid: { color: "#DC2626", bg: "rgba(220,38,38,0.08)", border: "rgba(220,38,38,0.22)",  label: "Outside Geofence", mark: "✗" },
  pending: { color: "#6B7280", bg: "rgba(107,114,128,0.08)", border: "rgba(107,114,128,0.22)", label: "Acquiring GPS…",  mark: "…" },
} as const;

/* ─── iPhone 16 Pro frame ─────────────────────────────────────────────────── */
function IPhoneFrame({ children, offline }: { children: React.ReactNode; offline: boolean }) {
  return (
    /* Outer glow + shadow */
    <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
      {/* Ambient drop-shadow */}
      <div
        style={{
          position: "absolute",
          bottom: -28,
          left: "50%",
          transform: "translateX(-50%)",
          width: "85%",
          height: 28,
          background: "rgba(0,0,0,0.22)",
          borderRadius: "50%",
          filter: "blur(18px)",
          pointerEvents: "none",
        }}
      />

      {/* Device outer shell — titanium frame */}
      <div
        style={{
          width: 320,
          borderRadius: 52,
          background: "linear-gradient(160deg, #3A3A3C 0%, #2C2C2E 40%, #1C1C1E 100%)",
          padding: 3,
          boxShadow:
            "0 0 0 1px rgba(255,255,255,0.08), " +
            "inset 0 1px 0 rgba(255,255,255,0.1), " +
            "0 32px 64px rgba(0,0,0,0.45), " +
            "0 8px 16px rgba(0,0,0,0.3)",
          position: "relative",
        }}
      >
        {/* Side buttons — volume up */}
        <div style={{ position: "absolute", left: -3, top: 120, width: 3, height: 32, background: "linear-gradient(180deg,#3A3A3C,#2C2C2E)", borderRadius: "3px 0 0 3px", boxShadow: "-1px 0 2px rgba(0,0,0,0.4)" }} />
        <div style={{ position: "absolute", left: -3, top: 162, width: 3, height: 32, background: "linear-gradient(180deg,#3A3A3C,#2C2C2E)", borderRadius: "3px 0 0 3px", boxShadow: "-1px 0 2px rgba(0,0,0,0.4)" }} />
        {/* Mute switch */}
        <div style={{ position: "absolute", left: -3, top: 88, width: 3, height: 24, background: "linear-gradient(180deg,#3A3A3C,#2C2C2E)", borderRadius: "3px 0 0 3px", boxShadow: "-1px 0 2px rgba(0,0,0,0.4)" }} />
        {/* Power button */}
        <div style={{ position: "absolute", right: -3, top: 136, width: 3, height: 52, background: "linear-gradient(180deg,#3A3A3C,#2C2C2E)", borderRadius: "0 3px 3px 0", boxShadow: "1px 0 2px rgba(0,0,0,0.4)" }} />

        {/* Screen bezel — black inner */}
        <div
          style={{
            borderRadius: 50,
            background: "#000",
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* Glass reflection sheen */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "40%",
              background: "linear-gradient(180deg, rgba(255,255,255,0.04) 0%, transparent 100%)",
              borderRadius: "50px 50px 0 0",
              pointerEvents: "none",
              zIndex: 10,
            }}
          />

          {/* Status bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "14px 22px 0",
              background: "#1B3A28",
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 700, color: "#fff", letterSpacing: "0.2px" }}>09:42</span>
            {/* Dynamic Island */}
            <div
              style={{
                position: "absolute",
                top: 10,
                left: "50%",
                transform: "translateX(-50%)",
                width: 96,
                height: 30,
                background: "#000",
                borderRadius: 20,
                zIndex: 5,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#1a1a1a", border: "1.5px solid #333" }} />
              <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#1a1a1a", border: "1.5px solid #333" }} />
            </div>
            {/* Right status icons */}
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {offline
                ? <WifiOff size={13} color="#EF4444" />
                : <Wifi size={13} color="#fff" />
              }
              <Signal size={13} color="#fff" />
              <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
                <div style={{ width: 22, height: 11, borderRadius: 3, border: "1.5px solid rgba(255,255,255,0.5)", display: "flex", alignItems: "center", padding: 2 }}>
                  <div style={{ width: "70%", height: "100%", background: "#4ADE80", borderRadius: 1.5 }} />
                </div>
              </div>
            </div>
          </div>

          {/* App content */}
          <div
            style={{
              overflowY: "auto",
              overflowX: "hidden",
              maxHeight: 620,
              scrollbarWidth: "none",
            }}
          >
            {children}
          </div>

          {/* Home indicator */}
          <div
            style={{
              background: "#000",
              paddingBottom: 8,
              paddingTop: 10,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 120,
                height: 5,
                borderRadius: 3,
                background: "rgba(255,255,255,0.25)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Main component ──────────────────────────────────────────────────────── */
export function FieldTaskExecution() {
  const [activeTask, setActiveTask] = useState(myTasks[0]);
  const [currentStep, setCurrentStep] = useState(3);
  const [checklist, setChecklist] = useState(myTasks[0].checklist.map((c) => ({ ...c })));
  const [geoStatus, setGeoStatus] = useState<"valid" | "near" | "invalid" | "pending">("valid");
  const [offline, setOffline] = useState(false);

  const handleTaskSelect = (task: typeof myTasks[0]) => {
    setActiveTask(task);
    setChecklist(task.checklist.map((c) => ({ ...c })));
    setCurrentStep(task.status === "in_progress" ? 3 : task.status === "assigned" ? 1 : 5);
  };

  const doneCount = checklist.filter((c) => c.done).length;
  const pct = Math.round((doneCount / checklist.length) * 100);
  const geo = geoMeta[geoStatus];

  return (
    <div className="flex h-full overflow-hidden">

      {/* ── Left: task list ── */}
      <div
        className="flex flex-col overflow-hidden border-r"
        style={{ width: 252, borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}
      >
        {/* Header */}
        <div
          className="px-4 py-4 border-b flex items-center justify-between"
          style={{ borderColor: "rgba(31,107,58,0.08)" }}
        >
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>My Tasks</div>
            <div style={{ fontSize: 10, color: "#9CA3AF" }}>Suresh Kumar · Forest Guard</div>
          </div>
          <button
            onClick={() => setOffline(!offline)}
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 transition-all"
            style={{
              background: offline ? "#FEF2F2" : "#F0FDF4",
              border: `1px solid ${offline ? "rgba(220,38,38,0.2)" : "rgba(22,163,74,0.2)"}`,
            }}
          >
            {offline
              ? <WifiOff size={11} style={{ color: "#DC2626" }} />
              : <Wifi size={11} style={{ color: "#16A34A" }} />
            }
            <span style={{ fontSize: 9, fontWeight: 600, color: offline ? "#DC2626" : "#16A34A" }}>
              {offline ? "Offline" : "Online"}
            </span>
          </button>
        </div>

        {/* Task items */}
        <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
          {myTasks.map((task) => {
            const pc = priorityConfig[task.priority];
            const sc = statusConfig[task.status];
            const isSel = activeTask.id === task.id;
            return (
              <button
                key={task.id}
                onClick={() => handleTaskSelect(task)}
                className="text-left rounded-xl p-3 transition-all"
                style={{
                  background: isSel ? "#F0FDF4" : "#FAFAFA",
                  border: `1px solid ${isSel ? "rgba(22,163,74,0.35)" : "rgba(31,107,58,0.08)"}`,
                  borderLeft: `3px solid ${isSel ? "#16A34A" : pc.dot}`,
                }}
              >
                <div className="flex items-center gap-1.5 mb-1.5">
                  <span style={{ fontSize: 12 }}>{categoryIcons[task.category]}</span>
                  <span style={{ fontSize: 11, fontWeight: 600, color: "#1F2937", lineHeight: 1.3 }}>
                    {task.title.substring(0, 34)}…
                  </span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span style={{ fontSize: 9, background: sc.bg, color: sc.color, borderRadius: 999, padding: "1px 7px", fontWeight: 600 }}>
                    {sc.label}
                  </span>
                  <span style={{ fontSize: 9, color: "#9CA3AF" }}>{task.dueDate.replace(", 2026", "")}</span>
                </div>
                <div style={{ height: 3, background: "#F0F4F1", borderRadius: 2, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${task.progress}%`, background: "#16A34A", borderRadius: 2 }} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Center: phone stage ── */}
      <div
        className="flex-1 flex items-center justify-center overflow-y-auto"
        style={{
          background: "radial-gradient(ellipse at 50% 40%, #E8F0EA 0%, #D4E0D7 60%, #C8D5CB 100%)",
          padding: "40px 24px 56px",
        }}
      >
        <IPhoneFrame offline={offline}>

          {/* ── App header ── */}
          <div
            style={{
              background: "linear-gradient(160deg, #1A5C32 0%, #1F6B3A 60%, #2A7A44 100%)",
              padding: "10px 18px 18px",
            }}
          >
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", fontWeight: 500, letterSpacing: "0.5px", marginBottom: 3 }}>
              VanDrishti Field App
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#fff", lineHeight: 1.2, marginBottom: 6 }}>
              Morning Patrol
            </div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.75)", fontWeight: 500 }}>
              Barpali North Sector
            </div>
            <div className="flex items-center gap-1.5 mt-3">
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ADE80", boxShadow: "0 0 6px #4ADE80" }} />
              <MapPin size={11} color="rgba(255,255,255,0.7)" />
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.8)" }}>Barpali North</span>
            </div>
          </div>

          {/* ── Progress stepper ── */}
          <div style={{ background: "#F8FAFC", padding: "14px 18px 12px", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
            {/* Step circles + connectors */}
            <div style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
              {steps.map((s, i) => {
                const done = s.id < currentStep;
                const active = s.id === currentStep;
                return (
                  <div key={s.id} style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : "none" }}>
                    <div
                      style={{
                        width: 26,
                        height: 26,
                        borderRadius: "50%",
                        background: done ? "#16A34A" : active ? "#2563EB" : "#E5E7EB",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        boxShadow: active ? "0 0 0 3px rgba(37,99,235,0.18)" : done ? "0 0 0 2px rgba(22,163,74,0.15)" : "none",
                        transition: "all 0.3s ease",
                      }}
                    >
                      {done
                        ? <Check size={12} color="#fff" strokeWidth={2.5} />
                        : <span style={{ fontSize: 10, color: active ? "#fff" : "#9CA3AF", fontWeight: 700 }}>{s.id}</span>
                      }
                    </div>
                    {i < steps.length - 1 && (
                      <div style={{ flex: 1, height: 2, background: done ? "#16A34A" : "#E5E7EB", margin: "0 3px", transition: "background 0.3s" }} />
                    )}
                  </div>
                );
              })}
            </div>
            {/* Step label */}
            <div>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#2563EB" }}>
                {steps[currentStep - 1]?.label}
              </span>
              <span style={{ fontSize: 10, color: "#9CA3AF", marginLeft: 6 }}>
                Step {currentStep} of {steps.length}
              </span>
            </div>
          </div>

          {/* ── Step content ── */}
          <div style={{ background: "#fff", padding: "16px 18px" }}>

            {/* GPS Validation — Step 3 */}
            {currentStep === 3 && (
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#111827", marginBottom: 12 }}>
                  📍 GPS Validation
                </div>

                {/* Status card */}
                <div
                  style={{
                    background: geo.bg,
                    border: `1.5px solid ${geo.border}`,
                    borderRadius: 14,
                    padding: "14px 16px",
                    marginBottom: 12,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        background: geo.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 14,
                        color: "#fff",
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {geo.mark}
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: geo.color, lineHeight: 1 }}>{geo.label}</div>
                      <div style={{ fontSize: 10, color: geo.color, opacity: 0.7, marginTop: 1 }}>Location verified</div>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    {[
                      { label: "Your Location", value: "21.1800° N" },
                      { label: "Longitude",     value: "83.5700° E" },
                      { label: "Distance",       value: "82 m" },
                      { label: "Target Radius",  value: "500 m" },
                    ].map((r) => (
                      <div key={r.label}>
                        <div style={{ fontSize: 9, color: "#6B7280", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.4px", marginBottom: 2 }}>
                          {r.label}
                        </div>
                        <div style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>{r.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Status chips */}
                <div style={{ display: "flex", gap: 8, marginBottom: 4 }}>
                  {(["valid", "near", "invalid"] as const).map((s) => {
                    const m = geoMeta[s];
                    const active = geoStatus === s;
                    return (
                      <button
                        key={s}
                        onClick={() => setGeoStatus(s)}
                        style={{
                          flex: 1,
                          height: 36,
                          borderRadius: 10,
                          border: `1.5px solid ${active ? m.color : "rgba(0,0,0,0.1)"}`,
                          background: active ? m.bg : "#F9FAFB",
                          color: active ? m.color : "#9CA3AF",
                          fontSize: 11,
                          fontWeight: active ? 700 : 500,
                          cursor: "pointer",
                          textTransform: "capitalize",
                          transition: "all 0.2s ease",
                        }}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Checklist — Step 4 */}
            {currentStep === 4 && (
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#111827" }}>Checklist</div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#16A34A" }}>{doneCount}/{checklist.length}</span>
                </div>
                {/* Progress bar */}
                <div style={{ height: 5, background: "#F0F0F0", borderRadius: 3, marginBottom: 12, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${pct}%`, background: "#16A34A", borderRadius: 3, transition: "width 0.3s ease" }} />
                </div>
                {checklist.map((c, i) => (
                  <button
                    key={i}
                    onClick={() => setChecklist((prev) => prev.map((x, idx) => idx === i ? { ...x, done: !x.done } : x))}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      background: c.done ? "#F0FDF4" : "#FAFAFA",
                      border: `1px solid ${c.done ? "rgba(22,163,74,0.2)" : "rgba(0,0,0,0.07)"}`,
                      borderRadius: 11,
                      padding: "11px 12px",
                      marginBottom: 7,
                      textAlign: "left",
                      cursor: "pointer",
                      minHeight: 44,
                      transition: "all 0.2s ease",
                    }}
                  >
                    <div style={{ width: 20, height: 20, borderRadius: 6, background: c.done ? "#16A34A" : "#E5E7EB", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      {c.done && <Check size={11} color="#fff" strokeWidth={2.5} />}
                    </div>
                    <span style={{ fontSize: 12, color: c.done ? "#6B7280" : "#1F2937", textDecoration: c.done ? "line-through" : "none", lineHeight: 1.4 }}>
                      {c.label}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* Evidence Capture — Step 5 */}
            {currentStep === 5 && (
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#111827", marginBottom: 12 }}>📷 Evidence Capture</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 12 }}>
                  {[
                    { icon: Camera,   label: "Photo",    color: "#1F6B3A" },
                    { icon: Mic,      label: "Voice",    color: "#2563EB" },
                    { icon: FileText, label: "Document", color: "#7C3AED" },
                  ].map((e) => (
                    <button
                      key={e.label}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 6,
                        padding: "14px 8px",
                        background: "#F9FAFB",
                        border: "1px solid rgba(0,0,0,0.07)",
                        borderRadius: 12,
                        cursor: "pointer",
                        minHeight: 44,
                      }}
                    >
                      <e.icon size={20} style={{ color: e.color }} />
                      <span style={{ fontSize: 10, color: "#6B7280", fontWeight: 500 }}>{e.label}</span>
                    </button>
                  ))}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 10 }}>
                  {[1, 2, 3].map((n) => (
                    <div key={n} style={{ borderRadius: 10, overflow: "hidden", border: "1px solid rgba(0,0,0,0.07)" }}>
                      <div style={{ height: 64, background: "linear-gradient(135deg, #E8F5ED, #C8E6C9)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Camera size={18} style={{ color: "#1F6B3A", opacity: 0.35 }} />
                      </div>
                    </div>
                  ))}
                </div>
                {offline && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#FFFBEB", border: "1px solid rgba(217,119,6,0.25)", borderRadius: 10, padding: "9px 12px" }}>
                    <AlertTriangle size={13} style={{ color: "#D97706", flexShrink: 0 }} />
                    <span style={{ fontSize: 10, color: "#D97706", lineHeight: 1.4 }}>Offline — will sync when connected</span>
                  </div>
                )}
              </div>
            )}

            {/* Other steps — generic screens */}
            {(currentStep === 1 || currentStep === 2 || currentStep === 6) && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, padding: "20px 0" }}>
                <div style={{ fontSize: 44 }}>
                  {currentStep === 1 ? "📋" : currentStep === 2 ? "🗺️" : "🚀"}
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#111827", textAlign: "center" }}>
                  {steps[currentStep - 1].label}
                </div>
                <div style={{ fontSize: 12, color: "#9CA3AF", textAlign: "center", lineHeight: 1.5, maxWidth: 220 }}>
                  {currentStep === 1 && "Your patrol assignment for Barpali North Sector is ready. Review details and tap Continue."}
                  {currentStep === 2 && "Follow GPS navigation to the patrol start point at Barpali North checkpoint."}
                  {currentStep === 6 && "All steps complete. Submit your patrol report for supervisor review."}
                </div>
              </div>
            )}
          </div>

          {/* ── Action buttons ── */}
          <div
            style={{
              background: "#fff",
              padding: "8px 18px 14px",
              borderTop: "1px solid rgba(0,0,0,0.06)",
              display: "flex",
              gap: 10,
            }}
          >
            {currentStep > 1 && (
              <button
                onClick={() => setCurrentStep((s) => s - 1)}
                style={{
                  flex: 1,
                  height: 46,
                  borderRadius: 14,
                  border: "1.5px solid rgba(0,0,0,0.12)",
                  background: "#F9FAFB",
                  color: "#6B7280",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 4,
                }}
              >
                <ChevronLeft size={15} /> Back
              </button>
            )}
            <button
              onClick={() => setCurrentStep((s) => Math.min(s + 1, 6))}
              style={{
                flex: 2,
                height: 46,
                borderRadius: 14,
                border: "none",
                background: currentStep === 6
                  ? "linear-gradient(135deg, #15803D, #16A34A)"
                  : "linear-gradient(135deg, #1F6B3A, #2A8A4A)",
                color: "#fff",
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 4px 14px rgba(22,163,74,0.3)",
                transition: "opacity 0.2s ease",
              }}
            >
              {currentStep === 6 ? "✓  Submit Report" : "Continue →"}
            </button>
          </div>

        </IPhoneFrame>
      </div>
    </div>
  );
}
