import { useState, useRef, useCallback, useEffect } from "react";
import {
  ZoomIn, ZoomOut, Layers, Ruler, Locate, Search, Pencil,
  Crosshair, Maximize2, RotateCcw, Navigation, Map, X, ChevronRight,
} from "lucide-react";
import { AssetDetailsWorkspace } from "./AssetDetailsWorkspace";

/* ─── Types ──────────────────────────────────────────────────────────────── */
export interface LayerOverride {
  active: boolean;
  opacity: number; // 0–100
}

interface LayerConfig {
  id: string;
  label: string;
  color: string;
  active: boolean;
  group: string;
}

export interface AssetActivity {
  date: string;
  action: string;
  officer: string;
  note: string;
  type: "inspection" | "maintenance" | "verified" | "alert" | "built";
}

export interface MapFeature {
  id: string;
  type: "watch_tower" | "check_gate" | "nursery" | "building" | "road";
  label: string;
  assetId: string;
  range: string;
  beat: string;
  coords: string;
  status: "Operational" | "Under Maintenance" | "Critical" | "Inactive";
  condition: number;
  lastInspection: string;
  officer: string;
  details: Record<string, string>;
  photos: string[];
  activities: AssetActivity[];
}

/* ─── Data ───────────────────────────────────────────────────────────────── */
const defaultLayers: LayerConfig[] = [
  { id: "reserve_boundary",   label: "Reserve Forest Boundary",   color: "#1F6B3A", active: true,  group: "Administrative" },
  { id: "protected_boundary", label: "Protected Forest Boundary", color: "#2E8B57", active: true,  group: "Administrative" },
  { id: "range_boundary",     label: "Range Boundary",            color: "#16A34A", active: true,  group: "Administrative" },
  { id: "section_boundary",   label: "Section Boundary",          color: "#22C55E", active: false, group: "Administrative" },
  { id: "beat_boundary",      label: "Beat Boundary",             color: "#4ADE80", active: false, group: "Administrative" },
  { id: "plantation",         label: "Plantation Areas",          color: "#4A8C4A", active: true,  group: "Forest Areas" },
  { id: "dense_forest",       label: "Dense Forest",              color: "#1A4D1A", active: true,  group: "Forest Areas" },
  { id: "ndvi_layer",         label: "NDVI Index",                color: "#86EFAC", active: false, group: "Forest Areas" },
  { id: "roads",              label: "Roads",                     color: "#C8B89A", active: true,  group: "Infrastructure" },
  { id: "water_bodies",       label: "Water Bodies",              color: "#3B82F6", active: true,  group: "Infrastructure" },
  { id: "watch_towers",       label: "Watch Towers",              color: "#F59E0B", active: true,  group: "Infrastructure" },
  { id: "check_gates",        label: "Check Gates",               color: "#EF4444", active: true,  group: "Infrastructure" },
  { id: "nurseries",          label: "Nurseries",                 color: "#D4A017", active: true,  group: "Infrastructure" },
  { id: "buildings",          label: "Forest Buildings",          color: "#8B5CF6", active: false, group: "Infrastructure" },
  { id: "smc_structures",     label: "SMC Structures",            color: "#06B6D4", active: false, group: "Infrastructure" },
  { id: "patrol_routes",      label: "Patrol Routes",             color: "#3B82F6", active: true,  group: "Patrolling" },
  { id: "night_patrol",       label: "Night Patrol Routes",       color: "#6366F1", active: false, group: "Patrolling" },
  { id: "guard_locations",    label: "Guard Live Locations",      color: "#10B981", active: true,  group: "Patrolling" },
  { id: "fire_risk",          label: "Fire Risk Zones",           color: "#DC2626", active: false, group: "Environmental Layers" },
  { id: "rainfall",           label: "Rainfall Heatmap",          color: "#60A5FA", active: false, group: "Environmental Layers" },
];

const sharedActivities: AssetActivity[] = [
  { date: "12 Jun 2026", action: "Annual Inspection",     officer: "Suresh Kumar",   note: "All systems operational. Minor rust on ladder step 4.", type: "inspection" },
  { date: "28 Apr 2026", action: "Radio Maintenance",     officer: "Dinesh Nayak",   note: "VHF radio replaced. Signal strength: excellent.",       type: "maintenance" },
  { date: "15 Mar 2026", action: "Structural Verify",     officer: "Bijay Sahu",     note: "No structural damage found post winter.",                type: "verified" },
  { date: "08 Jan 2026", action: "Solar Panel Repair",    officer: "Ramesh Das",     note: "2 of 4 solar cells replaced. Battery backup OK.",       type: "maintenance" },
  { date: "20 Sep 2025", action: "Initial Commission",    officer: "Range Officer",  note: "Watch tower commissioned. All equipment installed.",     type: "built" },
];

