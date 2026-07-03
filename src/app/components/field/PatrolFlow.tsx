import { useState, useEffect } from "react";
import {
  Shield, Navigation, Clock, Camera, AlertTriangle,
  CheckCircle, Play, Square, Download, Send, Map,
  ChevronRight, Eye, Wind, TreePine, Flag, Zap,
  Activity, Radio, X, Plus, Footprints
} from "lucide-react";

const patrolTypes = [
  { id: "foot", label: "Foot Patrol", icon: Footprints, desc: "Standard beat patrol on foot", color: "#1F6B3A" },
  { id: "night", label: "Night Patrol", icon: Eye, desc: "Nocturnal surveillance patrol", color: "#6366F1" },
  { id: "elephant", label: "Elephant Monitoring", icon: Navigation, desc: "Wildlife corridor patrol", color: "#D97706" },
  { id: "fire", label: "Fire Watch", icon: Wind, desc: "Fire risk zone monitoring", color: "#EF4444" },
  { id: "boundary", label: "Boundary Inspection", icon: Flag, desc: "Perimeter inspection patrol", color: "#2E8B57" },
];

const observations = [
  { id: 1, type: "Elephant Sighting", time: "07:18 AM", notes: "Herd of 6 near water body", hasPhoto: true },
  { id: 2, type: "Encroachment Sign", time: "07:42 AM", notes: "Possible land clearing", hasPhoto: true },
];

const completedStats = {
  distance: "8.4 km",
  duration: "2h 48m",
  waypoints: 12,
  photos: 7,
  incidents: 2,
  coverage: "84%",
  area: "18.2 sq km",
};

interface PatrolFlowProps {
  onNavigate: (screen: string) => void;
}

