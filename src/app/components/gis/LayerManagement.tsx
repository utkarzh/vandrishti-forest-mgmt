import { useState, useRef, useMemo } from "react";
import {
  Search, GripVertical, Eye, EyeOff, SlidersHorizontal,
  ChevronDown, ChevronRight, Layers, Plus,
  Sparkles, Bot, X, Activity, Zap, RotateCcw,
  Map, Globe, Satellite, Flame, CloudRain,
  AlertTriangle, CheckCircle, Filter, Info
} from "lucide-react";
import { EnterpriseGISMap, LayerOverride } from "./EnterpriseGISMap";

interface Layer {
  id: string;
  label: string;
  color: string;
  active: boolean;
  opacity: number;
  group: string;
  type: string;
  source: string;
  lastUpdated: string;
  locked?: boolean;
}

const initialLayers: Layer[] = [
  { id: "reserve_boundary",   label: "Reserve Forest Boundary",   color: "#1F6B3A", active: true,  opacity: 100, group: "Administrative",      type: "Vector Line",    source: "OFD GIS Database",    lastUpdated: "Jun 10, 2026" },
  { id: "protected_boundary", label: "Protected Forest Boundary", color: "#2E8B57", active: true,  opacity: 100, group: "Administrative",      type: "Vector Line",    source: "OFD GIS Database",    lastUpdated: "Jun 10, 2026" },
  { id: "range_boundary",     label: "Range Boundary",            color: "#16A34A", active: true,  opacity: 90,  group: "Administrative",      type: "Vector Polygon", source: "OFD GIS Database",    lastUpdated: "May 28, 2026" },
  { id: "section_boundary",   label: "Section Boundary",          color: "#22C55E", active: false, opacity: 80,  group: "Administrative",      type: "Vector Polygon", source: "OFD GIS Database",    lastUpdated: "May 28, 2026" },
  { id: "beat_boundary",      label: "Beat Boundary",             color: "#4ADE80", active: false, opacity: 70,  group: "Administrative",      type: "Vector Polygon", source: "OFD GIS Database",    lastUpdated: "May 28, 2026" },
  { id: "plantation",         label: "Plantation Areas 2025-26",  color: "#4A8C4A", active: true,  opacity: 85,  group: "Forest Areas",        type: "Vector Polygon", source: "Plantation Division", lastUpdated: "Jun 01, 2026" },
  { id: "dense_forest",       label: "Dense Forest Cover",        color: "#1A3D1A", active: true,  opacity: 100, group: "Forest Areas",        type: "Raster",         source: "FSI 2025 Survey",     lastUpdated: "Dec 15, 2025" },
  { id: "ndvi_layer",         label: "NDVI Index (Jun 2026)",     color: "#86EFAC", active: false, opacity: 70,  group: "Forest Areas",        type: "Raster",         source: "Sentinel-2 Imagery",  lastUpdated: "Jun 05, 2026" },
  { id: "roads",              label: "Forest Roads",              color: "#C8B89A", active: true,  opacity: 100, group: "Infrastructure",      type: "Vector Line",    source: "PWD + OFD",           lastUpdated: "Apr 20, 2026" },
  { id: "water_bodies",       label: "Water Bodies",              color: "#3B82F6", active: true,  opacity: 90,  group: "Infrastructure",      type: "Vector Polygon", source: "CWC Survey",           lastUpdated: "Mar 15, 2026" },
  { id: "watch_towers",       label: "Watch Towers",              color: "#F59E0B", active: true,  opacity: 100, group: "Infrastructure",      type: "Vector Point",   source: "Asset Registry",      lastUpdated: "May 30, 2026" },
  { id: "check_gates",        label: "Check Gates",               color: "#EF4444", active: true,  opacity: 100, group: "Infrastructure",      type: "Vector Point",   source: "Asset Registry",      lastUpdated: "May 30, 2026" },
  { id: "nurseries",          label: "Nursery Locations",         color: "#D4A017", active: true,  opacity: 100, group: "Infrastructure",      type: "Vector Point",   source: "Nursery Division",    lastUpdated: "Jun 08, 2026" },
  { id: "patrol_routes",      label: "Patrol Routes",             color: "#3B82F6", active: true,  opacity: 85,  group: "Patrolling",          type: "Vector Line",    source: "Patrol App",          lastUpdated: "Jun 12, 2026" },
  { id: "night_patrol",       label: "Night Patrol Routes",       color: "#6366F1", active: false, opacity: 80,  group: "Patrolling",          type: "Vector Line",    source: "Patrol App",          lastUpdated: "Jun 12, 2026" },
  { id: "guard_locations",    label: "Guard Live Locations",      color: "#10B981", active: true,  opacity: 100, group: "Patrolling",          type: "Vector Point",   source: "Field GPS",           lastUpdated: "Live",         locked: true },
  { id: "fire_risk",          label: "Fire Risk Zones",           color: "#DC2626", active: false, opacity: 60,  group: "Environmental Layers",type: "Raster",         source: "FSI Fire Module",     lastUpdated: "Jun 01, 2026" },
  { id: "rainfall",           label: "Rainfall Heatmap",          color: "#60A5FA", active: false, opacity: 50,  group: "Environmental Layers",type: "Raster",         source: "IMD Data",            lastUpdated: "Jun 10, 2026" },
];

