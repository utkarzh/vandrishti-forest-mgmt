import { useState } from "react";
import {
  MessageSquare, FileText, Lightbulb, Database, TrendingUp, Sparkles,
  TreePine, Package, Shield, CheckSquare, Map, ArrowRight, Zap,
  Brain, AlertTriangle, Clock,
} from "lucide-react";
import { recommendations } from "./aiData";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

const kpis = [
  { label: "Questions Today", value: "184", icon: MessageSquare, color: "#2563EB", bg: "#EFF6FF", trend: "+23 vs yesterday" },
  { label: "Reports Generated", value: "32", icon: FileText, color: "#7C3AED", bg: "#FAF5FF", trend: "+8 this week" },
  { label: "Insights Created", value: "61", icon: Lightbulb, color: "#D97706", bg: "#FFFBEB", trend: "proactive alerts" },
  { label: "Data Sources Indexed", value: "8,412", icon: Database, color: "#1F6B3A", bg: "#E8F5ED", trend: "42 nurseries, 3K+ assets" },
  { label: "Pending Recommendations", value: "17", icon: TrendingUp, color: "#DC2626", bg: "#FEF2F2", trend: "5 critical" },
];

const quickActions = [
  { label: "Generate Weekly Division Summary", icon: FileText, color: "#1F6B3A", bg: "#E8F5ED", module: "chat", query: "Generate weekly division summary" },
  { label: "Show Assets Requiring Maintenance", icon: Package, color: "#2563EB", bg: "#EFF6FF", module: "assets", query: "" },
  { label: "Analyze Nursery Performance", icon: TreePine, color: "#2E8B57", bg: "#E8F5ED", module: "nursery", query: "" },
  { label: "Review Patrol Coverage", icon: Shield, color: "#7C3AED", bg: "#FAF5FF", module: "gis", query: "" },
  { label: "Summarize Pending Tasks", icon: CheckSquare, color: "#DC2626", bg: "#FEF2F2", module: "chat", query: "Summarize overdue tasks by range" },
  { label: "Forecast Plantation Readiness", icon: TrendingUp, color: "#D97706", bg: "#FFFBEB", module: "predictive", query: "" },
];

const usageData = [
  { hour: "6AM", queries: 4 }, { hour: "8AM", queries: 18 }, { hour: "10AM", queries: 34 },
  { hour: "12PM", queries: 28 }, { hour: "2PM", queries: 41 }, { hour: "4PM", queries: 29 },
  { hour: "6PM", queries: 22 }, { hour: "8PM", queries: 8 },
];

const modelStatus = [
  { name: "Qwen 2.5 72B", role: "Primary LLM", status: "online", latency: "1.2s" },
  { name: "Gemma 3 27B", role: "Document Analysis", status: "online", latency: "0.9s" },
  { name: "Llama 3.3 70B", role: "Report Generation", status: "online", latency: "1.8s" },
  { name: "RAG Engine", role: "Knowledge Retrieval", status: "online", latency: "0.3s" },
];

const priorityColors: Record<string, { bg: string; color: string }> = {
  critical: { bg: "#FEF2F2", color: "#DC2626" },
  high: { bg: "#FFFBEB", color: "#D97706" },
  medium: { bg: "#EFF6FF", color: "#2563EB" },
};

interface AIHomeDashboardProps {
  onNavigate: (module: string, query?: string) => void;
  role: string;
}

