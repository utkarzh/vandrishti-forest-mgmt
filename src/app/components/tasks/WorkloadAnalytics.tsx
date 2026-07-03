import { useState, useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, Radar, LineChart, Line,
} from "recharts";
import {
  User, TrendingUp, Clock, CheckSquare, AlertTriangle,
  ChevronDown, ChevronUp, Search, Download, FileText,
  SortAsc, SortDesc, X, ChevronRight, Filter,
  Sparkles, BarChart3, Eye, ArrowUpDown,
} from "lucide-react";

/* ─── Dataset ────────────────────────────────────────────────────────────── */
const ALL_OFFICERS = [
  { id: 1,  name: "Suresh Kumar",     role: "Forest Guard",   range: "Barpali",      total: 24, completed: 18, pending: 4,  overdue: 2,  rate: 75, avgTime: "1.8d", utilization: 82, score: 78,  lastActivity: "2h ago",   status: "active",   trend: [60,65,72,75],   patrol: "8.4 km today" },
  { id: 2,  name: "Anita Panda",      role: "Forest Guard",   range: "Padampur",     total: 19, completed: 16, pending: 2,  overdue: 1,  rate: 84, avgTime: "2.1d", utilization: 71, score: 85,  lastActivity: "45 min",   status: "active",   trend: [70,78,82,84],   patrol: "6.2 km today" },
  { id: 3,  name: "Bijay Sahu",       role: "Forester",       range: "Titilagarh",   total: 31, completed: 28, pending: 2,  overdue: 1,  rate: 90, avgTime: "1.5d", utilization: 88, score: 93,  lastActivity: "1h ago",   status: "active",   trend: [82,85,88,90],   patrol: "—" },
  { id: 4,  name: "Meena Nayak",      role: "ACF",            range: "HQ",           total: 15, completed: 11, pending: 4,  overdue: 0,  rate: 73, avgTime: "2.4d", utilization: 65, score: 72,  lastActivity: "3h ago",   status: "active",   trend: [65,68,72,73],   patrol: "—" },
  { id: 5,  name: "Praveen Patel",    role: "Range Officer",  range: "Sonepur",      total: 22, completed: 16, pending: 3,  overdue: 3,  rate: 73, avgTime: "3.0d", utilization: 70, score: 68,  lastActivity: "5h ago",   status: "active",   trend: [75,72,70,73],   patrol: "—" },
  { id: 6,  name: "Rekha Singh",      role: "Forester",       range: "Sonepur",      total: 12, completed: 7,  pending: 2,  overdue: 3,  rate: 58, avgTime: "4.2d", utilization: 52, score: 51,  lastActivity: "1d ago",   status: "at_risk",  trend: [72,65,60,58],   patrol: "—" },
  { id: 7,  name: "Dinesh Nayak",     role: "Forest Guard",   range: "Barpali",      total: 18, completed: 12, pending: 4,  overdue: 2,  rate: 67, avgTime: "2.6d", utilization: 60, score: 63,  lastActivity: "4h ago",   status: "active",   trend: [55,60,65,67],   patrol: "5.1 km today" },
  { id: 8,  name: "Kavitha Rao",      role: "Range Officer",  range: "Bolangir",     total: 20, completed: 15, pending: 4,  overdue: 1,  rate: 75, avgTime: "2.2d", utilization: 68, score: 76,  lastActivity: "2h ago",   status: "active",   trend: [68,71,73,75],   patrol: "—" },
  { id: 9,  name: "Mahesh Panda",     role: "Forest Guard",   range: "Titilagarh",   total: 21, completed: 17, pending: 3,  overdue: 1,  rate: 81, avgTime: "1.9d", utilization: 76, score: 82,  lastActivity: "1h ago",   status: "active",   trend: [74,76,79,81],   patrol: "7.3 km today" },
  { id: 10, name: "Sanjay Behera",    role: "Forester",       range: "Sonepur",      total: 17, completed: 9,  pending: 5,  overdue: 3,  rate: 53, avgTime: "5.1d", utilization: 48, score: 44,  lastActivity: "2d ago",   status: "critical", trend: [65,60,55,53],   patrol: "—" },
  { id: 11, name: "Priya Mishra",     role: "Forest Guard",   range: "Padampur",     total: 16, completed: 13, pending: 2,  overdue: 1,  rate: 81, avgTime: "2.0d", utilization: 73, score: 80,  lastActivity: "30 min",   status: "active",   trend: [70,74,78,81],   patrol: "4.8 km today" },
  { id: 12, name: "Ramesh Das",       role: "Forest Guard",   range: "Bolangir",     total: 14, completed: 10, pending: 3,  overdue: 1,  rate: 71, avgTime: "2.8d", utilization: 63, score: 69,  lastActivity: "3h ago",   status: "active",   trend: [60,64,68,71],   patrol: "3.9 km today" },
  { id: 13, name: "Deepak Mohanty",   role: "Range Officer",  range: "Titilagarh",   total: 26, completed: 21, pending: 4,  overdue: 1,  rate: 81, avgTime: "1.7d", utilization: 85, score: 87,  lastActivity: "1h ago",   status: "active",   trend: [76,78,80,81],   patrol: "—" },
  { id: 14, name: "Sunita Behera",    role: "Forester",       range: "Barpali",      total: 13, completed: 11, pending: 1,  overdue: 1,  rate: 85, avgTime: "1.6d", utilization: 79, score: 88,  lastActivity: "2h ago",   status: "active",   trend: [78,81,83,85],   patrol: "—" },
  { id: 15, name: "Kiran Rath",       role: "Forest Guard",   range: "Sonepur",      total: 20, completed: 13, pending: 5,  overdue: 2,  rate: 65, avgTime: "3.3d", utilization: 57, score: 60,  lastActivity: "6h ago",   status: "active",   trend: [58,61,63,65],   patrol: "2.7 km today" },
  { id: 16, name: "Arun Sahoo",       role: "Forest Guard",   range: "Bolangir",     total: 11, completed: 6,  pending: 4,  overdue: 1,  rate: 55, avgTime: "4.8d", utilization: 44, score: 47,  lastActivity: "1d ago",   status: "at_risk",  trend: [62,58,55,55],   patrol: "1.2 km today" },
  { id: 17, name: "Lalita Tripathy",  role: "Range Officer",  range: "Padampur",     total: 18, completed: 15, pending: 2,  overdue: 1,  rate: 83, avgTime: "2.0d", utilization: 77, score: 84,  lastActivity: "1h ago",   status: "active",   trend: [75,78,81,83],   patrol: "—" },
  { id: 18, name: "Subhash Nanda",    role: "Forester",       range: "Bolangir",     total: 9,  completed: 4,  pending: 4,  overdue: 1,  rate: 44, avgTime: "5.8d", utilization: 38, score: 36,  lastActivity: "3d ago",   status: "critical", trend: [52,48,45,44],   patrol: "—" },
];