const mapFeatures: MapFeature[] = [
  {
    id: "wt1", type: "watch_tower", label: "Watch Tower WT-204",
    assetId: "RKH-WT-204", range: "Padampur", beat: "Padampur North",
    coords: "20.892°N, 83.948°E", status: "Operational", condition: 82,
    lastInspection: "12 Jun 2026", officer: "Suresh Kumar",
    details: { Height: "15 m", "Built Year": "2019", "Solar Power": "Yes", "Radio": "VHF Active", "Visibility": "8 km radius" },
    photos: ["Exterior Front", "Radio Equipment", "Staircase", "Solar Panel"],
    activities: sharedActivities,
  },
  {
    id: "wt2", type: "watch_tower", label: "Watch Tower WT-107",
    assetId: "RKH-WT-107", range: "Barpali", beat: "Barpali East",
    coords: "21.194°N, 83.579°E", status: "Under Maintenance", condition: 54,
    lastInspection: "18 Mar 2026", officer: "Anita Panda",
    details: { Height: "12 m", "Built Year": "2017", "Solar Power": "No", "Radio": "Needs Repair", "Visibility": "5 km radius" },
    photos: ["Exterior", "Damaged Handrail", "Radio Unit"],
    activities: [
      { date: "18 Mar 2026", action: "Maintenance Request",  officer: "Anita Panda",  note: "Handrail damaged, radio non-functional. Work order raised.", type: "alert" },
      { date: "10 Feb 2026", action: "Routine Inspection",   officer: "Kiran Rath",   note: "Fair condition. Radio signal degraded.",                     type: "inspection" },
      { date: "22 Nov 2025", action: "Minor Repair",         officer: "Suresh Kumar", note: "Door lock replaced.",                                         type: "maintenance" },
    ],
  },
  {
    id: "cg1", type: "check_gate", label: "Check Gate NH-353",
    assetId: "RKH-CG-353", range: "Sonepur", beat: "Sonepur South",
    coords: "20.862°N, 83.901°E", status: "Operational", condition: 91,
    lastInspection: "05 Jun 2026", officer: "Raju Pradhan",
    details: { "Gate Type": "Manual Barrier", "Daily Traffic": "142 vehicles", "Shift": "24-hour duty", "Camera": "2 CCTV installed", "Register": "Digital" },
    photos: ["Gate Front", "CCTV Feed", "Entry Log"],
    activities: [
      { date: "05 Jun 2026", action: "Monthly Inspection",  officer: "Raju Pradhan",  note: "All equipment functional. Log updated.",       type: "inspection" },
      { date: "14 May 2026", action: "CCTV Servicing",      officer: "Tech Team",     note: "Camera 1 cleaned and repositioned.",           type: "maintenance" },
      { date: "01 Apr 2026", action: "Annual Verification", officer: "Range Officer", note: "Gate structure sound. Repainted.",             type: "verified" },
    ],
  },
  {
    id: "n1", type: "nursery", label: "Barpali Main Nursery",
    assetId: "RKH-NUR-01", range: "Barpali", beat: "Barpali Central",
    coords: "21.194°N, 83.579°E", status: "Operational", condition: 88,
    lastInspection: "10 Jun 2026", officer: "S. Mahapatra",
    details: { "Seedlings": "1,24,000", "Area": "4.2 Ha", "Species": "12 types", "Beds": "24 active", "Survival Rate": "82%" },
    photos: ["Nursery Overview", "Teak Seedlings", "Watering System", "Dispatch Area"],
    activities: [
      { date: "10 Jun 2026", action: "Monthly Inspection",  officer: "S. Mahapatra", note: "All beds healthy. Teak survival 84%.",        type: "inspection" },
      { date: "28 May 2026", action: "Seedling Dispatch",   officer: "S. Mahapatra", note: "8,200 teak seedlings dispatched to Range 2.", type: "verified" },
      { date: "12 Apr 2026", action: "Pest Treatment",      officer: "Forester",     note: "Fungicide applied to Sal beds 3 and 7.",     type: "maintenance" },
    ],
  },
  {
    id: "n2", type: "nursery", label: "Sonepur Nursery",
    assetId: "RKH-NUR-04", range: "Sonepur", beat: "Sonepur West",
    coords: "20.842°N, 83.912°E", status: "Critical", condition: 41,
    lastInspection: "22 Apr 2026", officer: "B. Behera",
    details: { "Seedlings": "48,000", "Area": "2.1 Ha", "Species": "6 types", "Beds": "9 active", "Survival Rate": "54%" },
    photos: ["Nursery State", "Affected Beds"],
    activities: [
      { date: "22 Apr 2026", action: "Critical Alert",     officer: "B. Behera",     note: "Survival rate dropped to 54%. Water stress detected.",    type: "alert" },
      { date: "10 Mar 2026", action: "Routine Inspection", officer: "B. Behera",     note: "Below-average performance. Flagged for review.",          type: "inspection" },
    ],
  },
];

/* ─── Asset type config ──────────────────────────────────────────────────── */
export const assetTypeMeta: Record<string, { label: string; icon: string; color: string }> = {
  watch_tower: { label: "Watch Tower",  icon: "🗼", color: "#F59E0B" },
  check_gate:  { label: "Check Gate",  icon: "🚧", color: "#EF4444" },
  nursery:     { label: "Nursery",     icon: "🌱", color: "#D4A017" },
  building:    { label: "Building",    icon: "🏛️", color: "#8B5CF6" },
  road:        { label: "Road",        icon: "🛣️", color: "#6B7280" },
};

export const conditionLabel = (c: number) =>
  c >= 80 ? { label: "Good",     color: "#16A34A", bg: "#F0FDF4" } :
  c >= 60 ? { label: "Fair",     color: "#D97706", bg: "#FFFBEB" } :
  c >= 40 ? { label: "Poor",     color: "#DC2626", bg: "#FEF2F2" } :
            { label: "Critical", color: "#991B1B", bg: "#FFF0F0" };

export const statusMeta: Record<string, { color: string; bg: string }> = {
  "Operational":       { color: "#16A34A", bg: "#F0FDF4" },
  "Under Maintenance": { color: "#D97706", bg: "#FFFBEB" },
  "Critical":          { color: "#DC2626", bg: "#FEF2F2" },
  "Inactive":          { color: "#6B7280", bg: "#F9FAFB" },
};

