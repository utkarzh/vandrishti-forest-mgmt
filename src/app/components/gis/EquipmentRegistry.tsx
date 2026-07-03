import { useState } from "react";
import {
  Laptop, Monitor, Navigation, Plane, Car, Camera, Radio,
  Package, Search, Filter, Plus, Eye, Edit2, Clock,
  AlertTriangle, CheckCircle, Calendar, MapPin, X, Users,
  ChevronDown, Wrench
} from "lucide-react";

type EquipmentType = "Laptop" | "Desktop" | "GPS Device" | "Drone" | "Vehicle" | "Camera" | "Communication" | "Testing";

const equipmentIcons: Record<EquipmentType, typeof Laptop> = {
  Laptop: Laptop,
  Desktop: Monitor,
  "GPS Device": Navigation,
  Drone: Plane,
  Vehicle: Car,
  Camera: Camera,
  Communication: Radio,
  Testing: Package,
};

const equipmentColors: Record<EquipmentType, string> = {
  Laptop: "#3B82F6",
  Desktop: "#8B5CF6",
  "GPS Device": "#10B981",
  Drone: "#F59E0B",
  Vehicle: "#6B7280",
  Camera: "#EF4444",
  Communication: "#0891B2",
  Testing: "#D97706",
};

const equipment = [
  { id: "EQ-2024-0041", name: "Dell Latitude 5540 Rugged", type: "Laptop" as EquipmentType, assignedTo: "RO Pradeep Kumar", location: "Padampur Range Office", condition: "Good", warranty: "Dec 2027", lastMaintenance: "Mar 2026", nextMaintenance: "Sep 2026", status: "Active", serial: "DL5540-X8742" },
  { id: "EQ-2024-0089", name: "Garmin GPSMAP 66i", type: "GPS Device" as EquipmentType, assignedTo: "Guard Arjun Das", location: "Field — Beat 3", condition: "Good", warranty: "Jun 2026", lastMaintenance: "Apr 2026", nextMaintenance: "Oct 2026", status: "Active", serial: "GPX-66I-0089" },
  { id: "EQ-2023-0012", name: "DJI Matrice 350 RTK", type: "Drone" as EquipmentType, assignedTo: "GIS Team", location: "Division HQ", condition: "Fair", warranty: "Aug 2026", lastMaintenance: "May 2026", nextMaintenance: "Aug 2026", status: "Active", serial: "DJI-M350-0012" },
  { id: "EQ-2022-0007", name: "Mahindra Bolero 4WD", type: "Vehicle" as EquipmentType, assignedTo: "ACF Manoj Kumar", location: "Division HQ", condition: "Fair", warranty: "—", lastMaintenance: "Apr 2026", nextMaintenance: "Jul 2026", status: "Active", serial: "MH-M800-0007" },
  { id: "EQ-2024-0056", name: "FLIR Systems E6-XT", type: "Camera" as EquipmentType, assignedTo: "Guard Ravi Kumar", location: "Field — Beat 7", condition: "Good", warranty: "Sep 2027", lastMaintenance: "Feb 2026", nextMaintenance: "Aug 2026", status: "Active", serial: "FLIR-E6-0056" },
  { id: "EQ-2021-0003", name: "Motorola APX 900 Radio", type: "Communication" as EquipmentType, assignedTo: "Guard Suresh Nayak", location: "Field — Beat 1", condition: "Poor", warranty: "Expired", lastMaintenance: "Jan 2026", nextMaintenance: "Overdue", status: "Under Repair", serial: "MOT-APX-0003" },
  { id: "EQ-2023-0034", name: "Topcon GTS-255 Total Station", type: "Testing" as EquipmentType, assignedTo: "Survey Team", location: "Division HQ", condition: "Good", warranty: "Feb 2026", lastMaintenance: "Mar 2026", nextMaintenance: "Sep 2026", status: "Active", serial: "TOP-GTS-0034" },
  { id: "EQ-2020-0001", name: "HP ProDesk 600 G6", type: "Desktop" as EquipmentType, assignedTo: "DFO Office", location: "Division HQ", condition: "Fair", warranty: "Jan 2025", lastMaintenance: "May 2026", nextMaintenance: "Nov 2026", status: "Active", serial: "HP-PRO-0001" },
  { id: "EQ-2024-0102", name: "Garmin GPSMAP 66sr", type: "GPS Device" as EquipmentType, assignedTo: "Guard Binod Patel", location: "Field — Beat 5", condition: "Good", warranty: "Aug 2027", lastMaintenance: "May 2026", nextMaintenance: "Nov 2026", status: "Active", serial: "GPX-66S-0102" },
  { id: "EQ-2023-0067", name: "DJI Mini 3 Pro", type: "Drone" as EquipmentType, assignedTo: "Beat Office — Barpali", location: "Barpali Range Office", condition: "Critical", warranty: "Apr 2026", lastMaintenance: "Dec 2025", nextMaintenance: "Overdue", status: "Under Repair", serial: "DJI-M3-0067" },
];

