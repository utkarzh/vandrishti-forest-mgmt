import { useState } from "react";
import {
  Download, Upload, Wifi, WifiOff, RefreshCw, HardDrive,
  CheckCircle, Clock, AlertTriangle, Map, Package,
  ChevronRight, Trash2, Plus, Smartphone, Zap, RotateCcw
} from "lucide-react";

const offlinePacks = [
  {
    id: 1,
    name: "Padampur Range — Full Coverage",
    range: "Padampur",
    size: "128 MB",
    downloaded: true,
    lastSync: "Jun 12, 2026 — 06:42",
    expires: "Jun 19, 2026",
    layers: ["Boundaries", "Roads", "Assets", "Tasks"],
    area: "312 sq km",
    status: "synced",
  },
  {
    id: 2,
    name: "Barpali Range — Core Area",
    range: "Barpali",
    size: "84 MB",
    downloaded: true,
    lastSync: "Jun 11, 2026 — 18:30",
    expires: "Jun 18, 2026",
    layers: ["Boundaries", "Roads", "Assets"],
    area: "178 sq km",
    status: "synced",
  },
  {
    id: 3,
    name: "Sonepur Reserve — Patrol Zones",
    range: "Sonepur",
    size: "64 MB",
    downloaded: true,
    lastSync: "Jun 10, 2026 — 09:15",
    expires: "Jun 17, 2026",
    layers: ["Boundaries", "Patrol Routes", "Tasks"],
    area: "124 sq km",
    status: "outdated",
  },
  {
    id: 4,
    name: "Titilagarh Range — South Section",
    range: "Titilagarh",
    size: "48 MB",
    downloaded: false,
    lastSync: "—",
    expires: "—",
    layers: ["Boundaries", "Assets"],
    area: "86 sq km",
    status: "not_downloaded",
  },
];

const pendingUploads = [
  { id: 1, type: "Asset Inspection", location: "Watch Tower WT-012", officer: "Guard Arjun Das", size: "4.2 MB", photos: 6, timestamp: "Today, 08:22" },
  { id: 2, type: "Patrol Track", location: "Beat 3 — Padampur North", officer: "Guard Arjun Das", size: "1.8 MB", photos: 2, timestamp: "Today, 10:45" },
  { id: 3, type: "Boundary Photo", location: "Section 4 — Pillar BP-118", officer: "Forester Ravi Singh", size: "2.6 MB", photos: 4, timestamp: "Yesterday, 16:30" },
  { id: 4, type: "Incident Report", location: "Padampur East — Beat 3", officer: "Guard Arjun Das", size: "3.4 MB", photos: 8, timestamp: "Yesterday, 14:10" },
];

const offlineTasks = [
  { id: 1, title: "Inspect Watch Tower WT-019", type: "Inspection", range: "Bargarh", dueDate: "Jun 14", status: "pending", priority: "high" },
  { id: 2, title: "Survey Boundary Pillar BP-241", type: "Survey", range: "Barpali", dueDate: "Jun 13", status: "in_progress", priority: "medium" },
  { id: 3, title: "Photo Documentation — Road RD-041", type: "Documentation", range: "Barpali", dueDate: "Jun 15", status: "pending", priority: "low" },
  { id: 4, title: "Asset QR Scan — Nursery NR-003", type: "QR Scan", range: "Barpali", dueDate: "Jun 12", status: "completed", priority: "medium" },
];

function StorageBar({ used, total }: { used: number; total: number }) {
  const pct = (used / total) * 100;
  return (
    <div>
      <div className="flex justify-between mb-1" style={{ fontSize: 11, color: "#6B7280" }}>
        <span>Storage Used</span>
        <span style={{ fontWeight: 600, color: "#1F2937" }}>{used} MB / {total} MB</span>
      </div>
      <div className="rounded-full overflow-hidden" style={{ height: 8, background: "#E5E7EB" }}>
        <div
          className="h-full rounded-full"
          style={{
            width: `${pct}%`,
            background: pct > 80 ? "#EF4444" : pct > 60 ? "#F59E0B" : "#1F6B3A",
          }}
        />
      </div>
      <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 4 }}>{(total - used)} MB available</div>
    </div>
  );
}