const GROUPS = ["Administrative", "Forest Areas", "Infrastructure", "Patrolling", "Environmental Layers"] as const;

const BASEMAPS = [
  { id: "satellite", label: "Satellite", icon: "🛰️" },
  { id: "terrain",   label: "Terrain",   icon: "⛰️" },
  { id: "topo",      label: "Topo",      icon: "📐" },
  { id: "street",    label: "Street",    icon: "🗺️" },
  { id: "hybrid",    label: "Hybrid",    icon: "🌍" },
];

const AI_ACTIONS = [
  {
    id: "env",
    label: "Enable Environmental Layers",
    desc: "Fire risk + Rainfall heatmap",
    color: "#16A34A",
    bg: "#F0FDF4",
    apply: (layers: Layer[]) =>
      layers.map((l) => (l.group === "Environmental Layers" ? { ...l, active: true } : l)),
  },
  {
    id: "critical",
    label: "Show Critical Assets",
    desc: "Watch towers + Check gates",
    color: "#D97706",
    bg: "#FFFBEB",
    apply: (layers: Layer[]) =>
      layers.map((l) => (["watch_towers", "check_gates"].includes(l.id) ? { ...l, active: true } : l)),
  },
  {
    id: "hideAdmin",
    label: "Hide Administrative Layers",
    desc: "All boundary layers off",
    color: "#6B7280",
    bg: "#F9FAFB",
    apply: (layers: Layer[]) =>
      layers.map((l) => (l.group === "Administrative" ? { ...l, active: false } : l)),
  },
  {
    id: "patrol",
    label: "Display Patrol Coverage",
    desc: "Routes + live guards + night",
    color: "#3B82F6",
    bg: "#EFF6FF",
    apply: (layers: Layer[]) =>
      layers.map((l) => (l.group === "Patrolling" ? { ...l, active: true } : l)),
  },
  {
    id: "reset",
    label: "Reset All Layers",
    desc: "Restore default state",
    color: "#7C3AED",
    bg: "#F5F3FF",
    apply: () => initialLayers.map((l) => ({ ...l })),
  },
];

function typeColor(type: string) {
  if (type.includes("Point"))   return "#F59E0B";
  if (type.includes("Line"))    return "#3B82F6";
  if (type.includes("Polygon")) return "#10B981";
  return "#8B5CF6";
}

