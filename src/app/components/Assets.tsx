import { useState } from "react";
import { Search, Plus, Package, Truck, Building, Radio, AlertTriangle, Eye, Edit, Filter } from "lucide-react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const categories = [
  { id: "all", label: "All Assets", icon: Package, count: 3128 },
  { id: "road", label: "Roads & Paths", icon: Truck, count: 842 },
  { id: "building", label: "Buildings", icon: Building, count: 614 },
  { id: "vehicle", label: "Vehicles", icon: Truck, count: 286 },
  { id: "equipment", label: "Equipment", icon: Radio, count: 1386 },
];

const assets = [
  { id: "RF-RD-048", name: "Barpali-Padampur Forest Road", category: "road", condition: "critical", location: "Barpali Range", lastInspected: "May 15, 2026", value: "₹48.2L", notes: "Major cracks, unsafe for heavy vehicles" },
  { id: "RF-CH-089", name: "Checkpost — Salebhata Gate 2", category: "building", condition: "maintenance", location: "Salebhata Range", lastInspected: "May 28, 2026", value: "₹12.4L", notes: "Roof repair pending 12 days" },
  { id: "RF-VH-024", name: "Patrol Vehicle — OD 12 F 8842", category: "vehicle", condition: "good", location: "Titilagarh Range", lastInspected: "Jun 5, 2026", value: "₹8.6L", notes: "Annual service due in 2 weeks" },
  { id: "RF-EQ-201", name: "Water Pump — Sonepur Nursery", category: "equipment", condition: "fair", location: "Sonepur Range", lastInspected: "Jun 1, 2026", value: "₹2.1L", notes: "Performance degraded by 15%" },
  { id: "RF-BL-112", name: "Forest Rest House — Padampur", category: "building", condition: "good", location: "Padampur Range", lastInspected: "Jun 9, 2026", value: "₹24.8L", notes: "Recently painted, good condition" },
  { id: "RF-RD-201", name: "Titilagarh Internal Forest Road", category: "road", condition: "critical", location: "Titilagarh Range", lastInspected: "May 20, 2026", value: "₹31.6L", notes: "Bridge section damaged" },
  { id: "RF-EQ-088", name: "Drone — Survey Unit 3", category: "equipment", condition: "good", location: "HQ", lastInspected: "Jun 10, 2026", value: "₹6.4L", notes: "Fully operational" },
  { id: "RF-VH-036", name: "Ambulance — Division HQ", category: "vehicle", condition: "maintenance", location: "Redhakhol HQ", lastInspected: "Jun 3, 2026", value: "₹9.2L", notes: "Engine service in progress" },
];

const conditionConfig = {
  good: { bg: "#E8F5ED", color: "#1F6B3A", label: "Good" },
  fair: { bg: "#FFFBEB", color: "#D97706", label: "Fair" },
  maintenance: { bg: "#FFF3E0", color: "#EA580C", label: "Maintenance" },
  critical: { bg: "#FEF2F2", color: "#DC2626", label: "Critical" },
};

const donutData = [
  { name: "Good", value: 1840, color: "#1F6B3A" },
  { name: "Fair", value: 840, color: "#D4A017" },
  { name: "Maintenance", value: 328, color: "#EA580C" },
  { name: "Critical", value: 120, color: "#DC2626" },
];

