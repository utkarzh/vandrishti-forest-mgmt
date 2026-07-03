import { useState } from "react";
import { Map, AlertTriangle, Eye, Navigation, Zap, ChevronRight } from "lucide-react";

const gisQueries = [
  "Which patrol zones have lowest coverage?",
  "Show uninspected assets on map",
  "Which roads need repair?",
  "Display plantation areas created this year",
  "Show fire risk zones",
  "Map elephant corridor violations",
];

const mapInsights = [
  { id: "m1", type: "risk", title: "High Fire Risk — Padampur East", desc: "Elevated vegetation dryness index. Patrol frequency: 2x daily recommended.", color: "#DC2626", bg: "#FEF2F2", lat: 61, lng: 24, icon: "🔥" },
  { id: "m2", type: "gap", title: "Low Patrol Coverage — Sonepur South", desc: "Coverage at 34% for last 7 days. 3 patrol routes inactive.", color: "#F59E0B", bg: "#FFFBEB", lat: 44, lng: 68, icon: "🥾" },
  { id: "m3", type: "asset", title: "Uninspected Assets — Titilagarh", desc: "14 road assets with no inspection in 60+ days.", color: "#2563EB", bg: "#EFF6FF", lat: 30, lng: 42, icon: "🏗️" },
  { id: "m4", type: "boundary", title: "Boundary Encroachment — Block 7", desc: "GIS analysis detected 3 potential encroachment sites near western boundary.", color: "#7C3AED", bg: "#FAF5FF", lat: 70, lng: 55, icon: "📍" },
  { id: "m5", type: "infra", title: "Infrastructure Gap — Salebhata Range", desc: "No road connectivity to 2 nursery sites. Seasonal access blocked.", color: "#6B7280", bg: "#F3F4F6", lat: 52, lng: 30, icon: "🛣️" },
];

const heatmapLayers = [
  { id: "patrol", label: "Patrol Coverage", active: true, color: "#1F6B3A" },
  { id: "fire", label: "Fire Risk", active: true, color: "#DC2626" },
  { id: "assets", label: "Asset Status", active: false, color: "#2563EB" },
  { id: "plantation", label: "Plantation Areas", active: false, color: "#2E8B57" },
  { id: "encroachment", label: "Encroachment Risk", active: false, color: "#7C3AED" },
];

