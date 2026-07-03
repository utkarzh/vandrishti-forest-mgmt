import { useState, useRef, useEffect, useCallback } from "react";
import { Bot, X, Send, Maximize2, Sparkles, Mic, ChevronRight, Leaf, MapPin, ClipboardList, BarChart3, TreePine } from "lucide-react";

/* ─── Context-aware suggestions per module ─────────────────────────── */
const contextSuggestions: Record<string, { icon: React.ReactNode; label: string }[]> = {
  gis: [
    { icon: <MapPin size={11} />, label: "Show patrol coverage gaps" },
    { icon: <Leaf size={11} />, label: "Analyze plantation density" },
    { icon: <BarChart3 size={11} />, label: "Asset health overview" },
  ],
  tasks: [
    { icon: <ClipboardList size={11} />, label: "Show overdue tasks" },
    { icon: <BarChart3 size={11} />, label: "Workload by range" },
    { icon: <ChevronRight size={11} />, label: "Pending assignments" },
  ],
  nursery: [
    { icon: <TreePine size={11} />, label: "Seedling availability" },
    { icon: <BarChart3 size={11} />, label: "Mortality analysis" },
    { icon: <Leaf size={11} />, label: "Survival rate trends" },
  ],
  dashboard: [
    { icon: <BarChart3 size={11} />, label: "Summarize today's status" },
    { icon: <Leaf size={11} />, label: "Plantation progress" },
    { icon: <ClipboardList size={11} />, label: "Top alerts summary" },
  ],
  patrolling: [
    { icon: <MapPin size={11} />, label: "Recent patrol activity" },
    { icon: <BarChart3 size={11} />, label: "Coverage percentage" },
    { icon: <ChevronRight size={11} />, label: "Missed patrol zones" },
  ],
  assets: [
    { icon: <BarChart3 size={11} />, label: "Assets needing repair" },
    { icon: <MapPin size={11} />, label: "Asset location map" },
    { icon: <ClipboardList size={11} />, label: "Maintenance schedule" },
  ],
  reports: [
    { icon: <BarChart3 size={11} />, label: "Generate monthly report" },
    { icon: <Leaf size={11} />, label: "Survival rate report" },
    { icon: <ClipboardList size={11} />, label: "Task completion stats" },
  ],
  executive: [
    { icon: <BarChart3 size={11} />, label: "Division performance KPIs" },
    { icon: <Leaf size={11} />, label: "Forest cover change" },
    { icon: <ClipboardList size={11} />, label: "Budget utilization" },
  ],
};

const defaultSuggestions = [
  { icon: <Leaf size={11} />, label: "Nurseries below 60% survival" },
  { icon: <MapPin size={11} />, label: "Roads needing repair" },
  { icon: <BarChart3 size={11} />, label: "Plantation progress summary" },
  { icon: <ClipboardList size={11} />, label: "Show overdue tasks" },
];

const aiResponses: Record<string, string> = {
  "nurseries below 60% survival": "1 nursery below 60%: Sonepur Division Nursery (48%). Recommend immediate intervention — check water supply and shading.",
  "seedling availability": "Total seedlings available: 2.4M across 6 nurseries. Highest stock at Bargarh (420K). Lowest at Padampur (38K).",
  "mortality analysis": "Average mortality this quarter: 12.4%. Spike in May — drought stress likely. Balangir nursery most affected (22%).",
  "survival rate trends": "Survival rates improving: Q1 67% → Q2 71% → Q3 (projected) 74%. Bamboo species outperforming hardwoods.",
  "roads needing repair": "3 road assets critical: RF-RD-048, RF-RD-112, RF-RD-201. Estimated repair: ₹18.4L. RF-RD-048 is highest priority.",
  "overdue tasks": "32 overdue tasks. Barpali range leads with 8. 14 are plantation-related. Escalation recommended for 6 high-priority items.",
  "workload by range": "Barpali: 18 tasks. Redhakhol: 12. Sonepur: 9. Bargarh: 7. Barpali is critically overloaded.",
  "patrol coverage": "Current patrol coverage: 84%. 3 zones uncovered in eastern sector. Last patrol: Barpali Zone-4 (6 hrs ago).",
  "coverage percentage": "84.2% coverage this week. Down 3% from last week. Northern Redhakhol range has gaps — 2 patrol units needed.",
  "plantation progress": "2.4M seedlings planted this season. Target: 3.1M. Completion: 77%. On track for Q4 target.",
  "division performance kpis": "Overall score: 82/100. Plantation: 77%. Patrolling: 84%. Task completion: 68%. Budget utilized: 61%.",
  "budget utilization": "Budget utilized: ₹4.2Cr of ₹6.9Cr (61%). Nursery ops: ₹1.1Cr. Plantation: ₹2.0Cr. Roads: ₹0.6Cr. ₹2.7Cr remaining.",
};