export function AIHomeDashboard({ onNavigate, role }: AIHomeDashboardProps) {
  const [lang, setLang] = useState<"en" | "or">("en");

  const greeting = lang === "en"
    ? `Good Morning, ${role === "DFO" ? "Divisional Forest Officer" : role}`
    : `ଶୁଭ ସକାଳ, ${role === "DFO" ? "ଡିଭିଜନ ବନ ଅଧିକାରୀ" : role}`;

  return (
    <div className="flex flex-col gap-5 p-6 overflow-y-auto h-full">
      {/* Header with greeting */}
      <div className="flex items-center justify-between">
        <div>
          <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 2 }}>VanDrishti AI · Bolangir Forest Division</div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#1F2937" }}>{greeting}</h2>
          <p style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>
            {lang === "en"
              ? "Your AI-powered decision support platform is ready. Here's what needs your attention today."
              : "ଆପଣଙ୍କ AI ନିଷ୍ପତ୍ତି ସହାୟତା ପ୍ଲାଟଫର୍ମ ପ୍ରସ୍ତୁତ ।"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg border overflow-hidden" style={{ borderColor: "rgba(31,107,58,0.15)" }}>
            {(["en", "or"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className="px-3 py-1.5 transition-colors"
                style={{ fontSize: 11, background: lang === l ? "#1F6B3A" : "#fff", color: lang === l ? "#fff" : "#6B7280" }}
              >
                {l === "en" ? "English" : "ଓଡ଼ିଆ"}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5 rounded-xl px-3 py-1.5" style={{ background: "#E8F5ED" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#1F6B3A" }} />
            <span style={{ fontSize: 11, color: "#1F6B3A", fontWeight: 600 }}>All models online</span>
          </div>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-5 gap-3">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-xl border p-4 flex flex-col gap-2" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
            <div className="flex items-center justify-between">
              <div className="rounded-lg flex items-center justify-center" style={{ width: 32, height: 32, background: k.bg }}>
                <k.icon size={15} style={{ color: k.color }} />
              </div>
              <Sparkles size={11} style={{ color: "#D1D5DB" }} />
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, color: "#1F2937", lineHeight: 1 }}>{k.value}</div>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#4B5563" }}>{k.label}</div>
            <div style={{ fontSize: 10, color: "#9CA3AF" }}>{k.trend}</div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 10 }}>Suggested Actions</div>
        <div className="grid grid-cols-3 gap-3">
          {quickActions.map((a) => (
            <button
              key={a.label}
              onClick={() => onNavigate(a.module, a.query)}
              className="flex items-center gap-3 rounded-2xl border p-4 text-left hover:shadow-md transition-all group"
              style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}
            >
              <div className="rounded-xl flex items-center justify-center shrink-0" style={{ width: 40, height: 40, background: a.bg }}>
                <a.icon size={18} style={{ color: a.color }} />
              </div>
              <div className="flex-1">
                <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937", lineHeight: 1.4 }}>{a.label}</div>
              </div>
              <ArrowRight size={14} style={{ color: "#D1D5DB" }} className="group-hover:translate-x-1 transition-transform" />
            </button>
          ))}
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Usage chart */}
        <div className="rounded-xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937", marginBottom: 8 }}>Today's Query Activity</div>
          <ResponsiveContainer width="100%" height={100}>
            <BarChart data={usageData} barSize={10}>
              <XAxis dataKey="hour" tick={{ fontSize: 9, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ fontSize: 10, borderRadius: 6 }} />
              <Bar dataKey="queries" fill="#1F6B3A" radius={[3, 3, 0, 0]} name="Queries" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recommendations */}
        <div className="rounded-xl border p-4 flex flex-col gap-3" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
          <div className="flex items-center justify-between">
            <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>AI Recommendations</div>
            <span className="rounded-full px-1.5 py-0.5" style={{ fontSize: 9, background: "#FEF2F2", color: "#DC2626" }}>{recommendations.filter(r => r.priority === "critical").length} critical</span>
          </div>
          {recommendations.slice(0, 3).map((r) => {
            const pc = priorityColors[r.priority];
            return (
              <div key={r.id} className="flex items-start gap-2 rounded-lg p-2" style={{ background: pc.bg }}>
                <AlertTriangle size={11} style={{ color: pc.color, flexShrink: 0, marginTop: 1 }} />
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#1F2937" }}>{r.title}</div>
                  <div style={{ fontSize: 10, color: "#6B7280" }}>{r.desc.substring(0, 50)}...</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Model status */}
        <div className="rounded-xl border p-4 flex flex-col gap-3" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>On-Premise AI Models</div>
          {modelStatus.map((m) => (
            <div key={m.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#1F6B3A" }} />
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#1F2937" }}>{m.name}</div>
                  <div style={{ fontSize: 9, color: "#9CA3AF" }}>{m.role}</div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Clock size={9} style={{ color: "#9CA3AF" }} />
                <span style={{ fontSize: 10, color: "#6B7280" }}>{m.latency}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
