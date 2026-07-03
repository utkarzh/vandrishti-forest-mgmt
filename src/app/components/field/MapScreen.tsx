import { useState } from "react";
import {
  Layers, Search, Locate, ZoomIn, ZoomOut, Crosshair,
  Navigation, Map, WifiOff, ChevronDown, X, Compass
} from "lucide-react";

const layers = [
  { id: "boundaries", label: "Forest Boundaries", color: "#1F6B3A", active: true },
  { id: "assets", label: "Assets", color: "#F59E0B", active: true },
  { id: "patrol", label: "Patrol Routes", color: "#3B82F6", active: true },
  { id: "tasks", label: "My Tasks", color: "#8B5CF6", active: true },
  { id: "nurseries", label: "Nurseries", color: "#D4A017", active: false },
  { id: "roads", label: "Roads", color: "#9CA3AF", active: true },
  { id: "water", label: "Water Bodies", color: "#60A5FA", active: false },
];

interface MapScreenProps {
  isOffline: boolean;
  onNavigate: (screen: string) => void;
}

export function MapScreen({ isOffline, onNavigate }: MapScreenProps) {
  const [showLayers, setShowLayers] = useState(false);
  const [activeLayers, setActiveLayers] = useState(
    Object.fromEntries(layers.map((l) => [l.id, l.active]))
  );
  const [baseMap, setBaseMap] = useState<"satellite" | "offline">("satellite");
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);

  const toggleLayer = (id: string) => setActiveLayers((p) => ({ ...p, [id]: !p[id] }));

  return (
    <div className="flex flex-col h-full relative overflow-hidden">
      {/* Full-screen map SVG */}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 170"
        preserveAspectRatio="xMidYMid slice"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <pattern id="fmtrees" patternUnits="userSpaceOnUse" width="2.5" height="2.5">
            <circle cx="1.25" cy="1.25" r="0.9" fill="#2D6030" opacity={baseMap === "offline" ? 0.3 : 0.45} />
          </pattern>
          <radialGradient id="gpsGlow" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Base terrain */}
        <rect width="100" height="170" fill={baseMap === "offline" ? "#8DB08D" : "#3D6B38"} />
        <rect width="100" height="170" fill="url(#fmtrees)" />

        {/* Dense forest */}
        <ellipse cx="30" cy="50" rx="28" ry="22" fill={baseMap === "offline" ? "#5A8A5A" : "#1A3D1A"} opacity="0.8" />
        <ellipse cx="72" cy="38" rx="24" ry="16" fill={baseMap === "offline" ? "#4A7A4A" : "#1E4D1E"} opacity="0.75" />
        <ellipse cx="50" cy="105" rx="30" ry="20" fill={baseMap === "offline" ? "#5A8A5A" : "#1A3D1A"} opacity="0.7" />
        <ellipse cx="15" cy="110" rx="14" ry="12" fill={baseMap === "offline" ? "#4A7A4A" : "#1E4D1E"} opacity="0.7" />
        <ellipse cx="85" cy="120" rx="14" ry="10" fill={baseMap === "offline" ? "#4A7A4A" : "#1A3D1A"} opacity="0.65" />

        {/* Roads */}
        {activeLayers["roads"] && (
          <>
            <path d="M0,85 Q28,83 52,88 Q76,92 100,90" stroke={baseMap === "offline" ? "#A08060" : "#C8B89A"} strokeWidth="1.2" fill="none" opacity="0.9" />
            <path d="M52,0 Q50,44 52,88 Q54,128 52,170" stroke={baseMap === "offline" ? "#A08060" : "#C8B89A"} strokeWidth="0.9" fill="none" opacity="0.85" />
          </>
        )}

        {/* Water bodies */}
        {activeLayers["water"] && (
          <>
            <path d="M40,70 Q48,62 60,67 Q57,76 48,78 Z" fill="#2563EB" opacity="0.6" />
            <ellipse cx="12" cy="72" rx="6" ry="4" fill="#3B82F6" opacity="0.55" />
          </>
        )}

        {/* Forest boundary */}
        {activeLayers["boundaries"] && (
          <rect x="5" y="8" width="90" height="154" rx="4" fill="none" stroke="#1F6B3A" strokeWidth="1.2" opacity="0.9" />
        )}

        {/* Patrol route */}
        {activeLayers["patrol"] && (
          <polyline points="10,40 22,58 34,52 46,68 52,62" fill="none" stroke="#3B82F6" strokeWidth="1" strokeDasharray="2,1" opacity="0.9" />
        )}

        {/* Assets */}
        {activeLayers["assets"] && (
          <>
            {/* Watch tower */}
            <g style={{ cursor: "pointer" }} onClick={() => setSelectedFeature("wt")}>
              <polygon points="30,32 28,38 32,38" fill="#F59E0B" stroke="#fff" strokeWidth="0.6" />
            </g>
            {/* Check gate */}
            <g style={{ cursor: "pointer" }} onClick={() => setSelectedFeature("cg")}>
              <rect x="50" y="86" width="4" height="4" rx="0.5" fill="#EF4444" stroke="#fff" strokeWidth="0.5" />
            </g>
            {/* Nursery */}
            {activeLayers["nurseries"] && (
              <g style={{ cursor: "pointer" }}>
                <circle cx="24" cy="58" r="3" fill="#D4A017" stroke="#fff" strokeWidth="0.6" />
              </g>
            )}
          </>
        )}

        {/* My tasks */}
        {activeLayers["tasks"] && (
          <>
            <g style={{ cursor: "pointer" }} onClick={() => onNavigate("task_detail")}>
              <circle cx="30" cy="32" r="5" fill="rgba(139,92,246,0.3)" />
              <circle cx="30" cy="32" r="2.5" fill="#8B5CF6" stroke="#fff" strokeWidth="0.6" />
            </g>
          </>
        )}

        {/* Current GPS location (center of screen) */}
        <g>
          <circle cx="50" cy="88" r="12" fill="url(#gpsGlow)" />
          <circle cx="50" cy="88" r="6" fill="none" stroke="#3B82F6" strokeWidth="0.5" opacity="0.4" />
          <circle cx="50" cy="88" r="3" fill="#3B82F6" stroke="#fff" strokeWidth="1" />
          {/* Heading arrow */}
          <polygon points="50,82 48.5,86 51.5,86" fill="#3B82F6" opacity="0.8" />
        </g>

        {/* Accuracy ring */}
        <circle cx="50" cy="88" r="18" fill="rgba(59,130,246,0.06)" stroke="rgba(59,130,246,0.2)" strokeWidth="0.5" />

        {/* Offline map coverage indicator */}
        {isOffline && (
          <rect x="5" y="8" width="90" height="80" rx="2" fill="rgba(16,185,129,0.07)" stroke="rgba(16,185,129,0.3)" strokeWidth="0.5" strokeDasharray="2,1" />
        )}

        {/* Compass */}
        <g transform="translate(88, 18)">
          <circle cx="0" cy="0" r="5" fill="rgba(0,0,0,0.5)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.4" />
          <polygon points="0,-4 0.8,0.5 0,0 -0.8,0.5" fill="#EF4444" />
          <polygon points="0,4 0.8,-0.5 0,0 -0.8,-0.5" fill="rgba(255,255,255,0.8)" />
          <text x="0" y="-5.5" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="2.5">N</text>
        </g>

        {/* Scale bar */}
        <g transform="translate(6, 163)">
          <line x1="0" y1="0" x2="14" y2="0" stroke="rgba(255,255,255,0.7)" strokeWidth="0.7" />
          <line x1="0" y1="-1.2" x2="0" y2="1.2" stroke="rgba(255,255,255,0.7)" strokeWidth="0.5" />
          <line x1="14" y1="-1.2" x2="14" y2="1.2" stroke="rgba(255,255,255,0.7)" strokeWidth="0.5" />
          <text x="7" y="-2" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="2.5">1 km</text>
        </g>
      </svg>

      {/* Top controls */}
      <div className="absolute top-3 left-3 right-3 z-10 flex gap-2">
        <div className="flex-1 flex items-center gap-2 rounded-2xl px-3 py-2 shadow-lg" style={{ background: "#fff", fontSize: 12 }}>
          <Search size={14} style={{ color: "#9CA3AF" }} />
          <span style={{ color: "#9CA3AF" }}>Search location...</span>
        </div>
        <button
          onClick={() => setShowLayers(!showLayers)}
          className="rounded-2xl flex items-center justify-center shadow-lg"
          style={{ width: 40, height: 40, background: showLayers ? "#1F6B3A" : "#fff" }}
        >
          <Layers size={17} style={{ color: showLayers ? "#fff" : "#1F6B3A" }} />
        </button>
      </div>

      {/* Offline / base map toggle */}
      <div className="absolute top-16 left-3 z-10">
        <div className="flex rounded-xl overflow-hidden shadow-md">
          {(["satellite", "offline"] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setBaseMap(mode)}
              className="px-3 py-1.5 flex items-center gap-1"
              style={{
                fontSize: 10,
                fontWeight: 600,
                background: baseMap === mode ? "#1F6B3A" : "rgba(255,255,255,0.95)",
                color: baseMap === mode ? "#fff" : "#4B5563",
              }}
            >
              {mode === "offline" ? <WifiOff size={10} /> : <Map size={10} />}
              {mode === "satellite" ? "Satellite" : "Offline Map"}
            </button>
          ))}
        </div>
        {isOffline && baseMap === "offline" && (
          <div className="mt-1 rounded-lg px-2 py-1 flex items-center gap-1 shadow" style={{ background: "rgba(16,185,129,0.9)", fontSize: 9, color: "#fff" }}>
            <div className="w-1.5 h-1.5 rounded-full bg-white" />
            Coverage available for this area
          </div>
        )}
      </div>

      {/* Right controls */}
      <div className="absolute right-3 top-16 z-10 flex flex-col gap-2">
        {[ZoomIn, ZoomOut, Locate, Crosshair].map((Icon, i) => (
          <button
            key={i}
            className="rounded-xl flex items-center justify-center shadow-md"
            style={{ width: 36, height: 36, background: "#fff" }}
          >
            <Icon size={16} style={{ color: "#1F6B3A" }} />
          </button>
        ))}
      </div>

      {/* Layer panel */}
      {showLayers && (
        <div className="absolute top-16 right-3 z-20 rounded-2xl shadow-xl overflow-hidden" style={{ background: "#fff", width: 180, border: "1px solid rgba(31,107,58,0.15)" }}>
          <div className="flex items-center justify-between px-3 py-2.5 border-b" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: "#1F2937" }}>Map Layers</span>
            <button onClick={() => setShowLayers(false)}><X size={14} style={{ color: "#9CA3AF" }} /></button>
          </div>
          {layers.map((layer) => (
            <label key={layer.id} className="flex items-center gap-2.5 px-3 py-2 cursor-pointer hover:bg-green-50 transition-colors">
              <input
                type="checkbox"
                checked={activeLayers[layer.id]}
                onChange={() => toggleLayer(layer.id)}
                style={{ accentColor: "#1F6B3A", width: 14, height: 14 }}
              />
              <div className="w-3 h-3 rounded-sm" style={{ background: layer.color }} />
              <span style={{ fontSize: 11, color: "#4B5563" }}>{layer.label}</span>
            </label>
          ))}
        </div>
      )}

      {/* Feature popup */}
      {selectedFeature && (
        <div className="absolute bottom-24 left-4 right-4 z-20 rounded-2xl border shadow-xl overflow-hidden" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.2)" }}>
          <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#F0F8F3" }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#1F2937" }}>
                {selectedFeature === "wt" ? "Watch Tower WT-012" : "Check Gate — NH353"}
              </div>
              <div style={{ fontSize: 10, color: "#1F6B3A" }}>{selectedFeature === "wt" ? "Padampur Range" : "Sonepur Range"}</div>
            </div>
            <button onClick={() => setSelectedFeature(null)}><X size={14} style={{ color: "#9CA3AF" }} /></button>
          </div>
          <div className="flex gap-2 p-3">
            <button className="flex-1 py-2 rounded-xl text-xs font-semibold" style={{ background: "#1F6B3A", color: "#fff" }}>
              Navigate There
            </button>
            <button onClick={() => onNavigate("inspection")} className="flex-1 py-2 rounded-xl text-xs font-semibold border" style={{ color: "#1F6B3A", borderColor: "rgba(31,107,58,0.2)" }}>
              Inspect Asset
            </button>
          </div>
        </div>
      )}

      {/* GPS coord bar */}
      <div className="absolute bottom-20 left-3 right-3 z-10 flex items-center justify-between rounded-xl px-3 py-1.5" style={{ background: "rgba(0,0,0,0.6)" }}>
        <div className="flex items-center gap-1.5">
          <Navigation size={11} style={{ color: "#10B981" }} />
          <span style={{ fontSize: 9, color: "#10B981", fontFamily: "monospace" }}>GPS Active · 3m accuracy</span>
        </div>
        <span style={{ fontSize: 9, color: "rgba(255,255,255,0.7)", fontFamily: "monospace" }}>20.8924°N 83.9482°E</span>
      </div>
    </div>
  );
}
