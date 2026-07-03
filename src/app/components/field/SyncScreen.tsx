import { useState } from "react";
import {
  Upload, Download, Wifi, WifiOff, CheckCircle, Clock,
  AlertTriangle, RefreshCw, HardDrive, Camera, Map,
  Shield, Package, RotateCcw, Zap, X, ChevronRight,
  Bot, Send, Sparkles, MessageSquare
} from "lucide-react";

// ─── Sync Screen ───
interface SyncScreenProps {
  isOffline: boolean;
  onToggleOffline: () => void;
}

const pendingItems = [
  { type: "Photo", label: "6 inspection photos — WT-012", size: "14.2 MB", icon: Camera, color: "#3B82F6" },
  { type: "Patrol Track", label: "GPS track — Beat 3 Jun 12", size: "0.8 MB", icon: Shield, color: "#1F6B3A" },
  { type: "Inspection", label: "Asset inspection — WT-012", size: "0.2 MB", icon: Package, color: "#8B5CF6" },
  { type: "Task", label: "Task completion — BP-241", size: "0.1 MB", icon: CheckCircle, color: "#10B981" },
];

export function SyncScreen({ isOffline, onToggleOffline }: SyncScreenProps) {
  const [syncing, setSyncing] = useState(false);
  const [syncDone, setSyncDone] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleSync = () => {
    if (isOffline) return;
    setSyncing(true);
    setSyncDone(false);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setSyncing(false);
          setSyncDone(true);
          return 100;
        }
        return p + 4;
      });
    }, 80);
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      {/* Connection status */}
      <div className="mx-3 mt-3 rounded-2xl border p-4" style={{ background: "#fff", borderColor: isOffline ? "#FDE68A" : "rgba(16,185,129,0.2)" }}>
        <div className="flex items-center gap-3">
          <div className="rounded-2xl flex items-center justify-center" style={{ width: 44, height: 44, background: isOffline ? "#FFFBEB" : "#E8F5ED" }}>
            {isOffline ? <WifiOff size={22} style={{ color: "#D97706" }} /> : <Wifi size={22} style={{ color: "#10B981" }} />}
          </div>
          <div className="flex-1">
            <div style={{ fontSize: 14, fontWeight: 700, color: "#1F2937" }}>
              {isOffline ? "Offline Mode Active" : "Connected to Network"}
            </div>
            <div style={{ fontSize: 11, color: "#6B7280", marginTop: 1 }}>
              {isOffline ? "Data will sync when connected" : "VanDrishti Server · Secure"}
            </div>
          </div>
          <button
            onClick={onToggleOffline}
            className="rounded-xl px-3 py-1.5 text-xs font-semibold"
            style={{ background: isOffline ? "#FFFBEB" : "#E8F5ED", color: isOffline ? "#D97706" : "#1F6B3A" }}
          >
            {isOffline ? "Simulate Online" : "Simulate Offline"}
          </button>
        </div>
      </div>

      {/* Storage */}
      <div className="mx-3 mt-3 rounded-2xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="flex items-center gap-2 mb-3">
          <HardDrive size={14} style={{ color: "#1F6B3A" }} />
          <span style={{ fontSize: 12, fontWeight: 700, color: "#1F2937" }}>Storage</span>
          <span style={{ fontSize: 11, color: "#9CA3AF", marginLeft: "auto" }}>324 / 512 MB used</span>
        </div>
        <div className="rounded-full overflow-hidden" style={{ height: 8, background: "#E5E7EB" }}>
          <div className="h-full rounded-full" style={{ width: "63%", background: "linear-gradient(90deg, #1F6B3A, #2E8B57)" }} />
        </div>
        <div className="flex justify-between mt-2">
          {[
            { label: "Maps", size: "215 MB", color: "#1F6B3A" },
            { label: "Media", size: "82 MB", color: "#3B82F6" },
            { label: "Data", size: "27 MB", color: "#8B5CF6" },
          ].map(({ label, size, color }) => (
            <div key={label} className="flex items-center gap-1">
              <div className="rounded-full" style={{ width: 6, height: 6, background: color }} />
              <span style={{ fontSize: 9, color: "#6B7280" }}>{label}: {size}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Pending uploads */}
      <div className="mx-3 mt-3">
        <div className="flex items-center justify-between mb-2">
          <div style={{ fontSize: 12, fontWeight: 700, color: "#1F2937" }}>Pending Upload</div>
          <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, background: "#FFFBEB", color: "#D97706", fontWeight: 700 }}>
            {pendingItems.length} items · 15.3 MB
          </span>
        </div>
        <div className="flex flex-col gap-2">
          {pendingItems.map((item, i) => (
            <div key={i} className="rounded-2xl border p-3 flex items-center gap-3" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
              <div className="rounded-xl flex items-center justify-center shrink-0" style={{ width: 36, height: 36, background: `${item.color}12` }}>
                <item.icon size={18} style={{ color: item.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }} className="truncate">{item.label}</div>
                <div style={{ fontSize: 10, color: "#9CA3AF" }}>{item.type} · {item.size}</div>
              </div>
              {syncing ? (
                <div className="rounded-full" style={{ width: 8, height: 8, background: "#F59E0B" }} />
              ) : syncDone ? (
                <CheckCircle size={16} style={{ color: "#10B981" }} />
              ) : (
                <Upload size={14} style={{ color: "#9CA3AF" }} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Sync progress */}
      {syncing && (
        <div className="mx-3 mt-3 rounded-2xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <div className="flex items-center justify-between mb-2">
            <span style={{ fontSize: 12, fontWeight: 700, color: "#1F2937" }}>Uploading...</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: "#1F6B3A" }}>{progress}%</span>
          </div>
          <div className="rounded-full overflow-hidden" style={{ height: 8, background: "#E5E7EB" }}>
            <div className="h-full rounded-full transition-all" style={{ width: `${progress}%`, background: "linear-gradient(90deg, #1F6B3A, #10B981)" }} />
          </div>
        </div>
      )}

      {syncDone && (
        <div className="mx-3 mt-3 rounded-2xl border p-3 flex items-center gap-2" style={{ background: "#E8F5ED", borderColor: "rgba(16,185,129,0.3)" }}>
          <CheckCircle size={16} style={{ color: "#10B981" }} />
          <span style={{ fontSize: 12, fontWeight: 600, color: "#1F6B3A" }}>All data uploaded successfully!</span>
        </div>
      )}

      {/* Offline maps */}
      <div className="mx-3 mt-3 mb-4">
        <div style={{ fontSize: 12, fontWeight: 700, color: "#1F2937", marginBottom: 8 }}>Offline Map Packs</div>
        {[
          { name: "Padampur Range", size: "128 MB", status: "synced", expires: "Jun 19" },
          { name: "Barpali Range", size: "84 MB", status: "synced", expires: "Jun 18" },
          { name: "Sonepur Reserve", size: "64 MB", status: "outdated", expires: "Jun 17" },
        ].map((pack) => (
          <div key={pack.name} className="rounded-2xl border p-3 mb-2 flex items-center gap-3" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
            <div className="rounded-xl flex items-center justify-center shrink-0" style={{ width: 32, height: 32, background: "#E8F5ED" }}>
              <Map size={16} style={{ color: "#1F6B3A" }} />
            </div>
            <div className="flex-1">
              <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{pack.name}</div>
              <div style={{ fontSize: 10, color: "#9CA3AF" }}>{pack.size} · Expires {pack.expires}</div>
            </div>
            <span className="rounded-full px-2 py-0.5" style={{ fontSize: 9, fontWeight: 600, background: pack.status === "synced" ? "#E8F5ED" : "#FFFBEB", color: pack.status === "synced" ? "#1F6B3A" : "#D97706" }}>
              {pack.status === "synced" ? "Synced" : "Outdated"}
            </span>
          </div>
        ))}
      </div>

      {/* Sync button */}
      <div className="sticky bottom-0 px-4 py-3 border-t" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
        <button
          onClick={handleSync}
          disabled={isOffline || syncing}
          className="w-full py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 transition-all"
          style={{
            background: isOffline ? "#E5E7EB" : syncing ? "#E8F5ED" : "#1F6B3A",
            color: isOffline ? "#9CA3AF" : syncing ? "#1F6B3A" : "#fff",
          }}
        >
          {syncing ? <><RotateCcw size={18} className="animate-spin" />Syncing...</> : syncDone ? <><CheckCircle size={18} />All Synced</> : <><Zap size={18} />Sync Now</>}
        </button>
        {isOffline && <div style={{ fontSize: 11, color: "#D97706", textAlign: "center", marginTop: 8 }}>Connect to network to sync</div>}
      </div>
    </div>
  );
}