const radarData = [
  { metric: "Completion", Bijay: 90, Suresh: 75, Rekha: 58 },
  { metric: "On-Time",    Bijay: 95, Suresh: 80, Rekha: 50 },
  { metric: "Quality",    Bijay: 88, Suresh: 85, Rekha: 70 },
  { metric: "Evidence",   Bijay: 82, Suresh: 90, Rekha: 60 },
  { metric: "Response",   Bijay: 91, Suresh: 72, Rekha: 55 },
];

/* ─── Helpers ────────────────────────────────────────────────────────────── */
type SortKey = keyof typeof ALL_OFFICERS[0];
type SortDir = "asc" | "desc";

const statusMeta: Record<string, { label: string; bg: string; color: string }> = {
  active:   { label: "Active",    bg: "#F0FDF4", color: "#16A34A" },
  at_risk:  { label: "At Risk",   bg: "#FFFBEB", color: "#D97706" },
  critical: { label: "Critical",  bg: "#FEF2F2", color: "#DC2626" },
};

const ROLE_FILTERS = ["All Officers", "Forest Guards", "Foresters", "Range Officers", "High Workload", "Overdue Tasks", "Top Performers"] as const;
type RoleFilter = typeof ROLE_FILTERS[number];

function scoreColor(s: number) {
  if (s >= 80) return "#16A34A";
  if (s >= 65) return "#D97706";
  return "#DC2626";
}

