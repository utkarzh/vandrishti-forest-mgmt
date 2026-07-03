import { useState } from "react";
import { ZoomIn, ZoomOut, Layers, Ruler, Locate, Map } from "lucide-react";

const layers = [
  { id: "boundaries", label: "Forest Boundaries", color: "#1F6B3A", active: true },
  { id: "nurseries", label: "Nurseries", color: "#D4A017", active: true },
  { id: "plantations", label: "Plantation Areas", color: "#2E8B57", active: true },
  { id: "water", label: "Water Bodies", color: "#3B82F6", active: false },
  { id: "roads", label: "Roads", color: "#9CA3AF", active: true },
];

const nurseryPoints = [
  { x: 32, y: 28, label: "Barpali Nursery", seedlings: "1.2L", status: "good" },
  { x: 58, y: 42, label: "Salebhata Nursery", seedlings: "0.8L", status: "warning" },
  { x: 71, y: 22, label: "Padampur Nursery", seedlings: "0.6L", status: "good" },
  { x: 44, y: 62, label: "Titilagarh Nursery", seedlings: "1.1L", status: "good" },
  { x: 22, y: 55, label: "Sonepur Nursery", seedlings: "0.4L", status: "critical" },
];

const patrolRoutes = [
  { points: "10,20 25,35 38,28 52,40", color: "#1F6B3A" },
  { points: "60,15 72,28 80,38 75,55", color: "#2E8B57" },
  { points: "20,60 35,70 50,65 65,72 78,68", color: "#1F6B3A" },
];