// ─── Emergency Mode ───
export function EmergencyMode({ onNavigate }: { onNavigate: (s: string) => void }) {
  const [triggered, setTriggered] = useState<string | null>(null);

  const alerts = [
    { id: "fire", label: "Fire Alert", desc: "Report forest fire incident", color: "#EF4444", bg: "#FEF2F2" },
    { id: "poaching", label: "Poaching Report", desc: "Wildlife crime report", color: "#DC2626", bg: "#FEF2F2" },
    { id: "wildlife", label: "Wildlife Conflict", desc: "Human-wildlife conflict", color: "#D97706", bg: "#FFFBEB" },
    { id: "contact", label: "Emergency Contact", desc: "Call DFO / Range Officer", color: "#1F6B3A", bg: "#E8F5ED" },
    { id: "sos", label: "SOS — Share Location", desc: "Send GPS to all officers", color: "#7C3AED", bg: "#F5F3FF" },
  ];

  if (triggered) {
    const alert = alerts.find((a) => a.id === triggered)!;
    return (
      <div className="flex flex-col h-full items-center justify-center px-6" style={{ background: alert.bg }}>
        <div className="w-20 h-20 rounded-full flex items-center justify-center mb-4 animate-pulse" style={{ background: `${alert.color}20`, border: `3px solid ${alert.color}` }}>
          <AlertTriangle size={36} style={{ color: alert.color }} />
        </div>
        <div style={{ fontSize: 20, fontWeight: 800, color: alert.color, marginBottom: 6 }}>{alert.label} Sent!</div>
        <div style={{ fontSize: 13, color: "#6B7280", textAlign: "center", marginBottom: 24 }}>
          Alert transmitted to DFO, ACF, and Range Officers. Your GPS location has been shared.
        </div>
        <div className="w-full rounded-2xl border p-4 mb-4" style={{ background: "#fff", borderColor: `${alert.color}30` }}>
          {[
            { label: "Alert Type", value: alert.label },
            { label: "Your Location", value: "20.8924°N 83.9482°E" },
            { label: "Time", value: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
            { label: "Notified", value: "DFO, ACF, RO Pradeep" },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between py-2 border-b last:border-0" style={{ borderColor: "rgba(31,107,58,0.07)", fontSize: 12 }}>
              <span style={{ color: "#6B7280" }}>{label}</span>
              <span style={{ fontWeight: 600, color: "#1F2937" }}>{value}</span>
            </div>
          ))}
        </div>
        <button onClick={() => setTriggered(null)} className="w-full py-3.5 rounded-2xl font-bold text-sm" style={{ background: "#1F2937", color: "#fff" }}>
          Cancel Alert
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full" style={{ background: "#FEF2F2" }}>
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-center gap-2">
          <AlertTriangle size={20} style={{ color: "#DC2626" }} />
          <div style={{ fontSize: 17, fontWeight: 800, color: "#DC2626" }}>Emergency Mode</div>
        </div>
        <div style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>Tap to send immediate alert to supervisors</div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 flex flex-col gap-3">
        {alerts.map((alert) => (
          <button
            key={alert.id}
            onClick={() => setTriggered(alert.id)}
            className="rounded-2xl border p-4 text-left flex items-center gap-4 active:scale-98 transition-transform"
            style={{ background: "#fff", borderColor: `${alert.color}25` }}
          >
            <div className="rounded-2xl flex items-center justify-center shrink-0" style={{ width: 52, height: 52, background: alert.bg }}>
              <AlertTriangle size={24} style={{ color: alert.color }} />
            </div>
            <div className="flex-1">
              <div style={{ fontSize: 16, fontWeight: 800, color: alert.color }}>{alert.label}</div>
              <div style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>{alert.desc}</div>
            </div>
            <ChevronRight size={20} style={{ color: "#9CA3AF" }} />
          </button>
        ))}
      </div>

      <div className="px-4 py-3 border-t" style={{ borderColor: "rgba(239,68,68,0.15)", background: "#fff" }}>
        <div style={{ fontSize: 11, color: "#9CA3AF", textAlign: "center" }}>
          All alerts automatically share your GPS location and notify supervisors
        </div>
      </div>
    </div>
  );
}

// ─── Field AI Assistant ───
const fieldAIResponses: Record<string, string> = {
  "What tasks are pending?": "You have **4 pending tasks** today:\n1. Inspect Watch Tower WT-012 (High · 10:00 AM)\n2. Road documentation RD-041 (Medium · 2:00 PM)\n3. Nursery check — Barpali (Low · 4:00 PM)\n4. QR scan — SMC Dam (Low)\n\nHighest priority: WT-012 inspection.",
  "Show nearby assets": "Within **2 km** of your current position:\n- Watch Tower WT-012 (1.2 km NE)\n- Check Gate CG-007 (0.8 km W)\n- SMC Dam SM-031 (1.6 km S)\n- Boundary Pillar BP-241 (2.8 km NE)\n\nTap any to navigate.",
  "Summarize today's patrol": "Your patrol today covered **4.2 km** in 1h 22m. You logged **2 observations** (1 elephant sighting, 1 encroachment sign). GPS coverage: Beat 3 North. Coverage: 58% complete.",
};

export function FieldAIScreen() {
  const [messages, setMessages] = useState([
    { role: "ai" as const, text: "Hi Arjun! I'm your VanDrishti field assistant. Ask me about your tasks, nearby assets, or patrol status." }
  ]);
  const [input, setInput] = useState("");

  const suggestions = ["What tasks are pending?", "Show nearby assets", "Summarize today's patrol"];

  const handleSend = (text: string) => {
    const msg = text || input;
    if (!msg) return;
    setMessages((p) => [...p, { role: "user" as const, text: msg }]);
    setInput("");
    setTimeout(() => {
      const response = fieldAIResponses[msg] || `Analyzing "${msg}" against your field data...`;
      setMessages((p) => [...p, { role: "ai" as const, text: response }]);
    }, 700);
  };

  return (
    <div className="flex flex-col h-full" style={{ background: "#F7F9F7" }}>
      <div className="px-4 py-3 border-b flex items-center gap-3" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
        <div className="rounded-2xl flex items-center justify-center" style={{ width: 36, height: 36, background: "linear-gradient(135deg, #1F6B3A, #2E8B57)" }}>
          <Sparkles size={18} style={{ color: "#fff" }} />
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#1F2937" }}>VanDrishti AI</div>
          <div style={{ fontSize: 11, color: "#1F6B3A" }}>Field Assistant · Online</div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} gap-2`}>
            {msg.role === "ai" && (
              <div className="rounded-full flex items-center justify-center shrink-0 self-end" style={{ width: 26, height: 26, background: "linear-gradient(135deg, #1F6B3A, #2E8B57)" }}>
                <Bot size={12} style={{ color: "#fff" }} />
              </div>
            )}
            <div
              className="rounded-2xl px-4 py-3"
              style={{
                maxWidth: "80%",
                background: msg.role === "user" ? "#1F6B3A" : "#fff",
                color: msg.role === "user" ? "#fff" : "#1F2937",
                fontSize: 13,
                lineHeight: 1.65,
                border: msg.role === "ai" ? "1px solid rgba(31,107,58,0.12)" : "none",
              }}
            >
              {msg.text.split("\n").map((line, j) => (
                <div key={j} style={{ marginTop: j > 0 ? 2 : 0 }}>
                  {line.replace(/\*\*(.*?)\*\*/g, "$1").split("**").map((part, k) => (
                    k % 2 === 1 ? <strong key={k}>{part}</strong> : <span key={k}>{part}</span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="px-4 pb-2">
        <div className="flex flex-wrap gap-2 mb-2">
          {suggestions.map((s) => (
            <button key={s} onClick={() => handleSend(s)} className="rounded-xl px-3 py-1.5 border" style={{ fontSize: 11, color: "#1F6B3A", borderColor: "rgba(31,107,58,0.2)", background: "#F0F8F3" }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2 px-4 py-3 border-t" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#fff" }}>
        <div className="flex-1 flex items-center gap-2 rounded-2xl border px-3 py-2.5" style={{ borderColor: "rgba(31,107,58,0.15)", background: "#F7F9F7" }}>
          <MessageSquare size={14} style={{ color: "#9CA3AF" }} />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend("")}
            placeholder="Ask your assistant..."
            className="flex-1 outline-none bg-transparent"
            style={{ fontSize: 13, color: "#1F2937" }}
          />
        </div>
        <button onClick={() => handleSend("")} className="rounded-2xl flex items-center justify-center" style={{ width: 44, height: 44, background: "#1F6B3A" }}>
          <Send size={16} style={{ color: "#fff" }} />
        </button>
      </div>
    </div>
  );
}
