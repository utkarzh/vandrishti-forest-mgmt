import { useState } from "react";
import {
  Layers, Ruler, ZoomIn, ZoomOut, Pencil, Download,
  Play, Square, ChevronLeft, ChevronRight, SlidersHorizontal,
  Camera, TreePine, BarChart3, MapPin, Calendar, Upload, Crosshair
} from "lucide-react";

const flightMissions = [
  { id: 1, name: "Padampur North — Mission 2026-06-01", date: "Jun 01, 2026", area: "124 ha", gsd: "2.1 cm/px", altitude: "120m", images: 842, coverage: 98, status: "processed" },
  { id: 2, name: "Barpali Section 3 — Mission 2026-05-18", date: "May 18, 2026", area: "86 ha", gsd: "2.4 cm/px", altitude: "120m", images: 612, coverage: 95, status: "processed" },
  { id: 3, name: "Sonepur Reserve — Mission 2026-04-22", date: "Apr 22, 2026", area: "312 ha", gsd: "3.1 cm/px", altitude: "160m", images: 1248, coverage: 91, status: "processed" },
  { id: 4, name: "Titilagarh Plantation Survey", date: "Mar 15, 2026", area: "48 ha", gsd: "1.8 cm/px", altitude: "100m", images: 384, coverage: 99, status: "processed" },
];

const analysisPanels = [
  { id: "ndvi", label: "NDVI Index", value: "0.72", change: "+0.04", color: "#10B981", desc: "Vegetation health" },
  { id: "canopy", label: "Canopy Cover", value: "68%", change: "+2.1%", color: "#1F6B3A", desc: "Forest canopy" },
  { id: "bare", label: "Bare Ground", value: "8%", change: "-1.2%", color: "#D97706", desc: "Exposed soil" },
  { id: "water", label: "Water Bodies", value: "4.2%", change: "+0.3%", color: "#3B82F6", desc: "Surface water" },
];

const tools = [
  { id: "measure_distance", label: "Measure Distance", icon: Ruler },
  { id: "measure_area", label: "Measure Area", icon: Square },
  { id: "draw_polygon", label: "Draw Polygon", icon: Pencil },
  { id: "annotate", label: "Annotate", icon: MapPin },
  { id: "asset_map", label: "Map Asset", icon: Camera },
];