export function PatrolFlow({ onNavigate }: PatrolFlowProps) {
  const [step, setStep] = useState<"select" | "active" | "complete" | "summary">("select");
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [distance, setDistance] = useState(0);
  const [showCapture, setShowCapture] = useState(false);

  useEffect(() => {
    if (step !== "active") return;
    const t = setInterval(() => {
      setElapsed((e) => e + 1);
      setDistance((d) => d + 0.001);
    }, 1000);
    return () => clearInterval(t);
  }, [step]);

  const formatTime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    if (h > 0) return `${h}h ${m.toString().padStart(2, "0")}m`;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  if (step === "select") {
    return (
      <div className="flex flex-col h-full" style={{ background: "#F7F9F7" }}>
        <div className="px-4 pt-4 pb-3">
          <div style={{ fontSize: 17, fontWeight: 800, color: "#1F2937" }}>Start Patrol</div>
          <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Select patrol type for Beat 3 — Padampur</div>
        </div>
        <div className="flex-1 overflow-y-auto px-4 flex flex-col gap-3">
          {patrolTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className="rounded-2xl border p-4 text-left flex items-center gap-4 transition-all active:scale-98"
              style={{
                background: selectedType === type.id ? `${type.color}08` : "#fff",
                borderColor: selectedType === type.id ? type.color : "rgba(31,107,58,0.12)",
                borderWidth: selectedType === type.id ? 2 : 1,
              }}
            >
              <div className="rounded-2xl flex items-center justify-center shrink-0" style={{ width: 52, height: 52, background: `${type.color}15` }}>
                <type.icon size={24} style={{ color: type.color }} />
              </div>
              <div className="flex-1">
                <div style={{ fontSize: 15, fontWeight: 700, color: "#1F2937" }}>{type.label}</div>
                <div style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>{type.desc}</div>
              </div>
              {selectedType === type.id && <CheckCircle size={20} style={{ color: type.color }} />}
            </button>
          ))}
        </div>
        <div className="px-4 py-4 border-t" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
          <button
            onClick={() => selectedType && setStep("active")}
            disabled={!selectedType}
            className="w-full py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 transition-all"
            style={{
              background: selectedType ? "#1F6B3A" : "#E5E7EB",
              color: selectedType ? "#fff" : "#9CA3AF",
            }}
          >
            <Play size={18} />
            Begin GPS Tracking
          </button>
        </div>
      </div>
    );
  }

  if (step === "active") {
    const type = patrolTypes.find((t) => t.id === selectedType)!;
    return (
      <div className="flex flex-col h-full" style={{ background: "#0A1A0A" }}>
        {/* Map background */}
        <div className="relative flex-1 overflow-hidden">
          <svg width="100%" height="100%" viewBox="0 0 100 160" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0 }}>
            <rect width="100" height="160" fill="#1A3A1A" />
            <rect width="100" height="160" fill="#1E4D1E" opacity="0.6" />
            <ellipse cx="40" cy="50" rx="35" ry="28" fill="#152815" opacity="0.8" />
            <ellipse cx="75" cy="80" rx="25" ry="20" fill="#0D200D" opacity="0.9" />
            <path d="M0,80 Q25,78 50,82 Q75,86 100,84" stroke="#4A3A28" strokeWidth="1" fill="none" opacity="0.7" />
            {/* Route drawn so far */}
            <polyline points="20,140 25,128 32,118 38,108 42,95 46,84 52,78" fill="none" stroke="#10B981" strokeWidth="1.5" opacity="0.9" />
            {/* Current position */}
            <circle cx="52" cy="78" r="8" fill="rgba(59,130,246,0.3)" />
            <circle cx="52" cy="78" r="4" fill="#3B82F6" stroke="#fff" strokeWidth="1" />
            {/* Waypoints */}
            {[[25, 128], [38, 108], [46, 84]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="2.5" fill="#10B981" stroke="#fff" strokeWidth="0.5" />
            ))}
          </svg>

          {/* Top status bar */}
          <div className="absolute top-0 left-0 right-0 px-4 pt-3 pb-3" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.7), transparent)" }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ background: "#10B981", boxShadow: "0 0 6px #10B981" }} />
                <span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{type.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <Radio size={12} style={{ color: "#10B981" }} />
                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>GPS Active · 3m</span>
              </div>
            </div>
          </div>

          {/* Stats overlay (bottom of map) */}
          <div className="absolute bottom-0 left-0 right-0 px-4 pb-4 pt-6" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)" }}>
            <div className="grid grid-cols-4 gap-2">
              {[
                { label: "Distance", value: `${(distance + 4.2).toFixed(2)} km`, icon: Navigation },
                { label: "Time", value: formatTime(elapsed + 5520), icon: Clock },
                { label: "Speed", value: "3.2 km/h", icon: Activity },
                { label: "Waypts", value: String(Math.floor(elapsed / 120) + 7), icon: Map },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="rounded-xl p-2 text-center" style={{ background: "rgba(255,255,255,0.1)" }}>
                  <Icon size={12} style={{ color: "rgba(255,255,255,0.6)", margin: "0 auto 3px" }} />
                  <div style={{ fontSize: 13, fontWeight: 800, color: "#fff" }}>{value}</div>
                  <div style={{ fontSize: 9, color: "rgba(255,255,255,0.5)" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Observations */}
        <div style={{ background: "#111", paddingBottom: 0 }}>
          <div className="px-4 pt-3 pb-2">
            <div className="flex items-center justify-between mb-2">
              <span style={{ fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Observations ({observations.length})</span>
              <button
                onClick={() => setShowCapture(!showCapture)}
                className="flex items-center gap-1.5 rounded-xl px-3 py-1.5"
                style={{ background: "#1F6B3A", fontSize: 11, color: "#fff" }}
              >
                <Plus size={12} />
                Add
              </button>
            </div>
            <div className="flex flex-col gap-1.5 max-h-24 overflow-y-auto">
              {observations.map((obs) => (
                <div key={obs.id} className="flex items-center gap-2.5 rounded-xl px-3 py-2" style={{ background: "rgba(255,255,255,0.06)" }}>
                  <div className="rounded-lg flex items-center justify-center shrink-0" style={{ width: 28, height: 28, background: "rgba(239,68,68,0.2)" }}>
                    <AlertTriangle size={13} style={{ color: "#EF4444" }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#fff" }}>{obs.type}</div>
                    <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)" }}>{obs.time} · {obs.notes}</div>
                  </div>
                  {obs.hasPhoto && <Camera size={12} style={{ color: "rgba(255,255,255,0.4)" }} />}
                </div>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2 px-4 py-3 border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
            <button
              onClick={() => onNavigate("capture")}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl"
              style={{ background: "rgba(255,255,255,0.1)", color: "#fff", fontSize: 13, fontWeight: 600 }}
            >
              <Camera size={16} />
              Capture
            </button>
            <button
              onClick={() => setStep("complete")}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl"
              style={{ background: "#EF4444", color: "#fff", fontSize: 13, fontWeight: 600 }}
            >
              <Square size={14} />
              End Patrol
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === "complete") {
    return (
      <div className="flex flex-col h-full items-center justify-center px-6" style={{ background: "#F7F9F7" }}>
        <div className="w-20 h-20 rounded-full flex items-center justify-center mb-4" style={{ background: "#E8F5ED" }}>
          <CheckCircle size={40} style={{ color: "#1F6B3A" }} />
        </div>
        <div style={{ fontSize: 20, fontWeight: 800, color: "#1F2937", marginBottom: 6 }}>Patrol Complete!</div>
        <div style={{ fontSize: 13, color: "#6B7280", textAlign: "center", marginBottom: 24 }}>
          Beat 3 — Padampur North patrol has been successfully completed.
        </div>
        <div className="w-full grid grid-cols-3 gap-2 mb-6">
          {[
            { label: "Distance", value: completedStats.distance },
            { label: "Duration", value: completedStats.duration },
            { label: "Photos", value: completedStats.photos },
            { label: "Incidents", value: completedStats.incidents },
            { label: "Coverage", value: completedStats.coverage },
            { label: "Area", value: completedStats.area },
          ].map(({ label, value }) => (
            <div key={label} className="rounded-2xl p-3 text-center border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#1F6B3A" }}>{value}</div>
              <div style={{ fontSize: 10, color: "#9CA3AF" }}>{label}</div>
            </div>
          ))}
        </div>
        <div className="w-full flex flex-col gap-2">
          <button onClick={() => setStep("summary")} className="w-full py-3.5 rounded-2xl font-bold" style={{ background: "#1F6B3A", color: "#fff", fontSize: 14 }}>
            View Full Summary
          </button>
          <div className="flex gap-2">
            <button className="flex-1 py-3 rounded-2xl font-semibold border flex items-center justify-center gap-2" style={{ color: "#1F6B3A", borderColor: "rgba(31,107,58,0.2)", fontSize: 13 }}>
              <Download size={15} />
              KML
            </button>
            <button className="flex-1 py-3 rounded-2xl font-semibold border flex items-center justify-center gap-2" style={{ color: "#1F6B3A", borderColor: "rgba(31,107,58,0.2)", fontSize: 13 }}>
              <Send size={15} />
              Share
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Summary
  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="px-4 pt-4 pb-2">
        <div style={{ fontSize: 17, fontWeight: 800, color: "#1F2937" }}>Patrol Summary</div>
        <div style={{ fontSize: 12, color: "#6B7280" }}>Beat 3 — Padampur North · Jun 12, 2026</div>
      </div>

      {/* Route map */}
      <div className="mx-4 rounded-2xl overflow-hidden border mb-3" style={{ height: 140, borderColor: "rgba(31,107,58,0.15)" }}>
        <svg width="100%" height="100%" viewBox="0 0 100 80" preserveAspectRatio="xMidYMid slice">
          <rect width="100" height="80" fill="#2D5A27" />
          <ellipse cx="45" cy="38" rx="40" ry="30" fill="#1A3D1A" opacity="0.8" />
          <polyline points="10,65 18,52 28,44 36,36 44,28 52,22 62,16 72,20" fill="none" stroke="#10B981" strokeWidth="1.5" opacity="0.95" />
          <circle cx="10" cy="65" r="3" fill="#10B981" stroke="#fff" strokeWidth="1" />
          <circle cx="72" cy="20" r="3" fill="#EF4444" stroke="#fff" strokeWidth="1" />
          {[[18, 52], [28, 44], [36, 36], [44, 28], [52, 22], [62, 16]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.8" fill="#10B981" stroke="rgba(255,255,255,0.6)" strokeWidth="0.4" />
          ))}
          <circle cx="42" cy="30" r="4" fill="rgba(239,68,68,0.4)" stroke="#EF4444" strokeWidth="0.6" />
          <text x="50" y="10" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="3">Patrol Track</text>
        </svg>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mx-4 mb-3">
        {Object.entries(completedStats).map(([k, v]) => (
          <div key={k} className="rounded-2xl p-3 border text-center" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div style={{ fontSize: 15, fontWeight: 800, color: "#1F6B3A" }}>{v}</div>
            <div style={{ fontSize: 9, color: "#9CA3AF", textTransform: "capitalize" }}>{k}</div>
          </div>
        ))}
      </div>

      {/* Incidents */}
      <div className="mx-4 rounded-2xl border mb-3 overflow-hidden" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="px-4 py-3 border-b" style={{ borderColor: "rgba(31,107,58,0.08)", fontSize: 12, fontWeight: 700, color: "#1F2937" }}>Logged Observations</div>
        {observations.map((obs) => (
          <div key={obs.id} className="flex items-center gap-3 px-4 py-3 border-b" style={{ borderColor: "rgba(31,107,58,0.06)" }}>
            <AlertTriangle size={14} style={{ color: "#EF4444" }} />
            <div className="flex-1">
              <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{obs.type}</div>
              <div style={{ fontSize: 10, color: "#9CA3AF" }}>{obs.time} · {obs.notes}</div>
            </div>
            {obs.hasPhoto && <Camera size={12} style={{ color: "#9CA3AF" }} />}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2 mx-4 mb-4">
        <button className="w-full py-3.5 rounded-2xl font-bold text-sm" style={{ background: "#1F6B3A", color: "#fff" }}>
          Submit Patrol Report
        </button>
        <div className="flex gap-2">
          <button className="flex-1 py-3 rounded-2xl font-semibold border flex items-center justify-center gap-2" style={{ color: "#1F6B3A", borderColor: "rgba(31,107,58,0.2)", fontSize: 12 }}>
            <Download size={13} />
            Export KML
          </button>
          <button className="flex-1 py-3 rounded-2xl font-semibold border flex items-center justify-center gap-2" style={{ color: "#1F6B3A", borderColor: "rgba(31,107,58,0.2)", fontSize: 12 }}>
            <Send size={13} />
            Send to RO
          </button>
        </div>
      </div>
    </div>
  );
}
