import { useState } from "react";
import {
  CheckSquare, Clock, AlertTriangle, ShieldCheck, TrendingUp, Zap,
  BarChart3, ArrowUpRight, ArrowDownRight, RefreshCw,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend,
} from "recharts";
import { TASKS, categoryIcons } from "./taskData";

const weeklyData = [
  { day: "Mon", created: 18, completed: 12 },
  { day: "Tue", created: 24, completed: 19 },
  { day: "Wed", created: 15, completed: 22 },
  { day: "Thu", created: 31, completed: 27 },
  { day: "Fri", created: 22, completed: 18 },
  { day: "Sat", created: 8, completed: 14 },
  { day: "Sun", created: 5, completed: 8 },
];

const trendData = [
  { week: "W1", rate: 72 }, { week: "W2", rate: 78 }, { week: "W3", rate: 74 }, { week: "W4", rate: 83 },
];

const categoryData = [
  { name: "Patrolling", value: 34, color: "#1F6B3A" },
  { name: "Nursery", value: 22, color: "#2E8B57" },
  { name: "Inspection", value: 18, color: "#2563EB" },
  { name: "Fire", value: 12, color: "#DC2626" },
  { name: "Elephant", value: 8, color: "#7C3AED" },
  { name: "Others", value: 16, color: "#9CA3AF" },
];

const rangePerf = [
  { range: "Barpali", completion: 84, overdue: 3 },
  { range: "Sonepur", completion: 71, overdue: 6 },
  { range: "Titilagarh", completion: 90, overdue: 1 },
  { range: "Padampur", completion: 77, overdue: 4 },
  { range: "Salebhata", completion: 65, overdue: 7 },
];

const kpis = [
  { label: "Open Tasks", value: 178, trend: +12, icon: CheckSquare, color: "#2563EB", bg: "#EFF6FF", sub: "across all ranges" },
  { label: "Due Today", value: 24, trend: -3, icon: Clock, color: "#D97706", bg: "#FFFBEB", sub: "action needed" },
  { label: "Overdue", value: 12, trend: +2, icon: AlertTriangle, color: "#DC2626", bg: "#FEF2F2", sub: "immediate attention" },
  { label: "Completed This Week", value: 431, trend: +34, icon: TrendingUp, color: "#1F6B3A", bg: "#E8F5ED", sub: "excellent progress" },
  { label: "Pending Verification", value: 31, trend: -5, icon: ShieldCheck, color: "#7C3AED", bg: "#FAF5FF", sub: "awaiting review" },
  { label: "Critical", value: 7, trend: +1, icon: Zap, color: "#B91C1C", bg: "#FEF2F2", sub: "escalated tasks" },
];

const recentActivity = [
  { time: "09:42", text: "T012 Emergency task raised — Compartment C-45", type: "critical" },
  { time: "09:15", text: "T009 Watch Tower WT-017 submitted for verification", type: "submitted" },
  { time: "08:50", text: "T007 Monthly plantation report verified by DFO", type: "verified" },
  { time: "08:30", text: "T010 Elephant monitoring — camera trap deployed", type: "progress" },
  { time: "08:00", text: "T004 Patrol route update completed — Padampur East", type: "completed" },
];

