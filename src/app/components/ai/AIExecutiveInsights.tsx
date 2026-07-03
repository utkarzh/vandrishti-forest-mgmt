import { TrendingUp, TrendingDown, Shield, TreePine, Package, CheckSquare, Sparkles, Download, AlertTriangle } from "lucide-react";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const divisionScore = 74;

const pillars = [
  { name: "Nursery Health", score: 69, icon: TreePine, color: "#1F6B3A", trend: -5, status: "warning" },
  { name: "Asset Condition", score: 78, icon: Package, color: "#2563EB", trend: +3, status: "good" },
  { name: "Patrol Effectiveness", score: 84, icon: Shield, color: "#7C3AED", trend: +2, status: "good" },
  { name: "Task Completion", score: 74, icon: CheckSquare, color: "#D97706", trend: +8, status: "warning" },
];

const radarData = [
  { metric: "Nursery", score: 69 },
  { metric: "Assets", score: 78 },
  { metric: "Patrol", score: 84 },
  { metric: "Tasks", score: 74 },
  { metric: "Plantation", score: 71 },
  { metric: "Compliance", score: 82 },
];

const trendData = [
  { month: "Jan", score: 79 }, { month: "Feb", score: 77 }, { month: "Mar", score: 75 },
  { month: "Apr", score: 76 }, { month: "May", score: 74 }, { month: "Jun", score: 74 },
];

const executiveBriefing = [
  {
    category: "Division Performance Summary",
    emoji: "📊",
    content: "Bolangir Division achieved a composite performance score of 74/100 this week — marginally below the 78 target. Patrol effectiveness leads at 84%, while nursery health at 69% remains the primary concern requiring immediate intervention.",
    status: "warning",
  },
  {
    category: "Risk Assessment",
    emoji: "⚠️",
    content: "2 nurseries are critically below survival threshold. 3 critical road assets flagged for immediate repair. Sonepur range has low patrol coverage at 68%. Risk of monsoon-season readiness gap is HIGH.",
    status: "critical",
  },
  {
    category: "Asset Health Summary",
    emoji: "🏗️",
    content: "78% of 3,128 assets are in good condition. 38 assets require maintenance this week. Watch Tower WT-203 and Road RF-RD-048 are priority concerns. Inspection backlog: 98 assets.",
    status: "good",
  },
  {
    category: "Patrol Effectiveness",
    emoji: "🥾",
    content: "Division achieved 84% patrol coverage against 80% target. Titilagarh (92%) and Barpali (88%) are top performers. Sonepur Range needs urgent attention at 68%.",
    status: "good",
  },
  {
    category: "Plantation Progress",
    emoji: "🌳",
    content: "Division is at 71% of monsoon plantation readiness target (95% by July 1). 14 sites not yet prepared. Seedling dispatch from Barpali nursery on track.",
    status: "warning",
  },
];

const statusCfg: Record<string, { bg: string; color: string; border: string }> = {
  good: { bg: "#E8F5ED", color: "#1F6B3A", border: "rgba(31,107,58,0.2)" },
  warning: { bg: "#FFFBEB", color: "#D97706", border: "rgba(217,119,6,0.2)" },
  critical: { bg: "#FEF2F2", color: "#DC2626", border: "rgba(220,38,38,0.2)" },
};

