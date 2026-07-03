import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { TreePine, Droplets, Flame, Eye, Wind, Thermometer, TrendingUp, TrendingDown } from "lucide-react";

const forestCoverTrend = [
  { year: "2019", cover: 118200 },
  { year: "2020", cover: 119400 },
  { year: "2021", cover: 120800 },
  { year: "2022", cover: 121600 },
  { year: "2023", cover: 122900 },
  { year: "2024", cover: 124000 },
];

const plantationGrowth = [
  { month: "Jan", planted: 28000, survived: 24000 },
  { month: "Feb", planted: 32000, survived: 27500 },
  { month: "Mar", planted: 45000, survived: 38000 },
  { month: "Apr", planted: 52000, survived: 44000 },
  { month: "May", planted: 48000, survived: 41000 },
  { month: "Jun", planted: 44000, survived: 38000 },
];

const waterBodyStatus = [
  { name: "Tank T-01 (Redhakhol)", type: "Tank", level: 72, quality: "Good", lastCheck: "2 days ago" },
  { name: "Dam D-04 (Charmal)", type: "Check Dam", level: 88, quality: "Good", lastCheck: "1 day ago" },
  { name: "Pond P-08 (Badbahal)", type: "Pond", level: 45, quality: "Fair", lastCheck: "5 days ago" },
  { name: "Reservoir R-02 (Naktideul)", type: "Reservoir", level: 91, quality: "Excellent", lastCheck: "Today" },
  { name: "Nala N-12 (Jujumura)", type: "Nala", level: 28, quality: "Low", lastCheck: "3 days ago" },
];

const weatherData = [
  { day: "Mon", temp: 32, humidity: 62, fwi: 12 },
  { day: "Tue", temp: 35, humidity: 55, fwi: 18 },
  { day: "Wed", temp: 38, humidity: 48, fwi: 28 },
  { day: "Thu", temp: 36, humidity: 52, fwi: 22 },
  { day: "Fri", temp: 33, humidity: 60, fwi: 15 },
  { day: "Sat", temp: 31, humidity: 68, fwi: 10 },
  { day: "Sun", temp: 30, humidity: 72, fwi: 8 },
];

const elephantMovements = [
  { id: "EL-04", location: "Sector R-8 (Redhakhol)", direction: "North", sighted: "Today 06:30", herd: 12, alert: true },
  { id: "EL-07", location: "Sector B-3 (Badbahal)", direction: "East", sighted: "Yesterday 20:00", herd: 8, alert: false },
  { id: "EL-12", location: "Sector N-5 (Naktideul)", direction: "West", sighted: "Today 04:00", herd: 22, alert: true },
];

const kpis = [
  { label: "Forest Cover", value: "1,24,000 Ha", trend: "+1,100 Ha", dir: "up", color: "#1F6B3A", bg: "#E8F5ED", icon: TreePine },
  { label: "Plantation Growth", value: "88%", trend: "+4% survival", dir: "up", color: "#059669", bg: "#ECFDF5", icon: TrendingUp },
  { label: "Water Bodies", value: "64", trend: "48 healthy", dir: "up", color: "#0284C7", bg: "#E0F2FE", icon: Droplets },
  { label: "Fire Risk Index", value: "22", trend: "Moderate", dir: "down", color: "#DC2626", bg: "#FEF2F2", icon: Flame },
  { label: "Wildlife Events", value: "38", trend: "3 high risk", dir: "down", color: "#8B5CF6", bg: "#F5F3FF", icon: Eye },
  { label: "Elephant Herds", value: "3", trend: "2 near villages", dir: "down", color: "#F59E0B", bg: "#FFFBEB", icon: Eye },
];

function WaterLevelBar({ level }: { level: number }) {
  const color = level >= 70 ? "#1F6B3A" : level >= 40 ? "#F59E0B" : "#DC2626";
  return (
    <div className="flex items-center gap-2">
      <div className="rounded-full flex-1" style={{ height: 6, background: "#F3F4F6" }}>
        <div style={{ width: `${level}%`, height: "100%", background: color, borderRadius: 999 }} />
      </div>
      <span style={{ fontSize: 11, fontWeight: 600, color }}>{level}%</span>
    </div>
  );
}