export function OfflineOperations() {
  const [syncStatus, setSyncStatus] = useState<"idle" | "syncing" | "done">("idle");
  const [activeTab, setActiveTab] = useState<"maps" | "uploads" | "tasks">("maps");

  const handleSync = () => {
    setSyncStatus("syncing");
    setTimeout(() => setSyncStatus("done"), 2400);
  };

  const statusColors: Record<string, { bg: string; text: string; icon: typeof CheckCircle }> = {
    synced: { bg: "#E8F5ED", text: "#1F6B3A", icon: CheckCircle },
    outdated: { bg: "#FFFBEB", text: "#D97706", icon: Clock },
    not_downloaded: { bg: "#F3F4F6", text: "#6B7280", icon: Download },
  };

  return (
    <div className="flex h-full overflow-hidden" style={{ background: "#F7F9F7" }}>
      {/* Left panel */}
      <div className="flex flex-col border-r" style={{ width: 360, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        {/* Sync status header */}
        <div className="px-4 py-4 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              {syncStatus === "syncing"
                ? <WifiOff size={14} style={{ color: "#D97706" }} />
                : <Wifi size={14} style={{ color: "#10B981" }} />
              }
              <span style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>Offline Field Operations</span>
            </div>
            <button
              onClick={handleSync}
              disabled={syncStatus === "syncing"}
              className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 transition-all"
              style={{
                fontSize: 11,
                background: syncStatus === "syncing" ? "#E8F5ED" : "#1F6B3A",
                color: syncStatus === "syncing" ? "#1F6B3A" : "#fff",
              }}
            >
              {syncStatus === "syncing"
                ? <><RotateCcw size={11} className="animate-spin" />Syncing...</>
                : syncStatus === "done"
                ? <><CheckCircle size={11} />Synced</>
                : <><RefreshCw size={11} />Sync Now</>
              }
            </button>
          </div>

          {/* Storage */}
          <div className="rounded-xl p-3 border mb-3" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#F7F9F7" }}>
            <StorageBar used={324} total={512} />
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-4 gap-1.5">
            {[
              { label: "Maps", value: "3", icon: Map, color: "#1F6B3A" },
              { label: "Pending", value: "4", icon: Upload, color: "#D97706" },
              { label: "Tasks", value: "3", icon: Package, color: "#3B82F6" },
              { label: "Assets", value: "18", icon: HardDrive, color: "#8B5CF6" },
            ].map(({ label, value, icon: Icon, color }) => (
              <div key={label} className="rounded-xl p-2 text-center border" style={{ borderColor: "rgba(31,107,58,0.08)", background: "#F7F9F7" }}>
                <Icon size={13} style={{ color, margin: "0 auto 2px" }} />
                <div style={{ fontSize: 16, fontWeight: 800, color: "#1F2937" }}>{value}</div>
                <div style={{ fontSize: 9, color: "#9CA3AF" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          {(["maps", "uploads", "tasks"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="flex-1 py-2.5 capitalize transition-all"
              style={{
                fontSize: 12,
                fontWeight: activeTab === tab ? 600 : 400,
                color: activeTab === tab ? "#1F6B3A" : "#6B7280",
                borderBottom: activeTab === tab ? "2px solid #1F6B3A" : "2px solid transparent",
              }}
            >
              {tab === "maps" ? "Offline Maps" : tab === "uploads" ? "Pending Uploads" : "Offline Tasks"}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-3">
          {activeTab === "maps" && (
            <div className="flex flex-col gap-2">
              {offlinePacks.map((pack) => {
                const sc = statusColors[pack.status];
                const Icon = sc.icon;
                return (
                  <div key={pack.id} className="rounded-xl p-3 border" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#F7F9F7" }}>
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="rounded-lg flex items-center justify-center" style={{ width: 28, height: 28, background: "#E8F5ED" }}>
                        <Map size={13} style={{ color: "#1F6B3A" }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }} className="truncate">{pack.name}</div>
                        <div style={{ fontSize: 10, color: "#9CA3AF" }}>{pack.area} · {pack.size}</div>
                      </div>
                      <span className="rounded-full px-2 py-0.5 flex items-center gap-1" style={{ fontSize: 9, background: sc.bg, color: sc.text }}>
                        <Icon size={8} />
                        {pack.status === "synced" ? "Synced" : pack.status === "outdated" ? "Outdated" : "Not Downloaded"}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {pack.layers.map((layer) => (
                        <span key={layer} className="rounded-full px-2 py-0.5" style={{ fontSize: 9, background: "#E8F5ED", color: "#1F6B3A" }}>{layer}</span>
                      ))}
                    </div>
                    {pack.downloaded && (
                      <div style={{ fontSize: 10, color: "#6B7280" }}>Last sync: {pack.lastSync}</div>
                    )}
                    <div className="flex gap-2 mt-2">
                      {pack.downloaded ? (
                        <>
                          <button className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs" style={{ background: "#1F6B3A", color: "#fff" }}>
                            <RefreshCw size={10} />
                            Update
                          </button>
                          <button className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs border" style={{ color: "#4B5563", borderColor: "rgba(31,107,58,0.15)" }}>
                            <Trash2 size={10} />
                            Remove
                          </button>
                        </>
                      ) : (
                        <button className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs" style={{ background: "#1F6B3A", color: "#fff" }}>
                          <Download size={10} />
                          Download ({pack.size})
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
              <button className="w-full flex items-center justify-center gap-2 rounded-xl py-3 border-2 border-dashed hover:bg-green-50 transition-colors" style={{ borderColor: "rgba(31,107,58,0.2)", fontSize: 12, color: "#1F6B3A" }}>
                <Plus size={13} />
                Download New Area
              </button>
            </div>
          )}

          {activeTab === "uploads" && (
            <div className="flex flex-col gap-2">
              <div className="rounded-xl p-3 border mb-1" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#FFFBEB" }}>
                <div className="flex items-center gap-2">
                  <AlertTriangle size={13} style={{ color: "#D97706" }} />
                  <span style={{ fontSize: 11, color: "#D97706", fontWeight: 600 }}>4 items pending upload (12 MB)</span>
                </div>
                <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 2 }}>Connect to WiFi to upload</div>
              </div>
              {pendingUploads.map((item) => (
                <div key={item.id} className="rounded-xl p-3 border" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#F7F9F7" }}>
                  <div className="flex items-start gap-2">
                    <div className="rounded-lg flex items-center justify-center shrink-0" style={{ width: 28, height: 28, background: "#FFFBEB" }}>
                      <Upload size={13} style={{ color: "#D97706" }} />
                    </div>
                    <div className="flex-1">
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{item.type}</div>
                      <div style={{ fontSize: 10, color: "#6B7280" }}>{item.location}</div>
                      <div style={{ fontSize: 10, color: "#9CA3AF" }}>{item.officer} · {item.timestamp}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span style={{ fontSize: 9, color: "#6B7280" }}>{item.photos} photos · {item.size}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <button className="w-full flex items-center justify-center gap-2 rounded-xl py-2.5 mt-1" style={{ background: "#1F6B3A", color: "#fff", fontSize: 12 }}>
                <Zap size={13} />
                Upload All Now
              </button>
            </div>
          )}

          {activeTab === "tasks" && (
            <div className="flex flex-col gap-2">
              {offlineTasks.map((task) => {
                const tc = task.status === "completed"
                  ? { bg: "#E8F5ED", text: "#1F6B3A" }
                  : task.status === "in_progress"
                  ? { bg: "#FFFBEB", text: "#D97706" }
                  : { bg: "#F3F4F6", text: "#6B7280" };
                return (
                  <div key={task.id} className="rounded-xl p-3 border" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#F7F9F7" }}>
                    <div className="flex items-start gap-2">
                      <div
                        className="rounded-full shrink-0"
                        style={{ width: 8, height: 8, background: task.priority === "high" ? "#EF4444" : task.priority === "medium" ? "#F59E0B" : "#9CA3AF", marginTop: 5 }}
                      />
                      <div className="flex-1">
                        <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{task.title}</div>
                        <div style={{ fontSize: 10, color: "#6B7280" }}>{task.type} · {task.range}</div>
                        <div className="flex items-center gap-2 mt-1.5">
                          <Clock size={9} style={{ color: "#9CA3AF" }} />
                          <span style={{ fontSize: 10, color: "#9CA3AF" }}>Due {task.dueDate}</span>
                          <span className="rounded-full px-1.5 py-0.5 ml-auto" style={{ fontSize: 9, background: tc.bg, color: tc.text }}>
                            {task.status.replace("_", " ")}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Right: Mobile preview */}
      <div className="flex-1 flex items-center justify-center" style={{ background: "#F7F9F7" }}>
        <div className="flex flex-col items-center">
          <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937", marginBottom: 24 }}>Field Mobile View — Forest Guard App</div>

          {/* Phone frame */}
          <div
            className="relative rounded-3xl overflow-hidden border-4 shadow-2xl"
            style={{ width: 280, height: 560, borderColor: "#1F2937", background: "#1F2937" }}
          >
            {/* Status bar */}
            <div className="flex items-center justify-between px-5 py-2" style={{ background: "#0A1A0A" }}>
              <span style={{ fontSize: 10, color: "#fff" }}>09:42</span>
              <div className="flex items-center gap-1">
                <WifiOff size={10} style={{ color: "#F59E0B" }} />
                <span style={{ fontSize: 9, color: "#F59E0B" }}>Offline</span>
              </div>
            </div>

            {/* App content */}
            <div style={{ background: "#F7F9F7", height: "calc(100% - 36px)" }}>
              {/* App header */}
              <div className="px-4 pt-3 pb-3" style={{ background: "#1F6B3A" }}>
                <div className="flex items-center gap-2 mb-1">
                  <div className="rounded-lg flex items-center justify-center" style={{ width: 28, height: 28, background: "rgba(255,255,255,0.2)" }}>
                    <Smartphone size={14} style={{ color: "#fff" }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#fff" }}>VanDrishti Field</div>
                    <div style={{ fontSize: 9, color: "rgba(255,255,255,0.7)" }}>Guard Arjun Das · FG-2341</div>
                  </div>
                  <div className="ml-auto flex items-center gap-1 rounded-full px-2 py-0.5" style={{ background: "rgba(255,255,255,0.15)", fontSize: 8, color: "rgba(255,255,255,0.8)" }}>
                    <WifiOff size={8} />
                    Offline
                  </div>
                </div>
              </div>

              {/* Map area (compact) */}
              <div style={{ height: 120, background: "#3D6B38", position: "relative", overflow: "hidden" }}>
                <svg width="100%" height="100%" viewBox="0 0 100 60" preserveAspectRatio="xMidYMid slice">
                  <rect width="100" height="60" fill="#3D6B38" />
                  <ellipse cx="50" cy="30" rx="40" ry="25" fill="#1A3D1A" opacity="0.7" />
                  <polyline points="10,30 25,22 40,28 55,18 70,24" fill="none" stroke="#3B82F6" strokeWidth="1.2" opacity="0.9" />
                  <circle cx="40" cy="28" r="4" fill="#10B981" stroke="#fff" strokeWidth="1" />
                  <circle cx="40" cy="28" r="7" fill="none" stroke="#10B981" strokeWidth="0.5" opacity="0.4" />
                  <text x="40" y="45" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="4">Beat 3 — Padampur North</text>
                </svg>
                {/* GPS badge */}
                <div className="absolute top-2 right-2 rounded-lg px-2 py-1 flex items-center gap-1" style={{ background: "rgba(0,0,0,0.6)", fontSize: 8, color: "#10B981" }}>
                  <div className="rounded-full" style={{ width: 5, height: 5, background: "#10B981" }} />
                  GPS Active · 3m
                </div>
              </div>

              {/* Action buttons */}
              <div className="px-3 py-3">
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: "Patrol Start", icon: Zap, color: "#1F6B3A", bg: "#E8F5ED" },
                    { label: "Capture Asset", icon: Package, color: "#3B82F6", bg: "#EFF6FF" },
                    { label: "Upload Photo", icon: Upload, color: "#D97706", bg: "#FFFBEB" },
                  ].map(({ label, icon: Icon, color, bg }) => (
                    <div key={label} className="rounded-xl p-2 text-center border" style={{ borderColor: "rgba(0,0,0,0.06)", background: bg }}>
                      <Icon size={16} style={{ color, margin: "0 auto 3px" }} />
                      <div style={{ fontSize: 9, fontWeight: 600, color, lineHeight: 1.2 }}>{label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Today's tasks */}
              <div className="px-3">
                <div style={{ fontSize: 10, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 6 }}>Today's Tasks (3)</div>
                {offlineTasks.slice(0, 3).map((task) => (
                  <div key={task.id} className="flex items-center gap-2 rounded-xl px-3 py-2 mb-1.5 border" style={{ borderColor: "rgba(31,107,58,0.08)", background: "#fff" }}>
                    <div className="rounded-full" style={{ width: 6, height: 6, background: task.status === "completed" ? "#10B981" : task.status === "in_progress" ? "#F59E0B" : "#D1D5DB" }} />
                    <div className="flex-1 min-w-0">
                      <div style={{ fontSize: 9, fontWeight: 600, color: "#1F2937" }} className="truncate">{task.title}</div>
                      <div style={{ fontSize: 8, color: "#9CA3AF" }}>Due {task.dueDate}</div>
                    </div>
                    <ChevronRight size={10} style={{ color: "#D1D5DB" }} />
                  </div>
                ))}
              </div>

              {/* Upload reminder */}
              <div className="mx-3 mt-2 rounded-xl px-3 py-2 flex items-center gap-2" style={{ background: "#FFFBEB", border: "1px solid #FDE68A" }}>
                <AlertTriangle size={11} style={{ color: "#D97706" }} />
                <div>
                  <div style={{ fontSize: 9, fontWeight: 600, color: "#D97706" }}>4 items pending upload</div>
                  <div style={{ fontSize: 8, color: "#9CA3AF" }}>Connect to sync</div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 16 }}>Forest Guard Field App — Offline Mode</div>
        </div>
      </div>
    </div>
  );
}