export function AIExecutiveInsights() {
  return (
    <div className="flex flex-col gap-5 p-6 overflow-y-auto h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles size={16} style={{ color: "#1F6B3A" }} />
            <span style={{ fontSize: 11, color: "#1F6B3A", fontWeight: 600 }}>AI Executive Intelligence — Auto-generated weekly brief</span>
          </div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#1F2937" }}>Division Executive Dashboard</h2>
          <p style={{ fontSize: 12, color: "#9CA3AF" }}>Bolangir Forest Division · Week of June 6–12, 2026 · DFO Rajendra Panda</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 rounded-xl px-4 py-2 border" style={{ fontSize: 12, color: "#1F6B3A", borderColor: "rgba(31,107,58,0.2)", background: "#E8F5ED" }}>
            <Download size={13} /> Export Brief
          </button>
        </div>
      </div>

      {/* Division score + pillars */}
      <div className="grid grid-cols-5 gap-4">
        {/* Overall score */}
        <div className="col-span-1 rounded-2xl border p-5 flex flex-col items-center justify-center gap-2" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
          <div style={{ fontSize: 11, color: "#9CA3AF", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em" }}>Division Score</div>
          <div style={{ fontSize: 52, fontWeight: 800, color: divisionScore >= 80 ? "#1F6B3A" : divisionScore >= 65 ? "#D97706" : "#DC2626", lineHeight: 1 }}>{divisionScore}</div>
          <div style={{ fontSize: 11, color: "#9CA3AF" }}>out of 100</div>
          <div className="flex items-center gap-1 rounded-full px-2 py-1" style={{ background: "#FFFBEB" }}>
            <TrendingDown size={10} style={{ color: "#D97706" }} />
            <span style={{ fontSize: 10, color: "#D97706" }}>-4 vs target (78)</span>
          </div>
        </div>

        {/* Pillar cards */}
        {pillars.map((p) => (
          <div key={p.name} className="rounded-2xl border p-4 flex flex-col gap-3" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
            <div className="flex items-center justify-between">
              <div className="rounded-xl flex items-center justify-center" style={{ width: 32, height: 32, background: `${p.color}15` }}>
                <p.icon size={15} style={{ color: p.color }} />
              </div>
              <span style={{ fontSize: 10, color: p.trend > 0 ? "#1F6B3A" : "#DC2626" }}>
                {p.trend > 0 ? "↑" : "↓"}{Math.abs(p.trend)}
              </span>
            </div>
            <div style={{ fontSize: 28, fontWeight: 800, color: "#1F2937", lineHeight: 1 }}>{p.score}</div>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#4B5563" }}>{p.name}</div>
            <div style={{ height: 4, background: "#F0F4F1", borderRadius: 2, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${p.score}%`, background: p.color, borderRadius: 2 }} />
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-2 gap-5">
        {/* Radar */}
        <div className="rounded-xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937", marginBottom: 4 }}>Division Performance Radar</div>
          <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 8 }}>6 operational dimensions</div>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(31,107,58,0.1)" />
              <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10, fill: "#9CA3AF" }} />
              <Radar name="Score" dataKey="score" stroke="#1F6B3A" fill="#1F6B3A" fillOpacity={0.2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Score trend */}
        <div className="rounded-xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>Division Score Trend</div>
              <div style={{ fontSize: 11, color: "#9CA3AF" }}>6-month historical view</div>
            </div>
            <div className="flex items-center gap-1 rounded-lg px-2 py-0.5" style={{ background: "#FEF2F2" }}>
              <TrendingDown size={10} style={{ color: "#DC2626" }} />
              <span style={{ fontSize: 10, color: "#DC2626" }}>-5 vs Jan 2026</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={170}>
            <AreaChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(31,107,58,0.06)" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 90]} tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} />
              <Area type="monotone" dataKey="score" stroke="#1F6B3A" fill="#E8F5ED" strokeWidth={2} name="Division Score" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Executive briefing sections */}
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937", marginBottom: 10 }}>
          <Sparkles size={14} style={{ color: "#1F6B3A", display: "inline", marginRight: 6 }} />
          AI-Generated Executive Briefing
        </div>
        <div className="grid grid-cols-1 gap-3">
          {executiveBriefing.map((b) => {
            const cfg = statusCfg[b.status];
            return (
              <div key={b.category} className="rounded-xl border p-4" style={{ background: cfg.bg, borderColor: cfg.border }}>
                <div className="flex items-center gap-2 mb-2">
                  <span style={{ fontSize: 16 }}>{b.emoji}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: cfg.color }}>{b.category}</span>
                  <span className="ml-auto rounded-full px-2 py-0.5" style={{ fontSize: 9, background: "rgba(255,255,255,0.7)", color: cfg.color }}>{b.status}</span>
                </div>
                <div style={{ fontSize: 12, color: "#374151", lineHeight: 1.65 }}>{b.content}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