export function Assets() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = assets.filter((a) => {
    const mc = activeCategory === "all" || a.category === activeCategory;
    const ms = !search || a.name.toLowerCase().includes(search.toLowerCase()) || a.id.toLowerCase().includes(search.toLowerCase());
    return mc && ms;
  });

  return (
    <div className="flex flex-col h-full overflow-y-auto p-6 gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "#1F2937" }}>Asset Management</h1>
          <p style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>3,128 assets across Redhakhol Division</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 rounded-xl px-4 py-2 border" style={{ fontSize: 13, color: "#1F6B3A", borderColor: "rgba(31,107,58,0.25)", background: "#F0F8F3" }}>
            <AlertTriangle size={14} />
            12 Alerts
          </button>
          <button className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-white" style={{ background: "linear-gradient(135deg,#1F6B3A,#2E8B57)", fontSize: 13 }}>
            <Plus size={15} />
            Register Asset
          </button>
        </div>
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 280px" }}>
        <div className="flex flex-col gap-4">
          {/* Category tabs */}
          <div className="flex gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className="flex items-center gap-2 rounded-xl px-3 py-2 border transition-all"
                style={{
                  fontSize: 12,
                  background: activeCategory === cat.id ? "#E8F5ED" : "#fff",
                  color: activeCategory === cat.id ? "#1F6B3A" : "#6B7280",
                  borderColor: activeCategory === cat.id ? "rgba(31,107,58,0.3)" : "rgba(31,107,58,0.1)",
                  fontWeight: activeCategory === cat.id ? 600 : 400,
                }}
              >
                <cat.icon size={13} />
                {cat.label}
                <span className="rounded-full px-1.5 py-0.5 ml-1" style={{ fontSize: 10, background: activeCategory === cat.id ? "rgba(31,107,58,0.15)" : "#F3F4F6", color: activeCategory === cat.id ? "#1F6B3A" : "#9CA3AF" }}>
                  {cat.count.toLocaleString()}
                </span>
              </button>
            ))}
          </div>

          {/* Search & filter */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-xl px-3 py-2 border flex-1" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.15)" }}>
              <Search size={14} style={{ color: "#9CA3AF" }} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or ID..."
                className="flex-1 bg-transparent outline-none"
                style={{ fontSize: 13, color: "#4B5563" }}
              />
            </div>
            <button className="flex items-center gap-1.5 rounded-xl px-3 py-2 border" style={{ fontSize: 12, color: "#6B7280", borderColor: "rgba(31,107,58,0.15)", background: "#fff" }}>
              <Filter size={13} />
              Filter
            </button>
          </div>

          {/* Asset table */}
          <div className="rounded-2xl border overflow-hidden" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <table className="w-full">
              <thead>
                <tr style={{ background: "#FAFAFA", borderBottom: "1px solid rgba(31,107,58,0.08)" }}>
                  {["Asset ID", "Name", "Category", "Location", "Condition", "Last Inspected", "Value", ""].map((h) => (
                    <th key={h} className="text-left px-4 py-3" style={{ fontSize: 11, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((asset) => {
                  const cc = conditionConfig[asset.condition as keyof typeof conditionConfig];
                  return (
                    <tr key={asset.id} className="hover:bg-green-50 cursor-pointer transition-colors" style={{ borderBottom: "1px solid rgba(31,107,58,0.05)" }}>
                      <td className="px-4 py-3" style={{ fontSize: 12, color: "#9CA3AF", fontFamily: "monospace" }}>{asset.id}</td>
                      <td className="px-4 py-3">
                        <div style={{ fontSize: 13, fontWeight: 500, color: "#1F2937" }}>{asset.name}</div>
                        <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 1 }}>{asset.notes}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="rounded-full px-2 py-0.5" style={{ fontSize: 11, background: "#F0F4F1", color: "#4B5563", textTransform: "capitalize" }}>
                          {asset.category}
                        </span>
                      </td>
                      <td className="px-4 py-3" style={{ fontSize: 12, color: "#6B7280" }}>{asset.location}</td>
                      <td className="px-4 py-3">
                        <span className="rounded-full px-2 py-0.5" style={{ fontSize: 11, background: cc.bg, color: cc.color }}>
                          {cc.label}
                        </span>
                      </td>
                      <td className="px-4 py-3" style={{ fontSize: 12, color: "#6B7280" }}>{asset.lastInspected}</td>
                      <td className="px-4 py-3" style={{ fontSize: 12, fontWeight: 500, color: "#1F2937" }}>{asset.value}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          <button className="p-1.5 rounded-lg hover:bg-green-100 transition-colors">
                            <Eye size={13} style={{ color: "#1F6B3A" }} />
                          </button>
                          <button className="p-1.5 rounded-lg hover:bg-green-100 transition-colors">
                            <Edit size={13} style={{ color: "#6B7280" }} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right panel */}
        <div className="flex flex-col gap-4">
          {/* Condition donut */}
          <div className="rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Condition Overview</div>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={donutData} cx="50%" cy="50%" innerRadius={45} outerRadius={72} dataKey="value" stroke="none">
                  {donutData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: number) => [v, "Assets"]} contentStyle={{ fontSize: 11, borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-2 mt-2">
              {donutData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="rounded-full" style={{ width: 8, height: 8, background: item.color }} />
                    <span style={{ fontSize: 12, color: "#6B7280" }}>{item.name}</span>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{item.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Critical alerts */}
          <div className="rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>
              Critical Assets
            </div>
            <div className="flex flex-col gap-2">
              {assets.filter((a) => a.condition === "critical").map((a) => (
                <div key={a.id} className="rounded-xl p-3 border" style={{ background: "#FEF2F2", borderColor: "#FECACA" }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: "#1F2937" }}>{a.name}</div>
                  <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2 }}>{a.id} · {a.location}</div>
                  <div style={{ fontSize: 11, color: "#DC2626", marginTop: 4 }}>{a.notes}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Maintenance schedule */}
          <div className="rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Upcoming Maintenance</div>
            {[
              { asset: "14 Vehicles", date: "Jun 14-18", type: "Scheduled service" },
              { asset: "Checkpost Lights", date: "Jun 20", type: "Electrical inspection" },
              { asset: "Water Pumps ×4", date: "Jun 25", type: "Seasonal check" },
            ].map((m, i) => (
              <div key={i} className="flex items-start gap-3 py-2 border-b last:border-0" style={{ borderColor: "rgba(31,107,58,0.06)" }}>
                <div className="rounded-full mt-1" style={{ width: 6, height: 6, background: "#D4A017", flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 12, fontWeight: 500, color: "#1F2937" }}>{m.asset}</div>
                  <div style={{ fontSize: 11, color: "#6B7280" }}>{m.type} · {m.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