function OrthomosaicMapSVG({ viewMode, slider }: { viewMode: string; slider: number }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 100 80" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="otrees" patternUnits="userSpaceOnUse" width="2" height="2">
          <circle cx="1" cy="1" r="0.8" fill="#2D6030" opacity="0.5" />
        </pattern>
        <linearGradient id="ndviGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#DC2626" />
          <stop offset="30%" stopColor="#F59E0B" />
          <stop offset="60%" stopColor="#84CC16" />
          <stop offset="100%" stopColor="#16A34A" />
        </linearGradient>
        <clipPath id="leftClip">
          <rect x="0" y="0" width={slider} height="80" />
        </clipPath>
        <clipPath id="rightClip">
          <rect x={slider} y="0" width={100 - slider} height="80" />
        </clipPath>
      </defs>

      {/* Satellite layer (right side in comparison) */}
      <g clipPath={viewMode === "comparison" ? "url(#rightClip)" : undefined}>
        <rect width="100" height="80" fill="#3D6B38" />
        <rect width="100" height="80" fill="url(#otrees)" />
        <ellipse cx="32" cy="25" rx="26" ry="18" fill="#1A3D1A" opacity="0.8" />
        <ellipse cx="70" cy="20" rx="22" ry="14" fill="#1E4D1E" opacity="0.75" />
        <ellipse cx="52" cy="58" rx="28" ry="18" fill="#1A3D1A" opacity="0.7" />
        <path d="M0,42 Q28,40 52,44 Q76,48 100,46" stroke="#C8B89A" strokeWidth="0.8" fill="none" opacity="0.8" />
        <path d="M42,34 Q48,28 58,33 Q56,41 48,43 Z" fill="#2563EB" opacity="0.6" />
      </g>

      {/* Orthomosaic / NDVI layer (left side in comparison) */}
      <g clipPath={viewMode === "comparison" ? "url(#leftClip)" : undefined}>
        {viewMode === "ndvi" || (viewMode === "comparison" && slider > 0) ? (
          <>
            <rect width="100" height="80" fill="#0A1A0A" />
            <ellipse cx="32" cy="25" rx="26" ry="18" fill="#16A34A" opacity="0.9" />
            <ellipse cx="70" cy="20" rx="22" ry="14" fill="#22C55E" opacity="0.85" />
            <ellipse cx="52" cy="58" rx="28" ry="18" fill="#15803D" opacity="0.8" />
            <rect x="22" y="14" width="16" height="11" fill="#84CC16" opacity="0.8" />
            <rect x="62" y="28" width="14" height="9" fill="#86EFAC" opacity="0.75" />
            <ellipse cx="13" cy="36" rx="5" ry="3.5" fill="#1D4ED8" opacity="0.7" />
            <path d="M42,34 Q48,28 58,33 Q56,41 48,43 Z" fill="#1D4ED8" opacity="0.7" />
            <rect x="40" y="42" width="10" height="6" fill="#DC2626" opacity="0.6" />
            <ellipse cx="80" cy="55" rx="8" ry="5" fill="#F59E0B" opacity="0.6" />
          </>
        ) : (
          <>
            <rect width="100" height="80" fill="#4A7C4A" />
            <ellipse cx="32" cy="25" rx="26" ry="18" fill="#2D5A27" opacity="0.85" />
            <ellipse cx="70" cy="20" rx="22" ry="14" fill="#1E4D1E" opacity="0.8" />
            <ellipse cx="52" cy="58" rx="28" ry="18" fill="#2A5C2A" opacity="0.75" />
            <rect x="22" y="14" width="16" height="11" fill="#4A8C4A" opacity="0.8" />
            <rect x="62" y="28" width="14" height="9" fill="#4A8C4A" opacity="0.75" />
            <path d="M0,42 Q28,40 52,44 Q76,48 100,46" stroke="#C8B89A" strokeWidth="0.8" fill="none" opacity="0.8" />
            <path d="M42,34 Q48,28 58,33 Q56,41 48,43 Z" fill="#2563EB" opacity="0.6" />
          </>
        )}
      </g>

      {/* Comparison slider line */}
      {viewMode === "comparison" && (
        <line x1={slider} y1="0" x2={slider} y2="80" stroke="#fff" strokeWidth="0.5" opacity="0.9" />
      )}

      {/* Measurement example */}
      <line x1="20" y1="30" x2="55" y2="48" stroke="#F59E0B" strokeWidth="0.5" strokeDasharray="0.8,0.4" opacity="0.8" />
      <circle cx="20" cy="30" r="1" fill="#F59E0B" opacity="0.9" />
      <circle cx="55" cy="48" r="1" fill="#F59E0B" opacity="0.9" />
      <text x="37" y="35" fill="#F59E0B" fontSize="2.5" textAnchor="middle">2.34 km</text>

      {/* Polygon annotation */}
      <polygon points="60,10 72,8 78,20 70,28 58,22" fill="rgba(59,130,246,0.15)" stroke="#3B82F6" strokeWidth="0.5" />
      <text x="68" y="17" fill="#93C5FD" fontSize="2" textAnchor="middle">Zone A</text>

      {/* NDVI color scale */}
      {viewMode === "ndvi" && (
        <g transform="translate(3, 3)">
          <rect width="40" height="4" fill="url(#ndviGrad)" rx="1" />
          <text x="0" y="7.5" fill="rgba(255,255,255,0.7)" fontSize="2">0.0 (Low)</text>
          <text x="40" y="7.5" fill="rgba(255,255,255,0.7)" fontSize="2" textAnchor="end">1.0 (High NDVI)</text>
        </g>
      )}

      {/* Labels */}
      {viewMode === "comparison" && (
        <>
          <rect x="1" y="1" width="14" height="5" rx="1" fill="rgba(0,0,0,0.5)" />
          <text x="8" y="4.5" fill="white" fontSize="2.5" textAnchor="middle">NDVI</text>
          <rect x={slider + 1} y="1" width="18" height="5" rx="1" fill="rgba(0,0,0,0.5)" />
          <text x={slider + 10} y="4.5" fill="white" fontSize="2.5" textAnchor="middle">Satellite</text>
        </>
      )}

      {/* Scale */}
      <g transform="translate(3, 73)">
        <line x1="0" y1="0" x2="10" y2="0" stroke="rgba(255,255,255,0.6)" strokeWidth="0.5" />
        <text x="5" y="-1.5" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="2">500m</text>
      </g>
    </svg>
  );
}