function MiniSparkline({ data, color }: { data: number[]; color: string }) {
  return (
    <svg width={48} height={20} viewBox={`0 0 48 20`} fill="none">
      <polyline
        points={data.map((v, i) => `${(i / (data.length - 1)) * 48},${20 - (v / 100) * 18}`).join(" ")}
        stroke={color}
        strokeWidth={1.5}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ─── Drill-down panel ───────────────────────────────────────────────────── */
function DrillDownPanel({ officer, onClose }: { officer: typeof ALL_OFFICERS[0]; onClose: () => void }) {
  const [tab, setTab] = useState<"overview" | "tasks" | "trends">("overview");
  const sm = statusMeta[officer.status];

  return (
    <div
      className="flex flex-col overflow-hidden"
      style={{
        width: 340,
        flexShrink: 0,
        background: "#fff",
        borderLeft: "1px solid rgba(31,107,58,0.1)",
        height: "100%",
      }}
    >
      {/* Header */}
      <div style={{ padding: "16px 18px 14px", borderBottom: "1px solid rgba(31,107,58,0.08)", background: "#FAFAFA" }}>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#E8F5ED", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <User size={18} style={{ color: "#1F6B3A" }} />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>{officer.name}</div>
              <div style={{ fontSize: 11, color: "#6B7280" }}>{officer.role} · {officer.range}</div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
            <X size={16} style={{ color: "#9CA3AF" }} />
          </button>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <span style={{ fontSize: 10, fontWeight: 600, background: sm.bg, color: sm.color, padding: "2px 8px", borderRadius: 999 }}>{sm.label}</span>
          <span style={{ fontSize: 10, color: "#9CA3AF" }}>Last active: {officer.lastActivity}</span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", borderBottom: "1px solid rgba(31,107,58,0.08)" }}>
        {(["overview", "tasks", "trends"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            style={{
              flex: 1,
              padding: "10px 0",
              fontSize: 11,
              fontWeight: tab === t ? 700 : 500,
              color: tab === t ? "#1F6B3A" : "#9CA3AF",
              background: "none",
              border: "none",
              borderBottom: `2px solid ${tab === t ? "#1F6B3A" : "transparent"}`,
              cursor: "pointer",
              textTransform: "capitalize",
            }}
          >{t}</button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4" style={{ scrollbarWidth: "none" }}>
        {tab === "overview" && (
          <div className="flex flex-col gap-3">
            {/* Score ring + metrics */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[
                { label: "Performance Score", value: `${officer.score}`, unit: "/100", color: scoreColor(officer.score) },
                { label: "Completion Rate",   value: `${officer.rate}`, unit: "%",    color: scoreColor(officer.rate) },
                { label: "Avg Resolution",    value: officer.avgTime,   unit: "",     color: "#2563EB" },
                { label: "Utilization",       value: `${officer.utilization}`, unit: "%", color: "#7C3AED" },
              ].map((m) => (
                <div key={m.label} style={{ background: "#F9FAFB", borderRadius: 10, padding: "11px 12px", border: "1px solid rgba(0,0,0,0.05)" }}>
                  <div style={{ fontSize: 10, color: "#9CA3AF", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.4px", marginBottom: 4 }}>{m.label}</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: m.color, letterSpacing: "-0.5px" }}>
                    {m.value}<span style={{ fontSize: 12, fontWeight: 500, color: "#9CA3AF" }}>{m.unit}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Task breakdown */}
            <div style={{ background: "#F9FAFB", borderRadius: 10, padding: "12px 14px", border: "1px solid rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#1F2937", marginBottom: 10 }}>Task Breakdown</div>
              {[
                { label: "Completed", value: officer.completed, total: officer.total, color: "#16A34A" },
                { label: "Pending",   value: officer.pending,   total: officer.total, color: "#2563EB" },
                { label: "Overdue",   value: officer.overdue,   total: officer.total, color: "#DC2626" },
              ].map((b) => (
                <div key={b.label} className="mb-2">
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                    <span style={{ fontSize: 11, color: "#6B7280" }}>{b.label}</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: b.color }}>{b.value}</span>
                  </div>
                  <div style={{ height: 5, background: "#EBEBEB", borderRadius: 3, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${(b.value / b.total) * 100}%`, background: b.color, borderRadius: 3 }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Patrol info if Forest Guard */}
            {officer.patrol !== "—" && (
              <div style={{ background: "#F0FDF4", borderRadius: 10, padding: "12px 14px", border: "1px solid rgba(22,163,74,0.2)" }}>
                <div style={{ fontSize: 10, color: "#16A34A", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.4px", marginBottom: 4 }}>Today's Patrol</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#15803D" }}>{officer.patrol}</div>
              </div>
            )}
          </div>
        )}

        {tab === "tasks" && (
          <div className="flex flex-col gap-2">
            <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 4 }}>Recent task history</div>
            {[
              { title: "Morning patrol — Sector 4B",    status: "completed", date: "Today",    priority: "high" },
              { title: "Asset inspection — WT-07",      status: "completed", date: "Yesterday", priority: "medium" },
              { title: "Nursery bed check",             status: "pending",   date: "Due today", priority: "medium" },
              { title: "Evidence upload — Plot 23B",    status: "overdue",   date: "2d ago",    priority: "high" },
              { title: "Weekly patrol report",          status: "pending",   date: "Due Jun 16",priority: "low" },
              { title: "Elephant sighting log",         status: "completed", date: "Jun 12",    priority: "high" },
            ].map((t, i) => {
              const s = t.status === "completed" ? { c: "#16A34A", bg: "#F0FDF4" } : t.status === "overdue" ? { c: "#DC2626", bg: "#FEF2F2" } : { c: "#D97706", bg: "#FFFBEB" };
              return (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 12px", background: "#FAFAFA", borderRadius: 9, border: "1px solid rgba(0,0,0,0.05)" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: s.c, marginTop: 3, flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 500, color: "#1F2937", marginBottom: 2 }}>{t.title}</div>
                    <div style={{ display: "flex", gap: 6 }}>
                      <span style={{ fontSize: 9, fontWeight: 600, background: s.bg, color: s.c, padding: "1px 6px", borderRadius: 999, textTransform: "capitalize" }}>{t.status}</span>
                      <span style={{ fontSize: 9, color: "#9CA3AF" }}>{t.date}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === "trends" && (
          <div className="flex flex-col gap-4">
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#1F2937", marginBottom: 8 }}>Completion Rate Trend</div>
              <ResponsiveContainer width="100%" height={130}>
                <LineChart data={officer.trend.map((v, i) => ({ week: `W${i + 1}`, rate: v }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                  <XAxis dataKey="week" tick={{ fontSize: 9, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 9, fill: "#9CA3AF" }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} />
                  <Line type="monotone" dataKey="rate" stroke="#1F6B3A" strokeWidth={2} dot={{ r: 3, fill: "#1F6B3A" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[
                { label: "4-week avg",  value: `${Math.round(officer.trend.reduce((a, b) => a + b, 0) / officer.trend.length)}%` },
                { label: "Peak week",   value: `${Math.max(...officer.trend)}%` },
                { label: "Trend",       value: officer.trend[3] >= officer.trend[0] ? "↑ Improving" : "↓ Declining" },
                { label: "Consistency", value: Math.max(...officer.trend) - Math.min(...officer.trend) < 10 ? "High" : "Variable" },
              ].map((s) => (
                <div key={s.label} style={{ background: "#F9FAFB", borderRadius: 8, padding: "10px 12px", border: "1px solid rgba(0,0,0,0.05)" }}>
                  <div style={{ fontSize: 10, color: "#9CA3AF", fontWeight: 600 }}>{s.label}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#111827", marginTop: 2 }}>{s.value}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Main component ─────────────────────────────────────────────────────── */
export function WorkloadAnalytics() {
  const [chartsCollapsed, setChartsCollapsed] = useState(false);
  const [kpiCollapsed, setKpiCollapsed]       = useState(false);
  const [tableSearch, setTableSearch]         = useState("");
  const [roleFilter, setRoleFilter]           = useState<RoleFilter>("All Officers");
  const [sortKey, setSortKey]                 = useState<SortKey>("total");
  const [sortDir, setSortDir]                 = useState<SortDir>("desc");
  const [selected, setSelected]               = useState<Set<number>>(new Set());
  const [page, setPage]                       = useState(1);
  const [drillOfficer, setDrillOfficer]       = useState<typeof ALL_OFFICERS[0] | null>(null);
  const PAGE_SIZE = 9;

  /* Filtering */
  const filtered = useMemo(() => {
    let data = ALL_OFFICERS;

    if (tableSearch) {
      const q = tableSearch.toLowerCase();
      data = data.filter((o) => o.name.toLowerCase().includes(q) || o.role.toLowerCase().includes(q) || o.range.toLowerCase().includes(q));
    }

    if (roleFilter === "Forest Guards")   data = data.filter((o) => o.role === "Forest Guard");
    if (roleFilter === "Foresters")       data = data.filter((o) => o.role === "Forester");
    if (roleFilter === "Range Officers")  data = data.filter((o) => o.role === "Range Officer");
    if (roleFilter === "High Workload")   data = data.filter((o) => o.utilization >= 75);
    if (roleFilter === "Overdue Tasks")   data = data.filter((o) => o.overdue > 0);
    if (roleFilter === "Top Performers")  data = data.filter((o) => o.score >= 80);

    return [...data].sort((a, b) => {
      const av = a[sortKey] as number | string;
      const bv = b[sortKey] as number | string;
      if (typeof av === "number" && typeof bv === "number")
        return sortDir === "asc" ? av - bv : bv - av;
      return sortDir === "asc"
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });
  }, [tableSearch, roleFilter, sortKey, sortDir]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const pageData   = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("desc"); }
  };

  const SortIcon = ({ k }: { k: SortKey }) =>
    sortKey === k
      ? sortDir === "asc"
        ? <SortAsc size={11} style={{ color: "#1F6B3A" }} />
        : <SortDesc size={11} style={{ color: "#1F6B3A" }} />
      : <ArrowUpDown size={10} style={{ color: "#D1D5DB" }} />;

  /* Aggregates for KPIs */
  const totals = ALL_OFFICERS.reduce(
    (a, o) => ({ tasks: a.tasks + o.total, done: a.done + o.completed, overdue: a.overdue + o.overdue }),
    { tasks: 0, done: 0, overdue: 0 }
  );
  const avgRate = Math.round(ALL_OFFICERS.reduce((a, o) => a + o.rate, 0) / ALL_OFFICERS.length);
  const avgUtil = Math.round(ALL_OFFICERS.reduce((a, o) => a + o.utilization, 0) / ALL_OFFICERS.length);

  /* Chart data */
  const chartData = ALL_OFFICERS.slice(0, 10).map((o) => ({
    name: o.name.split(" ")[0],
    Completed: o.completed, Pending: o.pending, Overdue: o.overdue,
  }));

  return (
    <div className="flex h-full overflow-hidden">
      {/* ── Scrollable content ── */}
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(31,107,58,0.25) transparent" }}>
        <div style={{ padding: "20px 24px", minWidth: 0 }}>

          {/* ── Section 1 · Header ── */}
          <div className="flex items-start justify-between mb-5">
            <div>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#111827", letterSpacing: "-0.3px" }}>Team Workload Analytics</div>
              <div style={{ fontSize: 12, color: "#9CA3AF", marginTop: 2 }}>
                {ALL_OFFICERS.length} officers · {totals.tasks} total tasks · Updated 4 min ago
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setChartsCollapsed((v) => !v)}
                className="flex items-center gap-1.5 rounded-lg px-3 py-2 border text-xs font-medium transition-all"
                style={{ borderColor: "rgba(31,107,58,0.15)", color: "#6B7280", background: "#fff" }}
              >
                {chartsCollapsed ? <Eye size={12} /> : <BarChart3 size={12} />}
                {chartsCollapsed ? "Show Charts" : "Collapse Charts"}
              </button>
              <button
                onClick={() => setKpiCollapsed((v) => !v)}
                className="flex items-center gap-1.5 rounded-lg px-3 py-2 border text-xs font-medium"
                style={{ borderColor: "rgba(31,107,58,0.15)", color: "#6B7280", background: "#fff" }}
              >
                {kpiCollapsed ? <ChevronDown size={12} /> : <ChevronUp size={12} />}
                {kpiCollapsed ? "Show KPIs" : "Hide KPIs"}
              </button>
            </div>
          </div>

          {/* ── Section 2 · KPI Cards ── */}
          {!kpiCollapsed && (
            <div className="grid grid-cols-4 gap-3 mb-5">
              {[
                { label: "Avg Completion",  value: `${avgRate}%`, sub: "+6% vs last week",       icon: CheckSquare, color: "#16A34A", bg: "#F0FDF4" },
                { label: "Active Officers", value: "18",          sub: "Across 4 ranges",         icon: User,        color: "#2563EB", bg: "#EFF6FF" },
                { label: "Avg Utilization", value: `${avgUtil}%`, sub: "8 high-workload officers",icon: TrendingUp,  color: "#7C3AED", bg: "#F5F3FF" },
                { label: "Total Overdue",   value: `${totals.overdue}`, sub: "Needs attention",   icon: AlertTriangle, color: "#DC2626", bg: "#FEF2F2" },
              ].map((k) => (
                <div
                  key={k.label}
                  className="rounded-xl border p-4"
                  style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div style={{ width: 30, height: 30, borderRadius: 8, background: k.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <k.icon size={14} style={{ color: k.color }} />
                    </div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: "#111827", letterSpacing: "-0.5px" }}>{k.value}</div>
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#4B5563" }}>{k.label}</div>
                  <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 1 }}>{k.sub}</div>
                </div>
              ))}
            </div>
          )}

          {/* ── Section 3 · Charts ── */}
          {!chartsCollapsed && (
            <div className="grid grid-cols-2 gap-4 mb-5">
              <div className="rounded-xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#1F2937", marginBottom: 10 }}>Tasks per Officer (Top 10)</div>
                <ResponsiveContainer width="100%" height={270}>
                  <BarChart data={chartData} barSize={10} layout="vertical" margin={{ left: 4, right: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(31,107,58,0.06)" horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 9, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: "#6B7280" }} axisLine={false} tickLine={false} width={52} />
                    <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} />
                    <Bar dataKey="Completed" fill="#16A34A" radius={[0, 2, 2, 0]} stackId="a" />
                    <Bar dataKey="Pending"   fill="#93C5FD" radius={[0, 2, 2, 0]} stackId="a" />
                    <Bar dataKey="Overdue"   fill="#FCA5A5" radius={[0, 2, 2, 0]} stackId="a" />
                  </BarChart>
                </ResponsiveContainer>
                <div className="flex items-center gap-4 mt-1">
                  {[{ c: "#16A34A", l: "Completed" }, { c: "#93C5FD", l: "Pending" }, { c: "#FCA5A5", l: "Overdue" }].map((x) => (
                    <div key={x.l} className="flex items-center gap-1">
                      <div style={{ width: 8, height: 8, borderRadius: 2, background: x.c }} />
                      <span style={{ fontSize: 10, color: "#6B7280" }}>{x.l}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#1F2937", marginBottom: 2 }}>Performance Radar</div>
                <div style={{ fontSize: 10, color: "#9CA3AF", marginBottom: 6 }}>Top 3 officers across 5 metrics</div>
                <ResponsiveContainer width="100%" height={270}>
                  <RadarChart data={radarData} margin={{ top: 8, right: 16, bottom: 8, left: 16 }}>
                    <PolarGrid stroke="rgba(31,107,58,0.08)" />
                    <PolarAngleAxis dataKey="metric" tick={{ fontSize: 9, fill: "#9CA3AF" }} />
                    <Radar name="Bijay"   dataKey="Bijay"  stroke="#1F6B3A" fill="#1F6B3A" fillOpacity={0.18} />
                    <Radar name="Suresh"  dataKey="Suresh" stroke="#2563EB" fill="#2563EB" fillOpacity={0.13} />
                    <Radar name="Rekha"   dataKey="Rekha"  stroke="#DC2626" fill="#DC2626" fillOpacity={0.09} />
                    <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} />
                  </RadarChart>
                </ResponsiveContainer>
                <div className="flex items-center gap-4 mt-0">
                  {[{ c: "#1F6B3A", l: "Bijay" }, { c: "#2563EB", l: "Suresh" }, { c: "#DC2626", l: "Rekha" }].map((x) => (
                    <div key={x.l} className="flex items-center gap-1">
                      <div style={{ width: 8, height: 8, borderRadius: 2, background: x.c }} />
                      <span style={{ fontSize: 10, color: "#6B7280" }}>{x.l}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── Section 4 · Officer Workload Table ── */}
          <div className="rounded-xl border overflow-hidden mb-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>

            {/* Table header bar */}
            <div
              className="flex items-center justify-between px-5 py-3 border-b"
              style={{ borderColor: "rgba(31,107,58,0.07)", background: "#FAFAFA" }}
            >
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>Officer Workload Details</div>
                <div style={{ fontSize: 10, color: "#9CA3AF" }}>{filtered.length} officers matching filters</div>
              </div>

              {/* Export buttons */}
              <div className="flex items-center gap-2">
                {selected.size > 0 && (
                  <span style={{ fontSize: 11, color: "#1F6B3A", fontWeight: 600, background: "#F0FDF4", padding: "3px 10px", borderRadius: 6, border: "1px solid rgba(22,163,74,0.2)" }}>
                    {selected.size} selected
                  </span>
                )}
                <button className="flex items-center gap-1.5 rounded-lg px-3 py-2 border text-xs font-medium" style={{ borderColor: "rgba(31,107,58,0.15)", color: "#6B7280", background: "#fff" }}>
                  <Download size={12} /> Excel
                </button>
                <button className="flex items-center gap-1.5 rounded-lg px-3 py-2 border text-xs font-medium" style={{ borderColor: "rgba(31,107,58,0.15)", color: "#6B7280", background: "#fff" }}>
                  <FileText size={12} /> PDF
                </button>
                <button className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium" style={{ background: "linear-gradient(135deg,#7C3AED,#6D28D9)", color: "#fff", border: "none", borderRadius: 8 }}>
                  <Sparkles size={12} /> AI Summary
                </button>
              </div>
            </div>

            {/* Quick filters + search */}
            <div
              className="flex items-center gap-3 px-5 py-3 border-b flex-wrap"
              style={{ borderColor: "rgba(31,107,58,0.07)", background: "#FAFAFA" }}
            >
              <div className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 border flex-shrink-0" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.12)" }}>
                <Search size={11} style={{ color: "#9CA3AF" }} />
                <input
                  value={tableSearch}
                  onChange={(e) => { setTableSearch(e.target.value); setPage(1); }}
                  placeholder="Search officers…"
                  style={{ fontSize: 11, outline: "none", background: "none", width: 130, color: "#4B5563" }}
                />
              </div>
              <div style={{ width: 1, height: 20, background: "rgba(31,107,58,0.1)" }} />
              <div className="flex items-center gap-1.5 flex-wrap">
                <Filter size={11} style={{ color: "#9CA3AF", flexShrink: 0 }} />
                {ROLE_FILTERS.map((f) => (
                  <button
                    key={f}
                    onClick={() => { setRoleFilter(f); setPage(1); }}
                    style={{
                      padding: "3px 10px",
                      borderRadius: 20,
                      fontSize: 10,
                      fontWeight: 600,
                      cursor: "pointer",
                      border: `1px solid ${roleFilter === f ? "#1F6B3A" : "rgba(31,107,58,0.15)"}`,
                      background: roleFilter === f ? "#1F6B3A" : "#fff",
                      color: roleFilter === f ? "#fff" : "#6B7280",
                      transition: "all 0.15s ease",
                    }}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Table */}
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 960 }}>
                <thead>
                  <tr style={{ background: "#F9FAFB", borderBottom: "1px solid rgba(31,107,58,0.08)" }}>
                    <th style={{ width: 36, padding: "10px 8px 10px 16px" }}>
                      <input
                        type="checkbox"
                        onChange={(e) => {
                          if (e.target.checked) setSelected(new Set(pageData.map((o) => o.id)));
                          else setSelected(new Set());
                        }}
                        checked={pageData.length > 0 && pageData.every((o) => selected.has(o.id))}
                        style={{ accentColor: "#1F6B3A" }}
                      />
                    </th>
                    {[
                      { label: "Officer",       key: "name" as SortKey },
                      { label: "Role",          key: "role" as SortKey },
                      { label: "Range",         key: "range" as SortKey },
                      { label: "Total",         key: "total" as SortKey },
                      { label: "Completed",     key: "completed" as SortKey },
                      { label: "Pending",       key: "pending" as SortKey },
                      { label: "Overdue",       key: "overdue" as SortKey },
                      { label: "Completion %",  key: "rate" as SortKey },
                      { label: "Avg Time",      key: "avgTime" as SortKey },
                      { label: "Workload",      key: "utilization" as SortKey },
                      { label: "Score",         key: "score" as SortKey },
                      { label: "Last Activity", key: "lastActivity" as SortKey },
                      { label: "Status",        key: "status" as SortKey },
                    ].map((h) => (
                      <th
                        key={h.label}
                        onClick={() => handleSort(h.key)}
                        style={{
                          textAlign: "left",
                          padding: "10px 12px",
                          fontSize: 10,
                          fontWeight: 600,
                          color: sortKey === h.key ? "#1F6B3A" : "#9CA3AF",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                          cursor: "pointer",
                          whiteSpace: "nowrap",
                          userSelect: "none",
                        }}
                      >
                        <div className="flex items-center gap-1">
                          {h.label}
                          <SortIcon k={h.key} />
                        </div>
                      </th>
                    ))}
                    <th style={{ padding: "10px 16px 10px 8px", fontSize: 10, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pageData.map((o, i) => {
                    const sm = statusMeta[o.status];
                    const isSel = selected.has(o.id);
                    return (
                      <tr
                        key={o.id}
                        style={{
                          background: isSel ? "rgba(22,163,74,0.04)" : i % 2 === 0 ? "#fff" : "#FAFAFA",
                          borderBottom: "1px solid rgba(31,107,58,0.05)",
                          cursor: "pointer",
                          transition: "background 0.12s ease",
                        }}
                        onMouseEnter={(e) => { if (!isSel) (e.currentTarget as HTMLElement).style.background = "rgba(31,107,58,0.03)"; }}
                        onMouseLeave={(e) => { if (!isSel) (e.currentTarget as HTMLElement).style.background = i % 2 === 0 ? "#fff" : "#FAFAFA"; }}
                        onClick={() => setDrillOfficer(o)}
                      >
                        {/* Checkbox */}
                        <td style={{ padding: "10px 8px 10px 16px" }} onClick={(e) => e.stopPropagation()}>
                          <input
                            type="checkbox"
                            checked={isSel}
                            onChange={(e) => {
                              const next = new Set(selected);
                              e.target.checked ? next.add(o.id) : next.delete(o.id);
                              setSelected(next);
                            }}
                            style={{ accentColor: "#1F6B3A" }}
                          />
                        </td>

                        {/* Officer */}
                        <td style={{ padding: "10px 12px" }}>
                          <div className="flex items-center gap-2">
                            <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#E8F5ED", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                              <User size={12} style={{ color: "#1F6B3A" }} />
                            </div>
                            <div style={{ fontSize: 12, fontWeight: 600, color: "#111827", whiteSpace: "nowrap" }}>{o.name}</div>
                          </div>
                        </td>

                        {/* Role */}
                        <td style={{ padding: "10px 12px" }}>
                          <span style={{ fontSize: 11, color: "#4B5563", whiteSpace: "nowrap" }}>{o.role}</span>
                        </td>

                        {/* Range */}
                        <td style={{ padding: "10px 12px" }}>
                          <span style={{ fontSize: 11, color: "#6B7280" }}>{o.range}</span>
                        </td>

                        {/* Total */}
                        <td style={{ padding: "10px 12px" }}>
                          <span style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>{o.total}</span>
                        </td>

                        {/* Completed */}
                        <td style={{ padding: "10px 12px" }}>
                          <span style={{ fontSize: 12, color: "#16A34A", fontWeight: 600 }}>{o.completed}</span>
                        </td>

                        {/* Pending */}
                        <td style={{ padding: "10px 12px" }}>
                          <span style={{ fontSize: 12, color: "#2563EB", fontWeight: 600 }}>{o.pending}</span>
                        </td>

                        {/* Overdue */}
                        <td style={{ padding: "10px 12px" }}>
                          <span style={{ fontSize: 12, fontWeight: 700, color: o.overdue > 0 ? "#DC2626" : "#16A34A" }}>{o.overdue}</span>
                        </td>

                        {/* Completion % */}
                        <td style={{ padding: "10px 12px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 90 }}>
                            <div style={{ flex: 1, height: 5, background: "#F0F0F0", borderRadius: 3, overflow: "hidden" }}>
                              <div style={{ height: "100%", width: `${o.rate}%`, background: scoreColor(o.rate), borderRadius: 3 }} />
                            </div>
                            <span style={{ fontSize: 11, fontWeight: 700, color: scoreColor(o.rate), width: 30, textAlign: "right" }}>{o.rate}%</span>
                          </div>
                        </td>

                        {/* Avg Time */}
                        <td style={{ padding: "10px 12px" }}>
                          <div className="flex items-center gap-1">
                            <Clock size={11} style={{ color: "#9CA3AF" }} />
                            <span style={{ fontSize: 11, color: "#4B5563" }}>{o.avgTime}</span>
                          </div>
                        </td>

                        {/* Workload */}
                        <td style={{ padding: "10px 12px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 5, minWidth: 80 }}>
                            <div style={{ flex: 1, height: 4, background: "#F0F0F0", borderRadius: 2, overflow: "hidden" }}>
                              <div style={{ height: "100%", width: `${o.utilization}%`, background: "#7C3AED", borderRadius: 2 }} />
                            </div>
                            <span style={{ fontSize: 10, color: "#6B7280", width: 26, textAlign: "right" }}>{o.utilization}%</span>
                          </div>
                        </td>

                        {/* Score + sparkline */}
                        <td style={{ padding: "10px 12px" }}>
                          <div className="flex items-center gap-2">
                            <span style={{ fontSize: 12, fontWeight: 700, color: scoreColor(o.score) }}>{o.score}</span>
                            <MiniSparkline data={o.trend} color={scoreColor(o.score)} />
                          </div>
                        </td>

                        {/* Last Activity */}
                        <td style={{ padding: "10px 12px" }}>
                          <span style={{ fontSize: 11, color: "#9CA3AF", whiteSpace: "nowrap" }}>{o.lastActivity}</span>
                        </td>

                        {/* Status */}
                        <td style={{ padding: "10px 12px" }}>
                          <span style={{ fontSize: 10, fontWeight: 600, background: sm.bg, color: sm.color, padding: "2px 8px", borderRadius: 999, whiteSpace: "nowrap" }}>
                            {sm.label}
                          </span>
                        </td>

                        {/* Actions */}
                        <td style={{ padding: "10px 16px 10px 8px" }} onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => setDrillOfficer(o)}
                            style={{ background: "rgba(31,107,58,0.07)", border: "none", borderRadius: 6, padding: "4px 10px", cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}
                          >
                            <ChevronRight size={12} style={{ color: "#1F6B3A" }} />
                            <span style={{ fontSize: 10, fontWeight: 600, color: "#1F6B3A" }}>View</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}

                  {pageData.length === 0 && (
                    <tr>
                      <td colSpan={15} style={{ padding: "40px 20px", textAlign: "center", color: "#9CA3AF", fontSize: 13 }}>
                        No officers match the current filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div
              className="flex items-center justify-between px-5 py-3 border-t"
              style={{ borderColor: "rgba(31,107,58,0.07)", background: "#FAFAFA" }}
            >
              <span style={{ fontSize: 11, color: "#9CA3AF" }}>
                Showing {Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} officers
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  style={{ padding: "4px 12px", borderRadius: 7, border: "1px solid rgba(31,107,58,0.15)", background: "#fff", fontSize: 11, color: page === 1 ? "#D1D5DB" : "#4B5563", cursor: page === 1 ? "not-allowed" : "pointer" }}
                >
                  Prev
                </button>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i + 1)}
                    style={{
                      width: 28, height: 28, borderRadius: 7,
                      border: `1px solid ${page === i + 1 ? "#1F6B3A" : "rgba(31,107,58,0.15)"}`,
                      background: page === i + 1 ? "#1F6B3A" : "#fff",
                      color: page === i + 1 ? "#fff" : "#6B7280",
                      fontSize: 11, fontWeight: page === i + 1 ? 700 : 400,
                      cursor: "pointer",
                    }}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  style={{ padding: "4px 12px", borderRadius: 7, border: "1px solid rgba(31,107,58,0.15)", background: "#fff", fontSize: 11, color: page === totalPages ? "#D1D5DB" : "#4B5563", cursor: page === totalPages ? "not-allowed" : "pointer" }}
                >
                  Next
                </button>
              </div>
            </div>
          </div>

          {/* ── Section 5 · Detailed Performance Analytics ── */}
          <div className="rounded-xl border p-5 mb-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#111827", marginBottom: 14 }}>Detailed Performance Analytics</div>
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Top Performers (Score ≥ 80)",  officers: ALL_OFFICERS.filter((o) => o.score >= 80), color: "#16A34A", bg: "#F0FDF4" },
                { label: "At Risk (Score 50–79)",         officers: ALL_OFFICERS.filter((o) => o.score >= 50 && o.score < 80), color: "#D97706", bg: "#FFFBEB" },
                { label: "Critical (Score < 50)",         officers: ALL_OFFICERS.filter((o) => o.score < 50), color: "#DC2626", bg: "#FEF2F2" },
              ].map((g) => (
                <div key={g.label} style={{ background: g.bg, borderRadius: 12, padding: "14px 16px", border: `1px solid ${g.color}20` }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: g.color, marginBottom: 10 }}>{g.label} · {g.officers.length}</div>
                  {g.officers.map((o) => (
                    <div key={o.id} className="flex items-center justify-between mb-2" style={{ cursor: "pointer" }} onClick={() => setDrillOfficer(o)}>
                      <div className="flex items-center gap-2">
                        <div style={{ width: 22, height: 22, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <User size={10} style={{ color: g.color }} />
                        </div>
                        <span style={{ fontSize: 11, color: "#374151" }}>{o.name}</span>
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 700, color: g.color }}>{o.score}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* ── Section 6 · Export & Reporting ── */}
          <div className="rounded-xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)", marginBottom: 4 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#111827", marginBottom: 12 }}>Export & Reporting</div>
            <div className="grid grid-cols-4 gap-3">
              {[
                { icon: Download,  label: "Export Excel",      sub: "Workload data as .xlsx",         color: "#16A34A", bg: "#F0FDF4" },
                { icon: FileText,  label: "Export PDF",        sub: "Formatted report with charts",   color: "#2563EB", bg: "#EFF6FF" },
                { icon: Sparkles,  label: "AI Summary",        sub: "Natural language analysis",      color: "#7C3AED", bg: "#F5F3FF" },
                { icon: BarChart3, label: "Download Report",   sub: "Full workload analytics report", color: "#D97706", bg: "#FFFBEB" },
              ].map((a) => (
                <button
                  key={a.label}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 12,
                    background: a.bg,
                    border: `1px solid ${a.color}25`,
                    borderRadius: 12,
                    padding: "14px 16px",
                    textAlign: "left",
                    cursor: "pointer",
                    transition: "opacity 0.15s ease",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.8"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
                >
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: a.color + "20", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <a.icon size={15} style={{ color: a.color }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#111827" }}>{a.label}</div>
                    <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 2 }}>{a.sub}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* ── Drill-down side panel ── */}
      {drillOfficer && (
        <DrillDownPanel
          officer={drillOfficer}
          onClose={() => setDrillOfficer(null)}
        />
      )}
    </div>
  );
}