export function AIGISIntelligence() {
  const [selected, setSelected] = useState(mapInsights[0]);
  const [layers, setLayers] = useState(heatmapLayers);
  const [activeQuery, setActiveQuery] = useState(gisQueries[0]);

  const toggleLayer = (id: string) => {
    setLayers((prev) => prev.map((l) => l.id === id ? { ...l, active: !l.active } : l));
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left: Controls */}
      <div className="border-r flex flex-col overflow-hidden" style={{ width: 260, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="px-4 py-4 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div className="flex items-center gap-2 mb-3">
            <div className="rounded-xl flex items-center justify-center" style={{ width: 32, height: 32, background: "linear-gradient(135deg,#1F6B3A,#2E8B57)" }}>
              <Map size={15} color="#fff" />
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>GIS Intelligence</div>
          </div>
          <p style={{ fontSize: 11, color: "#6B7280" }}>AI-powered spatial analysis for Bolangir Forest Division</p>
        </div>

        {/* GIS queries */}
        <div className="p-3 border-b flex flex-col gap-1.5" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", marginBottom: 4 }}>AI Spatial Queries</div>
          {gisQueries.map((q, i) => (
            <button
              key={i}
              onClick={() => setActiveQuery(q)}
              className="flex items-start gap-2 rounded-xl p-2.5 text-left border transition-all"
              style={{
                background: activeQuery === q ? "#E8F5ED" : "#FAFAFA",
                borderColor: activeQuery === q ? "rgba(31,107,58,0.3)" : "rgba(31,107,58,0.08)",
                fontSize: 11, color: activeQuery === q ? "#1F6B3A" : "#4B5563",
              }}
            >
              <Zap size={10} style={{ color: activeQuery === q ? "#1F6B3A" : "#9CA3AF", marginTop: 1.5, flexShrink: 0 }} />
              {q}
            </button>
          ))}
        </div>

        {/* Layer controls */}
        <div className="p-3 flex-1">
          <div style={{ fontSize: 10, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", marginBottom: 8 }}>Map Layers</div>
          {layers.map((l) => (
            <button
              key={l.id}
              onClick={() => toggleLayer(l.id)}
              className="w-full flex items-center gap-2.5 rounded-lg p-2 mb-1 transition-colors"
              style={{ background: l.active ? `${l.color}10` : "transparent" }}
            >
              <div className="rounded" style={{ width: 12, height: 12, background: l.active ? l.color : "#E5E7EB", flexShrink: 0 }} />
              <span style={{ fontSize: 11, color: l.active ? "#1F2937" : "#9CA3AF" }}>{l.label}</span>
              <div className="ml-auto rounded-full px-1.5 py-0.5" style={{ fontSize: 8, background: l.active ? `${l.color}20` : "#F3F4F6", color: l.active ? l.color : "#9CA3AF" }}>
                {l.active ? "ON" : "OFF"}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Center: Map */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* AI query result bar */}
        <div className="px-4 py-3 border-b flex items-center gap-3" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
          <div className="rounded-lg px-2.5 py-1 flex items-center gap-1.5" style={{ background: "#E8F5ED" }}>
            <Zap size={11} style={{ color: "#1F6B3A" }} />
            <span style={{ fontSize: 11, color: "#1F6B3A", fontWeight: 600 }}>AI Query: "{activeQuery}"</span>
          </div>
          <span style={{ fontSize: 11, color: "#9CA3AF" }}>→ Found {mapInsights.length} spatial insights · Rendered in 0.8s</span>
        </div>

        {/* Map placeholder */}
        <div className="flex-1 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #e8f5e9, #c8e6c9, #a5d6a7)" }}>
          {/* Grid */}
          <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.1 }}>
            {[...Array(10)].map((_, i) => (
              <line key={`h${i}`} x1="0" y1={`${i * 10}%`} x2="100%" y2={`${i * 10}%`} stroke="#1F6B3A" strokeWidth="1" />
            ))}
            {[...Array(10)].map((_, i) => (
              <line key={`v${i}`} x1={`${i * 10}%`} y1="0" x2={`${i * 10}%`} y2="100%" stroke="#1F6B3A" strokeWidth="1" />
            ))}
          </svg>

          {/* Forest patches */}
          {[[18, 20, 140, 90], [50, 45, 110, 75], [68, 55, 90, 60], [30, 65, 100, 55]].map(([l, t, w, h], i) => (
            <div key={i} className="absolute rounded-2xl" style={{ left: `${l}%`, top: `${t}%`, width: w, height: h, background: "rgba(31,107,58,0.15)" }} />
          ))}

          {/* Active layer overlays */}
          {layers.filter((l) => l.active).map((layer) => (
            layer.id === "patrol" ? (
              <div key={layer.id} className="absolute" style={{ left: "44%", top: "68%", width: 90, height: 90, borderRadius: "50%", background: "rgba(220,38,38,0.12)", border: "2px dashed rgba(220,38,38,0.4)" }}>
                <div className="absolute top-1 left-1/2 -translate-x-1/2" style={{ fontSize: 9, color: "#DC2626", fontWeight: 700, whiteSpace: "nowrap" }}>Low Coverage</div>
              </div>
            ) : layer.id === "fire" ? (
              <div key={layer.id} className="absolute" style={{ left: "55%", top: "18%", width: 70, height: 60, borderRadius: 8, background: "rgba(220,38,38,0.2)", border: "1px solid rgba(220,38,38,0.5)" }}>
                <div className="flex items-center justify-center h-full" style={{ fontSize: 18 }}>🔥</div>
              </div>
            ) : null
          ))}

          {/* Insight markers */}
          {mapInsights.map((ins) => {
            const isSelected = selected.id === ins.id;
            return (
              <button
                key={ins.id}
                onClick={() => setSelected(ins)}
                style={{ position: "absolute", left: `${ins.lng}%`, top: `${ins.lat}%`, transform: "translate(-50%,-100%)", zIndex: isSelected ? 20 : 10 }}
              >
                <div className="flex flex-col items-center" style={{ filter: isSelected ? "drop-shadow(0 4px 8px rgba(0,0,0,0.3))" : "drop-shadow(0 2px 4px rgba(0,0,0,0.2))" }}>
                  <div className="rounded-full flex items-center justify-center border-2 border-white" style={{ width: isSelected ? 32 : 26, height: isSelected ? 32 : 26, background: ins.color, fontSize: 13 }}>
                    {ins.icon}
                  </div>
                  <div style={{ width: 0, height: 0, borderLeft: "5px solid transparent", borderRight: "5px solid transparent", borderTop: `6px solid ${ins.color}` }} />
                </div>
              </button>
            );
          })}

          {/* Compass */}
          <div className="absolute top-3 right-3 rounded-full flex items-center justify-center" style={{ width: 32, height: 32, background: "rgba(255,255,255,0.9)" }}>
            <Navigation size={16} style={{ color: "#1F6B3A" }} />
          </div>

          {/* Scale bar */}
          <div className="absolute bottom-3 left-3 rounded-lg px-2 py-1" style={{ background: "rgba(255,255,255,0.9)", fontSize: 9, color: "#4B5563" }}>
            Bolangir Forest Division · GIS AI View
          </div>
        </div>
      </div>

      {/* Right: Insights panel */}
      <div className="border-l flex flex-col overflow-hidden" style={{ width: 280, borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
        <div className="px-4 py-3 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#1F2937" }}>AI Spatial Findings</div>
          <div style={{ fontSize: 10, color: "#9CA3AF" }}>{mapInsights.length} issues detected</div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
          {mapInsights.map((ins) => (
            <button
              key={ins.id}
              onClick={() => setSelected(ins)}
              className="text-left rounded-xl border p-3 transition-all"
              style={{
                borderColor: selected.id === ins.id ? ins.color : "rgba(31,107,58,0.1)",
                background: selected.id === ins.id ? ins.bg : "#FAFAFA",
                borderLeft: `3px solid ${ins.color}`,
              }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span style={{ fontSize: 13 }}>{ins.icon}</span>
                <span style={{ fontSize: 11, fontWeight: 600, color: "#1F2937" }}>{ins.title}</span>
              </div>
              <div style={{ fontSize: 10, color: "#6B7280", lineHeight: 1.4 }}>{ins.desc}</div>
            </button>
          ))}
        </div>

        {/* Selected detail */}
        {selected && (
          <div className="border-t p-4" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: selected.color, marginBottom: 6 }}>{selected.title}</div>
            <div style={{ fontSize: 11, color: "#4B5563", lineHeight: 1.5, marginBottom: 10 }}>{selected.desc}</div>
            <div className="flex flex-col gap-2">
              <button className="flex items-center gap-2 rounded-xl px-3 py-2 text-white text-left" style={{ background: selected.color, fontSize: 11 }}>
                <Eye size={11} /> View in Full Map
              </button>
              <button className="flex items-center gap-2 rounded-xl px-3 py-2 border text-left" style={{ fontSize: 11, borderColor: `${selected.color}30`, color: selected.color, background: selected.bg }}>
                <ChevronRight size={11} /> Create Task
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