export function TaskDashboard() {
  const [period, setPeriod] = useState<"today" | "week" | "month">("week");

  return (
    <div className="flex flex-col gap-5 p-6 overflow-y-auto h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: "#1F2937" }}>Task Dashboard</h2>
          <p style={{ fontSize: 12, color: "#6B7280" }}>Bolangir Forest Division — real-time operational overview</p>
        </div>
        <div className="flex items-center gap-2">
          {(["today", "week", "month"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className="px-3 py-1.5 rounded-lg border transition-all"
              style={{
                fontSize: 12,
                background: period === p ? "#E8F5ED" : "#fff",
                color: period === p ? "#1F6B3A" : "#6B7280",
                borderColor: period === p ? "rgba(31,107,58,0.3)" : "rgba(31,107,58,0.1)",
                fontWeight: period === p ? 600 : 400,
              }}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border" style={{ fontSize: 12, color: "#6B7280", borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
            <RefreshCw size={12} /> Refresh
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-6 gap-3">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-xl border p-4 flex flex-col gap-2" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
            <div className="flex items-center justify-between">
              <div className="rounded-lg flex items-center justify-center" style={{ width: 32, height: 32, background: k.bg }}>
                <k.icon size={15} style={{ color: k.color }} />
              </div>
              <span className="flex items-center gap-0.5" style={{ fontSize: 10, color: k.trend > 0 ? "#DC2626" : "#1F6B3A" }}>
                {k.trend > 0 ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                {Math.abs(k.trend)}
              </span>
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, color: "#1F2937", lineHeight: 1 }}>{k.value}</div>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#4B5563" }}>{k.label}</div>
            <div style={{ fontSize: 10, color: "#9CA3AF" }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Weekly task activity */}
        <div className="col-span-2 rounded-xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Weekly Task Activity</div>
              <div style={{ fontSize: 11, color: "#9CA3AF" }}>Tasks created vs completed this week</div>
            </div>
            <BarChart3 size={16} style={{ color: "#9CA3AF" }} />
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={weeklyData} barSize={10} barGap={3}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(31,107,58,0.06)" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid rgba(31,107,58,0.15)" }} />
              <Bar dataKey="created" fill="#93C5FD" radius={[3, 3, 0, 0]} name="Created" />
              <Bar dataKey="completed" fill="#1F6B3A" radius={[3, 3, 0, 0]} name="Completed" />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-1.5"><div style={{ width: 10, height: 10, borderRadius: 2, background: "#93C5FD" }} /><span style={{ fontSize: 11, color: "#6B7280" }}>Created</span></div>
            <div className="flex items-center gap-1.5"><div style={{ width: 10, height: 10, borderRadius: 2, background: "#1F6B3A" }} /><span style={{ fontSize: 11, color: "#6B7280" }}>Completed</span></div>
          </div>
        </div>

        {/* Category distribution */}
        <div className="rounded-xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 4 }}>By Category</div>
          <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 12 }}>Task distribution</div>
          <ResponsiveContainer width="100%" height={130}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={35} outerRadius={58} dataKey="value" paddingAngle={2}>
                {categoryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-1 mt-1">
            {categoryData.map((c) => (
              <div key={c.name} className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: c.color }} />
                  <span style={{ fontSize: 10, color: "#6B7280" }}>{c.name}</span>
                </div>
                <span style={{ fontSize: 10, fontWeight: 600, color: "#4B5563" }}>{c.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Range performance */}
        <div className="col-span-2 rounded-xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 4 }}>Range-wise Performance</div>
          <div style={{ fontSize: 11, color: "#9CA3AF", marginBottom: 12 }}>Task completion rate by range</div>
          <div className="flex flex-col gap-3">
            {rangePerf.map((r) => (
              <div key={r.range} className="flex items-center gap-3">
                <div style={{ width: 80, fontSize: 12, color: "#4B5563", flexShrink: 0 }}>{r.range}</div>
                <div className="flex-1 rounded-full overflow-hidden" style={{ height: 8, background: "#F0F4F1" }}>
                  <div className="h-full rounded-full" style={{ width: `${r.completion}%`, background: r.completion >= 80 ? "#1F6B3A" : r.completion >= 70 ? "#D97706" : "#DC2626" }} />
                </div>
                <div style={{ width: 32, fontSize: 12, fontWeight: 600, color: "#4B5563", textAlign: "right" }}>{r.completion}%</div>
                <div style={{ fontSize: 10, color: "#DC2626", width: 60 }}>{r.overdue} overdue</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent activity */}
        <div className="rounded-xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Live Activity</div>
          <div className="flex flex-col gap-3">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="rounded-full shrink-0 mt-0.5" style={{ width: 6, height: 6, background: a.type === "critical" ? "#DC2626" : a.type === "verified" ? "#1F6B3A" : a.type === "completed" ? "#2563EB" : "#9CA3AF", marginTop: 5 }} />
                <div>
                  <div style={{ fontSize: 11, color: "#4B5563", lineHeight: 1.4 }}>{a.text}</div>
                  <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 2 }}>{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Completion trend */}
      <div className="rounded-xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Completion Rate Trend</div>
            <div style={{ fontSize: 11, color: "#9CA3AF" }}>4-week rolling average</div>
          </div>
          <div className="flex items-center gap-1 rounded-lg px-2 py-1" style={{ background: "#E8F5ED" }}>
            <TrendingUp size={12} style={{ color: "#1F6B3A" }} />
            <span style={{ fontSize: 11, color: "#1F6B3A", fontWeight: 600 }}>+11% this month</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={80}>
          <LineChart data={trendData}>
            <XAxis dataKey="week" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <YAxis domain={[60, 100]} tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
            <Line type="monotone" dataKey="rate" stroke="#1F6B3A" strokeWidth={2} dot={{ fill: "#1F6B3A", r: 4 }} name="Completion %" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
