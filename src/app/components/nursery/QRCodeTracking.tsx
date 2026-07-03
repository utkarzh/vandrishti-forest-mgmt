import { useState } from "react";
import { QrCode, Download, Search, Smartphone, CheckCircle, Camera, Leaf, Layers, TreePine, Eye } from "lucide-react";

type QRScope = "nursery" | "bed" | "batch";

const qrItems = [
  { id: "QR-N001", type: "nursery" as QRScope, label: "Badbahal Central Nursery", sub: "42 beds · 580K seedlings", status: "active", generated: "Mar 1, 2026", scans: 124 },
  { id: "QR-B001", type: "bed" as QRScope, label: "BED-001 — Sal (Shorea robusta)", sub: "Badbahal Central · 17,850 available", status: "active", generated: "Mar 1, 2026", scans: 48 },
  { id: "QR-B002", type: "bed" as QRScope, label: "BED-002 — Teak (Tectona grandis)", sub: "Badbahal Central · 12,600 available", status: "active", generated: "Mar 5, 2026", scans: 31 },
  { id: "QR-B003", type: "bed" as QRScope, label: "BED-005 — Mahua (Madhuca)", sub: "Badbahal Central · 4,600 available · CRITICAL", status: "flagged", generated: "Feb 28, 2026", scans: 62 },
  { id: "QR-S001", type: "batch" as QRScope, label: "Batch SB-2026-0124 — Sal dispatch", sub: "22,000 seedlings · Dispatched Jun 6", status: "dispatched", generated: "Jun 5, 2026", scans: 8 },
  { id: "QR-S002", type: "batch" as QRScope, label: "Batch TB-2026-0089 — Teak dispatch", sub: "18,000 seedlings · In transit", status: "active", generated: "Jun 4, 2026", scans: 14 },
];

const typeConfig: Record<QRScope, { icon: typeof QrCode; color: string; bg: string }> = {
  nursery: { icon: TreePine, color: "#1F6B3A", bg: "#E8F5ED" },
  bed: { icon: Layers, color: "#2563EB", bg: "#EFF6FF" },
  batch: { icon: Leaf, color: "#D97706", bg: "#FFFBEB" },
};

const statusConfig = {
  active: { bg: "#E8F5ED", color: "#1F6B3A", label: "Active" },
  flagged: { bg: "#FEF2F2", color: "#DC2626", label: "Flagged" },
  dispatched: { bg: "#F5F3FF", color: "#7C3AED", label: "Dispatched" },
};

function QRCodeMock({ id, size = 80 }: { id: string; size?: number }) {
  const cells = 9;
  const cellSize = size / cells;
  const hash = id.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <rect width={size} height={size} fill="white" />
      {/* QR corner squares */}
      {[[0, 0], [size - 3 * cellSize, 0], [0, size - 3 * cellSize]].map(([x, y], i) => (
        <g key={i}>
          <rect x={x} y={y} width={3 * cellSize} height={3 * cellSize} fill="#1F6B3A" rx="1" />
          <rect x={x + cellSize * 0.5} y={y + cellSize * 0.5} width={2 * cellSize} height={2 * cellSize} fill="white" rx="0.5" />
          <rect x={x + cellSize} y={y + cellSize} width={cellSize} height={cellSize} fill="#1F6B3A" rx="0.5" />
        </g>
      ))}
      {/* Data cells */}
      {Array.from({ length: cells }).map((_, row) =>
        Array.from({ length: cells }).map((_, col) => {
          const skip = (row < 3 && col < 3) || (row < 3 && col > cells - 4) || (row > cells - 4 && col < 3);
          if (skip) return null;
          const fill = (hash + row * 7 + col * 11) % 3 === 0;
          return fill ? <rect key={`${row}-${col}`} x={col * cellSize} y={row * cellSize} width={cellSize - 0.5} height={cellSize - 0.5} fill="#1F2937" rx="0.2" /> : null;
        })
      )}
    </svg>
  );
}