export function LayerManagement() {
  const [layers, setLayers]           = useState<Layer[]>(initialLayers);
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set(GROUPS));
  const [expandedLayers, setExpandedLayers] = useState<Set<string>>(new Set());
  const [search, setSearch]           = useState("");
  const [basemap, setBasemap]         = useState("satellite");
  const [showAI, setShowAI]           = useState(false);
  const [aiLog, setAiLog]             = useState<string | null>(null);
  const [dragId, setDragId]           = useState<string | null>(null);
  const [dragOverId, setDragOverId]   = useState<string | null>(null);

  // Build layerOverrides for the map from current layer state
  const layerOverrides = useMemo<Record<string, LayerOverride>>(() =>
    Object.fromEntries(layers.map((l) => [l.id, { active: l.active, opacity: l.opacity }])),
    [layers]
  );

  const toggleLayer = (id: string) => {
    setLayers((prev) => prev.map((l) => (l.id === id ? { ...l, active: !l.active } : l)));
  };

  const toggleGroup = (group: string) => {
    const groupLayers = layers.filter((l) => l.group === group && !l.locked);
    const allActive = groupLayers.every((l) => l.active);
    setLayers((prev) =>
      prev.map((l) => (l.group === group && !l.locked ? { ...l, active: !allActive } : l))
    );
  };

  const setOpacity = (id: string, opacity: number) => {
    setLayers((prev) => prev.map((l) => (l.id === id ? { ...l, opacity } : l)));
  };

  const toggleGroupExpand = (group: string) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(group)) next.delete(group);
      else next.add(group);
      return next;
    });
  };

  const toggleLayerExpand = (id: string) => {
    setExpandedLayers((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const applyAI = (action: typeof AI_ACTIONS[0]) => {
    setLayers((prev) => action.apply(prev));
    setAiLog(action.label);
    setTimeout(() => setAiLog(null), 2500);
  };

  // Search: filter layers, auto-enable if exact match
  const handleSearchKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && search.trim()) {
      const term = search.trim().toLowerCase();
      const match = layers.find((l) => l.label.toLowerCase().includes(term) || l.id.includes(term));
      if (match && !match.active) {
        setLayers((prev) => prev.map((l) => (l.id === match.id ? { ...l, active: true } : l)));
        setAiLog(`Auto-enabled: ${match.label}`);
        setTimeout(() => setAiLog(null), 2500);
      }
    }
  };

  // Drag-to-reorder
  const handleDrop = (targetId: string) => {
    if (!dragId || dragId === targetId) return;
    setLayers((prev) => {
      const arr = [...prev];
      const fromIdx = arr.findIndex((l) => l.id === dragId);
      const toIdx   = arr.findIndex((l) => l.id === targetId);
      if (fromIdx < 0 || toIdx < 0) return prev;
      const [item] = arr.splice(fromIdx, 1);
      arr.splice(toIdx, 0, item);
      return arr;
    });
    setDragId(null);
    setDragOverId(null);
  };

  const filteredLayers = search
    ? layers.filter((l) => l.label.toLowerCase().includes(search.toLowerCase()))
    : layers;

  const activeCount = layers.filter((l) => l.active).length;
  const hiddenCount = layers.length - activeCount;

  // Dynamic legend — only active layers
  const legendLayers = layers.filter((l) => l.active);

  return (
    <div className="flex h-full overflow-hidden" style={{ background: "#F7F9F7" }}>

      {/* ─── Left Panel ─────────────────────────────────────────────── */}
      <div
        className="flex flex-col border-r overflow-hidden"
        style={{ width: 340, background: "#fff", borderColor: "rgba(31,107,58,0.1)", flexShrink: 0 }}
      >
        {/* Header */}
        <div className="px-4 py-3 border-b" style={{ borderColor: "rgba(31,107,58,0.08)", background: "linear-gradient(135deg, #F0FDF4, #F7FFF9)" }}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="rounded-lg flex items-center justify-center" style={{ width: 28, height: 28, background: "linear-gradient(135deg, #1F6B3A, #2E8B57)" }}>
                <Layers size={13} style={{ color: "#fff" }} />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>Layer Control</div>
                <div style={{ fontSize: 9, color: "#9CA3AF" }}>Redhakhol Forest Division</div>
              </div>
            </div>
            <button
              onClick={() => setShowAI(!showAI)}
              className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 border transition-all"
              style={{ background: showAI ? "linear-gradient(135deg,#1F6B3A,#2E8B57)" : "#F0F8F3", borderColor: showAI ? "#1F6B3A" : "rgba(31,107,58,0.2)", fontSize: 10, fontWeight: 600, color: showAI ? "#fff" : "#1F6B3A" }}
            >
              <Sparkles size={11} />
              AI
            </button>
          </div>

          {/* Status summary strip */}
          <div className="flex gap-2 mb-3">
            {[
              { label: "Visible",  value: activeCount, color: "#16A34A", bg: "#F0FDF4" },
              { label: "Hidden",   value: hiddenCount, color: "#9CA3AF", bg: "#F9FAFB" },
              { label: "Total",    value: layers.length, color: "#1F6B3A", bg: "#F0F8F3" },
            ].map(({ label, value, color, bg }) => (
              <div key={label} className="flex-1 rounded-lg px-2 py-1.5 text-center" style={{ background: bg, border: `1px solid ${color}20` }}>
                <div style={{ fontSize: 16, fontWeight: 800, color, lineHeight: 1 }}>{value}</div>
                <div style={{ fontSize: 9, color: "#9CA3AF", marginTop: 2 }}>{label}</div>
              </div>
            ))}
            <div className="flex-1 rounded-lg px-2 py-1.5 text-center" style={{ background: "#EFF6FF", border: "1px solid #3B82F620" }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#2563EB", lineHeight: 1 }}>3,128</div>
              <div style={{ fontSize: 9, color: "#9CA3AF", marginTop: 2 }}>Assets</div>
            </div>
          </div>

          {/* Search */}
          <div className="flex items-center gap-2 rounded-xl border px-2.5 py-1.5 mb-3" style={{ borderColor: "rgba(31,107,58,0.15)", background: "#fff" }}>
            <Search size={12} style={{ color: "#9CA3AF" }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleSearchKey}
              placeholder="Search layers… (Enter to auto-enable)"
              className="flex-1 outline-none bg-transparent"
              style={{ fontSize: 11, color: "#1F2937" }}
            />
            {search && <button onClick={() => setSearch("")}><X size={11} style={{ color: "#9CA3AF" }} /></button>}
          </div>

          {/* Basemap switcher */}
          <div>
            <div style={{ fontSize: 9, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>Basemap</div>
            <div className="flex gap-1">
              {BASEMAPS.map((bm) => (
                <button
                  key={bm.id}
                  onClick={() => setBasemap(bm.id)}
                  className="flex-1 rounded-lg py-1.5 text-center border transition-all"
                  style={{
                    background: basemap === bm.id ? "#1F6B3A" : "#F7F9F7",
                    borderColor: basemap === bm.id ? "#1F6B3A" : "rgba(31,107,58,0.1)",
                    fontSize: 9,
                    fontWeight: basemap === bm.id ? 700 : 400,
                    color: basemap === bm.id ? "#fff" : "#6B7280",
                  }}
                  title={bm.label}
                >
                  {bm.icon}
                  <div style={{ marginTop: 1 }}>{bm.label}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* AI Actions panel */}
        {showAI && (
          <div className="border-b px-3 py-3" style={{ borderColor: "rgba(31,107,58,0.08)", background: "linear-gradient(135deg,#F0FDF4,#FFF)" }}>
            <div className="flex items-center gap-1.5 mb-2">
              <Bot size={12} style={{ color: "#1F6B3A" }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: "#1F2937" }}>AI Layer Actions</span>
            </div>
            <div className="flex flex-col gap-1.5">
              {AI_ACTIONS.map((action) => (
                <button
                  key={action.id}
                  onClick={() => applyAI(action)}
                  className="flex items-center gap-2.5 rounded-xl px-3 py-2 border text-left transition-all hover:shadow-sm"
                  style={{ background: action.bg, borderColor: action.color + "30" }}
                >
                  <Zap size={11} style={{ color: action.color, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: action.color }}>{action.label}</div>
                    <div style={{ fontSize: 9, color: "#9CA3AF" }}>{action.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* AI action toast */}
        {aiLog && (
          <div className="mx-3 my-2 rounded-xl px-3 py-2 flex items-center gap-2" style={{ background: "#1F6B3A", color: "#fff", fontSize: 11, fontWeight: 600 }}>
            <CheckCircle size={12} />
            {aiLog}
          </div>
        )}

        {/* Layer type legend */}
        <div className="px-3 py-2 border-b flex items-center gap-3" style={{ borderColor: "rgba(31,107,58,0.06)", background: "#FAFAFA" }}>
          {[{ type: "Point", color: "#F59E0B" }, { type: "Line", color: "#3B82F6" }, { type: "Polygon", color: "#10B981" }, { type: "Raster", color: "#8B5CF6" }].map(({ type, color }) => (
            <div key={type} className="flex items-center gap-1">
              <div className="rounded-full" style={{ width: 7, height: 7, background: color }} />
              <span style={{ fontSize: 9, color: "#6B7280" }}>{type}</span>
            </div>
          ))}
        </div>

        {/* Layer groups (scrollable) */}
        <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(31,107,58,0.2) transparent" }}>
          {GROUPS.map((group) => {
            const groupLayers = filteredLayers.filter((l) => l.group === group);
            if (search && groupLayers.length === 0) return null;
            const isExpanded = expandedGroups.has(group);
            const activeInGroup = groupLayers.filter((l) => l.active).length;
            const allActive = groupLayers.filter((l) => !l.locked).every((l) => l.active);

            return (
              <div key={group}>
                {/* Group header */}
                <div
                  className="flex items-center gap-1.5 px-3 py-2 border-b"
                  style={{ background: "#F7F9F7", borderColor: "rgba(31,107,58,0.06)" }}
                >
                  <button onClick={() => toggleGroupExpand(group)} className="flex items-center gap-1.5 flex-1 min-w-0">
                    {isExpanded ? <ChevronDown size={11} style={{ color: "#6B7280", flexShrink: 0 }} /> : <ChevronRight size={11} style={{ color: "#6B7280", flexShrink: 0 }} />}
                    <span style={{ fontSize: 10, fontWeight: 700, color: "#374151", textTransform: "uppercase", letterSpacing: "0.06em", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{group}</span>
                  </button>
                  <span
                    className="rounded-full px-1.5 py-0.5 flex-shrink-0"
                    style={{
                      fontSize: 9,
                      background: activeInGroup > 0 ? "#E8F5ED" : "#F3F4F6",
                      color: activeInGroup > 0 ? "#1F6B3A" : "#9CA3AF",
                      fontWeight: 600,
                    }}
                  >
                    {activeInGroup}/{groupLayers.length}
                  </span>
                  {/* Group toggle */}
                  <button
                    onClick={() => toggleGroup(group)}
                    title={allActive ? "Hide all" : "Show all"}
                    className="flex items-center justify-center rounded-md transition-colors hover:bg-green-100"
                    style={{ width: 22, height: 22, flexShrink: 0 }}
                  >
                    {allActive
                      ? <Eye size={11} style={{ color: "#1F6B3A" }} />
                      : <EyeOff size={11} style={{ color: "#D1D5DB" }} />
                    }
                  </button>
                </div>

                {/* Layer rows */}
                {isExpanded && groupLayers.map((layer) => {
                  const isExpLayer = expandedLayers.has(layer.id);
                  const isDragOver = dragOverId === layer.id;
                  return (
                    <div
                      key={layer.id}
                      className="border-b"
                      draggable={!layer.locked}
                      onDragStart={() => setDragId(layer.id)}
                      onDragOver={(e) => { e.preventDefault(); setDragOverId(layer.id); }}
                      onDragLeave={() => setDragOverId(null)}
                      onDrop={() => handleDrop(layer.id)}
                      onDragEnd={() => { setDragId(null); setDragOverId(null); }}
                      style={{
                        borderColor: "rgba(31,107,58,0.05)",
                        background: isDragOver ? "#E8F5ED" : dragId === layer.id ? "#F9FFF9" : "transparent",
                        opacity: dragId === layer.id ? 0.6 : 1,
                        transition: "background 0.12s, opacity 0.12s",
                      }}
                    >
                      {/* Main row */}
                      <div
                        className="flex items-center gap-1.5 px-2 py-1.5 cursor-pointer hover:bg-green-50 transition-colors"
                        onClick={() => toggleLayerExpand(layer.id)}
                        style={{ background: isExpLayer ? "#F0F8F3" : "transparent" }}
                      >
                        <GripVertical size={11} style={{ color: "#D1D5DB", cursor: layer.locked ? "default" : "grab", flexShrink: 0 }} />

                        {/* Eye toggle */}
                        <button
                          onClick={(e) => { e.stopPropagation(); if (!layer.locked) toggleLayer(layer.id); }}
                          className="shrink-0 transition-all"
                          style={{ opacity: layer.locked ? 0.5 : 1 }}
                        >
                          {layer.active
                            ? <Eye size={13} style={{ color: "#1F6B3A" }} />
                            : <EyeOff size={13} style={{ color: "#D1D5DB" }} />
                          }
                        </button>

                        {/* Active indicator dot */}
                        <div
                          style={{
                            width: 6,
                            height: 6,
                            borderRadius: "50%",
                            background: layer.active ? layer.color : "#E5E7EB",
                            flexShrink: 0,
                            transition: "background 0.2s",
                          }}
                        />

                        {/* Layer name */}
                        <span
                          style={{
                            fontSize: 11,
                            fontWeight: 500,
                            color: layer.active ? "#1F2937" : "#9CA3AF",
                            flex: 1,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                            transition: "color 0.15s",
                          }}
                        >
                          {layer.label}
                        </span>

                        {/* Type indicator */}
                        <div className="rounded-sm shrink-0" style={{ width: 5, height: 5, background: typeColor(layer.type) }} />

                        {/* Opacity badge */}
                        <span
                          style={{
                            fontSize: 9,
                            color: "#9CA3AF",
                            fontWeight: 600,
                            minWidth: 26,
                            textAlign: "right",
                            flexShrink: 0,
                          }}
                        >
                          {layer.opacity}%
                        </span>

                        {layer.locked && (
                          <span className="rounded px-1 py-0.5" style={{ fontSize: 7, background: "#DCFCE7", color: "#16A34A", fontWeight: 700 }}>LIVE</span>
                        )}
                      </div>

                      {/* Expanded controls */}
                      {isExpLayer && (
                        <div className="px-3 pb-2.5 pt-1" style={{ background: "#F7FFF7" }}>
                          {/* Opacity */}
                          <div className="flex items-center gap-2 mb-2">
                            <SlidersHorizontal size={10} style={{ color: "#9CA3AF", flexShrink: 0 }} />
                            <span style={{ fontSize: 9, color: "#6B7280", width: 44, flexShrink: 0 }}>Opacity</span>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={layer.opacity}
                              onChange={(e) => setOpacity(layer.id, Number(e.target.value))}
                              onClick={(e) => e.stopPropagation()}
                              className="flex-1"
                              style={{ accentColor: "#1F6B3A", height: 4 }}
                            />
                            <span style={{ fontSize: 10, color: "#1F2937", fontWeight: 700, width: 26, textAlign: "right", flexShrink: 0 }}>{layer.opacity}%</span>
                          </div>
                          {/* Quick opacity presets */}
                          <div className="flex gap-1 mb-2">
                            {[25, 50, 75, 100].map((pct) => (
                              <button
                                key={pct}
                                onClick={(e) => { e.stopPropagation(); setOpacity(layer.id, pct); }}
                                className="flex-1 rounded py-0.5 border text-center transition-all"
                                style={{
                                  fontSize: 9,
                                  background: layer.opacity === pct ? "#1F6B3A" : "#F7F9F7",
                                  borderColor: layer.opacity === pct ? "#1F6B3A" : "rgba(31,107,58,0.15)",
                                  color: layer.opacity === pct ? "#fff" : "#6B7280",
                                  fontWeight: layer.opacity === pct ? 700 : 400,
                                }}
                              >
                                {pct}%
                              </button>
                            ))}
                          </div>
                          {/* Layer meta */}
                          <div className="rounded-lg overflow-hidden" style={{ border: "1px solid rgba(31,107,58,0.08)" }}>
                            {[
                              { k: "Type", v: layer.type },
                              { k: "Source", v: layer.source },
                              { k: "Updated", v: layer.lastUpdated },
                            ].map(({ k, v }) => (
                              <div key={k} className="flex justify-between px-2.5 py-1.5 border-b last:border-b-0" style={{ borderColor: "rgba(31,107,58,0.06)", fontSize: 10 }}>
                                <span style={{ color: "#9CA3AF" }}>{k}</span>
                                <span style={{ color: "#374151", fontWeight: 500 }}>{v}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Dynamic legend */}
        <div className="border-t" style={{ borderColor: "rgba(31,107,58,0.1)", flexShrink: 0 }}>
          <div
            className="px-3 py-2 flex items-center gap-1.5"
            style={{ background: "#F7F9F7", borderBottom: "1px solid rgba(31,107,58,0.06)" }}
          >
            <Map size={10} style={{ color: "#1F6B3A" }} />
            <span style={{ fontSize: 10, fontWeight: 700, color: "#374151" }}>Active Legend</span>
            <span style={{ fontSize: 9, color: "#9CA3AF", marginLeft: "auto" }}>{legendLayers.length} layers</span>
          </div>
          <div
            className="overflow-y-auto"
            style={{ maxHeight: 100, scrollbarWidth: "thin", scrollbarColor: "rgba(31,107,58,0.2) transparent" }}
          >
            {legendLayers.length === 0 ? (
              <div className="px-3 py-3 text-center" style={{ fontSize: 10, color: "#9CA3AF" }}>No active layers</div>
            ) : (
              <div className="px-3 py-1.5 flex flex-wrap gap-x-3 gap-y-1">
                {legendLayers.map((l) => (
                  <div key={l.id} className="flex items-center gap-1.5" style={{ opacity: l.opacity / 100 + 0.2 }}>
                    <div className="rounded-full shrink-0" style={{ width: 8, height: 8, background: l.color }} />
                    <span style={{ fontSize: 9, color: "#4B5563", whiteSpace: "nowrap" }}>{l.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ─── Map ─────────────────────────────────────────────────────── */}
      <div className="flex-1 relative overflow-hidden">
        <EnterpriseGISMap
          layerOverrides={layerOverrides}
          basemap={basemap}
          showSidePanel={false}
        />
      </div>

      {/* CSS transitions for layer fade */}
      <style>{`
        @keyframes layerFadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
