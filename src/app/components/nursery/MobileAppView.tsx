import { useState } from "react";
import { Smartphone, Wifi, WifiOff, Camera, MapPin, CheckCircle, Clock, Upload, QrCode, Activity, Leaf } from "lucide-react";

type MobileScreen = "dashboard" | "scan" | "activity" | "health" | "gps";

const syncQueue = [
  { action: "Watering log — BED-001", time: "14:32", status: "pending" },
  { action: "Photo upload — 3 images", time: "14:28", status: "pending" },
  { action: "Activity — Weeding BED-002", time: "13:45", status: "synced" },
];

export function MobileAppView() {
  const [activeScreen, setActiveScreen] = useState<MobileScreen>("dashboard");
  const [offline, setOffline] = useState(false);

  return (
    <div className="flex flex-col h-full overflow-y-auto p-6 gap-6">
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: "#1F2937" }}>Field Mobile Application</h2>
        <p style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>
          Mobile-first interface designed for forest field staff — works offline
        </p>
      </div>

      {/* Screen selector */}
      <div className="flex gap-2 flex-wrap">
        {[
          { id: "dashboard", label: "Mobile Dashboard" },
          { id: "scan", label: "Bed Scanning" },
          { id: "activity", label: "Activity Entry" },
          { id: "health", label: "Health Assessment" },
          { id: "gps", label: "GPS Verification" },
        ].map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setActiveScreen(id as MobileScreen)}
            className="rounded-lg px-3 py-1.5 border transition-all"
            style={{ fontSize: 12, background: activeScreen === id ? "#E8F5ED" : "#fff", color: activeScreen === id ? "#1F6B3A" : "#6B7280", borderColor: activeScreen === id ? "rgba(31,107,58,0.3)" : "rgba(31,107,58,0.1)", fontWeight: activeScreen === id ? 600 : 400 }}
          >
            {label}
          </button>
        ))}
        <button
          onClick={() => setOffline(!offline)}
          className="ml-auto rounded-lg px-3 py-1.5 border transition-all flex items-center gap-1.5"
          style={{ fontSize: 12, background: offline ? "#FEF2F2" : "#E8F5ED", color: offline ? "#DC2626" : "#1F6B3A", borderColor: offline ? "#FECACA" : "rgba(31,107,58,0.25)" }}
        >
          {offline ? <WifiOff size={13} /> : <Wifi size={13} />}
          {offline ? "Offline Mode" : "Online"}
        </button>
      </div>

      <div className="flex items-start gap-8">
        {/* Phone mockup */}
        <div className="flex flex-col items-center gap-3">
          <div className="rounded-3xl border-4 shadow-2xl overflow-hidden" style={{ width: 280, borderColor: "#1F2937", background: "#1F2937" }}>
            {/* Status bar */}
            <div className="flex items-center justify-between px-4 py-2" style={{ background: "#1F2937" }}>
              <span style={{ fontSize: 10, color: "#fff" }}>9:41</span>
              <div className="flex items-center gap-1">
                {offline ? <WifiOff size={10} color="#DC2626" /> : <Wifi size={10} color="#fff" />}
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4].map((b) => (
                    <div key={b} style={{ width: 3, height: b * 2 + 3, background: offline ? "#DC2626" : "#fff", borderRadius: 1 }} />
                  ))}
                </div>
              </div>
            </div>

            {/* App content */}
            <div style={{ background: "#F7F9F7", minHeight: 520 }}>
              {/* App header */}
              <div className="px-4 py-3 flex items-center gap-2" style={{ background: "linear-gradient(135deg,#1F6B3A,#2E8B57)" }}>
                <Leaf size={16} color="#fff" />
                <span style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>VanDrishti Field</span>
                {offline && (
                  <span className="ml-auto rounded-full px-2 py-0.5" style={{ fontSize: 9, background: "#DC2626", color: "#fff" }}>OFFLINE</span>
                )}
              </div>

              {activeScreen === "dashboard" && (
                <div className="p-3 flex flex-col gap-3">
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>Good morning, Suresh Kumar</div>
                  <div style={{ fontSize: 10, color: "#6B7280" }}>Forest Guard · Barpali Range</div>

                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: "My Tasks", value: "8", color: "#1F6B3A", bg: "#E8F5ED" },
                      { label: "Overdue", value: "1", color: "#DC2626", bg: "#FEF2F2" },
                      { label: "Today's Patrol", value: "4.8km", color: "#2563EB", bg: "#EFF6FF" },
                      { label: "Sync Queue", value: syncQueue.filter((s) => s.status === "pending").length.toString(), color: "#D97706", bg: "#FFFBEB" },
                    ].map((s) => (
                      <div key={s.label} className="rounded-xl p-3" style={{ background: s.bg }}>
                        <div style={{ fontSize: 20, fontWeight: 700, color: s.color }}>{s.value}</div>
                        <div style={{ fontSize: 10, color: "#6B7280" }}>{s.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Quick actions */}
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#6B7280", marginTop: 4 }}>QUICK ACTIONS</div>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { icon: QrCode, label: "Scan Bed" },
                      { icon: Camera, label: "Photo" },
                      { icon: MapPin, label: "GPS Log" },
                    ].map(({ icon: Icon, label }) => (
                      <button key={label} className="flex flex-col items-center gap-1.5 rounded-xl py-3 border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.15)" }}>
                        <Icon size={18} style={{ color: "#1F6B3A" }} />
                        <span style={{ fontSize: 10, color: "#4B5563" }}>{label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Today's activities */}
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#6B7280", marginTop: 2 }}>TODAY'S SCHEDULE</div>
                  {[
                    { label: "Watering — BED-001 to BED-003", time: "08:00", done: true },
                    { label: "Inspection — BED-005", time: "10:00", done: true },
                    { label: "Weeding — BED-002", time: "14:00", done: false },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 py-2 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
                      <div className="rounded-full flex items-center justify-center shrink-0" style={{ width: 22, height: 22, background: item.done ? "#E8F5ED" : "#F3F4F6" }}>
                        {item.done ? <CheckCircle size={12} style={{ color: "#1F6B3A" }} /> : <Clock size={12} style={{ color: "#9CA3AF" }} />}
                      </div>
                      <div className="flex-1">
                        <div style={{ fontSize: 11, color: "#1F2937", textDecoration: item.done ? "line-through" : "none", opacity: item.done ? 0.6 : 1 }}>{item.label}</div>
                      </div>
                      <span style={{ fontSize: 10, color: "#9CA3AF" }}>{item.time}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeScreen === "scan" && (
                <div className="flex flex-col">
                  <div style={{ height: 180, background: "#1F2937", position: "relative" }}>
                    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 8 }}>
                      <QrCode size={40} style={{ color: "rgba(255,255,255,0.3)" }} />
                      <span style={{ fontSize: 10, color: "rgba(255,255,255,0.5)" }}>Point camera at QR code</span>
                      {[["top-0 left-0", "border-t-2 border-l-2"], ["top-0 right-0", "border-t-2 border-r-2"], ["bottom-0 left-0", "border-b-2 border-l-2"], ["bottom-0 right-0", "border-b-2 border-r-2"]].map(([pos, border]) => (
                        <div key={pos} className={`absolute m-6 ${pos} ${border} rounded`} style={{ width: 30, height: 30, borderColor: "#D4A017" }} />
                      ))}
                    </div>
                  </div>
                  <div className="p-3 flex flex-col gap-3">
                    <div className="rounded-xl border p-3" style={{ background: "#E8F5ED", borderColor: "rgba(31,107,58,0.25)" }}>
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle size={14} style={{ color: "#1F6B3A" }} />
                        <span style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>BED-001 Scanned</span>
                      </div>
                      <div style={{ fontSize: 11, color: "#4B5563" }}>Sal (Shorea robusta)</div>
                      <div style={{ fontSize: 10, color: "#6B7280" }}>Badbahal Central Nursery · 17,850 available</div>
                      <div style={{ fontSize: 10, color: "#1F6B3A", marginTop: 4 }}>✓ GPS verified — within geofence</div>
                    </div>
                    {["View Bed Details", "Log Activity", "View History"].map((a) => (
                      <button key={a} className="w-full rounded-xl py-3 text-white" style={{ background: "#1F6B3A", fontSize: 12 }}>{a}</button>
                    ))}
                  </div>
                </div>
              )}

              {activeScreen === "activity" && (
                <div className="p-3 flex flex-col gap-3">
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>Log Activity</div>
                  {[
                    { label: "Nursery", el: <select className="w-full rounded-lg px-3 py-2 border outline-none" style={{ fontSize: 12, borderColor: "rgba(31,107,58,0.2)", background: "#fff" }}><option>Badbahal Central</option></select> },
                    { label: "Bed ID", el: <input type="text" placeholder="Scan or type BED-001" className="w-full rounded-lg px-3 py-2 border outline-none" style={{ fontSize: 12, borderColor: "rgba(31,107,58,0.2)" }} /> },
                    { label: "Activity Type", el: <select className="w-full rounded-lg px-3 py-2 border outline-none" style={{ fontSize: 12, borderColor: "rgba(31,107,58,0.2)", background: "#fff" }}><option>Watering</option><option>Weeding</option><option>Fertilization</option></select> },
                    { label: "Quantity", el: <input type="text" placeholder="e.g. 120 litres" className="w-full rounded-lg px-3 py-2 border outline-none" style={{ fontSize: 12, borderColor: "rgba(31,107,58,0.2)" }} /> },
                    { label: "Remarks", el: <textarea rows={2} className="w-full rounded-lg px-3 py-2 border outline-none resize-none" style={{ fontSize: 12, borderColor: "rgba(31,107,58,0.2)" }} /> },
                  ].map(({ label, el }) => (
                    <div key={label}>
                      <div style={{ fontSize: 11, fontWeight: 500, color: "#374151", marginBottom: 4 }}>{label}</div>
                      {el}
                    </div>
                  ))}
                  <button className="flex items-center justify-center gap-2 w-full rounded-xl py-3 text-white" style={{ background: "#1F6B3A", fontSize: 13 }}>
                    <Camera size={15} />
                    Add Photo Proof
                  </button>
                  <button className="w-full rounded-xl py-3 text-white" style={{ background: "linear-gradient(135deg,#1F6B3A,#2E8B57)", fontSize: 13, fontWeight: 600 }}>
                    Submit Activity
                  </button>
                  {offline && (
                    <div className="rounded-lg p-2 text-center" style={{ background: "#FEF2F2", fontSize: 10, color: "#DC2626" }}>
                      Offline — will sync when connected
                    </div>
                  )}
                </div>
              )}

              {activeScreen === "health" && (
                <div className="p-3 flex flex-col gap-3">
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>Health Assessment</div>
                  {[
                    { label: "Germination (%)", type: "number", placeholder: "e.g. 88" },
                    { label: "Survival (%)", type: "number", placeholder: "e.g. 91" },
                    { label: "Disease Observed?", type: "select", options: ["No", "Yes - Fungal", "Yes - Bacterial"] },
                    { label: "Pest Incidence?", type: "select", options: ["None", "Low", "Medium", "High"] },
                    { label: "Vigour Rating (1-5)", type: "number", placeholder: "e.g. 4" },
                  ].map(({ label, type, placeholder, options }) => (
                    <div key={label}>
                      <div style={{ fontSize: 11, fontWeight: 500, color: "#374151", marginBottom: 4 }}>{label}</div>
                      {type === "select" ? (
                        <select className="w-full rounded-lg px-3 py-2 border outline-none" style={{ fontSize: 12, borderColor: "rgba(31,107,58,0.2)", background: "#fff" }}>
                          {options?.map((o) => <option key={o}>{o}</option>)}
                        </select>
                      ) : (
                        <input type={type} placeholder={placeholder} className="w-full rounded-lg px-3 py-2 border outline-none" style={{ fontSize: 12, borderColor: "rgba(31,107,58,0.2)" }} />
                      )}
                    </div>
                  ))}
                  <button className="w-full rounded-xl py-3 text-white" style={{ background: "#1F6B3A", fontSize: 13 }}>Submit Assessment</button>
                </div>
              )}

              {activeScreen === "gps" && (
                <div className="p-3 flex flex-col gap-3">
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>GPS Verification</div>
                  <div className="rounded-xl overflow-hidden" style={{ height: 160, background: "#2D5A27", position: "relative" }}>
                    <svg width="100%" height="100%" viewBox="0 0 240 140">
                      <rect width="240" height="140" fill="#2D5A27" />
                      <circle cx="120" cy="70" r="40" fill="rgba(31,107,58,0.3)" stroke="#1F6B3A" strokeWidth="2" strokeDasharray="5,3" />
                      <circle cx="120" cy="70" r="8" fill="#D4A017" stroke="white" strokeWidth="2" />
                      <circle cx="120" cy="70" r="20" fill="none" stroke="#D4A017" strokeWidth="0.5" opacity="0.5" />
                    </svg>
                    <div className="absolute bottom-2 left-2 right-2 rounded-lg p-2" style={{ background: "rgba(0,0,0,0.6)", fontSize: 9, color: "white" }}>
                      21.183°N, 83.598°E · Accuracy: ±8m · Within geofence ✓
                    </div>
                  </div>
                  <div className="rounded-xl p-3" style={{ background: "#E8F5ED", border: "1px solid rgba(31,107,58,0.25)" }}>
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle size={13} style={{ color: "#1F6B3A" }} />
                      <span style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>Location Verified</span>
                    </div>
                    <div style={{ fontSize: 10, color: "#6B7280" }}>You are inside Badbahal Central Nursery boundary</div>
                  </div>
                  <button className="w-full rounded-xl py-3 text-white" style={{ background: "#1F6B3A", fontSize: 13 }}>Confirm & Log Location</button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Feature description + Sync queue */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#1F2937", marginBottom: 12 }}>Mobile App Features</div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: QrCode, label: "QR Bed Scanning", desc: "Scan bed QR codes for instant data access", color: "#1F6B3A" },
                { icon: Camera, label: "Photo Proof", desc: "Geotagged photo evidence for activities", color: "#2E8B57" },
                { icon: MapPin, label: "GPS Verification", desc: "Location-locked activity logging", color: "#3B82F6" },
                { icon: Activity, label: "Health Assessment", desc: "Mobile health metric entry forms", color: "#7C3AED" },
                { icon: WifiOff, label: "Offline Mode", desc: "Full functionality without internet", color: "#D97706" },
                { icon: Upload, label: "Auto Sync", desc: "Background sync when connected", color: "#10B981" },
              ].map(({ icon: Icon, label, desc, color }) => (
                <div key={label} className="rounded-xl border p-3 flex gap-3" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
                  <div className="rounded-lg flex items-center justify-center shrink-0" style={{ width: 32, height: 32, background: color + "15" }}>
                    <Icon size={15} style={{ color }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{label}</div>
                    <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2 }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sync Queue */}
          <div className="rounded-2xl border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div className="px-4 py-3 border-b flex items-center gap-2" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
              <Upload size={14} style={{ color: "#D97706" }} />
              <span style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>Sync Queue</span>
              <span className="ml-auto rounded-full px-1.5 py-0.5" style={{ fontSize: 10, background: "#FFFBEB", color: "#D97706" }}>
                {syncQueue.filter((s) => s.status === "pending").length} pending
              </span>
            </div>
            <div className="flex flex-col divide-y" style={{ divideColor: "rgba(31,107,58,0.06)" }}>
              {syncQueue.map((sq, i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-3">
                  <div className="rounded-full" style={{ width: 8, height: 8, background: sq.status === "pending" ? "#D4A017" : "#10B981", flexShrink: 0 }} />
                  <div className="flex-1">
                    <div style={{ fontSize: 12, color: "#1F2937" }}>{sq.action}</div>
                    <div style={{ fontSize: 10, color: "#9CA3AF" }}>{sq.time}</div>
                  </div>
                  <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, background: sq.status === "pending" ? "#FFFBEB" : "#E8F5ED", color: sq.status === "pending" ? "#D97706" : "#1F6B3A" }}>
                    {sq.status === "pending" ? "Queued" : "Synced"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