export function QRCodeTracking() {
  const [activeType, setActiveType] = useState<"all" | QRScope>("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<typeof qrItems[0] | null>(null);
  const [showMobile, setShowMobile] = useState(false);

  const filtered = qrItems.filter((q) => {
    const mt = activeType === "all" || q.type === activeType;
    const ms = !search || q.label.toLowerCase().includes(search.toLowerCase());
    return mt && ms;
  });

  return (
    <div className="flex flex-col h-full overflow-y-auto p-6 gap-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#1F2937" }}>QR Code Tracking</h2>
          <p style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Generate and manage QR codes for nurseries, beds, and seedling batches</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowMobile(!showMobile)} className="flex items-center gap-2 rounded-xl px-4 py-2 border" style={{ fontSize: 13, color: "#1F6B3A", borderColor: "rgba(31,107,58,0.25)", background: "#E8F5ED" }}>
            <Smartphone size={15} />
            Mobile Preview
          </button>
          <button className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-white" style={{ background: "#1F6B3A", fontSize: 13 }}>
            <QrCode size={15} />
            Generate Batch QR
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Nursery QR Codes", count: 42, icon: TreePine, color: "#1F6B3A", bg: "#E8F5ED" },
          { label: "Bed QR Codes", count: 1284, icon: Layers, color: "#2563EB", bg: "#EFF6FF" },
          { label: "Batch QR Codes", count: 386, icon: Leaf, color: "#D97706", bg: "#FFFBEB" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border p-4 flex items-center gap-3" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div className="rounded-xl flex items-center justify-center" style={{ width: 40, height: 40, background: s.bg }}>
              <s.icon size={18} style={{ color: s.color }} />
            </div>
            <div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#1F2937" }}>{s.count.toLocaleString()}</div>
              <div style={{ fontSize: 11, color: "#6B7280" }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: showMobile ? "1fr 300px" : "1fr" }}>
        <div className="flex flex-col gap-4">
          {/* Filters */}
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              {[["all", "All"], ["nursery", "Nurseries"], ["bed", "Beds"], ["batch", "Batches"]].map(([v, l]) => (
                <button key={v} onClick={() => setActiveType(v as typeof activeType)} className="rounded-lg px-3 py-1.5 border transition-all" style={{ fontSize: 12, background: activeType === v ? "#E8F5ED" : "#fff", color: activeType === v ? "#1F6B3A" : "#6B7280", borderColor: activeType === v ? "rgba(31,107,58,0.3)" : "rgba(31,107,58,0.1)", fontWeight: activeType === v ? 600 : 400 }}>
                  {l}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 rounded-xl px-3 py-2 border ml-auto" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.15)", minWidth: 220 }}>
              <Search size={13} style={{ color: "#9CA3AF" }} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search QR codes..." className="flex-1 bg-transparent outline-none" style={{ fontSize: 13, color: "#4B5563" }} />
            </div>
          </div>

          {/* QR Grid */}
          <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
            {filtered.map((qr) => {
              const tc = typeConfig[qr.type];
              const sc = statusConfig[qr.status as keyof typeof statusConfig];
              return (
                <div
                  key={qr.id}
                  onClick={() => setSelected(qr)}
                  className="rounded-2xl border p-5 cursor-pointer hover:shadow-md transition-shadow flex flex-col gap-4"
                  style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="rounded-lg flex items-center justify-center" style={{ width: 28, height: 28, background: tc.bg }}>
                        <tc.icon size={14} style={{ color: tc.color }} />
                      </div>
                      <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, background: "#F3F4F6", color: "#6B7280", textTransform: "capitalize" }}>{qr.type}</span>
                    </div>
                    <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, background: sc.bg, color: sc.color }}>{sc.label}</span>
                  </div>

                  <div className="flex items-center justify-center rounded-xl p-3" style={{ background: "#F7F9F7" }}>
                    <QRCodeMock id={qr.id} size={80} />
                  </div>

                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937", lineHeight: 1.3 }}>{qr.label}</div>
                    <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 4 }}>{qr.sub}</div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div style={{ fontSize: 10, color: "#9CA3AF" }}>
                      {qr.scans} scans · Generated {qr.generated}
                    </div>
                    <div className="flex gap-1">
                      <button className="p-1.5 rounded-lg hover:bg-green-100 transition-colors" title="Download">
                        <Download size={12} style={{ color: "#1F6B3A" }} />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-green-100 transition-colors" title="View details">
                        <Eye size={12} style={{ color: "#6B7280" }} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile scan preview */}
        {showMobile && (
          <div className="flex flex-col items-center gap-4">
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Mobile Scan View</div>
            {/* Phone mockup */}
            <div className="rounded-3xl border-4 overflow-hidden shadow-xl" style={{ width: 240, borderColor: "#1F2937", background: "#1F2937" }}>
              <div className="flex justify-center py-2" style={{ background: "#1F2937" }}>
                <div className="rounded-full" style={{ width: 40, height: 6, background: "#374151" }} />
              </div>
              <div className="flex flex-col" style={{ background: "#F7F9F7", minHeight: 420 }}>
                {/* Camera scan area */}
                <div className="flex flex-col items-center justify-center p-4" style={{ background: "#1F2937", height: 200 }}>
                  <div style={{ position: "relative", width: 140, height: 140 }}>
                    {/* Scan corners */}
                    {[["top-0 left-0", "border-t-2 border-l-2"], ["top-0 right-0", "border-t-2 border-r-2"], ["bottom-0 left-0", "border-b-2 border-l-2"], ["bottom-0 right-0", "border-b-2 border-r-2"]].map(([pos, border]) => (
                      <div key={pos} className={`absolute ${pos} ${border} rounded`} style={{ width: 24, height: 24, borderColor: "#D4A017" }} />
                    ))}
                    <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 2, background: "#1F6B3A", opacity: 0.8 }} />
                    <div className="flex items-center justify-center h-full">
                      <QrCode size={50} style={{ color: "rgba(255,255,255,0.3)" }} />
                    </div>
                  </div>
                  <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", marginTop: 8 }}>Align QR code within frame</div>
                </div>

                {/* Scan result */}
                {selected ? (
                  <div className="p-4 flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle size={16} style={{ color: "#1F6B3A" }} />
                      <span style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>Scan Successful</span>
                    </div>
                    <div className="rounded-xl border p-3" style={{ borderColor: "rgba(31,107,58,0.15)", background: "#fff" }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{selected.label}</div>
                      <div style={{ fontSize: 10, color: "#6B7280", marginTop: 2 }}>{selected.sub}</div>
                      <div className="mt-3 flex flex-col gap-1.5">
                        {["View Details", "Log Activity", "Health Report"].map((action) => (
                          <button key={action} className="w-full rounded-lg py-2 text-white text-center" style={{ background: "#1F6B3A", fontSize: 11 }}>
                            {action}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 flex flex-col items-center gap-3">
                    <Camera size={28} style={{ color: "#9CA3AF" }} />
                    <p style={{ fontSize: 11, color: "#9CA3AF", textAlign: "center" }}>Click a QR code above to preview scan result</p>
                    <div className="rounded-xl p-3 w-full" style={{ background: "#E8F5ED", border: "1px dashed rgba(31,107,58,0.3)" }}>
                      <p style={{ fontSize: 10, color: "#1F6B3A", textAlign: "center" }}>GPS Verified: 21.183°N, 83.598°E</p>
                      <p style={{ fontSize: 10, color: "#9CA3AF", textAlign: "center", marginTop: 2 }}>Within geofence ✓</p>
                    </div>
                    <div style={{ fontSize: 10, color: "#9CA3AF" }}>Offline mode: Sync queue 0</div>
                  </div>
                )}
              </div>
            </div>
            <p style={{ fontSize: 11, color: "#9CA3AF", textAlign: "center" }}>
              Field staff use the VanDrishti mobile app to scan QR codes for real-time activity logging
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