export function MapWidget() {
  const [showLayers, setShowLayers] = useState(false);
  const [activeLayers, setActiveLayers] = useState(
    layers.reduce((acc, l) => ({ ...acc, [l.id]: l.active }), {} as Record<string, boolean>)
  );
  const [tooltip, setTooltip] = useState<{ x: number; y: number; label: string; seedlings: string } | null>(null);

  const toggleLayer = (id: string) => setActiveLayers((p) => ({ ...p, [id]: !p[id] }));

  return (
    <div
      className="rounded-2xl overflow-hidden border flex flex-col"
      style={{ background: "#fff", borderColor: "rgba(31,107,58,0.12)", height: "100%" }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-3 border-b"
        style={{ borderColor: "rgba(31,107,58,0.1)" }}
      >
        <div className="flex items-center gap-2">
          <Map size={16} style={{ color: "#1F6B3A" }} />
          <span style={{ fontSize: 14, fontWeight: 600, color: "#1F2937" }}>
            GIS Overview — Redhakhol Division
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="px-2 py-0.5 rounded-full"
            style={{ fontSize: 11, background: "#E8F5ED", color: "#1F6B3A" }}
          >
            Live
          </span>
          <span style={{ fontSize: 11, color: "#9CA3AF" }}>Updated 2 min ago</span>
        </div>
      </div>

      {/* Map area */}
      <div className="flex-1 relative" style={{ minHeight: 320 }}>
        {/* Satellite-style background */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 100 80"
          preserveAspectRatio="xMidYMid slice"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient id="forestGrad" cx="50%" cy="50%">
              <stop offset="0%" stopColor="#2D5A27" />
              <stop offset="100%" stopColor="#1A3D1A" />
            </radialGradient>
            <pattern id="trees" patternUnits="userSpaceOnUse" width="3" height="3">
              <circle cx="1.5" cy="1.5" r="1" fill="#2D6030" opacity="0.5" />
            </pattern>
          </defs>

          {/* Base terrain */}
          <rect width="100" height="80" fill="#3D6B38" />
          <rect width="100" height="80" fill="url(#trees)" />

          {/* Forest zones */}
          <ellipse cx="35" cy="30" rx="28" ry="20" fill="#2D5A27" opacity="0.7" />
          <ellipse cx="68" cy="25" rx="22" ry="16" fill="#1E4D1E" opacity="0.8" />
          <ellipse cx="50" cy="58" rx="25" ry="16" fill="#2D5A27" opacity="0.6" />
          <ellipse cx="18" cy="52" rx="14" ry="10" fill="#1E4D1E" opacity="0.7" />

          {/* Plantation blocks - lighter green */}
          {activeLayers["plantations"] && (
            <>
              <rect x="25" y="18" width="18" height="12" rx="1" fill="#4A8C4A" opacity="0.6" />
              <rect x="60" y="30" width="14" height="10" rx="1" fill="#4A8C4A" opacity="0.6" />
              <rect x="40" y="52" width="16" height="8" rx="1" fill="#4A8C4A" opacity="0.6" />
            </>
          )}

          {/* Water bodies */}
          {activeLayers["water"] && (
            <>
              <path d="M45,38 Q50,32 58,36 Q55,42 48,44 Z" fill="#4A90D9" opacity="0.7" />
              <ellipse cx="15" cy="35" rx="4" ry="3" fill="#4A90D9" opacity="0.6" />
            </>
          )}

          {/* Roads */}
          {activeLayers["roads"] && (
            <>
              <path d="M0,40 Q25,38 50,42 Q75,46 100,44" stroke="#C8B89A" strokeWidth="0.8" fill="none" opacity="0.9" />
              <path d="M50,0 Q48,25 50,42 Q52,60 50,80" stroke="#C8B89A" strokeWidth="0.6" fill="none" opacity="0.8" />
              <path d="M0,65 Q30,62 58,64 Q78,66 100,63" stroke="#BDB09A" strokeWidth="0.5" fill="none" opacity="0.7" />
            </>
          )}

          {/* Patrol routes */}
          {patrolRoutes.map((route, i) => (
            <polyline
              key={i}
              points={route.points}
              fill="none"
              stroke={route.color}
              strokeWidth="0.5"
              strokeDasharray="1,1"
              opacity="0.9"
            />
          ))}

          {/* Forest boundaries */}
          {activeLayers["boundaries"] && (
            <rect x="8" y="6" width="84" height="68" rx="2"
              fill="none"
              stroke="#1F6B3A"
              strokeWidth="0.8"
              strokeDasharray="2,1"
              opacity="0.9"
            />
          )}

          {/* Nursery markers */}
          {activeLayers["nurseries"] && nurseryPoints.map((np, i) => (
            <g
              key={i}
              style={{ cursor: "pointer" }}
              onMouseEnter={() => setTooltip({ x: np.x, y: np.y, label: np.label, seedlings: np.seedlings })}
              onMouseLeave={() => setTooltip(null)}
            >
              <circle
                cx={np.x}
                cy={np.y}
                r="2.5"
                fill={np.status === "good" ? "#D4A017" : np.status === "warning" ? "#F59E0B" : "#DC2626"}
                stroke="#fff"
                strokeWidth="0.8"
              />
              <circle
                cx={np.x}
                cy={np.y}
                r="4"
                fill="none"
                stroke={np.status === "good" ? "#D4A017" : np.status === "warning" ? "#F59E0B" : "#DC2626"}
                strokeWidth="0.4"
                opacity="0.5"
              />
            </g>
          ))}

          {/* Tooltip */}
          {tooltip && (
            <g>
              <rect
                x={Math.min(tooltip.x + 2, 72)}
                y={tooltip.y - 10}
                width="26"
                height="10"
                rx="1"
                fill="#1F2937"
                opacity="0.9"
              />
              <text
                x={Math.min(tooltip.x + 15, 85)}
                y={tooltip.y - 5}
                textAnchor="middle"
                fill="white"
                fontSize="2.5"
              >
                {tooltip.label}
              </text>
              <text
                x={Math.min(tooltip.x + 15, 85)}
                y={tooltip.y - 1.5}
                textAnchor="middle"
                fill="#D4A017"
                fontSize="2.2"
              >
                {tooltip.seedlings} seedlings
              </text>
            </g>
          )}
        </svg>

        {/* Map controls */}
        <div
          className="absolute right-3 top-3 flex flex-col gap-1"
          style={{ zIndex: 10 }}
        >
          {[
            { icon: ZoomIn, label: "Zoom in" },
            { icon: ZoomOut, label: "Zoom out" },
            { icon: Ruler, label: "Measure" },
            { icon: Locate, label: "Locate me" },
          ].map(({ icon: Icon, label }) => (
            <button
              key={label}
              title={label}
              className="flex items-center justify-center rounded-lg border hover:bg-green-50 transition-colors"
              style={{ width: 32, height: 32, background: "#fff", borderColor: "rgba(31,107,58,0.2)" }}
            >
              <Icon size={14} style={{ color: "#1F6B3A" }} />
            </button>
          ))}
        </div>

        {/* Layers toggle */}
        <div className="absolute left-3 top-3" style={{ zIndex: 10 }}>
          <button
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 border text-xs hover:bg-green-50 transition-colors"
            style={{ background: "#fff", borderColor: "rgba(31,107,58,0.2)", color: "#1F6B3A" }}
            onClick={() => setShowLayers(!showLayers)}
          >
            <Layers size={13} />
            Layers
          </button>
          {showLayers && (
            <div
              className="absolute left-0 top-full mt-1 rounded-xl border shadow-lg py-2 px-3"
              style={{ background: "#fff", borderColor: "rgba(31,107,58,0.15)", width: 180 }}
            >
              {layers.map((layer) => (
                <label key={layer.id} className="flex items-center gap-2 py-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={activeLayers[layer.id]}
                    onChange={() => toggleLayer(layer.id)}
                    className="rounded"
                    style={{ accentColor: layer.color }}
                  />
                  <div className="w-3 h-3 rounded-sm" style={{ background: layer.color }} />
                  <span style={{ fontSize: 12, color: "#4B5563" }}>{layer.label}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Legend */}
        <div
          className="absolute bottom-3 left-3 rounded-xl border px-3 py-2"
          style={{ background: "rgba(255,255,255,0.95)", borderColor: "rgba(31,107,58,0.2)" }}
        >
          <div style={{ fontSize: 10, fontWeight: 600, color: "#6B7280", marginBottom: 4 }}>LEGEND</div>
          <div className="flex flex-col gap-1">
            {[
              { color: "#D4A017", label: "Nursery" },
              { color: "#F59E0B", label: "Low survival" },
              { color: "#DC2626", label: "Critical zone" },
              { color: "#4A90D9", label: "Water body" },
            ].map(({ color, label }) => (
              <div key={label} className="flex items-center gap-1.5">
                <div className="rounded-full" style={{ width: 8, height: 8, background: color }} />
                <span style={{ fontSize: 10, color: "#4B5563" }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scale indicator */}
        <div
          className="absolute bottom-3 right-3 flex items-end gap-1"
          style={{ fontSize: 9, color: "rgba(255,255,255,0.8)" }}
        >
          <div style={{ width: 40, height: 1, background: "rgba(255,255,255,0.7)", marginBottom: 2 }} />
          <span>2 km</span>
        </div>
      </div>
    </div>
  );
}