/* ─── Basemap colors ─────────────────────────────────────────────────────── */
const basemapStyles: Record<string, { bg: string; treeFill: string; label: string }> = {
  satellite: { bg: "#3D6B38", treeFill: "#2D6030", label: "Satellite" },
  terrain:   { bg: "#5E7A48", treeFill: "#3E5A30", label: "Terrain" },
  topo:      { bg: "#7A9A62", treeFill: "#5A7A44", label: "Topographic" },
  street:    { bg: "#A8C890", treeFill: "#7A9A6A", label: "Street Map" },
  hybrid:    { bg: "#283A28", treeFill: "#1A2A1A", label: "Hybrid" },
};

/* ─── Hover Tooltip ──────────────────────────────────────────────────────── */
function HoverTooltip({ feature, x, y, containerWidth, containerHeight }: {
  feature: MapFeature; x: number; y: number; containerWidth: number; containerHeight: number;
}) {
  const TIP_W = 188;
  const TIP_H = 76;
  const OFFSET = 14;
  const showRight = x + OFFSET + TIP_W > containerWidth;
  const showAbove = y + OFFSET + TIP_H > containerHeight;
  const left = showRight ? x - TIP_W - OFFSET : x + OFFSET;
  const top  = showAbove ? y - TIP_H - OFFSET  : y + OFFSET;
  const typeMeta = assetTypeMeta[feature.type] ?? assetTypeMeta.building;
  const cond = conditionLabel(feature.condition);
  const sm = statusMeta[feature.status] ?? statusMeta["Operational"];

  return (
    <div style={{ position: "absolute", left, top, width: TIP_W, background: "rgba(17,24,39,0.96)", backdropFilter: "blur(8px)", borderRadius: 10, padding: "10px 12px", pointerEvents: "none", zIndex: 50, boxShadow: "0 8px 24px rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.08)", animation: "fadeInTooltip 0.12s ease" }}>
      <div className="flex items-center gap-1.5 mb-1.5">
        <span style={{ fontSize: 14 }}>{typeMeta.icon}</span>
        <span style={{ fontSize: 12, fontWeight: 700, color: "#fff", lineHeight: 1.2 }}>{feature.label}</span>
      </div>
      <div style={{ fontSize: 10, color: "rgba(255,255,255,0.45)", marginBottom: 7, fontFamily: "monospace" }}>{feature.coords}</div>
      <div className="flex items-center gap-1.5">
        <span style={{ fontSize: 9, fontWeight: 700, background: sm.color + "30", color: sm.color === "#16A34A" ? "#4ADE80" : sm.color === "#D97706" ? "#FCD34D" : "#F87171", padding: "2px 7px", borderRadius: 999 }}>{feature.status}</span>
        <span style={{ fontSize: 9, fontWeight: 700, background: cond.color + "30", color: cond.color === "#16A34A" ? "#4ADE80" : cond.color === "#D97706" ? "#FCD34D" : "#F87171", padding: "2px 7px", borderRadius: 999 }}>{cond.label} {feature.condition}%</span>
      </div>
      <div style={{ marginTop: 7, fontSize: 9, color: "rgba(255,255,255,0.3)", display: "flex", alignItems: "center", gap: 4 }}>
        <ChevronRight size={9} style={{ color: "rgba(255,255,255,0.3)" }} />
        Click for full details
      </div>
    </div>
  );
}

/* ─── Main Map Component ─────────────────────────────────────────────────── */
interface EnterpriseGISMapProps {
  height?: string | number;
  showSidePanel?: boolean;
  onFeatureClick?: (feature: MapFeature) => void;
  selectedTaskLayer?: boolean;
  compactControls?: boolean;
  layerOverrides?: Record<string, LayerOverride>;
  basemap?: string;
}

