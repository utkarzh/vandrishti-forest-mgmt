import { useState } from "react";
import {
  Home, Map, CheckSquare, Camera, RefreshCw,
  Wifi, WifiOff, Battery, Bell, ChevronLeft,
  Smartphone, Zap, Leaf, Navigation, Info,
  Shield, AlertTriangle, Bot
} from "lucide-react";
import { HomeScreen } from "./field/HomeScreen";
import { MapScreen } from "./field/MapScreen";
import { TasksScreen } from "./field/TasksScreen";
import { PatrolFlow } from "./field/PatrolFlow";
import { CaptureScreen, QRScanner, GPSValidation, AssetInspection } from "./field/CaptureScreen";
import { SyncScreen, EmergencyMode, FieldAIScreen } from "./field/SyncScreen";

type ScreenId =
  | "home" | "map" | "tasks" | "capture" | "sync"
  | "patrol" | "patrol_active" | "qr" | "gps_validation"
  | "inspection" | "task_detail" | "emergency" | "ai";

const navItems: { id: ScreenId; label: string; icon: typeof Home }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "map", label: "Map", icon: Map },
  { id: "tasks", label: "Tasks", icon: CheckSquare },
  { id: "capture", label: "Capture", icon: Camera },
  { id: "sync", label: "Sync", icon: RefreshCw },
];

const screenTitles: Partial<Record<ScreenId, string>> = {
  home: "Field Operations",
  map: "Field Map",
  tasks: "My Tasks",
  capture: "Capture Evidence",
  sync: "Sync Center",
  patrol: "Start Patrol",
  patrol_active: "Patrol Active",
  qr: "Scan QR Code",
  gps_validation: "GPS Validation",
  inspection: "Asset Inspection",
  task_detail: "Task Details",
  emergency: "Emergency",
  ai: "AI Assistant",
};

// Screens that need dark status bar
const darkScreens: ScreenId[] = ["patrol_active", "capture", "qr", "map"];
// Screens using bottom nav
const mainNavScreens: ScreenId[] = ["home", "map", "tasks", "capture", "sync"];

interface PhoneFrameProps {
  screen: ScreenId;
  children: React.ReactNode;
  onBack: () => void;
  isOffline: boolean;
  batteryLevel: number;
}

