import { useState } from "react";
import {
  X, Minimize2, Square, Maximize2,
  User, MapPin, Clock, Crosshair,
  ExternalLink, ClipboardList, Navigation, Bot, FileDown, Pin,
  Eye, Wrench, CheckCircle, AlertTriangle, Calendar,
  Grid, List, ZoomIn, Download, FileText,
  Sparkles, TrendingUp, TrendingDown, Minus,
  Shield, Activity, ChevronRight, Plus,
  BarChart2, Zap, Filter,
} from "lucide-react";
import type { MapFeature } from "./EnterpriseGISMap";
import { assetTypeMeta, conditionLabel, statusMeta } from "./EnterpriseGISMap";

/* ─── Helpers ────────────────────────────────────────────────────────────── */
const PHOTO_GRADIENTS = [
  "linear-gradient(135deg, #1A3D1A, #2D6030)",
  "linear-gradient(135deg, #1A3D30, #2E7D6A)",
  "linear-gradient(135deg, #2C3E50, #3D6B50)",
  "linear-gradient(135deg, #1F3A1F, #2D6030)",
  "linear-gradient(135deg, #243B55, #141E30)",
  "linear-gradient(135deg, #1B2838, #2E7D32)",
];

const activityIconMap = (type: MapFeature["activities"][number]["type"]) => {
  if (type === "inspection")  return { Icon: Eye,           color: "#2563EB", bg: "#EFF6FF" };
  if (type === "maintenance") return { Icon: Wrench,        color: "#D97706", bg: "#FFFBEB" };
  if (type === "verified")    return { Icon: CheckCircle,   color: "#16A34A", bg: "#F0FDF4" };
  if (type === "alert")       return { Icon: AlertTriangle, color: "#DC2626", bg: "#FEF2F2" };
  return                             { Icon: Calendar,      color: "#8B5CF6", bg: "#F5F3FF" };
};

/* ─── Panel modes ────────────────────────────────────────────────────────── */
type PanelMode = "compact" | "expanded" | "full";
type TabId = "details" | "photos" | "timeline" | "documents" | "inspections" | "maintenance" | "ai";

const PANEL_WIDTHS: Record<PanelMode, number> = {
  compact:  420,
  expanded: 580,
  full:     780,
};

/* ─── Mock data ──────────────────────────────────────────────────────────── */
const MOCK_DOCS = [
  { title: "Annual Inspection Report 2026",  type: "PDF",     size: "2.4 MB",  date: "Jun 12, 2026", emoji: "📋" },
  { title: "Structural Certificate 2024",    type: "PDF",     size: "1.1 MB",  date: "Mar 08, 2024", emoji: "🏛️" },
  { title: "Equipment Manual – VHF Radio",   type: "PDF",     size: "8.7 MB",  date: "Sep 20, 2025", emoji: "📖" },
  { title: "Solar Panel Maintenance Log",    type: "XLSX",    size: "0.3 MB",  date: "Jan 08, 2026", emoji: "⚡" },
  { title: "GIS Survey Data",               type: "GeoJSON", size: "0.8 MB",  date: "Jun 10, 2026", emoji: "🗺️" },
];

interface InspRecord {
  seq: number; date: string; officer: string; score: number;
  status: "Passed" | "Conditional" | "Failed"; photos: number; note: string;
}
const MOCK_INSPECTIONS: InspRecord[] = [
  { seq: 4, date: "Jun 12, 2026", officer: "Suresh Kumar",  score: 82, status: "Passed",      photos: 4, note: "All systems operational. Minor rust on ladder." },
  { seq: 3, date: "Mar 15, 2026", officer: "Bijay Sahu",    score: 78, status: "Passed",      photos: 2, note: "No structural damage. Radio signal degraded." },
  { seq: 2, date: "Jan 08, 2026", officer: "Ramesh Das",    score: 71, status: "Conditional", photos: 3, note: "Solar cells replaced. Battery backup functional." },
  { seq: 1, date: "Sep 20, 2025", officer: "Range Officer", score: 95, status: "Passed",      photos: 6, note: "Initial commissioning. All clear." },
];

interface MaintItem { title: string; date?: string; due?: string; status: string; cost: string; contractor?: string; priority?: string; }
const UPCOMING_MAINT: MaintItem[] = [
  { title: "Solar Panel Annual Service", due: "Jul 15, 2026", status: "Scheduled", cost: "₹8,500",  priority: "Medium" },
  { title: "VHF Radio Calibration",      due: "Aug 01, 2026", status: "Scheduled", cost: "₹2,000",  priority: "Low"    },
];
const PAST_MAINT: MaintItem[] = [
  { title: "VHF Radio Replacement",  date: "Apr 28, 2026", status: "Completed",   cost: "₹32,000", contractor: "CommTech India" },
  { title: "Solar Panel Repair",     date: "Jan 08, 2026", status: "Completed",   cost: "₹14,200", contractor: "ElectroPower Ltd" },
  { title: "Ladder Rust Treatment",  date: "Jun 12, 2026", status: "In Progress", cost: "₹1,500",  contractor: "Division Team" },
];

