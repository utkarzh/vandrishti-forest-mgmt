import { useState } from "react";
import {
  Camera, QrCode, CheckCircle, X, MapPin, Clock,
  User, Package, Zap, ChevronRight, Mic, Video,
  Navigation, AlertTriangle, Star, FileText, Eye
} from "lucide-react";

// ─── QR Scanner Screen ───
export function QRScanner({ onNavigate }: { onNavigate: (s: string) => void }) {
  const [scanned, setScanned] = useState(false);
  const [scanning, setScanning] = useState(false);

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => { setScanning(false); setScanned(true); }, 1400);
  };

  if (scanned) {
    return (
      <div className="flex flex-col h-full items-center justify-center px-6" style={{ background: "#F7F9F7" }}>
        <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: "#E8F5ED" }}>
          <CheckCircle size={32} style={{ color: "#1F6B3A" }} />
        </div>
        <div style={{ fontSize: 18, fontWeight: 800, color: "#1F2937", marginBottom: 4 }}>Asset Found!</div>
        <div style={{ fontSize: 12, color: "#6B7280", marginBottom: 24 }}>Watch Tower WT-012 — Padampur Ridge</div>
        <div className="w-full rounded-2xl border overflow-hidden mb-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.12)" }}>
          {[
            { label: "Asset ID", value: "RKH-RNG01-WT-00012" },
            { label: "Type", value: "Watch Tower" },
            { label: "Range", value: "Padampur" },
            { label: "Condition", value: "Good" },
            { label: "Last Inspection", value: "Apr 12, 2026" },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between px-4 py-3 border-b" style={{ borderColor: "rgba(31,107,58,0.07)", fontSize: 12 }}>
              <span style={{ color: "#6B7280" }}>{label}</span>
              <span style={{ fontWeight: 600, color: "#1F2937" }}>{value}</span>
            </div>
          ))}
        </div>
        <div className="w-full flex flex-col gap-2">
          <button onClick={() => onNavigate("inspection")} className="w-full py-3.5 rounded-2xl font-bold text-sm" style={{ background: "#1F6B3A", color: "#fff" }}>
            Start Inspection
          </button>
          <button onClick={() => setScanned(false)} className="w-full py-3 rounded-2xl font-semibold text-sm border" style={{ color: "#1F6B3A", borderColor: "rgba(31,107,58,0.2)" }}>
            Scan Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full" style={{ background: "#000" }}>
      {/* Camera viewfinder */}
      <div className="flex-1 relative flex items-center justify-center" style={{ background: "#111" }}>
        <svg width="100%" height="100%" viewBox="0 0 100 140" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0 }}>
          <rect width="100" height="140" fill="#0D1F0D" />
          <ellipse cx="50" cy="70" rx="45" ry="55" fill="#152815" opacity="0.6" />
          <rect x="20" y="25" width="60" height="60" rx="3" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
          {/* Corner markers */}
          {[[20, 25], [80, 25], [20, 85], [80, 85]].map(([x, y], i) => {
            const lx = i % 2 === 0 ? x : x - 6;
            const rx = i % 2 === 0 ? x + 6 : x;
            const ty = i < 2 ? y : y - 6;
            const by = i < 2 ? y + 6 : y;
            return (
              <g key={i} stroke={scanning ? "#10B981" : "#1F6B3A"} strokeWidth="1.5" fill="none">
                <line x1={lx} y1={y} x2={rx} y2={y} />
                <line x1={x} y1={ty} x2={x} y2={by} />
              </g>
            );
          })}
          {/* Scan line */}
          {scanning && (
            <line x1="20" y1="55" x2="80" y2="55" stroke="#10B981" strokeWidth="0.8" opacity="0.9" />
          )}
          {/* QR simulation */}
          <g transform="translate(32, 37)">
            <rect width="36" height="36" fill="rgba(255,255,255,0.04)" />
            <rect x="1" y="1" width="10" height="10" fill="rgba(255,255,255,0.05)" />
            <rect x="25" y="1" width="10" height="10" fill="rgba(255,255,255,0.05)" />
            <rect x="1" y="25" width="10" height="10" fill="rgba(255,255,255,0.05)" />
          </g>
        </svg>

        {/* Top label */}
        <div className="absolute top-4 left-0 right-0 flex justify-center">
          <div className="rounded-xl px-4 py-2" style={{ background: "rgba(0,0,0,0.6)", fontSize: 12, color: "rgba(255,255,255,0.8)", fontWeight: 600 }}>
            {scanning ? "🔍 Scanning..." : "Point camera at QR code"}
          </div>
        </div>

        {/* Instruction */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center">
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", textAlign: "center" }}>
            Supported: Assets · Nurseries · Equipment · Tasks
          </div>
        </div>
      </div>

      <div className="px-6 py-4" style={{ background: "#111" }}>
        <button
          onClick={handleScan}
          disabled={scanning}
          className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-bold text-base"
          style={{ background: scanning ? "#1A4D2A" : "#1F6B3A", color: "#fff" }}
        >
          <QrCode size={22} />
          {scanning ? "Scanning..." : "Tap to Scan"}
        </button>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", textAlign: "center", marginTop: 10 }}>
          Or enter Asset ID manually
        </div>
      </div>
    </div>
  );
}