export function EnterpriseGISMap({
  height = "100%",
  onFeatureClick,
  compactControls = false,
  layerOverrides,
  basemap = "satellite",
}: EnterpriseGISMapProps) {
  const [layers, setLayers]               = useState(defaultLayers);
  const [showLayerPanel, setShowLayerPanel] = useState(false);
  const [showSearch, setShowSearch]         = useState(false);
  const [activeTool, setActiveTool]         = useState<string | null>(null);
  const [hoveredFeature, setHoveredFeature] = useState<MapFeature | null>(null);
  const [selectedFeature, setSelectedFeature] = useState<MapFeature | null>(null);
  const [mouseCoords, setMouseCoords]       = useState({ lat: "20.8642", lng: "84.1042" });
  const [searchValue, setSearchValue]       = useState("");
  const [pointerPos, setPointerPos]         = useState({ x: 0, y: 0 });
  const [containerSize, setContainerSize]   = useState({ w: 800, h: 500 });

  const svgRef       = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) setContainerSize({ w: e.contentRect.width, h: e.contentRect.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const toggleLayer = (id: string) =>
    setLayers((prev) => prev.map((l) => (l.id === id ? { ...l, active: !l.active } : l)));

  const isLayerActive = (id: string): boolean => {
    if (layerOverrides) return layerOverrides[id]?.active ?? false;
    return layers.find((l) => l.id === id)?.active ?? false;
  };

  const getLayerOpacity = (id: string): number => {
    if (layerOverrides) return (layerOverrides[id]?.opacity ?? 100) / 100;
    return 1;
  };

  const handleMouseMove = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width;
    const yPct = (e.clientY - rect.top) / rect.height;
    setMouseCoords({ lat: (20.5 + (1 - yPct) * 0.96).toFixed(4), lng: (83.4 + xPct * 0.96).toFixed(4) });
    const cRect = containerRef.current?.getBoundingClientRect();
    if (cRect) setPointerPos({ x: e.clientX - cRect.left, y: e.clientY - cRect.top });
  }, []);

  const handleFeatureEnter = (feature: MapFeature, e: React.MouseEvent) => {
    setHoveredFeature(feature);
    const cRect = containerRef.current?.getBoundingClientRect();
    if (cRect) setPointerPos({ x: e.clientX - cRect.left, y: e.clientY - cRect.top });
  };

  const handleFeatureClick = (feature: MapFeature) => {
    setSelectedFeature(feature);
    setHoveredFeature(null);
    onFeatureClick?.(feature);
  };

  const watchTowerPositions: [number, number, string][] = [[32, 18, "wt1"], [72, 22, "wt2"], [88, 45, "wt3"], [18, 58, "wt4"]];
  const checkGatePositions:  [number, number, string][] = [[52, 44, "cg1"], [14, 20, "cg2"]];
  const nurseryPositions: [number, number, string, string][] = [
    [32, 28, "n1", "good"], [58, 42, "n2", "critical"], [72, 18, "n3", "good"],
    [44, 62, "n4", "good"], [22, 54, "n5", "warning"],
  ];

  const bm = basemapStyles[basemap] ?? basemapStyles.satellite;

  return (
    <div className="relative flex h-full w-full overflow-hidden" style={{ height }}>
      <div className="relative flex-1 overflow-hidden" ref={containerRef}>
        <svg
          ref={svgRef}
          width="100%"
          height="100%"
          viewBox="0 0 100 80"
          preserveAspectRatio="xMidYMid slice"
          style={{ display: "block", cursor: activeTool === "measure" || activeTool === "draw" ? "crosshair" : "default" }}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoveredFeature(null)}
        >
          <defs>
            <pattern id="gisTrees" patternUnits="userSpaceOnUse" width="2.5" height="2.5">
              <circle cx="1.25" cy="1.25" r="0.9" fill={bm.treeFill} opacity="0.45" />
            </pattern>
            <pattern id="gisTreesDense" patternUnits="userSpaceOnUse" width="1.8" height="1.8">
              <circle cx="0.9" cy="0.9" r="0.75" fill="#1A3D1A" opacity="0.6" />
            </pattern>
            <filter id="mapShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0.5" stdDeviation="0.8" floodOpacity="0.4" />
            </filter>
            <filter id="glowFilter" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
              <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <marker id="arrowHead" markerWidth="3" markerHeight="3" refX="2" refY="1.5" orient="auto">
              <polygon points="0 0, 3 1.5, 0 3" fill="#3B82F6" opacity="0.8" />
            </marker>
            <radialGradient id="ndviGrad" cx="45%" cy="40%">
              <stop offset="0%"   stopColor="#22C55E" />
              <stop offset="35%"  stopColor="#86EFAC" />
              <stop offset="70%"  stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#EF4444" stopOpacity="0.7" />
            </radialGradient>
            <radialGradient id="rainfallGrad" cx="35%" cy="62%">
              <stop offset="0%"   stopColor="#60A5FA" stopOpacity="0.9" />
              <stop offset="55%"  stopColor="#3B82F6" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Base terrain */}
          <rect width="100" height="80" fill={bm.bg} />
          <rect width="100" height="80" fill="url(#gisTrees)" />

          {isLayerActive("rainfall") && (
            <g opacity={getLayerOpacity("rainfall")}>
              <rect x="0" y="0" width="100" height="80" fill="url(#rainfallGrad)" opacity="0.5" />
            </g>
          )}
          {isLayerActive("ndvi_layer") && (
            <g opacity={getLayerOpacity("ndvi_layer")}>
              <rect x="4" y="4" width="92" height="72" fill="url(#ndviGrad)" opacity="0.55" rx="2" />
            </g>
          )}
          {isLayerActive("fire_risk") && (
            <g opacity={getLayerOpacity("fire_risk")}>
              <ellipse cx="64" cy="28" rx="24" ry="16" fill="#DC2626" opacity="0.22" />
              <ellipse cx="80" cy="52" rx="16" ry="10" fill="#EF4444" opacity="0.18" />
              <ellipse cx="36" cy="14" rx="14" ry="9"  fill="#F97316" opacity="0.20" />
              <ellipse cx="64" cy="28" rx="14" ry="9"  fill="#EF4444" opacity="0.15" />
            </g>
          )}
          {isLayerActive("dense_forest") && (
            <g opacity={getLayerOpacity("dense_forest")}>
              <ellipse cx="30" cy="22" rx="22" ry="16" fill="#1A3D1A" opacity="0.85" />
              <rect x="10" y="12" width="38" height="22" rx="3" fill="url(#gisTreesDense)" opacity="0.6" />
              <ellipse cx="72" cy="18" rx="20" ry="13" fill="#1E4D1E" opacity="0.8" />
              <ellipse cx="55" cy="55" rx="24" ry="16" fill="#1A3D1A" opacity="0.75" />
              <ellipse cx="14" cy="52" rx="12" ry="10" fill="#1E4D1E" opacity="0.7" />
              <ellipse cx="85" cy="60" rx="14" ry="10" fill="#1A3D1A" opacity="0.65" />
            </g>
          )}
          {isLayerActive("plantation") && (
            <g opacity={getLayerOpacity("plantation")}>
              <rect x="22" y="14" width="16" height="11" rx="1.5" fill="#4A8C4A" opacity="0.7" />
              <rect x="62" y="28" width="14" height="9"  rx="1"   fill="#4A8C4A" opacity="0.65" />
              <rect x="38" y="50" width="18" height="10" rx="1.5" fill="#4A8C4A" opacity="0.7" />
              <rect x="78" y="42" width="12" height="8"  rx="1"   fill="#4A8C4A" opacity="0.6" />
            </g>
          )}
          {isLayerActive("water_bodies") && (
            <g opacity={getLayerOpacity("water_bodies")}>
              <path d="M42,34 Q48,28 58,33 Q56,41 48,43 Z" fill="#2563EB" opacity="0.65" />
              <ellipse cx="13" cy="36" rx="5" ry="3.5" fill="#3B82F6" opacity="0.6" />
              <path d="M68,65 Q75,60 82,63 Q80,70 72,71 Z" fill="#2563EB" opacity="0.55" />
              <ellipse cx="25" cy="70" rx="6" ry="3" fill="#3B82F6" opacity="0.5" />
            </g>
          )}
          {isLayerActive("roads") && (
            <g opacity={getLayerOpacity("roads")}>
              <path d="M0,42 Q28,40 52,44 Q76,48 100,46" stroke="#C8B89A" strokeWidth="1.0" fill="none" opacity="0.9" />
              <path d="M52,0 Q50,22 52,44 Q54,62 52,80" stroke="#C8B89A" strokeWidth="0.8" fill="none" opacity="0.85" />
              <path d="M0,67 Q32,64 60,66 Q80,68 100,65" stroke="#BDB09A" strokeWidth="0.6" fill="none" opacity="0.7" />
              <path d="M0,18 Q22,16 38,20 Q44,22 52,22" stroke="#A8A090" strokeWidth="0.5" fill="none" opacity="0.65" />
              <path d="M52,44 Q62,38 76,36 Q86,34 100,36" stroke="#C8B89A" strokeWidth="0.6" fill="none" opacity="0.75" />
            </g>
          )}
          {isLayerActive("smc_structures") && (
            <g opacity={getLayerOpacity("smc_structures")}>
              {[[18, 45], [42, 30], [65, 52], [80, 28]].map(([x, y], i) => (
                <rect key={i} x={x - 1} y={y - 1} width="2" height="2" fill="#06B6D4" opacity="0.9" rx="0.3" />
              ))}
            </g>
          )}
          {isLayerActive("beat_boundary") && (
            <g opacity={getLayerOpacity("beat_boundary")}>
              <rect x="10" y="8"  width="38" height="28" fill="none" stroke="#4ADE80" strokeWidth="0.3" strokeDasharray="0.8,0.5" opacity="0.6" />
              <rect x="52" y="8"  width="38" height="28" fill="none" stroke="#4ADE80" strokeWidth="0.3" strokeDasharray="0.8,0.5" opacity="0.6" />
              <rect x="10" y="40" width="38" height="30" fill="none" stroke="#4ADE80" strokeWidth="0.3" strokeDasharray="0.8,0.5" opacity="0.6" />
              <rect x="52" y="40" width="38" height="30" fill="none" stroke="#4ADE80" strokeWidth="0.3" strokeDasharray="0.8,0.5" opacity="0.6" />
            </g>
          )}
          {isLayerActive("section_boundary") && (
            <g opacity={getLayerOpacity("section_boundary")}>
              <line x1="10" y1="24" x2="48" y2="24" stroke="#22C55E" strokeWidth="0.4" strokeDasharray="1,0.5" opacity="0.7" />
              <line x1="52" y1="24" x2="90" y2="24" stroke="#22C55E" strokeWidth="0.4" strokeDasharray="1,0.5" opacity="0.7" />
              <line x1="10" y1="55" x2="48" y2="55" stroke="#22C55E" strokeWidth="0.4" strokeDasharray="1,0.5" opacity="0.7" />
              <line x1="52" y1="55" x2="90" y2="55" stroke="#22C55E" strokeWidth="0.4" strokeDasharray="1,0.5" opacity="0.7" />
            </g>
          )}
          {isLayerActive("range_boundary") && (
            <g opacity={getLayerOpacity("range_boundary")}>
              <rect x="8" y="6" width="84" height="68" rx="2" fill="none" stroke="#16A34A" strokeWidth="0.6" strokeDasharray="2,0.8" opacity="0.9" />
            </g>
          )}
          {isLayerActive("protected_boundary") && (
            <g opacity={getLayerOpacity("protected_boundary")}>
              <rect x="4" y="3" width="92" height="74" rx="3" fill="none" stroke="#2E8B57" strokeWidth="0.7" strokeDasharray="1.5,0.5" opacity="0.8" />
            </g>
          )}
          {isLayerActive("reserve_boundary") && (
            <g opacity={getLayerOpacity("reserve_boundary")}>
              <rect x="1" y="1" width="98" height="78" rx="4" fill="none" stroke="#1F6B3A" strokeWidth="0.9" opacity="0.95" />
            </g>
          )}
          {isLayerActive("patrol_routes") && (
            <g opacity={getLayerOpacity("patrol_routes")}>
              <polyline points="8,20 20,30 32,24 44,36 52,32" fill="none" stroke="#3B82F6" strokeWidth="0.6" strokeDasharray="1.2,0.6" opacity="0.85" markerEnd="url(#arrowHead)" />
              <polyline points="60,12 70,24 78,36 82,50 76,62" fill="none" stroke="#3B82F6" strokeWidth="0.6" strokeDasharray="1.2,0.6" opacity="0.85" />
              <polyline points="14,58 26,66 40,62 52,70 66,68 78,72" fill="none" stroke="#3B82F6" strokeWidth="0.6" strokeDasharray="1.2,0.6" opacity="0.85" />
            </g>
          )}
          {isLayerActive("night_patrol") && (
            <g opacity={getLayerOpacity("night_patrol")}>
              <polyline points="10,40 22,50 36,44 48,56 58,48" fill="none" stroke="#6366F1" strokeWidth="0.5" strokeDasharray="0.8,0.8" opacity="0.8" />
            </g>
          )}
          {isLayerActive("guard_locations") && (
            <g opacity={getLayerOpacity("guard_locations")}>
              {[[20, 30], [44, 36], [70, 24], [52, 70], [26, 66]].map(([x, y], i) => (
                <g key={i}>
                  <circle cx={x} cy={y} r="2.2" fill="#10B981" opacity="0.9" stroke="#fff" strokeWidth="0.5" />
                  <circle cx={x} cy={y} r="4"   fill="none" stroke="#10B981" strokeWidth="0.4" opacity="0.5" />
                  <circle cx={x} cy={y} r="6"   fill="none" stroke="#10B981" strokeWidth="0.2" opacity="0.25" />
                </g>
              ))}
            </g>
          )}
          {isLayerActive("watch_towers") && (
            <g opacity={getLayerOpacity("watch_towers")}>
              {watchTowerPositions.map(([x, y, id]) => {
                const feature = mapFeatures.find((f) => f.id === id);
                const isSelected = selectedFeature?.id === id;
                const isHovered  = hoveredFeature?.id === id;
                return (
                  <g key={id} style={{ cursor: "pointer" }} onMouseEnter={(e) => feature && handleFeatureEnter(feature, e)} onMouseLeave={() => setHoveredFeature(null)} onClick={() => feature && handleFeatureClick(feature)} filter={isSelected ? "url(#glowFilter)" : "url(#mapShadow)"}>
                    {isSelected && (
                      <>
                        <circle cx={x} cy={y} r="7"  fill="none" stroke="#F59E0B" strokeWidth="0.5" opacity="0.6" style={{ animation: "svgPulse 1.4s ease-out infinite" }} />
                        <circle cx={x} cy={y} r="10" fill="none" stroke="#F59E0B" strokeWidth="0.3" opacity="0.3" style={{ animation: "svgPulse 1.4s ease-out infinite 0.3s" }} />
                        <circle cx={x} cy={y} r="5"  fill="rgba(245,158,11,0.15)" />
                      </>
                    )}
                    {isHovered && !isSelected && (
                      <circle cx={x} cy={y} r="5.5" fill="rgba(245,158,11,0.2)" stroke="#F59E0B" strokeWidth="0.4" opacity="0.7" />
                    )}
                    <polygon points={`${x},${y - 3.5} ${x - 2.2},${y + 2.5} ${x + 2.2},${y + 2.5}`} fill={isSelected ? "#FBBF24" : "#F59E0B"} stroke="#fff" strokeWidth={isSelected ? 0.6 : 0.4} opacity={isSelected ? 1 : isHovered ? 0.95 : 0.85} />
                    <rect x={x - 0.8} y={y + 2.5} width="1.6" height="2" fill="#9CA3AF" />
                  </g>
                );
              })}
            </g>
          )}
          {isLayerActive("check_gates") && (
            <g opacity={getLayerOpacity("check_gates")}>
              {checkGatePositions.map(([x, y, id]) => {
                const feature = mapFeatures.find((f) => f.id === id);
                const isSelected = selectedFeature?.id === id;
                const isHovered  = hoveredFeature?.id === id;
                return (
                  <g key={id} style={{ cursor: "pointer" }} onMouseEnter={(e) => feature && handleFeatureEnter(feature, e)} onMouseLeave={() => setHoveredFeature(null)} onClick={() => feature && handleFeatureClick(feature)}>
                    {isSelected && (
                      <>
                        <circle cx={x} cy={y} r="7"   fill="none" stroke="#EF4444" strokeWidth="0.5" opacity="0.6" style={{ animation: "svgPulse 1.4s ease-out infinite" }} />
                        <circle cx={x} cy={y} r="4.5" fill="rgba(239,68,68,0.15)" />
                      </>
                    )}
                    {isHovered && !isSelected && <circle cx={x} cy={y} r="5" fill="rgba(239,68,68,0.2)" />}
                    <rect x={x - 2.8} y={y - 2.8} width="5.6" height="5.6" rx="1.2" fill={isSelected ? "#F87171" : "#EF4444"} stroke="#fff" strokeWidth={isSelected ? 0.6 : 0.5} opacity={isSelected ? 1 : isHovered ? 0.95 : 0.85} />
                    <line x1={x - 2} y1={y} x2={x + 2} y2={y} stroke="#fff" strokeWidth="0.5" />
                  </g>
                );
              })}
            </g>
          )}
          {isLayerActive("nurseries") && (
            <g opacity={getLayerOpacity("nurseries")}>
              {nurseryPositions.map(([x, y, id, healthStatus]) => {
                const feature = mapFeatures.find((f) => f.id === id);
                const isSelected = selectedFeature?.id === id;
                const isHovered  = hoveredFeature?.id === id;
                const color = (healthStatus as string) === "good" ? "#D4A017" : (healthStatus as string) === "warning" ? "#F59E0B" : "#EF4444";
                return (
                  <g key={id} style={{ cursor: feature ? "pointer" : "default" }} onMouseEnter={(e) => feature && handleFeatureEnter(feature, e)} onMouseLeave={() => setHoveredFeature(null)} onClick={() => feature && handleFeatureClick(feature)}>
                    {isSelected && (
                      <>
                        <circle cx={x} cy={y} r="8"   fill="none" stroke={color} strokeWidth="0.5" opacity="0.6" style={{ animation: "svgPulse 1.4s ease-out infinite" }} />
                        <circle cx={x} cy={y} r="5.5" fill={color + "20"} />
                      </>
                    )}
                    {isHovered && !isSelected && <circle cx={x} cy={y} r="5.5" fill={color + "25"} />}
                    <circle cx={x} cy={y} r={isSelected ? 3.2 : 2.8} fill={color} stroke="#fff" strokeWidth={isSelected ? 0.8 : 0.6} opacity={isSelected ? 1 : isHovered ? 1 : 0.85} />
                    <circle cx={x} cy={y} r="4.5" fill="none" stroke={color} strokeWidth="0.4" opacity={isHovered || isSelected ? 0.6 : 0.4} />
                  </g>
                );
              })}
            </g>
          )}
          {isLayerActive("buildings") && (
            <g opacity={getLayerOpacity("buildings")}>
              {[[48, 42], [28, 18], [68, 58]].map(([x, y], i) => (
                <rect key={i} x={x - 2} y={y - 2} width="4" height="4" fill="#8B5CF6" opacity="0.85" stroke="#fff" strokeWidth="0.4" rx="0.5" />
              ))}
            </g>
          )}

          {/* Scale bar */}
          <g transform="translate(3, 73)">
            <line x1="0" y1="0" x2="12" y2="0" stroke="rgba(255,255,255,0.7)" strokeWidth="0.6" />
            <line x1="0" y1="-1" x2="0"  y2="1" stroke="rgba(255,255,255,0.7)" strokeWidth="0.4" />
            <line x1="12" y1="-1" x2="12" y2="1" stroke="rgba(255,255,255,0.7)" strokeWidth="0.4" />
            <text x="6" y="-1.5" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="2">5 km</text>
          </g>

          {/* Compass */}
          <g transform="translate(92, 6)">
            <circle cx="0" cy="0" r="3.5" fill="rgba(0,0,0,0.5)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.3" />
            <polygon points="0,-3 0.8,0.5 0,0 -0.8,0.5" fill="#EF4444" />
            <polygon points="0,3 0.8,-0.5 0,0 -0.8,-0.5" fill="rgba(255,255,255,0.8)" />
            <text x="0" y="-4" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="1.8">N</text>
          </g>
        </svg>

        {/* Map controls — right side */}
        <div className="absolute right-3 top-3 flex flex-col gap-1.5" style={{ zIndex: 20 }}>
          {[
            { icon: ZoomIn,    label: "Zoom in",    tool: "zoom_in"    },
            { icon: ZoomOut,   label: "Zoom out",   tool: "zoom_out"   },
            { icon: RotateCcw, label: "Reset view", tool: "reset"      },
            { icon: Ruler,     label: "Measure",    tool: "measure"    },
            { icon: Pencil,    label: "Draw",       tool: "draw"       },
            { icon: Locate,    label: "Locate me",  tool: "locate"     },
            { icon: Maximize2, label: "Fullscreen", tool: "fullscreen" },
          ].map(({ icon: Icon, label, tool }) => (
            <button key={tool} title={label} onClick={() => setActiveTool(activeTool === tool ? null : tool)} className="flex items-center justify-center rounded-lg border transition-all" style={{ width: compactControls ? 28 : 32, height: compactControls ? 28 : 32, background: activeTool === tool ? "#1F6B3A" : "rgba(255,255,255,0.95)", borderColor: activeTool === tool ? "#1F6B3A" : "rgba(31,107,58,0.25)", color: activeTool === tool ? "#fff" : "#1F6B3A", boxShadow: "0 1px 4px rgba(0,0,0,0.15)", backdropFilter: "blur(4px)" }}>
              <Icon size={compactControls ? 12 : 14} />
            </button>
          ))}
        </div>

        {/* Top-left controls */}
        <div className="absolute left-3 top-3 flex flex-col gap-2" style={{ zIndex: 20 }}>
          <div>
            {showSearch ? (
              <div className="flex items-center gap-1 rounded-xl border shadow-md overflow-hidden" style={{ background: "rgba(255,255,255,0.96)", borderColor: "rgba(31,107,58,0.2)", backdropFilter: "blur(6px)" }}>
                <Search size={13} style={{ color: "#1F6B3A", marginLeft: 8 }} />
                <input autoFocus value={searchValue} onChange={(e) => setSearchValue(e.target.value)} placeholder="Search locations..." className="outline-none bg-transparent py-1.5 pr-2" style={{ fontSize: 12, width: 160, color: "#1F2937" }} />
                <button onClick={() => setShowSearch(false)} className="p-1.5"><X size={12} style={{ color: "#9CA3AF" }} /></button>
              </div>
            ) : (
              <button onClick={() => setShowSearch(true)} className="flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 border shadow-md" style={{ background: "rgba(255,255,255,0.96)", borderColor: "rgba(31,107,58,0.2)", fontSize: 12, color: "#4B5563", backdropFilter: "blur(6px)" }}>
                <Search size={13} style={{ color: "#1F6B3A" }} />
                Search map…
              </button>
            )}
          </div>

          {!layerOverrides && (
            <button onClick={() => setShowLayerPanel(!showLayerPanel)} className="flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 border shadow-md transition-all" style={{ background: showLayerPanel ? "#1F6B3A" : "rgba(255,255,255,0.96)", borderColor: "rgba(31,107,58,0.2)", fontSize: 12, color: showLayerPanel ? "#fff" : "#4B5563", backdropFilter: "blur(6px)" }}>
              <Layers size={13} />
              {!compactControls && " Layers"}
            </button>
          )}

          {layerOverrides && basemap && (
            <div className="flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 border" style={{ background: "rgba(0,0,0,0.55)", borderColor: "rgba(255,255,255,0.15)", fontSize: 11, color: "#fff", backdropFilter: "blur(6px)" }}>
              <Map size={12} style={{ color: "rgba(255,255,255,0.7)" }} />
              {basemapStyles[basemap]?.label ?? "Satellite"}
            </div>
          )}

          {!layerOverrides && (
            <button className="flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 border shadow-md" style={{ background: "rgba(255,255,255,0.96)", borderColor: "rgba(31,107,58,0.2)", fontSize: 12, color: "#4B5563", backdropFilter: "blur(6px)" }}>
              <Map size={13} style={{ color: "#1F6B3A" }} />
              {!compactControls && " Satellite"}
            </button>
          )}
        </div>

        {/* Coordinate bar */}
        <div className="absolute bottom-3 right-3 flex items-center gap-2 rounded-lg px-2.5 py-1 border" style={{ background: "rgba(0,0,0,0.6)", borderColor: "rgba(255,255,255,0.15)", fontSize: 10, color: "rgba(255,255,255,0.85)", zIndex: 20, backdropFilter: "blur(4px)" }}>
          <Crosshair size={10} style={{ color: "rgba(255,255,255,0.6)" }} />
          <span style={{ fontFamily: "monospace" }}>{mouseCoords.lat}°N, {mouseCoords.lng}°E</span>
        </div>

        {/* Active tool indicator */}
        {activeTool && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 rounded-xl px-3 py-1.5 border flex items-center gap-2" style={{ background: "#1F6B3A", borderColor: "#1F6B3A", fontSize: 11, color: "#fff", zIndex: 20 }}>
            <Navigation size={11} />
            {activeTool === "measure" ? "Click to start measuring" : activeTool === "draw" ? "Click to draw polygon" : "Click on map"}
            <button onClick={() => setActiveTool(null)} className="ml-1"><X size={11} /></button>
          </div>
        )}

        {/* Internal layer panel (standalone use only) */}
        {showLayerPanel && !layerOverrides && (
          <div className="absolute left-3 rounded-xl border shadow-xl overflow-hidden" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.15)", width: 220, zIndex: 30, maxHeight: 380, overflowY: "auto", top: compactControls ? 80 : 96 }}>
            <div className="px-3 py-2.5 border-b flex items-center justify-between" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>Map Layers</span>
              <button onClick={() => setShowLayerPanel(false)}><X size={13} style={{ color: "#9CA3AF" }} /></button>
            </div>
            {(["Administrative", "Forest Areas", "Infrastructure", "Patrolling"] as const).map((group) => (
              <div key={group}>
                <div className="px-3 py-1.5" style={{ fontSize: 10, fontWeight: 700, color: "#1F6B3A", textTransform: "uppercase", letterSpacing: "0.05em", background: "#F7F9F7" }}>{group}</div>
                {layers.filter((l) => l.group === group).map((layer) => (
                  <label key={layer.id} className="flex items-center gap-2.5 px-3 py-2 cursor-pointer hover:bg-green-50 transition-colors">
                    <input type="checkbox" checked={layer.active} onChange={() => toggleLayer(layer.id)} style={{ accentColor: "#1F6B3A", width: 13, height: 13 }} />
                    <div className="rounded-sm shrink-0" style={{ width: 10, height: 10, background: layer.color }} />
                    <span style={{ fontSize: 11, color: "#4B5563" }}>{layer.label}</span>
                  </label>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Hover tooltip */}
        {hoveredFeature && !selectedFeature && (
          <HoverTooltip feature={hoveredFeature} x={pointerPos.x} y={pointerPos.y} containerWidth={containerSize.w} containerHeight={containerSize.h} />
        )}

        {/* Selected asset chip */}
        {selectedFeature && (
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full border px-3 py-1.5" style={{ background: "rgba(17,24,39,0.88)", borderColor: "rgba(255,255,255,0.12)", fontSize: 11, color: "#fff", zIndex: 30, backdropFilter: "blur(6px)", boxShadow: "0 4px 16px rgba(0,0,0,0.3)" }}>
            <span>{assetTypeMeta[selectedFeature.type]?.icon}</span>
            <span style={{ fontWeight: 600 }}>{selectedFeature.label}</span>
            <span style={{ color: "rgba(255,255,255,0.45)", fontSize: 9, fontFamily: "monospace" }}>{selectedFeature.assetId}</span>
            <button onClick={() => setSelectedFeature(null)} style={{ background: "none", border: "none", cursor: "pointer", padding: "0 2px", display: "flex", alignItems: "center" }}>
              <X size={12} style={{ color: "rgba(255,255,255,0.5)" }} />
            </button>
          </div>
        )}
      </div>

      {/* Asset workspace panel */}
      {selectedFeature && (
        <AssetDetailsWorkspace
          feature={selectedFeature}
          onClose={() => setSelectedFeature(null)}
        />
      )}

      <style>{`
        @keyframes fadeInTooltip { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        @keyframes svgPulse { 0% { r: 6; opacity: 0.7; } 70% { r: 11; opacity: 0; } 100% { r: 11; opacity: 0; } }
      `}</style>
    </div>
  );
}