function StatusBar({ dark, isOffline, batteryLevel }: { dark: boolean; isOffline: boolean; batteryLevel: number }) {
  const textColor = dark ? "rgba(255,255,255,0.85)" : "#1F2937";
  const subColor = dark ? "rgba(255,255,255,0.55)" : "#6B7280";

  return (
    <div
      className="flex items-center justify-between shrink-0"
      style={{
        padding: "8px 14px 6px",
        background: dark ? "rgba(0,0,0,0.6)" : "#fff",
        borderBottom: dark ? "none" : "1px solid rgba(31,107,58,0.08)",
      }}
    >
      <div style={{ fontSize: 11, fontWeight: 700, color: textColor }}>
        {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
      </div>
      <div className="flex items-center gap-2">
        {isOffline
          ? <WifiOff size={11} style={{ color: "#D97706" }} />
          : <Wifi size={11} style={{ color: "#10B981" }} />
        }
        <div className="flex items-center gap-0.5">
          <div className="rounded-sm overflow-hidden flex items-center" style={{ width: 20, height: 10, border: `1px solid ${dark ? "rgba(255,255,255,0.4)" : "#D1D5DB"}`, padding: "1px" }}>
            <div className="h-full rounded-sm" style={{ width: `${batteryLevel}%`, background: batteryLevel > 30 ? "#10B981" : "#EF4444" }} />
          </div>
          <span style={{ fontSize: 9, color: subColor, marginLeft: 2 }}>{batteryLevel}%</span>
        </div>
        <Navigation size={10} style={{ color: "#10B981" }} />
      </div>
    </div>
  );
}

function TopBar({ screen, onBack, isOffline }: { screen: ScreenId; onBack: () => void; isOffline: boolean }) {
  const isMain = mainNavScreens.includes(screen);
  const isDark = darkScreens.includes(screen);
  if (isDark) return null;

  return (
    <div className="flex items-center gap-2 px-3 py-2.5 shrink-0" style={{ background: "#fff", borderBottom: "1px solid rgba(31,107,58,0.08)" }}>
      {!isMain && (
        <button onClick={onBack} className="rounded-xl p-1.5 -ml-1" style={{ color: "#1F6B3A" }}>
          <ChevronLeft size={20} />
        </button>
      )}
      {isMain && (
        <div className="rounded-xl flex items-center justify-center shrink-0" style={{ width: 28, height: 28, background: "linear-gradient(135deg, #1F6B3A, #2E8B57)" }}>
          <Leaf size={14} style={{ color: "#fff" }} />
        </div>
      )}
      <div className="flex-1">
        <div style={{ fontSize: 14, fontWeight: 700, color: "#1F2937" }}>{screenTitles[screen] || screen}</div>
        {isMain && <div style={{ fontSize: 10, color: "#6B7280" }}>Beat 3 · Padampur Range</div>}
      </div>
      <div className="flex items-center gap-1.5">
        {isOffline && (
          <div className="rounded-full px-2 py-0.5 flex items-center gap-1" style={{ background: "#FFFBEB", fontSize: 9, color: "#D97706", fontWeight: 600 }}>
            <WifiOff size={9} />
            Offline
          </div>
        )}
        <button onClick={() => {}} className="relative">
          <Bell size={18} style={{ color: "#6B7280" }} />
          <div className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full flex items-center justify-center" style={{ background: "#EF4444" }}>
            <span style={{ fontSize: 7, color: "#fff", fontWeight: 800 }}>2</span>
          </div>
        </button>
      </div>
    </div>
  );
}

function BottomNav({ screen, onNavigate }: { screen: ScreenId; onNavigate: (s: ScreenId) => void }) {
  const isMain = mainNavScreens.includes(screen);
  if (!isMain) return null;

  return (
    <div
      className="flex items-center shrink-0 border-t"
      style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)", paddingBottom: "env(safe-area-inset-bottom, 6px)" }}
    >
      {navItems.map(({ id, label, icon: Icon }) => {
        const active = screen === id;
        const hasBadge = id === "sync";
        return (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            className="flex-1 flex flex-col items-center gap-0.5 py-2.5 relative"
          >
            {hasBadge && (
              <div className="absolute top-2 right-1/2 translate-x-3 w-2 h-2 rounded-full" style={{ background: "#D97706" }} />
            )}
            <Icon size={20} style={{ color: active ? "#1F6B3A" : "#9CA3AF" }} />
            <span style={{ fontSize: 10, fontWeight: active ? 700 : 400, color: active ? "#1F6B3A" : "#9CA3AF" }}>{label}</span>
            {active && <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full" style={{ background: "#1F6B3A" }} />}
          </button>
        );
      })}
    </div>
  );
}

function FAB({ onPress }: { onPress: () => void }) {
  return (
    <button
      onClick={onPress}
      className="absolute flex items-center justify-center shadow-xl active:scale-95 transition-transform"
      style={{
        width: 52,
        height: 52,
        bottom: 68,
        right: 16,
        background: "linear-gradient(135deg, #1F6B3A, #2E8B57)",
        borderRadius: "50%",
        zIndex: 50,
        boxShadow: "0 4px 16px rgba(31,107,58,0.4)",
      }}
    >
      <Zap size={22} style={{ color: "#fff" }} />
    </button>
  );
}

export function FieldStaffApp() {
  const [screen, setScreen] = useState<ScreenId>("home");
  const [screenHistory, setScreenHistory] = useState<ScreenId[]>([]);
  const [isOffline, setIsOffline] = useState(true);
  const [batteryLevel] = useState(78);

  const navigate = (s: string) => {
    const target = s as ScreenId;
    setScreenHistory((h) => [...h, screen]);
    setScreen(target);
  };

  const goBack = () => {
    if (screenHistory.length === 0) return;
    const prev = screenHistory[screenHistory.length - 1];
    setScreenHistory((h) => h.slice(0, -1));
    setScreen(prev);
  };

  const isDark = darkScreens.includes(screen);

  const renderScreen = () => {
    switch (screen) {
      case "home": return <HomeScreen onNavigate={navigate} isOffline={isOffline} batteryLevel={batteryLevel} />;
      case "map": return <MapScreen onNavigate={navigate} isOffline={isOffline} />;
      case "tasks": return <TasksScreen onNavigate={navigate} />;
      case "task_detail": return <TasksScreen onNavigate={navigate} />;
      case "capture": return <CaptureScreen onNavigate={navigate} />;
      case "qr": return <QRScanner onNavigate={navigate} />;
      case "gps_validation": return <GPSValidation onNavigate={navigate} />;
      case "inspection": return <AssetInspection onNavigate={navigate} />;
      case "sync": return <SyncScreen isOffline={isOffline} onToggleOffline={() => setIsOffline((o) => !o)} />;
      case "patrol":
      case "patrol_active": return <PatrolFlow onNavigate={navigate} />;
      case "emergency": return <EmergencyMode onNavigate={navigate} />;
      case "ai": return <FieldAIScreen />;
      default: return <HomeScreen onNavigate={navigate} isOffline={isOffline} batteryLevel={batteryLevel} />;
    }
  };

  return (
    <div className="flex h-full overflow-hidden" style={{ background: "#E8EDE8" }}>
      {/* Left context panel */}
      <div
        className="flex flex-col border-r"
        style={{ width: 280, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}
      >
        <div className="px-5 py-5 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="rounded-2xl flex items-center justify-center" style={{ width: 44, height: 44, background: "linear-gradient(135deg, #1F6B3A, #2E8B57)" }}>
              <Smartphone size={22} style={{ color: "#fff" }} />
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 800, color: "#1F2937" }}>Field Staff App</div>
              <div style={{ fontSize: 11, color: "#6B7280" }}>Mobile experience for field officers</div>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-xl px-3 py-2" style={{ background: "#F7F9F7", borderRadius: 12 }}>
            <div className="w-2 h-2 rounded-full" style={{ background: "#10B981" }} />
            <span style={{ fontSize: 11, color: "#6B7280" }}>Guard Arjun Das · FG-2341 · Beat 3</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 10 }}>Navigate to Screen</div>

          {/* Main nav */}
          {([
            { id: "home", label: "Home Dashboard", icon: Home, desc: "Tasks, alerts, quick actions" },
            { id: "map", label: "Field Map", icon: Map, desc: "GPS, layers, offline map" },
            { id: "tasks", label: "Task List", icon: CheckSquare, desc: "My tasks for today" },
            { id: "capture", label: "Capture Evidence", icon: Camera, desc: "Photo/video/voice" },
            { id: "sync", label: "Sync Center", icon: RefreshCw, desc: "Upload queue, offline maps" },
          ] as const).map(({ id, label, icon: Icon, desc }) => (
            <button
              key={id}
              onClick={() => navigate(id)}
              className="w-full flex items-center gap-3 rounded-2xl px-3 py-3 mb-1.5 text-left transition-all"
              style={{
                background: screen === id ? "#E8F5ED" : "#F7F9F7",
                border: "1px solid",
                borderColor: screen === id ? "rgba(31,107,58,0.2)" : "transparent",
              }}
            >
              <div className="rounded-xl flex items-center justify-center shrink-0" style={{ width: 34, height: 34, background: screen === id ? "#1F6B3A" : "#E8F5ED" }}>
                <Icon size={16} style={{ color: screen === id ? "#fff" : "#1F6B3A" }} />
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{label}</div>
                <div style={{ fontSize: 10, color: "#9CA3AF" }}>{desc}</div>
              </div>
            </button>
          ))}

          <div style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 10, marginTop: 16 }}>Flows & Workflows</div>

          {([
            { id: "patrol", label: "Start Patrol Flow", icon: Shield, desc: "Select type → track → complete" },
            { id: "qr", label: "QR Scanner", icon: Camera, desc: "Scan asset QR code" },
            { id: "gps_validation", label: "GPS Validation", icon: Navigation, desc: "Georestriction workflow" },
            { id: "inspection", label: "Asset Inspection", icon: CheckSquare, desc: "Mobile inspection form" },
            { id: "emergency", label: "Emergency Mode", icon: AlertTriangle, desc: "Fire · Poaching · SOS" },
            { id: "ai", label: "AI Field Assistant", icon: Bot, desc: "Ask about tasks & assets" },
          ] as const).map(({ id, label, icon: Icon, desc }) => (
            <button
              key={id}
              onClick={() => navigate(id)}
              className="w-full flex items-center gap-3 rounded-2xl px-3 py-2.5 mb-1 text-left transition-all hover:bg-green-50"
              style={{ background: screen === id ? "#E8F5ED" : "transparent" }}
            >
              <Icon size={15} style={{ color: screen === id ? "#1F6B3A" : "#9CA3AF" }} />
              <div>
                <div style={{ fontSize: 12, fontWeight: screen === id ? 600 : 400, color: screen === id ? "#1F6B3A" : "#4B5563" }}>{label}</div>
                <div style={{ fontSize: 10, color: "#9CA3AF" }}>{desc}</div>
              </div>
            </button>
          ))}

          {/* Offline toggle */}
          <div className="mt-4 rounded-2xl border p-3" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#F7F9F7" }}>
            <div className="flex items-center justify-between mb-1">
              <div style={{ fontSize: 11, fontWeight: 700, color: "#1F2937" }}>Simulate Connectivity</div>
              <button
                onClick={() => setIsOffline((o) => !o)}
                className="rounded-xl px-2.5 py-1 text-xs font-semibold transition-all"
                style={{
                  background: isOffline ? "#FFFBEB" : "#E8F5ED",
                  color: isOffline ? "#D97706" : "#1F6B3A",
                }}
              >
                {isOffline ? "Offline" : "Online"}
              </button>
            </div>
            <div style={{ fontSize: 10, color: "#9CA3AF" }}>Toggle to simulate offline field conditions</div>
          </div>

          {/* Design info */}
          <div className="mt-3 rounded-2xl border p-3" style={{ borderColor: "rgba(31,107,58,0.1)", background: "#F7F9F7" }}>
            <div className="flex items-center gap-2 mb-1">
              <Info size={12} style={{ color: "#1F6B3A" }} />
              <span style={{ fontSize: 11, fontWeight: 700, color: "#1F2937" }}>Design Principles</span>
            </div>
            <div className="flex flex-col gap-1">
              {["Large touch targets (44px min)", "Offline-first architecture", "GPS-driven workflows", "Photo-first evidence capture", "One-hand operation"].map((p) => (
                <div key={p} className="flex items-center gap-1.5">
                  <div className="w-1 h-1 rounded-full shrink-0" style={{ background: "#1F6B3A" }} />
                  <span style={{ fontSize: 10, color: "#6B7280" }}>{p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Phone frame area */}
      <div className="flex-1 flex items-center justify-center" style={{ background: "linear-gradient(135deg, #1A3A1A 0%, #2D5A27 50%, #1F3A1F 100%)" }}>
        {/* Phone frame */}
        <div style={{ position: "relative" }}>
          {/* Outer frame */}
          <div
            className="relative overflow-hidden"
            style={{
              width: 375,
              height: 720,
              borderRadius: 44,
              background: "#fff",
              boxShadow: "0 40px 80px rgba(0,0,0,0.5), 0 0 0 10px #1A1A1A, 0 0 0 12px #2D2D2D",
            }}
          >
            {/* Notch */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 z-50"
              style={{
                width: 120,
                height: 28,
                background: "#1A1A1A",
                borderRadius: "0 0 18px 18px",
              }}
            />

            {/* Screen content */}
            <div className="flex flex-col" style={{ height: "100%", paddingTop: 28 }}>
              {/* Status bar */}
              <StatusBar dark={isDark} isOffline={isOffline} batteryLevel={batteryLevel} />

              {/* Top bar (app header) */}
              <TopBar screen={screen} onBack={goBack} isOffline={isOffline} />

              {/* Main screen */}
              <div className="flex-1 overflow-hidden relative">
                {renderScreen()}
              </div>

              {/* Bottom nav */}
              <BottomNav screen={screen} onNavigate={(s) => navigate(s)} />
            </div>

            {/* FAB */}
            {mainNavScreens.includes(screen) && screen !== "capture" && (
              <FAB onPress={() => navigate("capture")} />
            )}

            {/* Home indicator */}
            <div
              className="absolute bottom-1.5 left-1/2 -translate-x-1/2"
              style={{ width: 120, height: 4, background: "rgba(0,0,0,0.18)", borderRadius: 2 }}
            />
          </div>

          {/* Side buttons */}
          <div className="absolute right-full top-28 flex flex-col gap-3 mr-1.5">
            {[40, 36, 36].map((h, i) => (
              <div key={i} className="rounded-l" style={{ width: 4, height: h, background: "#1A1A1A" }} />
            ))}
          </div>
          <div className="absolute left-full top-36" style={{ width: 4, height: 60, background: "#1A1A1A", borderRadius: "0 4px 4px 0" }} />
        </div>

        {/* Labels */}
        <div className="absolute bottom-6 flex items-center gap-2" style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>
          <Smartphone size={12} />
          VanDrishti Field Staff App · Forest Guard Edition
        </div>
      </div>
    </div>
  );
}