export function EnvironmentalMonitoring() {
  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-6">
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>Environmental Monitoring</div>
          <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Forest cover · Plantation · Water bodies · Fire risk · Wildlife tracking</div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-6 gap-3">
          {kpis.map((k, i) => {
            const Icon = k.icon;
            return (
              <div key={i} className="rounded-xl p-4" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div className="rounded-lg p-2 mb-2 w-fit" style={{ background: k.bg }}>
                  <Icon size={14} style={{ color: k.color }} />
                </div>
                <div style={{ fontSize: 16, fontWeight: 800, color: "#111827" }}>{k.value}</div>
                <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 2 }}>{k.label}</div>
                <div className="flex items-center gap-1 mt-1">
                  {k.dir === "up" ? <TrendingUp size={9} style={{ color: "#10B981" }} /> : <TrendingDown size={9} style={{ color: "#EF4444" }} />}
                  <span style={{ fontSize: 10, color: k.dir === "up" ? "#10B981" : "#EF4444", fontWeight: 500 }}>{k.trend}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Forest Cover + Plantation */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>Forest Cover Growth (Ha) — 6 Year Trend</div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={forestCoverTrend} margin={{ left: -10 }}>
                <defs>
                  <linearGradient id="gForest" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1F6B3A" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#1F6B3A" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="year" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
                <Tooltip formatter={(v: number) => [`${v.toLocaleString()} Ha`, "Forest Cover"]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Area type="monotone" dataKey="cover" stroke="#1F6B3A" fill="url(#gForest)" strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>Plantation Growth & Survival</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={plantationGrowth} margin={{ left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
                <Tooltip formatter={(v: number) => [`${(v / 1000).toFixed(1)}K`]} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="planted" name="Planted" fill="#3B82F6" radius={[3, 3, 0, 0]} />
                <Bar dataKey="survived" name="Survived" fill="#1F6B3A" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Water Bodies + Fire Weather + Elephant */}
        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div className="flex items-center gap-2 mb-4">
              <Droplets size={15} style={{ color: "#0284C7" }} />
              <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Water Body Status</span>
            </div>
            <div className="space-y-4">
              {waterBodyStatus.map((wb, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1">
                    <span style={{ fontSize: 12, fontWeight: 500, color: "#374151" }}>{wb.name.split("(")[0].trim()}</span>
                    <span style={{ fontSize: 10, color: "#9CA3AF" }}>{wb.lastCheck}</span>
                  </div>
                  <WaterLevelBar level={wb.level} />
                  <span style={{ fontSize: 10, color: "#6B7280", marginTop: 2, display: "block" }}>{wb.type} · {wb.quality}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div className="flex items-center gap-2 mb-4">
              <Flame size={15} style={{ color: "#DC2626" }} />
              <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Fire Weather Index</span>
            </div>
            <ResponsiveContainer width="100%" height={140}>
              <AreaChart data={weatherData} margin={{ left: -30 }}>
                <defs>
                  <linearGradient id="gFWI" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#DC2626" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#DC2626" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                <Area type="monotone" dataKey="fwi" stroke="#DC2626" fill="url(#gFWI)" strokeWidth={2} name="Fire Weather Index" />
              </AreaChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-3">
              <div className="rounded-lg p-2 text-center" style={{ background: "#FEF2F2" }}>
                <Thermometer size={14} style={{ color: "#DC2626", margin: "0 auto 4px" }} />
                <div style={{ fontSize: 16, fontWeight: 700, color: "#DC2626" }}>36°C</div>
                <div style={{ fontSize: 10, color: "#9CA3AF" }}>Avg Temp</div>
              </div>
              <div className="rounded-lg p-2 text-center" style={{ background: "#EFF6FF" }}>
                <Wind size={14} style={{ color: "#3B82F6", margin: "0 auto 4px" }} />
                <div style={{ fontSize: 16, fontWeight: 700, color: "#3B82F6" }}>58%</div>
                <div style={{ fontSize: 10, color: "#9CA3AF" }}>Humidity</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div className="flex items-center gap-2 mb-4">
              <span style={{ fontSize: 16 }}>🐘</span>
              <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>Elephant Movement Alerts</span>
            </div>
            <div className="space-y-3">
              {elephantMovements.map((e) => (
                <div key={e.id} className="p-3 rounded-lg" style={{ background: e.alert ? "#FFFBEB" : "#FAFAFA", border: `1px solid ${e.alert ? "#FDE68A" : "#F3F4F6"}` }}>
                  <div className="flex items-center justify-between">
                    <span style={{ fontSize: 12, fontWeight: 700, color: e.alert ? "#D97706" : "#374151" }}>{e.id}</span>
                    {e.alert && <span style={{ fontSize: 10, background: "#FEF2F2", color: "#DC2626", padding: "1px 6px", borderRadius: 20, fontWeight: 600 }}>ALERT</span>}
                  </div>
                  <div style={{ fontSize: 12, color: "#374151", marginTop: 4 }}>{e.location}</div>
                  <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2 }}>
                    Herd: {e.herd} · Moving {e.direction} · {e.sighted}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 p-2 rounded-lg" style={{ background: "#FEF2F2", border: "1px solid #FECACA" }}>
              <div style={{ fontSize: 11, color: "#DC2626", fontWeight: 500 }}>
                🐘 2 herds near village boundaries — alert communities
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