// ─── Photo Evidence Capture ───
export function CaptureScreen({ onNavigate }: { onNavigate: (s: string) => void }) {
  const [captured, setCaptured] = useState<number[]>([]);
  const [mode, setMode] = useState<"photo" | "video" | "voice">("photo");

  const handleCapture = () => {
    setCaptured((p) => [...p, Date.now()]);
  };

  return (
    <div className="flex flex-col h-full" style={{ background: "#000" }}>
      {/* Camera viewfinder */}
      <div className="flex-1 relative" style={{ background: "#111" }}>
        <svg width="100%" height="100%" viewBox="0 0 100 130" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0 }}>
          <rect width="100" height="130" fill="#0D1F0D" />
          <ellipse cx="50" cy="65" rx="50" ry="60" fill="#1A3A1A" opacity="0.7" />
          <ellipse cx="30" cy="45" rx="25" ry="20" fill="#142814" opacity="0.8" />
          <ellipse cx="72" cy="72" rx="22" ry="18" fill="#0E200E" opacity="0.9" />
          <rect x="20" y="20" width="60" height="90" rx="2" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="0.3" />
          <line x1="50" y1="20" x2="50" y2="110" stroke="rgba(255,255,255,0.1)" strokeWidth="0.3" />
          <line x1="20" y1="65" x2="80" y2="65" stroke="rgba(255,255,255,0.1)" strokeWidth="0.3" />
        </svg>

        {/* Metadata overlay */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <div className="flex flex-col gap-1">
            {[
              { icon: Navigation, text: "20.8924°N 83.9482°E" },
              { icon: Clock, text: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
              { icon: User, text: "Arjun Das · FG-2341" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-1 rounded-lg px-2 py-0.5" style={{ background: "rgba(0,0,0,0.55)", fontSize: 9, color: "rgba(255,255,255,0.8)" }}>
                <Icon size={9} style={{ color: "#10B981" }} />
                {text}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1 rounded-lg px-2 py-1" style={{ background: "rgba(0,0,0,0.55)", fontSize: 10, color: "rgba(255,255,255,0.8)" }}>
            <Package size={10} style={{ color: "#F59E0B" }} />
            WT-00012
          </div>
        </div>

        {/* Captured thumbnails */}
        {captured.length > 0 && (
          <div className="absolute bottom-4 left-3 flex gap-2">
            {captured.slice(-3).map((id, i) => (
              <div key={id} className="rounded-xl overflow-hidden border-2" style={{ width: 44, height: 44, borderColor: "#10B981", background: "#1A3A1A" }}>
                <div className="w-full h-full flex items-center justify-center" style={{ background: `hsl(${120 + i * 20}, 40%, 20%)` }}>
                  <span style={{ fontSize: 9, color: "rgba(255,255,255,0.4)" }}>{i + 1}</span>
                </div>
              </div>
            ))}
            {captured.length > 3 && (
              <div className="rounded-xl border-2 flex items-center justify-center" style={{ width: 44, height: 44, borderColor: "rgba(255,255,255,0.2)", background: "rgba(0,0,0,0.5)" }}>
                <span style={{ fontSize: 10, color: "rgba(255,255,255,0.6)" }}>+{captured.length - 3}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Controls */}
      <div style={{ background: "#111", paddingBottom: 0 }}>
        {/* Mode selector */}
        <div className="flex justify-center gap-3 py-3">
          {([["photo", Camera], ["video", Video], ["voice", Mic]] as const).map(([m, Icon]) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl transition-all"
              style={{
                background: mode === m ? "rgba(31,107,58,0.3)" : "transparent",
                color: mode === m ? "#10B981" : "rgba(255,255,255,0.4)",
                fontSize: 11,
                fontWeight: mode === m ? 700 : 400,
              }}
            >
              <Icon size={14} />
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </button>
          ))}
        </div>

        {/* Shutter row */}
        <div className="flex items-center justify-center gap-8 pb-5">
          {captured.length > 0 && (
            <button onClick={() => onNavigate("task_detail")} className="flex flex-col items-center gap-1">
              <div className="rounded-xl flex items-center justify-center" style={{ width: 44, height: 44, background: "rgba(255,255,255,0.1)" }}>
                <Eye size={20} style={{ color: "rgba(255,255,255,0.7)" }} />
              </div>
              <span style={{ fontSize: 9, color: "rgba(255,255,255,0.4)" }}>Review</span>
            </button>
          )}

          {/* Main shutter */}
          <button
            onClick={handleCapture}
            className="rounded-full border-4 flex items-center justify-center active:scale-95 transition-transform"
            style={{ width: 70, height: 70, borderColor: "#fff", background: mode === "photo" ? "#fff" : mode === "video" ? "#EF4444" : "#3B82F6" }}
          >
            {mode === "photo" && <Camera size={28} style={{ color: "#1F2937" }} />}
            {mode === "video" && <div className="w-5 h-5 rounded" style={{ background: "#fff" }} />}
            {mode === "voice" && <Mic size={28} style={{ color: "#fff" }} />}
          </button>

          <button className="flex flex-col items-center gap-1">
            <div className="rounded-xl flex items-center justify-center" style={{ width: 44, height: 44, background: "rgba(255,255,255,0.1)" }}>
              <Zap size={20} style={{ color: "rgba(255,255,255,0.7)" }} />
            </div>
            <span style={{ fontSize: 9, color: "rgba(255,255,255,0.4)" }}>Flash</span>
          </button>
        </div>

        {captured.length > 0 && (
          <div className="px-4 pb-3">
            <button
              onClick={() => onNavigate("task_detail")}
              className="w-full py-3 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2"
              style={{ background: "#1F6B3A", color: "#fff" }}
            >
              <CheckCircle size={16} />
              Done — Attach {captured.length} Photo{captured.length > 1 ? "s" : ""}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── GPS Validation ───
export function GPSValidation({ onNavigate }: { onNavigate: (s: string) => void }) {
  const [status] = useState<"inside" | "near" | "outside">("inside");

  const statusConfig = {
    inside: { label: "Inside Allowed Zone", color: "#10B981", bg: "#E8F5ED", icon: CheckCircle, desc: "You are within the task completion zone. You may proceed." },
    near: { label: "Near Boundary", color: "#F59E0B", bg: "#FFFBEB", icon: AlertTriangle, desc: "You are approaching the boundary. Please verify your position." },
    outside: { label: "Outside Allowed Zone", color: "#EF4444", bg: "#FEF2F2", icon: X, desc: "You are outside the task completion area. Please navigate to the correct location." },
  };

  const sc = statusConfig[status];

  return (
    <div className="flex flex-col h-full" style={{ background: "#F7F9F7" }}>
      <div className="px-4 pt-4 pb-2">
        <div style={{ fontSize: 17, fontWeight: 800, color: "#1F2937" }}>GPS Validation</div>
        <div style={{ fontSize: 12, color: "#6B7280" }}>Watch Tower WT-012 — Padampur Ridge</div>
      </div>

      {/* Map with radius */}
      <div className="mx-4 rounded-2xl overflow-hidden border" style={{ height: 200, borderColor: "rgba(31,107,58,0.15)" }}>
        <svg width="100%" height="100%" viewBox="0 0 100 80" preserveAspectRatio="xMidYMid slice">
          <rect width="100" height="80" fill="#3D6B38" />
          <ellipse cx="50" cy="40" rx="40" ry="30" fill="#1A3D1A" opacity="0.75" />
          {/* Allowed radius */}
          <circle cx="50" cy="35" r="18" fill="rgba(16,185,129,0.12)" stroke="#10B981" strokeWidth="0.8" strokeDasharray="2,1" />
          {/* Task location */}
          <g>
            <polygon points="50,24 48,30 52,30" fill="#F59E0B" stroke="#fff" strokeWidth="0.6" />
            <rect x="49" y="30" width="2" height="3" fill="#9CA3AF" />
          </g>
          {/* Your position — inside */}
          <circle cx="46" cy="32" r="10" fill="rgba(59,130,246,0.15)" />
          <circle cx="46" cy="32" r="5" fill="none" stroke="rgba(59,130,246,0.3)" strokeWidth="0.5" />
          <circle cx="46" cy="32" r="3" fill="#3B82F6" stroke="#fff" strokeWidth="1" />
          {/* Distance line */}
          <line x1="46" y1="32" x2="50" y2="27" stroke="rgba(255,255,255,0.5)" strokeWidth="0.5" strokeDasharray="1,0.5" />
          <text x="46" y="22" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="3">28m away</text>
          <text x="50" y="42" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="2.5">50m radius</text>
          <text x="46" y="38" textAnchor="middle" fill="#60A5FA" fontSize="2.5">You</text>
        </svg>
      </div>

      {/* Status card */}
      <div className="mx-4 mt-3 rounded-2xl border p-4" style={{ background: sc.bg, borderColor: `${sc.color}40` }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="rounded-full flex items-center justify-center" style={{ width: 36, height: 36, background: `${sc.color}20` }}>
            <sc.icon size={20} style={{ color: sc.color }} />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: sc.color }}>{sc.label}</div>
            <div style={{ fontSize: 11, color: "#6B7280", marginTop: 1 }}>{sc.desc}</div>
          </div>
        </div>
        <div className="flex gap-4 mt-3">
          {[
            { label: "Your Distance", value: "28m" },
            { label: "Allowed Radius", value: "50m" },
          ].map(({ label, value }) => (
            <div key={label}>
              <div style={{ fontSize: 18, fontWeight: 800, color: sc.color }}>{value}</div>
              <div style={{ fontSize: 10, color: "#6B7280" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Proximity ring visual */}
      <div className="flex justify-center my-4">
        <div className="relative flex items-center justify-center" style={{ width: 100, height: 100 }}>
          <svg width="100" height="100" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(16,185,129,0.15)" strokeWidth="8" />
            <circle cx="50" cy="50" r="45" fill="none" stroke="#10B981" strokeWidth="8" strokeLinecap="round"
              strokeDasharray="283" strokeDashoffset={283 * (1 - 0.78)} transform="rotate(-90 50 50)" />
          </svg>
          <div className="absolute text-center">
            <div style={{ fontSize: 22, fontWeight: 800, color: "#10B981" }}>78%</div>
            <div style={{ fontSize: 9, color: "#6B7280" }}>proximity</div>
          </div>
        </div>
      </div>

      <div className="flex-1" />

      <div className="px-4 py-4 border-t flex flex-col gap-2" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
        <button onClick={() => onNavigate("inspection")} className="w-full py-3.5 rounded-2xl font-bold text-sm" style={{ background: status === "outside" ? "#E5E7EB" : "#1F6B3A", color: status === "outside" ? "#9CA3AF" : "#fff" }}>
          {status === "inside" ? "Location Confirmed — Proceed" : status === "near" ? "Continue Anyway" : "Cannot Complete Here"}
        </button>
        {status !== "inside" && (
          <button className="w-full py-3 rounded-2xl font-semibold text-sm border" style={{ color: "#1F6B3A", borderColor: "rgba(31,107,58,0.2)" }}>
            Request Supervisor Approval
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Asset Inspection ───
export function AssetInspection({ onNavigate }: { onNavigate: (s: string) => void }) {
  const [rating, setRating] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [defects, setDefects] = useState<string[]>([]);

  const defectOptions = ["Foundation crack", "Loose handrail", "Broken ladder rung", "Lighting failure", "Paint peeling", "Door lock broken"];

  if (submitted) {
    return (
      <div className="flex flex-col h-full items-center justify-center px-6" style={{ background: "#F7F9F7" }}>
        <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: "#E8F5ED" }}>
          <CheckCircle size={32} style={{ color: "#1F6B3A" }} />
        </div>
        <div style={{ fontSize: 18, fontWeight: 800, color: "#1F2937", marginBottom: 4 }}>Inspection Submitted!</div>
        <div style={{ fontSize: 12, color: "#6B7280", marginBottom: 24, textAlign: "center" }}>Watch Tower WT-012 inspection has been submitted for supervisor verification.</div>
        <div className="w-full rounded-2xl border p-4 mb-6" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.12)" }}>
          <div className="flex justify-between items-center">
            <span style={{ fontSize: 12, color: "#6B7280" }}>Condition Rating</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} fill={s <= (rating || 0) ? "#F59E0B" : "none"} style={{ color: "#F59E0B" }} />)}
            </div>
          </div>
          <div className="flex justify-between mt-2 items-center">
            <span style={{ fontSize: 12, color: "#6B7280" }}>Defects Found</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{defects.length}</span>
          </div>
          <div className="flex justify-between mt-2 items-center">
            <span style={{ fontSize: 12, color: "#6B7280" }}>Status</span>
            <span style={{ fontSize: 11, fontWeight: 600, color: "#D97706", background: "#FFFBEB", padding: "2px 8px", borderRadius: 8 }}>Pending Verification</span>
          </div>
        </div>
        <button onClick={() => onNavigate("tasks")} className="w-full py-3.5 rounded-2xl font-bold text-sm" style={{ background: "#1F6B3A", color: "#fff" }}>
          Back to Tasks
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full" style={{ background: "#F7F9F7" }}>
      <div className="px-4 pt-4 pb-2">
        <div style={{ fontSize: 17, fontWeight: 800, color: "#1F2937" }}>Asset Inspection</div>
        <div style={{ fontSize: 12, color: "#6B7280" }}>Watch Tower WT-012 · RKH-RNG01-WT-00012</div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 flex flex-col gap-3 pb-3">
        {/* GPS stamp */}
        <div className="rounded-2xl border px-4 py-2.5 flex items-center gap-2" style={{ background: "#E8F5ED", borderColor: "rgba(16,185,129,0.2)" }}>
          <Navigation size={14} style={{ color: "#10B981" }} />
          <span style={{ fontSize: 11, color: "#1F6B3A", fontWeight: 600 }}>20.8924°N 83.9482°E</span>
          <span style={{ fontSize: 10, color: "#9CA3AF", marginLeft: "auto" }}>GPS confirmed · 3m</span>
        </div>

        {/* Condition rating */}
        <div className="rounded-2xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#1F2937", marginBottom: 10 }}>Condition Rating *</div>
          <div className="flex gap-3 justify-center">
            {[1, 2, 3, 4, 5].map((s) => (
              <button key={s} onClick={() => setRating(s)}>
                <Star size={32} fill={s <= (rating || 0) ? "#F59E0B" : "none"} style={{ color: "#F59E0B" }} />
              </button>
            ))}
          </div>
          {rating && (
            <div className="text-center mt-2" style={{ fontSize: 12, color: "#6B7280" }}>
              {rating === 1 ? "Critical" : rating === 2 ? "Poor" : rating === 3 ? "Fair" : rating === 4 ? "Good" : "Excellent"}
            </div>
          )}
        </div>

        {/* Defects */}
        <div className="rounded-2xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#1F2937", marginBottom: 10 }}>Defects Found</div>
          <div className="flex flex-wrap gap-2">
            {defectOptions.map((d) => (
              <button
                key={d}
                onClick={() => setDefects((prev) => prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d])}
                className="rounded-xl px-3 py-1.5 border transition-all"
                style={{
                  fontSize: 11,
                  background: defects.includes(d) ? "#FEF2F2" : "#F7F9F7",
                  borderColor: defects.includes(d) ? "#FECACA" : "rgba(31,107,58,0.1)",
                  color: defects.includes(d) ? "#DC2626" : "#6B7280",
                  fontWeight: defects.includes(d) ? 600 : 400,
                }}
              >
                {defects.includes(d) ? "✕ " : "+ "}{d}
              </button>
            ))}
          </div>
        </div>

        {/* Photos */}
        <div className="rounded-2xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#1F2937", marginBottom: 10 }}>Photo Evidence *</div>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3].map((n) => (
              <div key={n} className="aspect-square rounded-xl flex items-center justify-center border" style={{ background: "#1A3A1A", borderColor: "rgba(31,107,58,0.2)" }}>
                <Camera size={14} style={{ color: "#4A8C4A" }} />
              </div>
            ))}
            <button onClick={() => onNavigate("capture")} className="aspect-square rounded-xl border-2 border-dashed flex items-center justify-center" style={{ borderColor: "rgba(31,107,58,0.3)", background: "#F0F8F3" }}>
              <Camera size={16} style={{ color: "#1F6B3A" }} />
            </button>
          </div>
        </div>

        {/* Remarks */}
        <div className="rounded-2xl border overflow-hidden" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <div className="px-4 pt-3 pb-1" style={{ fontSize: 12, fontWeight: 700, color: "#1F2937" }}>Remarks</div>
          <div className="flex items-start gap-2 px-4 pb-3">
            <FileText size={13} style={{ color: "#9CA3AF", marginTop: 2 }} />
            <div style={{ fontSize: 12, color: "#9CA3AF" }}>Tap to add inspection remarks...</div>
          </div>
        </div>

        {/* Timestamp */}
        <div className="rounded-2xl border px-4 py-3 flex items-center gap-2" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <Clock size={13} style={{ color: "#9CA3AF" }} />
          <span style={{ fontSize: 11, color: "#6B7280" }}>Inspection timestamp: Jun 12, 2026 · {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
        </div>
      </div>

      <div className="px-4 py-3 border-t" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
        <button
          onClick={() => rating && setSubmitted(true)}
          className="w-full py-4 rounded-2xl font-bold text-base transition-all"
          style={{ background: rating ? "#1F6B3A" : "#E5E7EB", color: rating ? "#fff" : "#9CA3AF" }}
        >
          Submit Inspection
        </button>
      </div>
    </div>
  );
}