/* ─── Position helpers ───────────────────────────────────────────────── */
const SNAP_MARGIN = 24;
const BTN_SIZE = 68;

function snapPosition(x: number, y: number, vw: number, vh: number) {
  const midX = vw / 2;
  const snapX = x + BTN_SIZE / 2 < midX ? SNAP_MARGIN : vw - BTN_SIZE - SNAP_MARGIN;
  const clampedY = Math.max(SNAP_MARGIN, Math.min(y, vh - BTN_SIZE - SNAP_MARGIN));
  return { x: snapX, y: clampedY };
}

function loadPosition(vw: number, vh: number) {
  try {
    const raw = localStorage.getItem("vandrishti-ai-pos");
    if (raw) {
      const { x, y } = JSON.parse(raw);
      return {
        x: Math.max(SNAP_MARGIN, Math.min(x, vw - BTN_SIZE - SNAP_MARGIN)),
        y: Math.max(SNAP_MARGIN, Math.min(y, vh - BTN_SIZE - SNAP_MARGIN)),
      };
    }
  } catch {}
  return { x: vw - BTN_SIZE - SNAP_MARGIN, y: vh - BTN_SIZE - SNAP_MARGIN - 60 };
}

/* ─── Component ──────────────────────────────────────────────────────── */
interface AIFloatingWidgetProps {
  onOpenFull: () => void;
  activeModule?: string;
}