export function OrthomosaicViewer() {
  const [selectedMission, setSelectedMission] = useState(0);
  const [viewMode, setViewMode] = useState<"ortho" | "ndvi" | "comparison" | "hybrid">("ortho");
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [slider, setSlider] = useState(50);
  const [playing, setPlaying] = useState(false);

  const mission = flightMissions[selectedMission];

  return (
    <div className="flex h-full overflow-hidden" style={{ background: "#F7F9F7" }}>
      {/* Left panel - missions */}
      <div className="flex flex-col border-r" style={{ width: 240, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="px-4 py-4 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>Drone Missions</div>
          <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2 }}>{flightMissions.length} missions processed</div>
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          {flightMissions.map((m, i) => (
            <div
              key={m.id}
              onClick={() => setSelectedMission(i)}
              className="rounded-xl p-3 mb-1.5 cursor-pointer border transition-all"
              style={{
                background: selectedMission === i ? "#E8F5ED" : "transparent",
                borderColor: selectedMission === i ? "rgba(31,107,58,0.3)" : "transparent",
              }}
            >
              <div className="flex items-center gap-2 mb-1">
                <Camera size={12} style={{ color: "#1F6B3A" }} />
                <span style={{ fontSize: 11, fontWeight: 600, color: "#1F2937" }} className="truncate">{m.name.split("—")[0]}</span>
              </div>
              <div style={{ fontSize: 10, color: "#6B7280" }}>{m.date}</div>
              <div className="flex items-center gap-2 mt-1.5">
                <span style={{ fontSize: 10, color: "#9CA3AF" }}>{m.area}</span>
                <span style={{ fontSize: 10, color: "#9CA3AF" }}>·</span>
                <span style={{ fontSize: 10, color: "#9CA3AF" }}>{m.images} images</span>
              </div>
              <div className="flex items-center gap-1 mt-1.5">
                <div className="flex-1 rounded-full overflow-hidden" style={{ height: 3, background: "#E5E7EB" }}>
                  <div style={{ width: `${m.coverage}%`, height: "100%", background: "#10B981" }} />
                </div>
                <span style={{ fontSize: 9, color: "#10B981", fontWeight: 600 }}>{m.coverage}%</span>
              </div>
            </div>
          ))}
          <button className="w-full rounded-xl p-3 border-2 border-dashed flex items-center justify-center gap-1.5 mt-1 hover:bg-green-50 transition-colors" style={{ borderColor: "rgba(31,107,58,0.2)", fontSize: 11, color: "#1F6B3A" }}>
            <Upload size={13} />
            Upload New Mission
          </button>
        </div>
      </div>

      {/* Main viewer */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center gap-3 px-4 py-2.5 border-b" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          {/* View mode tabs */}
          <div className="flex rounded-xl overflow-hidden border" style={{ borderColor: "rgba(31,107,58,0.15)" }}>
            {([
              { id: "ortho", label: "Orthomosaic" },
              { id: "ndvi", label: "NDVI" },
              { id: "comparison", label: "Compare" },
              { id: "hybrid", label: "Hybrid" },
            ] as const).map((mode) => (
              <button
                key={mode.id}
                onClick={() => setViewMode(mode.id)}
                className="px-3 py-1.5 transition-all"
                style={{
                  fontSize: 11,
                  fontWeight: viewMode === mode.id ? 600 : 400,
                  background: viewMode === mode.id ? "#1F6B3A" : "transparent",
                  color: viewMode === mode.id ? "#fff" : "#6B7280",
                }}
              >
                {mode.label}
              </button>
            ))}
          </div>

          <div className="h-5 border-r" style={{ borderColor: "rgba(31,107,58,0.15)" }} />

          {/* Tools */}
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => setActiveTool(activeTool === tool.id ? null : tool.id)}
              title={tool.label}
              className="flex items-center justify-center rounded-lg border transition-all"
              style={{
                width: 30,
                height: 30,
                background: activeTool === tool.id ? "#1F6B3A" : "transparent",
                borderColor: "rgba(31,107,58,0.2)",
                color: activeTool === tool.id ? "#fff" : "#6B7280",
              }}
            >
              <tool.icon size={13} />
            </button>
          ))}

          <div className="h-5 border-r ml-auto" style={{ borderColor: "rgba(31,107,58,0.15)" }} />

          <button className="flex items-center justify-center rounded-lg border transition-all" style={{ width: 30, height: 30, borderColor: "rgba(31,107,58,0.2)", color: "#6B7280" }}>
            <ZoomIn size={13} />
          </button>
          <button className="flex items-center justify-center rounded-lg border transition-all" style={{ width: 30, height: 30, borderColor: "rgba(31,107,58,0.2)", color: "#6B7280" }}>
            <ZoomOut size={13} />
          </button>

          <button className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 border hover:bg-green-50 transition-colors" style={{ fontSize: 11, color: "#4B5563", borderColor: "rgba(31,107,58,0.15)" }}>
            <Download size={12} />
            Export
          </button>
        </div>

        {/* Map area */}
        <div className="flex-1 relative overflow-hidden">
          <OrthomosaicMapSVG viewMode={viewMode} slider={slider} />

          {/* Comparison slider control */}
          {viewMode === "comparison" && (
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2" style={{ zIndex: 20 }}>
              <ChevronLeft size={16} style={{ color: "#fff" }} />
              <input
                type="range"
                min="5"
                max="95"
                value={slider}
                onChange={(e) => setSlider(Number(e.target.value))}
                className="w-48"
                style={{ accentColor: "#1F6B3A" }}
              />
              <ChevronRight size={16} style={{ color: "#fff" }} />
              <span style={{ fontSize: 10, color: "#fff" }}>Drag to compare</span>
            </div>
          )}

          {/* Map controls */}
          <div className="absolute right-3 top-3 flex flex-col gap-1" style={{ zIndex: 10 }}>
            <button className="flex items-center justify-center rounded-lg border" style={{ width: 30, height: 30, background: "#fff", borderColor: "rgba(31,107,58,0.2)" }}>
              <ZoomIn size={13} style={{ color: "#1F6B3A" }} />
            </button>
            <button className="flex items-center justify-center rounded-lg border" style={{ width: 30, height: 30, background: "#fff", borderColor: "rgba(31,107,58,0.2)" }}>
              <ZoomOut size={13} style={{ color: "#1F6B3A" }} />
            </button>
            <button className="flex items-center justify-center rounded-lg border" style={{ width: 30, height: 30, background: "#fff", borderColor: "rgba(31,107,58,0.2)" }}>
              <Crosshair size={13} style={{ color: "#1F6B3A" }} />
            </button>
          </div>

          {/* Playback control */}
          <div
            className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-xl px-4 py-2 border"
            style={{ background: "rgba(0,0,0,0.6)", borderColor: "rgba(255,255,255,0.15)", zIndex: 10 }}
          >
            <button onClick={() => setPlaying(!playing)} className="flex items-center justify-center rounded-lg" style={{ width: 24, height: 24, background: "#1F6B3A" }}>
              {playing ? <Square size={10} style={{ color: "#fff" }} /> : <Play size={10} style={{ color: "#fff" }} />}
            </button>
            <div className="flex gap-0.5 items-end" style={{ height: 16 }}>
              {flightMissions.map((_, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedMission(i)}
                  className="cursor-pointer rounded-sm transition-all"
                  style={{
                    width: 16,
                    height: selectedMission === i ? 16 : 8,
                    background: selectedMission === i ? "#10B981" : "rgba(255,255,255,0.3)",
                  }}
                />
              ))}
            </div>
            <span style={{ fontSize: 10, color: "rgba(255,255,255,0.7)" }}>{mission.date}</span>
          </div>
        </div>

        {/* Bottom: mission info bar */}
        <div className="flex items-center gap-4 px-4 py-2.5 border-t" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
          {[
            { label: "Area", value: mission.area, icon: Layers },
            { label: "GSD", value: mission.gsd, icon: Crosshair },
            { label: "Altitude", value: mission.altitude, icon: BarChart3 },
            { label: "Images", value: String(mission.images), icon: Camera },
            { label: "Coverage", value: `${mission.coverage}%`, icon: TreePine },
            { label: "Date", value: mission.date, icon: Calendar },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex items-center gap-1.5">
              <Icon size={11} style={{ color: "#1F6B3A" }} />
              <span style={{ fontSize: 11, color: "#6B7280" }}>{label}:</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: "#1F2937" }}>{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel - analysis */}
      <div className="flex flex-col border-l" style={{ width: 240, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="px-4 py-4 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div className="flex items-center gap-2">
            <BarChart3 size={13} style={{ color: "#1F6B3A" }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>Coverage Analysis</span>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-3">
          {analysisPanels.map((panel) => (
            <div key={panel.id} className="rounded-xl p-3 mb-2 border" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#F7F9F7" }}>
              <div style={{ fontSize: 10, color: "#6B7280", marginBottom: 4 }}>{panel.desc}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: panel.color }}>{panel.value}</div>
              <div style={{ fontSize: 11, color: "#1F2937", fontWeight: 500 }}>{panel.label}</div>
              <div style={{ fontSize: 10, color: panel.change.startsWith("+") ? "#10B981" : "#EF4444", marginTop: 2 }}>{panel.change} vs last mission</div>
              <div className="rounded-full overflow-hidden mt-2" style={{ height: 4, background: "#E5E7EB" }}>
                <div style={{ width: panel.value, height: "100%", background: panel.color, maxWidth: "100%" }} />
              </div>
            </div>
          ))}

          <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8, marginTop: 4 }}>Tools</div>
          {[
            { label: "Calculate Area", icon: Square },
            { label: "Measure Distance", icon: Ruler },
            { label: "Export Shapefile", icon: Download },
            { label: "Generate Report", icon: BarChart3 },
            { label: "Adjust Settings", icon: SlidersHorizontal },
          ].map(({ label, icon: Icon }) => (
            <button key={label} className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 mb-1 border hover:bg-green-50 transition-colors text-left" style={{ fontSize: 11, color: "#4B5563", borderColor: "rgba(31,107,58,0.1)" }}>
              <Icon size={13} style={{ color: "#1F6B3A" }} />
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