/* ─── Tab: Details ───────────────────────────────────────────────────────── */
function DetailsTab({ feature }: { feature: MapFeature }) {
  const cond = conditionLabel(feature.condition);
  const sm = statusMeta[feature.status] ?? statusMeta["Operational"];
  const riskLevel = feature.condition >= 80 ? { label: "Low",    color: "#16A34A", bg: "#F0FDF4" }
                  : feature.condition >= 60 ? { label: "Medium", color: "#D97706", bg: "#FFFBEB" }
                  :                           { label: "High",   color: "#DC2626", bg: "#FEF2F2" };

  const card = (title: string, children: React.ReactNode) => (
    <div className="rounded-xl border overflow-hidden mb-3" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
      <div className="px-4 py-2.5" style={{ background: "#F7F9F7", borderBottom: "1px solid rgba(31,107,58,0.08)" }}>
        <span style={{ fontSize: 10, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.06em" }}>{title}</span>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );

  const kv = (k: string, v: string, accent?: string) => (
    <div className="flex justify-between items-center py-2 border-b last:border-b-0" style={{ borderColor: "rgba(0,0,0,0.05)" }}>
      <span style={{ fontSize: 12, color: "#6B7280" }}>{k}</span>
      <span style={{ fontSize: 12, fontWeight: 600, color: accent ?? "#1F2937" }}>{v}</span>
    </div>
  );

  return (
    <div className="p-4">
      {/* Overview card */}
      {card("Asset Overview",
        <div>
          <div className="grid grid-cols-2 gap-3 mb-4">
            {[
              { label: "Asset ID",   value: feature.assetId,         mono: true },
              { label: "Type",       value: assetTypeMeta[feature.type]?.label ?? feature.type },
              { label: "Division",   value: "Redhakhol" },
              { label: "Install Year", value: feature.details["Built Year"] ?? "—" },
            ].map(({ label, value, mono }) => (
              <div key={label} className="rounded-xl p-3" style={{ background: "#F7F9F7", border: "1px solid rgba(31,107,58,0.08)" }}>
                <div style={{ fontSize: 9, color: "#9CA3AF", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>{label}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937", fontFamily: mono ? "monospace" : undefined }}>{value}</div>
              </div>
            ))}
          </div>

          {/* Status + condition row */}
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span style={{ fontSize: 11, fontWeight: 700, background: sm.bg, color: sm.color, padding: "4px 12px", borderRadius: 999, border: `1px solid ${sm.color}25` }}>{feature.status}</span>
            <span style={{ fontSize: 11, fontWeight: 700, background: cond.bg, color: cond.color, padding: "4px 12px", borderRadius: 999 }}>{cond.label} Condition</span>
            <span style={{ fontSize: 11, fontWeight: 700, background: riskLevel.bg, color: riskLevel.color, padding: "4px 12px", borderRadius: 999 }}>Risk: {riskLevel.label}</span>
          </div>

          {/* Condition bar */}
          <div>
            <div className="flex justify-between mb-1.5" style={{ fontSize: 11 }}>
              <span style={{ color: "#6B7280" }}>Condition Score</span>
              <span style={{ fontWeight: 700, color: cond.color }}>{feature.condition}/100</span>
            </div>
            <div style={{ height: 8, background: "#E5E7EB", borderRadius: 4, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${feature.condition}%`, background: `linear-gradient(90deg, ${cond.color}, ${cond.color}CC)`, borderRadius: 4, transition: "width 0.6s ease" }} />
            </div>
          </div>
        </div>
      )}

      {/* Two-column: Location + Assignment */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="rounded-xl border overflow-hidden" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
          <div className="px-3 py-2" style={{ background: "#EFF6FF", borderBottom: "1px solid rgba(59,130,246,0.1)" }}>
            <span style={{ fontSize: 9, fontWeight: 700, color: "#2563EB", textTransform: "uppercase", letterSpacing: "0.06em" }}>Location</span>
          </div>
          <div className="p-3">
            {kv("Range", feature.range)}
            {kv("Beat", feature.beat)}
            {kv("Coordinates", feature.coords.split(",")[0])}
          </div>
        </div>
        <div className="rounded-xl border overflow-hidden" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
          <div className="px-3 py-2" style={{ background: "#F0FDF4", borderBottom: "1px solid rgba(31,107,58,0.1)" }}>
            <span style={{ fontSize: 9, fontWeight: 700, color: "#16A34A", textTransform: "uppercase", letterSpacing: "0.06em" }}>Assignment</span>
          </div>
          <div className="p-3">
            {kv("Officer", feature.officer)}
            {kv("Last Check", feature.lastInspection)}
            {kv("Next Due", "Jul 15, 2026")}
          </div>
        </div>
      </div>

      {/* Technical specs */}
      {card("Technical Specifications",
        <div>
          {Object.entries(feature.details).map(([k, v]) => kv(k, v))}
        </div>
      )}

      {/* Condition breakdown */}
      {card("Condition Breakdown",
        <div>
          {[
            { label: "Structural", pct: Math.min(feature.condition + 8, 100) },
            { label: "Electrical", pct: Math.max(feature.condition - 10, 0) },
            { label: "Equipment",  pct: feature.condition },
            { label: "Access",     pct: Math.min(feature.condition + 4, 100) },
          ].map((b) => {
            const c = conditionLabel(b.pct);
            return (
              <div key={b.label} className="mb-3 last:mb-0">
                <div className="flex justify-between mb-1.5">
                  <span style={{ fontSize: 12, color: "#4B5563" }}>{b.label}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: c.color }}>{b.pct}%</span>
                </div>
                <div style={{ height: 6, background: "#E5E7EB", borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${b.pct}%`, background: c.color, borderRadius: 3 }} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ─── Tab: Photos ────────────────────────────────────────────────────────── */
function PhotosTab({ feature }: { feature: MapFeature }) {
  const [view, setView] = useState<"featured" | "grid">("featured");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const allPhotos = [...feature.photos, "Overview Shot", "Location Context"];

  return (
    <div className="p-4">
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-4">
        <span style={{ fontSize: 12, color: "#6B7280" }}>{allPhotos.length} photos</span>
        <div className="flex gap-1 rounded-lg border overflow-hidden" style={{ borderColor: "rgba(31,107,58,0.15)" }}>
          {([{ id: "featured", Icon: BarChart2, label: "Featured" }, { id: "grid", Icon: Grid, label: "Grid" }] as const).map(({ id, Icon, label }) => (
            <button
              key={id}
              onClick={() => setView(id)}
              className="flex items-center gap-1.5 px-3 py-1.5 transition-colors"
              style={{ background: view === id ? "#1F6B3A" : "#fff", color: view === id ? "#fff" : "#6B7280", fontSize: 11, fontWeight: view === id ? 600 : 400 }}
            >
              <Icon size={12} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {view === "featured" ? (
        <>
          {/* Hero photo */}
          <div
            className="rounded-2xl overflow-hidden mb-3 cursor-pointer relative"
            style={{ background: PHOTO_GRADIENTS[0], border: "1px solid rgba(31,107,58,0.12)" }}
            onClick={() => setLightbox(0)}
          >
            <div style={{ height: 220, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 48, marginBottom: 8, opacity: 0.6 }}>📷</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.85)", fontWeight: 600 }}>{allPhotos[0]}</div>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", marginTop: 4 }}>{feature.lastInspection}</div>
              </div>
            </div>
            {/* Overlay hint */}
            <div style={{ position: "absolute", top: 12, right: 12, background: "rgba(0,0,0,0.5)", borderRadius: 8, padding: "4px 10px" }}>
              <span style={{ fontSize: 10, color: "#fff", display: "flex", alignItems: "center", gap: 4 }}><ZoomIn size={10} /> View</span>
            </div>
          </div>

          {/* Thumbnail strip */}
          <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${Math.min(allPhotos.length - 1, 4)}, 1fr)` }}>
            {allPhotos.slice(1, 5).map((label, i) => (
              <div key={i} className="rounded-xl overflow-hidden cursor-pointer relative" style={{ background: PHOTO_GRADIENTS[(i + 1) % PHOTO_GRADIENTS.length], border: "1px solid rgba(31,107,58,0.1)" }} onClick={() => setLightbox(i + 1)}>
                <div style={{ height: 80, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4 }}>
                  <span style={{ fontSize: 20, opacity: 0.55 }}>📷</span>
                  <span style={{ fontSize: 9, color: "rgba(255,255,255,0.7)", textAlign: "center", padding: "0 6px", lineHeight: 1.3 }}>{label}</span>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {allPhotos.map((label, i) => (
            <div key={i} className="rounded-xl overflow-hidden cursor-pointer" style={{ background: PHOTO_GRADIENTS[i % PHOTO_GRADIENTS.length], border: "1px solid rgba(31,107,58,0.1)" }} onClick={() => setLightbox(i)}>
              <div style={{ height: 96, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4 }}>
                <span style={{ fontSize: 22, opacity: 0.55 }}>📷</span>
                <span style={{ fontSize: 9, color: "rgba(255,255,255,0.7)", textAlign: "center", padding: "0 4px", lineHeight: 1.3 }}>{label}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add photo */}
      <div className="rounded-xl border-2 border-dashed p-4 flex items-center justify-center gap-2 cursor-pointer hover:bg-green-50 transition-colors mt-3" style={{ borderColor: "rgba(31,107,58,0.2)" }}>
        <Plus size={14} style={{ color: "#1F6B3A" }} />
        <span style={{ fontSize: 12, color: "#1F6B3A", fontWeight: 600 }}>Add Inspection Photo</span>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.9)", zIndex: 1000 }} onClick={() => setLightbox(null)}>
          <div className="relative rounded-2xl overflow-hidden" style={{ width: 640, background: PHOTO_GRADIENTS[lightbox % PHOTO_GRADIENTS.length] }} onClick={(e) => e.stopPropagation()}>
            <div style={{ height: 400, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
              <span style={{ fontSize: 64, opacity: 0.55 }}>📷</span>
              <span style={{ fontSize: 16, color: "rgba(255,255,255,0.85)", fontWeight: 600 }}>{allPhotos[lightbox]}</span>
              <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>{feature.lastInspection} · {feature.assetId}</span>
            </div>
            <button onClick={() => setLightbox(null)} style={{ position: "absolute", top: 12, right: 12, background: "rgba(0,0,0,0.5)", border: "none", borderRadius: 8, padding: "6px 10px", cursor: "pointer" }}>
              <X size={16} style={{ color: "#fff" }} />
            </button>
            {/* Nav arrows */}
            {lightbox > 0 && (
              <button onClick={() => setLightbox(lightbox - 1)} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", background: "rgba(0,0,0,0.5)", border: "none", borderRadius: 8, padding: "8px 12px", cursor: "pointer", color: "#fff", fontSize: 18 }}>‹</button>
            )}
            {lightbox < allPhotos.length - 1 && (
              <button onClick={() => setLightbox(lightbox + 1)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "rgba(0,0,0,0.5)", border: "none", borderRadius: 8, padding: "8px 12px", cursor: "pointer", color: "#fff", fontSize: 18 }}>›</button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Tab: Timeline ──────────────────────────────────────────────────────── */
function TimelineTab({ feature }: { feature: MapFeature }) {
  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <span style={{ fontSize: 12, fontWeight: 700, color: "#1F2937" }}>{feature.activities.length} Events</span>
        <span style={{ fontSize: 10, color: "#9CA3AF" }}>Most recent first</span>
      </div>

      <div style={{ position: "relative" }}>
        {/* Vertical line */}
        <div style={{ position: "absolute", left: 20, top: 0, bottom: 0, width: 2, background: "linear-gradient(180deg, #1F6B3A, rgba(31,107,58,0.1))" }} />

        {feature.activities.map((activity, i) => {
          const { Icon, color, bg } = activityIconMap(activity.type);
          return (
            <div key={i} className="flex gap-4 mb-4 relative" style={{ animation: `slideUp ${0.1 + i * 0.05}s ease both` }}>
              {/* Icon bubble */}
              <div
                style={{
                  width: 40, height: 40, borderRadius: "50%",
                  background: bg, border: `2px solid ${color}30`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0, zIndex: 1, boxShadow: `0 0 0 4px #fff`,
                }}
              >
                <Icon size={16} style={{ color }} />
              </div>

              {/* Card */}
              <div className="flex-1 rounded-xl border overflow-hidden" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
                <div className="px-4 py-3" style={{ background: bg + "40", borderBottom: `1px solid ${color}20` }}>
                  <div className="flex items-center justify-between">
                    <span style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>{activity.action}</span>
                    <span style={{ fontSize: 10, color: "#9CA3AF", fontFamily: "monospace" }}>{activity.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <User size={10} style={{ color: "#9CA3AF" }} />
                    <span style={{ fontSize: 11, color: "#6B7280" }}>{activity.officer}</span>
                  </div>
                </div>
                <div className="px-4 py-3" style={{ background: "#fff" }}>
                  <p style={{ fontSize: 12, color: "#4B5563", lineHeight: 1.6, margin: 0 }}>{activity.note}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Tab: Documents ─────────────────────────────────────────────────────── */
function DocumentsTab() {
  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <span style={{ fontSize: 12, fontWeight: 700, color: "#1F2937" }}>{MOCK_DOCS.length} Documents</span>
        <button className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 border text-sm transition-colors hover:bg-green-50" style={{ borderColor: "rgba(31,107,58,0.2)", fontSize: 11, color: "#1F6B3A", fontWeight: 600 }}>
          <Plus size={11} /> Upload
        </button>
      </div>

      <div className="flex flex-col gap-2.5">
        {MOCK_DOCS.map((doc, i) => (
          <div key={i} className="flex items-center gap-3 rounded-xl p-3.5 border hover:shadow-sm transition-all cursor-pointer" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
            {/* Icon */}
            <div className="rounded-xl flex items-center justify-center shrink-0" style={{ width: 44, height: 44, background: "#F0F8F3", fontSize: 22 }}>
              {doc.emoji}
            </div>
            {/* Info */}
            <div className="flex-1 min-w-0">
              <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{doc.title}</div>
              <div className="flex items-center gap-2 mt-1">
                <span style={{ fontSize: 10, fontWeight: 700, background: "#E8F5ED", color: "#1F6B3A", padding: "1px 6px", borderRadius: 4 }}>{doc.type}</span>
                <span style={{ fontSize: 10, color: "#9CA3AF" }}>{doc.size}</span>
                <span style={{ fontSize: 10, color: "#9CA3AF" }}>·</span>
                <span style={{ fontSize: 10, color: "#9CA3AF" }}>{doc.date}</span>
              </div>
            </div>
            {/* Actions */}
            <div className="flex gap-1 shrink-0">
              <button className="rounded-lg p-2 transition-colors hover:bg-green-50" title="Preview">
                <Eye size={13} style={{ color: "#1F6B3A" }} />
              </button>
              <button className="rounded-lg p-2 transition-colors hover:bg-blue-50" title="Download">
                <Download size={13} style={{ color: "#2563EB" }} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Tab: Inspections ───────────────────────────────────────────────────── */
function InspectionsTab({ feature }: { feature: MapFeature }) {
  const [filter, setFilter] = useState<"all" | "passed" | "conditional" | "failed">("all");
  const visible = filter === "all" ? MOCK_INSPECTIONS : MOCK_INSPECTIONS.filter((r) => r.status.toLowerCase() === filter);
  const statusColors: Record<string, { color: string; bg: string }> = {
    Passed:      { color: "#16A34A", bg: "#F0FDF4" },
    Conditional: { color: "#D97706", bg: "#FFFBEB" },
    Failed:      { color: "#DC2626", bg: "#FEF2F2" },
  };

  return (
    <div className="p-4">
      {/* Filter strip */}
      <div className="flex gap-1.5 mb-4">
        {(["all", "passed", "conditional", "failed"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="rounded-lg px-3 py-1.5 border capitalize transition-all"
            style={{ fontSize: 11, fontWeight: filter === f ? 700 : 400, background: filter === f ? "#1F6B3A" : "#F7F9F7", borderColor: filter === f ? "#1F6B3A" : "rgba(31,107,58,0.15)", color: filter === f ? "#fff" : "#6B7280" }}
          >
            {f}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-1 rounded-lg px-2.5 py-1.5 border" style={{ fontSize: 11, color: "#6B7280", borderColor: "rgba(31,107,58,0.15)" }}>
          <Filter size={10} /> Filter
        </div>
      </div>

      {/* Score trend mini chart */}
      <div className="rounded-xl border mb-4 p-4" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#F7F9F7" }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>Score Trend</div>
        <div className="flex items-end gap-2" style={{ height: 56 }}>
          {MOCK_INSPECTIONS.slice().reverse().map((r, i) => {
            const ht = `${(r.score / 100) * 52}px`;
            const c = conditionLabel(r.score);
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="rounded-t-sm w-full" style={{ height: ht, background: c.color, opacity: 0.8 }} />
                <span style={{ fontSize: 8, color: "#9CA3AF" }}>{r.date.split(" ")[1]}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Records */}
      <div className="flex flex-col gap-3">
        {visible.map((rec) => {
          const sc = statusColors[rec.status];
          const cond = conditionLabel(rec.score);
          return (
            <div key={rec.seq} className="rounded-xl border overflow-hidden" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
              <div className="flex items-center justify-between px-4 py-3" style={{ background: "#F7F9F7", borderBottom: "1px solid rgba(31,107,58,0.08)" }}>
                <div className="flex items-center gap-2">
                  <span style={{ fontSize: 11, fontWeight: 700, color: "#1F2937" }}>Inspection #{rec.seq}</span>
                  <span style={{ fontSize: 10, color: "#9CA3AF" }}>· {rec.date}</span>
                </div>
                <span style={{ fontSize: 10, fontWeight: 700, background: sc.bg, color: sc.color, padding: "2px 10px", borderRadius: 999 }}>{rec.status}</span>
              </div>
              <div className="px-4 py-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    <User size={11} style={{ color: "#9CA3AF" }} />
                    <span style={{ fontSize: 12, color: "#4B5563" }}>{rec.officer}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div style={{ height: 6, width: 80, background: "#E5E7EB", borderRadius: 3, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${rec.score}%`, background: cond.color, borderRadius: 3 }} />
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 700, color: cond.color }}>{rec.score}%</span>
                  </div>
                </div>
                <p style={{ fontSize: 11, color: "#6B7280", lineHeight: 1.6, margin: "0 0 8px" }}>{rec.note}</p>
                <div className="flex items-center gap-3">
                  <span style={{ fontSize: 10, color: "#9CA3AF" }}>📷 {rec.photos} photos</span>
                  <button className="text-xs flex items-center gap-1" style={{ color: "#1F6B3A", fontWeight: 600, fontSize: 11 }}>View Report <ChevronRight size={10} /></button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Tab: Maintenance ───────────────────────────────────────────────────── */
function MaintenanceTab({ feature }: { feature: MapFeature }) {
  const priorityColor = (p?: string) =>
    p === "High" ? "#DC2626" : p === "Medium" ? "#D97706" : "#16A34A";

  return (
    <div className="p-4">
      {/* Upcoming */}
      <div className="rounded-xl border-l-4 border overflow-hidden mb-4" style={{ borderColor: "#D97706", borderLeftColor: "#D97706", background: "#FFFBEB" }}>
        <div className="px-4 py-3" style={{ borderBottom: "1px solid rgba(217,119,6,0.15)" }}>
          <div className="flex items-center gap-2">
            <Activity size={13} style={{ color: "#D97706" }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: "#92400E" }}>Upcoming Maintenance</span>
          </div>
        </div>
        {UPCOMING_MAINT.map((item, i) => (
          <div key={i} className="flex items-center justify-between px-4 py-3 border-b last:border-b-0" style={{ borderColor: "rgba(217,119,6,0.1)" }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{item.title}</div>
              <div className="flex items-center gap-2 mt-0.5">
                <Clock size={9} style={{ color: "#9CA3AF" }} />
                <span style={{ fontSize: 10, color: "#6B7280" }}>Due: {item.due}</span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span style={{ fontSize: 10, fontWeight: 700, color: priorityColor(item.priority) }}>{item.priority}</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: "#1F2937" }}>{item.cost}</span>
            </div>
          </div>
        ))}
      </div>

      {/* History header */}
      <div className="flex items-center justify-between mb-3">
        <span style={{ fontSize: 12, fontWeight: 700, color: "#1F2937" }}>Maintenance History</span>
        <span style={{ fontSize: 10, color: "#9CA3AF" }}>{PAST_MAINT.length} records</span>
      </div>

      {/* History items */}
      <div className="flex flex-col gap-2.5">
        {PAST_MAINT.map((item, i) => {
          const isIP = item.status === "In Progress";
          return (
            <div key={i} className="rounded-xl border p-4" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
              <div className="flex items-start justify-between mb-2">
                <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{item.title}</div>
                <span style={{ fontSize: 10, fontWeight: 700, background: isIP ? "#FFFBEB" : "#F0FDF4", color: isIP ? "#D97706" : "#16A34A", padding: "2px 8px", borderRadius: 999, flexShrink: 0, marginLeft: 8 }}>
                  {item.status}
                </span>
              </div>
              <div className="flex items-center gap-4" style={{ fontSize: 11, color: "#6B7280" }}>
                <span>📅 {item.date}</span>
                {item.contractor && <span>🏢 {item.contractor}</span>}
                <span style={{ marginLeft: "auto", fontWeight: 700, color: "#1F2937", fontSize: 12 }}>{item.cost}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Cost summary */}
      <div className="rounded-xl border p-4 mt-4" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#F0F8F3" }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>Cost Summary (FY 2026)</div>
        <div className="grid grid-cols-3 gap-3">
          {[{ label: "Total Spent", value: "₹47,700" }, { label: "Budgeted", value: "₹60,000" }, { label: "Remaining", value: "₹12,300" }].map(({ label, value }) => (
            <div key={label} className="text-center">
              <div style={{ fontSize: 15, fontWeight: 800, color: "#1F6B3A" }}>{value}</div>
              <div style={{ fontSize: 9, color: "#9CA3AF", marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Tab: AI Summary ────────────────────────────────────────────────────── */
function AITab({ feature }: { feature: MapFeature }) {
  const cond = conditionLabel(feature.condition);
  const isStable = feature.condition >= 70;
  const TrendIcon = isStable ? Minus : TrendingDown;

  const recommendations = [
    "Schedule solar panel service before monsoon season to prevent power failure.",
    "Apply rust-preventive coating on structural elements — minor corrosion detected.",
    "Calibrate VHF radio equipment and test backup communication during next visit.",
    "Update GPS coordinates in GIS database to reflect latest survey data.",
    "Consider installing additional CCTV coverage for the north approach.",
  ];

  const insights = [
    { label: "Predicted Next Failure",    value: "Solar panel degradation",  when: "~3 months",   risk: "Medium", color: "#D97706" },
    { label: "Inspection Overdue Risk",   value: "On-schedule",              when: "Next: Jul 15", risk: "Low",    color: "#16A34A" },
    { label: "Structural Risk Factor",    value: "Stable",                   when: "Annual review",risk: "Low",    color: "#16A34A" },
  ];

  return (
    <div className="p-4">
      {/* AI badge */}
      <div className="flex items-center gap-2 rounded-xl px-4 py-3 mb-4" style={{ background: "linear-gradient(135deg, #1F6B3A, #2E8B57)" }}>
        <div className="rounded-xl flex items-center justify-center" style={{ width: 32, height: 32, background: "rgba(255,255,255,0.15)" }}>
          <Sparkles size={16} style={{ color: "#fff" }} />
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#fff" }}>VanDrishti AI Analysis</div>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.7)" }}>Generated Jun 15, 2026 · High confidence</div>
        </div>
        <div className="ml-auto rounded-lg px-2 py-1" style={{ background: "rgba(255,255,255,0.15)", fontSize: 10, color: "#fff", fontWeight: 700 }}>87% acc.</div>
      </div>

      {/* Condition assessment */}
      <div className="rounded-xl border mb-3 overflow-hidden" style={{ borderColor: "rgba(31,107,58,0.12)" }}>
        <div className="px-4 py-3" style={{ background: cond.bg, borderBottom: `1px solid ${cond.color}20` }}>
          <div className="flex items-center justify-between">
            <span style={{ fontSize: 12, fontWeight: 700, color: cond.color }}>Condition Assessment</span>
            <span style={{ fontSize: 11, color: "#9CA3AF" }}>Last 4 inspections</span>
          </div>
        </div>
        <div className="p-4">
          <div className="flex items-center gap-4 mb-3">
            <div className="rounded-full flex items-center justify-center" style={{ width: 56, height: 56, background: cond.bg, border: `3px solid ${cond.color}`, fontSize: 16, fontWeight: 800, color: cond.color }}>
              {feature.condition}
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#1F2937" }}>{cond.label} Condition</div>
              <div className="flex items-center gap-1.5 mt-1">
                <TrendIcon size={12} style={{ color: isStable ? "#16A34A" : "#DC2626" }} />
                <span style={{ fontSize: 11, color: isStable ? "#16A34A" : "#DC2626" }}>
                  {isStable ? "Stable trajectory" : "Declining — intervention needed"}
                </span>
              </div>
            </div>
          </div>
          <p style={{ fontSize: 12, color: "#4B5563", lineHeight: 1.6, margin: 0 }}>
            Asset is performing within acceptable parameters. Minor maintenance items identified. No immediate structural concern. Recommend proactive servicing before monsoon season.
          </p>
        </div>
      </div>

      {/* Risk insights */}
      <div className="flex flex-col gap-2 mb-3">
        {insights.map((ins) => (
          <div key={ins.label} className="flex items-center gap-3 rounded-xl p-3 border" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
            <Shield size={16} style={{ color: ins.color, flexShrink: 0 }} />
            <div className="flex-1 min-w-0">
              <div style={{ fontSize: 10, color: "#9CA3AF", fontWeight: 600 }}>{ins.label}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{ins.value}</div>
            </div>
            <div className="flex flex-col items-end gap-0.5">
              <span style={{ fontSize: 9, fontWeight: 700, color: ins.color }}>{ins.risk} Risk</span>
              <span style={{ fontSize: 9, color: "#9CA3AF" }}>{ins.when}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recommendations */}
      <div className="rounded-xl border overflow-hidden mb-3" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="px-4 py-3" style={{ background: "#F7F9F7", borderBottom: "1px solid rgba(31,107,58,0.08)" }}>
          <span style={{ fontSize: 10, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.06em" }}>AI Recommendations</span>
        </div>
        <div className="p-4">
          {recommendations.map((rec, i) => (
            <div key={i} className="flex items-start gap-3 mb-3 last:mb-0">
              <div className="rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ width: 20, height: 20, background: "#E8F5ED", fontSize: 9, fontWeight: 800, color: "#1F6B3A" }}>{i + 1}</div>
              <p style={{ fontSize: 12, color: "#4B5563", lineHeight: 1.6, margin: 0 }}>{rec}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Maintenance forecast */}
      <div className="rounded-xl p-4" style={{ background: "linear-gradient(135deg, #EFF6FF, #F0FDF4)", border: "1px solid rgba(37,99,235,0.15)" }}>
        <div className="flex items-center gap-2 mb-2">
          <Zap size={13} style={{ color: "#2563EB" }} />
          <span style={{ fontSize: 11, fontWeight: 700, color: "#1E40AF" }}>Predicted Maintenance Need</span>
        </div>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937", marginBottom: 4 }}>Solar panel replacement likely in 3–6 months</div>
        <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 10 }}>Confidence: 74% · Estimated cost: ₹85,000</div>
        <button className="rounded-lg px-3 py-1.5 text-xs font-semibold" style={{ background: "#2563EB", color: "#fff", fontSize: 11, fontWeight: 600, border: "none", cursor: "pointer" }}>
          Schedule Preventive Work
        </button>
      </div>
    </div>
  );
}

/* ─── Main Workspace ─────────────────────────────────────────────────────── */
const TABS: { id: TabId; label: string }[] = [
  { id: "details",      label: "Details"      },
  { id: "photos",       label: "Photos"       },
  { id: "timeline",     label: "Timeline"     },
  { id: "documents",    label: "Docs"         },
  { id: "inspections",  label: "Inspections"  },
  { id: "maintenance",  label: "Maintenance"  },
  { id: "ai",           label: "AI Summary"   },
];

export function AssetDetailsWorkspace({
  feature,
  onClose,
}: {
  feature: MapFeature;
  onClose: () => void;
}) {
  const [tab, setTab]           = useState<TabId>("details");
  const [panelMode, setPanelMode] = useState<PanelMode>("expanded");
  const typeMeta = assetTypeMeta[feature.type] ?? assetTypeMeta.building;
  const cond = conditionLabel(feature.condition);
  const sm = statusMeta[feature.status] ?? statusMeta["Operational"];
  const width = PANEL_WIDTHS[panelMode];

  const quickActions = [
    { icon: ExternalLink,  label: "Full Profile",  color: "#1F6B3A", bg: "#F0FDF4" },
    { icon: ClipboardList, label: "Create Task",   color: "#7C3AED", bg: "#F5F3FF" },
    { icon: Navigation,    label: "Navigate To",   color: "#D97706", bg: "#FFFBEB" },
    { icon: Bot,           label: "AI Summary",    color: "#2563EB", bg: "#EFF6FF" },
    { icon: FileDown,      label: "Export",        color: "#6B7280", bg: "#F9FAFB" },
    { icon: Pin,           label: "Pin Asset",     color: "#EF4444", bg: "#FEF2F2" },
  ];

  return (
    <div
      className="flex flex-col overflow-hidden"
      style={{
        width,
        flexShrink: 0,
        background: "#fff",
        borderLeft: "1px solid rgba(31,107,58,0.12)",
        boxShadow: "-6px 0 32px rgba(0,0,0,0.12)",
        animation: "slideInWorkspace 0.24s cubic-bezier(0.22,1,0.36,1)",
        height: "100%",
        zIndex: 40,
        transition: "width 0.25s cubic-bezier(0.22,1,0.36,1)",
      }}
    >
      {/* ── Sticky header ── */}
      <div style={{ flexShrink: 0, background: "linear-gradient(135deg, #F0FDF4, #FAFFF8)", borderBottom: "1px solid rgba(31,107,58,0.1)" }}>
        {/* Title row */}
        <div className="flex items-start justify-between px-4 pt-4 pb-3">
          <div className="flex items-center gap-3 min-w-0">
            <div style={{ width: 44, height: 44, borderRadius: 12, background: typeMeta.color + "18", border: `1.5px solid ${typeMeta.color}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>
              {typeMeta.icon}
            </div>
            <div className="min-w-0">
              <div style={{ fontSize: 15, fontWeight: 700, color: "#111827", lineHeight: 1.2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{feature.label}</div>
              <div style={{ fontSize: 10, fontFamily: "monospace", color: "#9CA3AF", marginTop: 2 }}>{feature.assetId}</div>
            </div>
          </div>

          {/* Panel size + close */}
          <div className="flex items-center gap-1 shrink-0 ml-3">
            {([
              { mode: "compact" as PanelMode, Icon: Minimize2, title: "Compact" },
              { mode: "expanded" as PanelMode, Icon: Square,    title: "Expanded" },
              { mode: "full" as PanelMode,     Icon: Maximize2, title: "Full workspace" },
            ] as const).map(({ mode, Icon, title }) => (
              <button
                key={mode}
                onClick={() => setPanelMode(mode)}
                title={title}
                style={{
                  width: 26, height: 26,
                  borderRadius: 6,
                  background: panelMode === mode ? "#1F6B3A" : "transparent",
                  border: `1px solid ${panelMode === mode ? "#1F6B3A" : "rgba(31,107,58,0.2)"}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <Icon size={11} style={{ color: panelMode === mode ? "#fff" : "#6B7280" }} />
              </button>
            ))}
            <button
              onClick={onClose}
              style={{ width: 26, height: 26, borderRadius: 6, background: "transparent", border: "1px solid rgba(31,107,58,0.2)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", marginLeft: 4 }}
            >
              <X size={13} style={{ color: "#9CA3AF" }} />
            </button>
          </div>
        </div>

        {/* Status + condition row */}
        <div className="flex items-center gap-2 px-4 pb-3 flex-wrap">
          <span style={{ fontSize: 11, fontWeight: 700, background: sm.bg, color: sm.color, padding: "3px 10px", borderRadius: 999, border: `1px solid ${sm.color}25` }}>{feature.status}</span>
          <span style={{ fontSize: 11, fontWeight: 700, background: cond.bg, color: cond.color, padding: "3px 10px", borderRadius: 999 }}>{cond.label} · {feature.condition}%</span>
          <div style={{ flex: 1, minWidth: 60, height: 6, background: "#E5E7EB", borderRadius: 3, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${feature.condition}%`, background: cond.color, borderRadius: 3, transition: "width 0.4s ease" }} />
          </div>
        </div>

        {/* Quick meta strip */}
        <div className="grid grid-cols-4 border-t" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          {[
            { icon: User,      label: "Officer",    value: feature.officer.split(" ").slice(-1)[0] },
            { icon: MapPin,    label: "Range",      value: feature.range },
            { icon: Clock,     label: "Last Check", value: feature.lastInspection.split(" ")[0] + " " + feature.lastInspection.split(" ")[1] },
            { icon: Crosshair, label: "Coords",     value: feature.coords.split(",")[0] },
          ].map((m, i) => (
            <div key={m.label} style={{ padding: "8px 12px", borderRight: i < 3 ? "1px solid rgba(31,107,58,0.07)" : "none" }}>
              <div className="flex items-center gap-1 mb-0.5">
                <m.icon size={9} style={{ color: "#9CA3AF" }} />
                <span style={{ fontSize: 8, color: "#9CA3AF", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.4px" }}>{m.label}</span>
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, color: "#1F2937", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.value}</div>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div className="flex items-center gap-1.5 px-3 py-2.5 border-t overflow-x-auto" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          {quickActions.map((a) => (
            <button
              key={a.label}
              className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 border shrink-0 transition-all hover:shadow-sm"
              style={{ background: a.bg, borderColor: a.color + "25", fontSize: 10, fontWeight: 600, color: a.color, cursor: "pointer" }}
            >
              <a.icon size={11} style={{ color: a.color }} />
              {a.label}
            </button>
          ))}
        </div>

        {/* Tab bar */}
        <div className="flex border-t overflow-x-auto" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              style={{
                flex: "0 0 auto",
                padding: "10px 14px",
                fontSize: 11,
                fontWeight: tab === id ? 700 : 500,
                color: tab === id ? "#1F6B3A" : "#6B7280",
                background: tab === id ? "#fff" : "transparent",
                border: "none",
                borderBottom: `2px solid ${tab === id ? "#1F6B3A" : "transparent"}`,
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "color 0.15s, border-bottom-color 0.15s",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Scrollable tab content ── */}
      <div
        className="flex-1 overflow-y-auto"
        style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(31,107,58,0.2) transparent" }}
      >
        {tab === "details"      && <DetailsTab     feature={feature} />}
        {tab === "photos"       && <PhotosTab      feature={feature} />}
        {tab === "timeline"     && <TimelineTab    feature={feature} />}
        {tab === "documents"    && <DocumentsTab   />}
        {tab === "inspections"  && <InspectionsTab feature={feature} />}
        {tab === "maintenance"  && <MaintenanceTab feature={feature} />}
        {tab === "ai"           && <AITab          feature={feature} />}
      </div>

      <style>{`
        @keyframes slideInWorkspace {
          from { transform: translateX(100%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