export function AIFloatingWidget({ onOpenFull, activeModule = "dashboard" }: AIFloatingWidgetProps) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  const [pos, setPos] = useState(() => loadPosition(vw, vh));
  const [dragging, setDragging] = useState(false);
  const [snapping, setSnapping] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [input, setInput] = useState("");
  const [notifCount] = useState(2);
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([
    { role: "ai", text: "Namaskar! I am your VanDrishti AI assistant. Ask me anything about Redhakhol Division." },
  ]);
  const [loading, setLoading] = useState(false);

  const dragRef = useRef({ active: false, startX: 0, startY: 0, originX: 0, originY: 0 });
  const posRef = useRef(pos);
  const btnRef = useRef<HTMLButtonElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  posRef.current = pos;

  const suggestions = contextSuggestions[activeModule] || defaultSuggestions;

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Persist position
  useEffect(() => {
    localStorage.setItem("vandrishti-ai-pos", JSON.stringify(pos));
  }, [pos]);

  /* ── Drag handlers ─────────────────────────────────────── */
  const onPointerDown = useCallback((e: React.PointerEvent) => {
    if (open) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { active: true, startX: e.clientX, startY: e.clientY, originX: posRef.current.x, originY: posRef.current.y };
    setDragging(true);
  }, [open]);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setPos({
      x: Math.max(0, Math.min(dragRef.current.originX + dx, window.innerWidth - BTN_SIZE)),
      y: Math.max(0, Math.min(dragRef.current.originY + dy, window.innerHeight - BTN_SIZE)),
    });
  }, []);

  const onPointerUp = useCallback((e: React.PointerEvent) => {
    if (!dragRef.current.active) return;
    const dx = Math.abs(e.clientX - dragRef.current.startX);
    const dy = Math.abs(e.clientY - dragRef.current.startY);
    const wasDrag = dx > 6 || dy > 6;
    dragRef.current.active = false;
    setDragging(false);

    if (wasDrag) {
      setSnapping(true);
      const snapped = snapPosition(posRef.current.x, posRef.current.y, window.innerWidth, window.innerHeight);
      setPos(snapped);
      setTimeout(() => setSnapping(false), 350);
    } else {
      setOpen((o) => !o);
    }
  }, []);

  const send = (text?: string) => {
    const q = (text || input).trim();
    if (!q) return;
    setMessages((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setLoading(true);

    const key = Object.keys(aiResponses).find((k) => q.toLowerCase().includes(k));
    setTimeout(() => {
      setMessages((m) => [...m, {
        role: "ai",
        text: key
          ? aiResponses[key]
          : `Analyzing "${q}" for Redhakhol Division... 84% patrol coverage, 2.4M seedlings, 12 open alerts. Want a detailed report?`,
      }]);
      setLoading(false);
    }, 1100);
  };

  /* ── Drawer side: open right if button is on left, open left if on right ── */
  const btnOnRight = pos.x + BTN_SIZE / 2 > window.innerWidth / 2;
  const drawerRight = btnOnRight
    ? window.innerWidth - pos.x - BTN_SIZE
    : undefined;
  const drawerLeft = !btnOnRight ? pos.x + BTN_SIZE + 12 : undefined;
  const drawerTop = Math.max(SNAP_MARGIN, Math.min(pos.y - 32, window.innerHeight - 560 - SNAP_MARGIN));

  return (
    <>
      {/* ── Drawer / Chat Panel ───────────────────────────────────── */}
      {open && (
        <div
          className="fixed z-[9998] flex flex-col rounded-2xl overflow-hidden"
          style={{
            width: 400,
            height: 540,
            top: drawerTop,
            right: btnOnRight ? Math.max(SNAP_MARGIN, drawerRight ?? SNAP_MARGIN) : undefined,
            left: !btnOnRight ? drawerLeft : undefined,
            background: "#ffffff",
            border: "1px solid rgba(31,107,58,0.14)",
            boxShadow: "0 24px 64px rgba(31,107,58,0.18), 0 4px 16px rgba(0,0,0,0.08)",
            animation: "drawerOpen 0.28s cubic-bezier(0.34,1.56,0.64,1)",
          }}
        >
          {/* Header */}
          <div
            className="flex items-center gap-3 px-4 py-3 shrink-0"
            style={{ background: "linear-gradient(135deg,#1a5c32 0%,#2E8B57 60%,#3aae70 100%)" }}
          >
            <div
              className="flex items-center justify-center rounded-full shrink-0"
              style={{ width: 34, height: 34, background: "rgba(255,255,255,0.18)", backdropFilter: "blur(4px)", border: "1.5px solid rgba(255,255,255,0.3)" }}
            >
              <Bot size={18} color="#fff" />
            </div>
            <div className="flex-1 min-w-0">
              <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", lineHeight: 1.2 }}>VanDrishti AI</div>
              <div className="flex items-center gap-1.5">
                <div className="rounded-full" style={{ width: 6, height: 6, background: "#86EFAC", boxShadow: "0 0 4px #86EFAC" }} />
                <span style={{ fontSize: 10, color: "rgba(255,255,255,0.8)", lineHeight: 1.2 }}>Online · Redhakhol Division</span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={onOpenFull}
                title="Open full assistant"
                className="flex items-center justify-center rounded-lg transition-all hover:bg-white/20"
                style={{ width: 28, height: 28 }}
              >
                <Maximize2 size={13} color="rgba(255,255,255,0.85)" />
              </button>
              <button
                onClick={() => setOpen(false)}
                title="Minimize"
                className="flex items-center justify-center rounded-lg transition-all hover:bg-white/20"
                style={{ width: 28, height: 28 }}
              >
                <X size={13} color="rgba(255,255,255,0.85)" />
              </button>
            </div>
          </div>

          {/* Context strip */}
          <div
            className="px-4 py-2 flex items-center gap-2 shrink-0"
            style={{ background: "#F0F8F3", borderBottom: "1px solid rgba(31,107,58,0.08)" }}
          >
            <Sparkles size={11} color="#1F6B3A" />
            <span style={{ fontSize: 10, color: "#1F6B3A", fontWeight: 600 }}>
              Context: {activeModule.charAt(0).toUpperCase() + activeModule.slice(1)}
            </span>
            <span style={{ fontSize: 10, color: "#6B7280", marginLeft: 4 }}>— Try asking:</span>
            <div className="flex items-center gap-1 overflow-x-auto ml-1" style={{ scrollbarWidth: "none" }}>
              {suggestions.slice(0, 2).map((s, i) => (
                <button
                  key={i}
                  onClick={() => send(s.label)}
                  className="flex items-center gap-1 rounded-full px-2 py-0.5 whitespace-nowrap shrink-0 transition-colors hover:bg-green-100"
                  style={{ fontSize: 10, color: "#1F6B3A", background: "rgba(31,107,58,0.08)", border: "1px solid rgba(31,107,58,0.18)" }}
                >
                  {s.icon}
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3" style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(31,107,58,0.2) transparent" }}>
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                {msg.role === "ai" && (
                  <div
                    className="flex items-center justify-center rounded-full shrink-0 self-end"
                    style={{ width: 26, height: 26, background: "linear-gradient(135deg,#1F6B3A,#2E8B57)", boxShadow: "0 2px 6px rgba(31,107,58,0.3)" }}
                  >
                    <Bot size={12} color="#fff" />
                  </div>
                )}
                <div
                  className="rounded-2xl px-3 py-2"
                  style={{
                    maxWidth: "78%",
                    fontSize: 12.5,
                    lineHeight: 1.55,
                    background: msg.role === "ai" ? "#F4F9F5" : "linear-gradient(135deg,#1F6B3A,#2E8B57)",
                    color: msg.role === "ai" ? "#1F2937" : "#fff",
                    border: msg.role === "ai" ? "1px solid rgba(31,107,58,0.1)" : "none",
                    borderBottomLeftRadius: msg.role === "ai" ? 4 : undefined,
                    borderBottomRightRadius: msg.role === "user" ? 4 : undefined,
                    boxShadow: msg.role === "user" ? "0 2px 8px rgba(31,107,58,0.2)" : "none",
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-2">
                <div className="flex items-center justify-center rounded-full shrink-0 self-end" style={{ width: 26, height: 26, background: "linear-gradient(135deg,#1F6B3A,#2E8B57)" }}>
                  <Bot size={12} color="#fff" />
                </div>
                <div className="rounded-2xl px-4 py-3 flex gap-1.5 items-center" style={{ background: "#F4F9F5", border: "1px solid rgba(31,107,58,0.1)", borderBottomLeftRadius: 4 }}>
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="rounded-full" style={{ width: 6, height: 6, background: "#1F6B3A", animation: `typingDot 1.2s infinite ${i * 0.18}s` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick suggestions */}
          <div className="px-3 pb-2 flex gap-1.5 overflow-x-auto shrink-0" style={{ scrollbarWidth: "none" }}>
            {suggestions.map((s, i) => (
              <button
                key={i}
                onClick={() => send(s.label)}
                className="flex items-center gap-1.5 rounded-full px-2.5 py-1 border whitespace-nowrap shrink-0 transition-all hover:bg-green-50 hover:border-green-400"
                style={{ fontSize: 10.5, color: "#1F6B3A", borderColor: "rgba(31,107,58,0.22)", background: "#F8FBF8" }}
              >
                {s.icon}
                {s.label}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 shrink-0" style={{ borderTop: "1px solid rgba(31,107,58,0.09)" }}>
            <div
              className="flex items-center gap-2 rounded-xl px-3 py-2"
              style={{ background: "#F4F9F5", border: "1px solid rgba(31,107,58,0.18)" }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Ask about Redhakhol Division..."
                className="flex-1 bg-transparent outline-none"
                style={{ fontSize: 12.5, color: "#374151" }}
              />
              <button
                className="flex items-center justify-center rounded-lg transition-colors"
                style={{ width: 28, height: 28, background: "rgba(31,107,58,0.08)", color: "#6B7280" }}
                title="Voice input"
              >
                <Mic size={12} />
              </button>
              <button
                onClick={() => send()}
                disabled={!input.trim()}
                className="flex items-center justify-center rounded-lg transition-all"
                style={{
                  width: 28,
                  height: 28,
                  background: input.trim() ? "linear-gradient(135deg,#1F6B3A,#2E8B57)" : "rgba(31,107,58,0.1)",
                  boxShadow: input.trim() ? "0 2px 8px rgba(31,107,58,0.3)" : "none",
                }}
              >
                <Send size={12} color={input.trim() ? "#fff" : "#9CA3AF"} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Floating Action Button ────────────────────────────────── */}
      <div
        className="fixed z-[9999]"
        style={{ left: pos.x, top: pos.y, transition: snapping ? "left 0.32s cubic-bezier(0.34,1.2,0.64,1), top 0.32s cubic-bezier(0.34,1.2,0.64,1)" : "none" }}
      >
        {/* Tooltip */}
        {hovered && !dragging && !open && (
          <div
            className="absolute rounded-lg px-2.5 py-1.5 whitespace-nowrap pointer-events-none"
            style={{
              bottom: BTN_SIZE + 8,
              left: "50%",
              transform: "translateX(-50%)",
              background: "rgba(20,50,32,0.92)",
              color: "#fff",
              fontSize: 11,
              fontWeight: 600,
              backdropFilter: "blur(8px)",
              animation: "tooltipFade 0.15s ease",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            }}
          >
            VanDrishti AI
            <div style={{ position: "absolute", bottom: -4, left: "50%", transform: "translateX(-50%)", width: 8, height: 8, background: "rgba(20,50,32,0.92)", clipPath: "polygon(0 0,100% 0,50% 100%)" }} />
          </div>
        )}

        {/* Notification badge */}
        {!open && notifCount > 0 && (
          <div
            className="absolute flex items-center justify-center rounded-full pointer-events-none"
            style={{
              width: 18, height: 18,
              top: -3, right: -3,
              background: "#EF4444",
              border: "2px solid #fff",
              fontSize: 9,
              fontWeight: 700,
              color: "#fff",
              zIndex: 1,
              boxShadow: "0 1px 4px rgba(239,68,68,0.4)",
            }}
          >
            {notifCount}
          </div>
        )}

        {/* Pulse ring — only when closed */}
        {!open && (
          <div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{ animation: "fabPulse 2.8s ease-out infinite", background: "rgba(31,107,58,0.25)" }}
          />
        )}

        {/* Main button */}
        <button
          ref={btnRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="flex items-center justify-center rounded-full select-none outline-none"
          style={{
            width: BTN_SIZE,
            height: BTN_SIZE,
            background: open
              ? "linear-gradient(135deg,#dc2626,#ef4444)"
              : "linear-gradient(135deg,#1a5c32 0%,#2E8B57 60%,#3aae70 100%)",
            boxShadow: open
              ? "0 6px 20px rgba(220,38,38,0.4), 0 2px 8px rgba(0,0,0,0.15)"
              : "0 8px 28px rgba(31,107,58,0.45), 0 3px 10px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.15)",
            cursor: dragging ? "grabbing" : "grab",
            transform: hovered && !dragging ? "scale(1.06)" : "scale(1)",
            transition: "transform 0.2s ease, box-shadow 0.2s ease, background 0.3s ease",
            border: "2.5px solid rgba(255,255,255,0.25)",
          }}
          aria-label={open ? "Close VanDrishti AI" : "Open VanDrishti AI"}
        >
          {open ? (
            <X size={22} color="#fff" strokeWidth={2.5} />
          ) : (
            <div className="relative flex items-center justify-center">
              <Bot size={24} color="#fff" strokeWidth={1.8} />
              <Sparkles
                size={10}
                color="rgba(255,255,255,0.9)"
                style={{ position: "absolute", top: -6, right: -7, animation: "sparkSpin 3s linear infinite" }}
              />
            </div>
          )}
        </button>
      </div>

      <style>{`
        @keyframes typingDot {
          0%, 60%, 100% { transform: scale(0.5); opacity: 0.4; }
          30% { transform: scale(1); opacity: 1; }
        }
        @keyframes fabPulse {
          0% { transform: scale(1); opacity: 0.6; }
          70% { transform: scale(1.55); opacity: 0; }
          100% { transform: scale(1.55); opacity: 0; }
        }
        @keyframes sparkSpin {
          0% { transform: rotate(0deg) scale(1); opacity: 0.9; }
          50% { transform: rotate(180deg) scale(1.3); opacity: 1; }
          100% { transform: rotate(360deg) scale(1); opacity: 0.9; }
        }
        @keyframes drawerOpen {
          0% { opacity: 0; transform: scale(0.92) translateY(12px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes tooltipFade {
          from { opacity: 0; transform: translateX(-50%) translateY(4px); }
          to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </>
  );
}