const conditionColors: Record<string, { bg: string; text: string }> = {
  Good: { bg: "#E8F5ED", text: "#1F6B3A" },
  Fair: { bg: "#FFFBEB", text: "#D97706" },
  Poor: { bg: "#FFF7ED", text: "#EA580C" },
  Critical: { bg: "#FEF2F2", text: "#DC2626" },
};

const typeSummary = Object.keys(equipmentIcons).map((type) => ({
  type,
  count: equipment.filter((e) => e.type === type).length,
  color: equipmentColors[type as EquipmentType],
}));

export function EquipmentRegistry() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [selectedItem, setSelectedItem] = useState<typeof equipment[0] | null>(null);

  const filtered = equipment.filter((e) => {
    const matchType = typeFilter === "all" || e.type === typeFilter;
    const matchSearch = !search || e.name.toLowerCase().includes(search.toLowerCase()) || e.id.toLowerCase().includes(search.toLowerCase()) || e.assignedTo.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  return (
    <div className="flex h-full overflow-hidden" style={{ background: "#F7F9F7" }}>
      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Summary cards */}
        <div className="px-5 py-4 grid grid-cols-8 gap-2 shrink-0">
          {typeSummary.map(({ type, count, color }) => {
            const Icon = equipmentIcons[type as EquipmentType];
            return (
              <button
                key={type}
                onClick={() => setTypeFilter(typeFilter === type ? "all" : type)}
                className="rounded-2xl p-3 border text-center transition-all hover:shadow-md"
                style={{
                  background: typeFilter === type ? color : "#fff",
                  borderColor: typeFilter === type ? color : "rgba(31,107,58,0.1)",
                }}
              >
                <Icon size={18} style={{ color: typeFilter === type ? "#fff" : color, margin: "0 auto 4px" }} />
                <div style={{ fontSize: 16, fontWeight: 700, color: typeFilter === type ? "#fff" : "#1F2937" }}>{count}</div>
                <div style={{ fontSize: 9, color: typeFilter === type ? "rgba(255,255,255,0.8)" : "#9CA3AF" }}>{type}</div>
              </button>
            );
          })}
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-3 px-5 pb-3 shrink-0">
          <div className="flex items-center gap-2 flex-1 rounded-xl border px-3 py-1.5" style={{ borderColor: "rgba(31,107,58,0.15)", background: "#fff" }}>
            <Search size={13} style={{ color: "#9CA3AF" }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search equipment, personnel, serial..."
              className="flex-1 outline-none bg-transparent"
              style={{ fontSize: 12, color: "#1F2937" }}
            />
          </div>
          <button className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 border hover:bg-green-50" style={{ fontSize: 12, color: "#4B5563", borderColor: "rgba(31,107,58,0.15)", background: "#fff" }}>
            <Filter size={13} />
            Filter
          </button>
          <button className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-white" style={{ fontSize: 12, background: "#1F6B3A" }}>
            <Plus size={13} />
            Add Equipment
          </button>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto px-5 pb-4">
          <div className="rounded-2xl border overflow-hidden" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <table className="w-full">
              <thead>
                <tr style={{ background: "#F7F9F7" }}>
                  {["Equipment ID", "Name & Type", "Assigned To", "Location", "Condition", "Warranty", "Next Service", "Status", ""].map((h) => (
                    <th key={h} className="px-4 py-3 text-left" style={{ fontSize: 10, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.04em", borderBottom: "1px solid rgba(31,107,58,0.08)" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => {
                  const Icon = equipmentIcons[item.type];
                  const isOverdue = item.nextMaintenance === "Overdue";
                  return (
                    <tr
                      key={item.id}
                      className="border-b hover:bg-green-50 transition-colors cursor-pointer"
                      style={{ borderColor: "rgba(31,107,58,0.06)" }}
                      onClick={() => setSelectedItem(item)}
                    >
                      <td className="px-4 py-3">
                        <span style={{ fontSize: 10, fontFamily: "monospace", color: "#1F6B3A" }}>{item.id}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="rounded-lg flex items-center justify-center shrink-0" style={{ width: 28, height: 28, background: `${equipmentColors[item.type]}20` }}>
                            <Icon size={14} style={{ color: equipmentColors[item.type] }} />
                          </div>
                          <div>
                            <div style={{ fontSize: 12, fontWeight: 500, color: "#1F2937" }}>{item.name}</div>
                            <div style={{ fontSize: 10, color: "#9CA3AF" }}>{item.type} · {item.serial}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <Users size={10} style={{ color: "#9CA3AF" }} />
                          <span style={{ fontSize: 11, color: "#4B5563" }}>{item.assignedTo}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <MapPin size={10} style={{ color: "#9CA3AF" }} />
                          <span style={{ fontSize: 11, color: "#4B5563" }}>{item.location}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="rounded-lg px-2 py-0.5 text-xs font-medium" style={{ ...conditionColors[item.condition] }}>
                          {item.condition}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span style={{ fontSize: 11, color: item.warranty === "Expired" ? "#DC2626" : "#6B7280" }}>{item.warranty}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          {isOverdue ? (
                            <AlertTriangle size={10} style={{ color: "#DC2626" }} />
                          ) : (
                            <Calendar size={10} style={{ color: "#9CA3AF" }} />
                          )}
                          <span style={{ fontSize: 11, color: isOverdue ? "#DC2626" : "#6B7280", fontWeight: isOverdue ? 600 : 400 }}>{item.nextMaintenance}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className="rounded-full px-2.5 py-0.5 text-xs font-medium"
                          style={{ background: item.status === "Active" ? "#E8F5ED" : "#FFFBEB", color: item.status === "Active" ? "#1F6B3A" : "#D97706" }}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                        <div className="flex gap-1">
                          <button className="p-1.5 rounded-lg hover:bg-green-50 transition-colors" onClick={() => setSelectedItem(item)}>
                            <Eye size={13} style={{ color: "#1F6B3A" }} />
                          </button>
                          <button className="p-1.5 rounded-lg hover:bg-green-50 transition-colors">
                            <Edit2 size={13} style={{ color: "#6B7280" }} />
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
      </div>

      {/* Detail panel */}
      {selectedItem && (
        <div
          className="flex flex-col border-l overflow-hidden"
          style={{ width: 320, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}
        >
          <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: "rgba(31,107,58,0.08)", background: "#F0F8F3" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>{selectedItem.name}</div>
              <div style={{ fontSize: 10, fontFamily: "monospace", color: "#1F6B3A" }}>{selectedItem.id}</div>
            </div>
            <button onClick={() => setSelectedItem(null)}>
              <X size={15} style={{ color: "#9CA3AF" }} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            {/* Type badge */}
            <div className="flex items-center gap-2 mb-4">
              {(() => {
                const Icon = equipmentIcons[selectedItem.type];
                return (
                  <div className="flex items-center gap-2 rounded-xl px-3 py-1.5" style={{ background: `${equipmentColors[selectedItem.type]}15` }}>
                    <Icon size={14} style={{ color: equipmentColors[selectedItem.type] }} />
                    <span style={{ fontSize: 12, fontWeight: 600, color: equipmentColors[selectedItem.type] }}>{selectedItem.type}</span>
                  </div>
                );
              })()}
              <span className="rounded-lg px-2.5 py-1 text-xs font-medium" style={{ ...conditionColors[selectedItem.condition] }}>
                {selectedItem.condition}
              </span>
            </div>

            <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>Details</div>
            {[
              { label: "Serial Number", value: selectedItem.serial },
              { label: "Assigned To", value: selectedItem.assignedTo },
              { label: "Location", value: selectedItem.location },
              { label: "Status", value: selectedItem.status },
              { label: "Warranty", value: selectedItem.warranty },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between py-2 border-b" style={{ borderColor: "rgba(31,107,58,0.07)" }}>
                <span style={{ fontSize: 12, color: "#6B7280" }}>{label}</span>
                <span style={{ fontSize: 12, fontWeight: 500, color: "#1F2937" }}>{value}</span>
              </div>
            ))}

            <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8, marginTop: 16 }}>Maintenance Schedule</div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="rounded-xl p-2.5 border" style={{ background: "#F7F9F7", borderColor: "rgba(31,107,58,0.1)" }}>
                <CheckCircle size={11} style={{ color: "#10B981", marginBottom: 3 }} />
                <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{selectedItem.lastMaintenance}</div>
                <div style={{ fontSize: 10, color: "#6B7280" }}>Last Service</div>
              </div>
              <div className="rounded-xl p-2.5 border" style={{ background: selectedItem.nextMaintenance === "Overdue" ? "#FEF2F2" : "#F7F9F7", borderColor: selectedItem.nextMaintenance === "Overdue" ? "#FECACA" : "rgba(31,107,58,0.1)" }}>
                <Clock size={11} style={{ color: selectedItem.nextMaintenance === "Overdue" ? "#DC2626" : "#9CA3AF", marginBottom: 3 }} />
                <div style={{ fontSize: 12, fontWeight: 600, color: selectedItem.nextMaintenance === "Overdue" ? "#DC2626" : "#1F2937" }}>{selectedItem.nextMaintenance}</div>
                <div style={{ fontSize: 10, color: "#6B7280" }}>Next Service</div>
              </div>
            </div>

            {/* Maintenance history */}
            <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>History</div>
            {[
              { date: "Mar 2026", event: "Routine maintenance", tech: "Field Technician" },
              { date: "Sep 2025", event: "Battery replaced", tech: "Service Center" },
              { date: "Mar 2025", event: "Firmware update", tech: "IT Team" },
              { date: "Jan 2024", event: "Asset registered", tech: "Division Admin" },
            ].map((h, i) => (
              <div key={i} className="flex items-start gap-2.5 py-2 border-b" style={{ borderColor: "rgba(31,107,58,0.07)" }}>
                <div className="rounded-lg flex items-center justify-center shrink-0" style={{ width: 22, height: 22, background: "#E8F5ED" }}>
                  <Wrench size={10} style={{ color: "#1F6B3A" }} />
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 500, color: "#1F2937" }}>{h.event}</div>
                  <div style={{ fontSize: 10, color: "#6B7280" }}>{h.tech}</div>
                  <div style={{ fontSize: 10, color: "#9CA3AF" }}>{h.date}</div>
                </div>
              </div>
            ))}

            <div className="mt-4 flex flex-col gap-2">
              <button className="w-full py-2.5 rounded-xl text-sm font-medium" style={{ background: "#1F6B3A", color: "#fff" }}>
                Schedule Maintenance
              </button>
              <button className="w-full py-2 rounded-xl text-xs border" style={{ color: "#4B5563", borderColor: "rgba(31,107,58,0.2)" }}>
                Reassign Equipment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
