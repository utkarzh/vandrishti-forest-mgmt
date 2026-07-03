import { useState, useRef, useEffect } from "react";
import {
  Send, Bot, User, Sparkles, TreePine, Package, CheckSquare, Map,
  Mic, RefreshCw, FileText, Shield, ExternalLink, ChevronRight,
  BarChart3, Zap, MicOff,
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { aiResponses, AIResponse } from "./aiData";

const suggestions = [
  { icon: TreePine, text: "Which nurseries have survival below 60%?", color: "#1F6B3A" },
  { icon: Package, text: "Which road assets need urgent repair?", color: "#2563EB" },
  { icon: Shield, text: "Summarize patrol coverage this week", color: "#7C3AED" },
  { icon: FileText, text: "Generate weekly division summary", color: "#D97706" },
  { icon: CheckSquare, text: "List all overdue tasks by range", color: "#DC2626" },
  { icon: Map, text: "Show high fire risk zones", color: "#2E8B57" },
];

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  aiResponse?: AIResponse;
  thinking?: boolean;
}

const sourceTypeColors: Record<string, { color: string; bg: string; icon: string }> = {
  nursery: { color: "#1F6B3A", bg: "#E8F5ED", icon: "🌱" },
  asset: { color: "#2563EB", bg: "#EFF6FF", icon: "🏗️" },
  patrol: { color: "#7C3AED", bg: "#FAF5FF", icon: "🥾" },
  task: { color: "#D97706", bg: "#FFFBEB", icon: "✅" },
  document: { color: "#6B7280", bg: "#F3F4F6", icon: "📄" },
  inspection: { color: "#DC2626", bg: "#FEF2F2", icon: "🔍" },
};

function renderMarkdown(text: string) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br/>');
}

function SourceCard({ source }: { source: AIResponse["sources"][0] }) {
  const cfg = sourceTypeColors[source.type];
  return (
    <div className="flex items-center gap-3 rounded-xl border p-3 hover:shadow-sm transition-shadow cursor-pointer" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
      <div className="rounded-lg flex items-center justify-center shrink-0" style={{ width: 30, height: 30, background: cfg.bg, fontSize: 14 }}>{cfg.icon}</div>
      <div className="flex-1 min-w-0">
        <div style={{ fontSize: 11, fontWeight: 600, color: "#1F2937", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{source.title}</div>
        <div style={{ fontSize: 10, color: "#9CA3AF" }}>{source.date}</div>
      </div>
      <div className="flex items-center gap-1">
        <div style={{ height: 4, width: 32, borderRadius: 2, background: "#F0F4F1", overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${source.confidence}%`, background: source.confidence > 90 ? "#1F6B3A" : "#D97706", borderRadius: 2 }} />
        </div>
        <span style={{ fontSize: 9, color: "#9CA3AF", fontWeight: 600 }}>{source.confidence}%</span>
      </div>
      <ExternalLink size={10} style={{ color: "#9CA3AF", flexShrink: 0 }} />
    </div>
  );
}

function AIMessageBubble({ msg }: { msg: ChatMessage }) {
  const [showSources, setShowSources] = useState(false);
  const resp = msg.aiResponse;

  return (
    <div className="flex gap-3">
      <div className="flex items-center justify-center rounded-full shrink-0 mt-1" style={{ width: 32, height: 32, background: "linear-gradient(135deg,#1F6B3A,#2E8B57)" }}>
        <Bot size={15} color="#fff" />
      </div>
      <div style={{ maxWidth: "80%" }}>
        {/* Main answer */}
        <div className="rounded-2xl px-4 py-3 border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)", fontSize: 13, lineHeight: 1.6, color: "#1F2937" }}>
          <div className="flex items-center gap-1.5 mb-2">
            <Sparkles size={11} style={{ color: "#1F6B3A" }} />
            <span style={{ fontSize: 10, color: "#1F6B3A", fontWeight: 600 }}>VanDrishti AI</span>
          </div>
          <div dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }} />

          {/* Data cards */}
          {resp?.data && (
            <div className="flex flex-col gap-1.5 mt-3">
              {resp.data.map((d, i) => (
                <div key={i} className="flex items-center justify-between rounded-xl px-3 py-2 border" style={{ background: "#FAFAFA", borderColor: `${d.color}25` }}>
                  <span style={{ fontSize: 12, color: "#4B5563" }}>{d.label}</span>
                  <span className="rounded-full px-2 py-0.5" style={{ fontSize: 11, background: `${d.color}15`, color: d.color, fontWeight: 600 }}>{d.value}</span>
                </div>
              ))}
            </div>
          )}

          {/* Actions */}
          {resp?.actions && (
            <div className="flex flex-wrap gap-2 mt-3">
              {resp.actions.map((a, i) => (
                <button key={i} className="flex items-center gap-1 rounded-lg px-2.5 py-1 border text-left" style={{ fontSize: 10, borderColor: "rgba(31,107,58,0.2)", color: "#1F6B3A", background: "#E8F5ED" }}>
                  <ChevronRight size={9} />{a}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Sources toggle */}
        {resp?.sources && (
          <div className="mt-2">
            <button
              onClick={() => setShowSources(!showSources)}
              className="flex items-center gap-1.5 rounded-lg px-2 py-1 hover:bg-green-50 transition-colors"
              style={{ fontSize: 10, color: "#6B7280" }}
            >
              <FileText size={10} />
              {resp.sources.length} sources · {showSources ? "Hide" : "Show"} citations
            </button>
            {showSources && (
              <div className="flex flex-col gap-2 mt-2">
                {resp.sources.map((s, i) => <SourceCard key={i} source={s} />)}
              </div>
            )}
          </div>
        )}

        <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 4, paddingLeft: 4 }}>
          {msg.timestamp.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
        </div>
      </div>
    </div>
  );
}

interface AIChatProps {
  initialQuery?: string;
}

export function AIChat({ initialQuery }: AIChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Namaskar! I'm **VanDrishti AI** — your intelligent forest operations assistant powered by on-premise LLMs (Qwen, Gemma, Llama) with RAG-based access to all division data.\n\nI can analyze nursery health, asset conditions, patrol coverage, task progress, and generate reports. Ask me anything about Bolangir Forest Division.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState(initialQuery || "");
  const [loading, setLoading] = useState(false);
  const [voiceActive, setVoiceActive] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (initialQuery) {
      setTimeout(() => sendMessage(initialQuery), 300);
    }
  }, []);

  const sendMessage = (text?: string) => {
    const content = (text || input).trim();
    if (!content) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
    };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      const lower = content.toLowerCase();
      let matched = aiResponses.find((r) =>
        lower.includes("survival") || lower.includes("nursery") || lower.includes("nurseri")
          ? r.id === "r1"
          : lower.includes("road") || lower.includes("repair") || lower.includes("asset")
          ? r.id === "r2"
          : lower.includes("patrol") || lower.includes("coverage")
          ? r.id === "r3"
          : lower.includes("summary") || lower.includes("weekly") || lower.includes("division")
          ? r.id === "r4"
          : null
      );
      if (!matched) matched = aiResponses[3];

      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: matched.answer,
        timestamp: new Date(),
        aiResponse: matched,
      };
      setMessages((m) => [...m, assistantMsg]);
      setLoading(false);
    }, 1600);
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left sidebar */}
      <div className="border-r flex flex-col overflow-hidden" style={{ width: 260, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        {/* Model info */}
        <div className="px-4 py-4 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div className="flex items-center gap-2.5 mb-3">
            <div className="flex items-center justify-center rounded-xl" style={{ width: 36, height: 36, background: "linear-gradient(135deg,#1F6B3A,#2E8B57)" }}>
              <Bot size={18} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>VanDrishti AI</div>
              <div className="flex items-center gap-1">
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#1F6B3A" }} />
                <span style={{ fontSize: 10, color: "#1F6B3A" }}>All models online</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            {["Qwen 2.5 72B", "Gemma 3 27B", "Llama 3.3 70B"].map((m) => (
              <div key={m} className="flex items-center justify-between rounded-lg px-2 py-1" style={{ background: "#F9FAFB" }}>
                <span style={{ fontSize: 10, color: "#6B7280" }}>{m}</span>
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#1F6B3A" }} />
              </div>
            ))}
          </div>
        </div>

        {/* Suggested queries */}
        <div className="flex-1 overflow-y-auto p-3">
          <div style={{ fontSize: 10, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>Suggested Queries</div>
          <div className="flex flex-col gap-2">
            {suggestions.map((s, i) => (
              <button
                key={i}
                onClick={() => sendMessage(s.text)}
                className="flex items-center gap-2.5 rounded-xl p-2.5 text-left border hover:bg-green-50 transition-colors"
                style={{ background: "#FAFAFA", borderColor: "rgba(31,107,58,0.08)", fontSize: 11, color: "#4B5563" }}
              >
                <s.icon size={13} style={{ color: s.color, flexShrink: 0 }} />
                {s.text}
              </button>
            ))}
          </div>
        </div>

        <div className="p-3 border-t" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <button
            onClick={() => setMessages([{ id: "welcome2", role: "assistant", content: "New conversation started. How can I assist you?", timestamp: new Date() }])}
            className="w-full flex items-center justify-center gap-2 rounded-xl py-2 border hover:bg-green-50 transition-colors"
            style={{ fontSize: 11, color: "#6B7280", borderColor: "rgba(31,107,58,0.15)" }}
          >
            <RefreshCw size={12} /> New Conversation
          </button>
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 flex flex-col" style={{ background: "#F7F9F7" }}>
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
          {messages.map((msg) => (
            msg.role === "user" ? (
              <div key={msg.id} className="flex gap-3 flex-row-reverse">
                <div className="flex items-center justify-center rounded-full shrink-0 mt-1" style={{ width: 32, height: 32, background: "#E8F5ED" }}>
                  <User size={14} style={{ color: "#1F6B3A" }} />
                </div>
                <div style={{ maxWidth: "70%" }}>
                  <div className="rounded-2xl px-4 py-3 text-white" style={{ background: "#1F6B3A", fontSize: 13, lineHeight: 1.6 }}>
                    {msg.content}
                  </div>
                  <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 4, textAlign: "right" }}>
                    {msg.timestamp.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
                  </div>
                </div>
              </div>
            ) : (
              <AIMessageBubble key={msg.id} msg={msg} />
            )
          ))}

          {loading && (
            <div className="flex gap-3">
              <div className="flex items-center justify-center rounded-full shrink-0" style={{ width: 32, height: 32, background: "linear-gradient(135deg,#1F6B3A,#2E8B57)" }}>
                <Bot size={15} color="#fff" />
              </div>
              <div className="rounded-2xl px-4 py-3 border" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles size={10} style={{ color: "#1F6B3A" }} />
                  <span style={{ fontSize: 10, color: "#1F6B3A" }}>Analyzing division data...</span>
                </div>
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="rounded-full" style={{ width: 7, height: 7, background: "#1F6B3A", animation: `bounce 1.2s infinite ${i * 0.2}s` }} />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
          <div className="flex items-center gap-2 rounded-2xl border px-4 py-3" style={{ borderColor: "rgba(31,107,58,0.2)", background: "#F9FAFB" }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
              placeholder="Ask about nurseries, assets, patrol, tasks, reports..."
              className="flex-1 bg-transparent outline-none"
              style={{ fontSize: 13, color: "#4B5563" }}
            />
            <button
              onClick={() => setVoiceActive(!voiceActive)}
              className="p-2 rounded-xl border transition-colors"
              style={{ borderColor: voiceActive ? "#DC2626" : "rgba(31,107,58,0.15)", background: voiceActive ? "#FEF2F2" : "#fff" }}
            >
              {voiceActive ? <MicOff size={14} style={{ color: "#DC2626" }} /> : <Mic size={14} style={{ color: "#9CA3AF" }} />}
            </button>
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
              className="flex items-center justify-center rounded-xl p-2 transition-all"
              style={{ background: input.trim() && !loading ? "#1F6B3A" : "#E5E7EB" }}
            >
              <Send size={14} color={input.trim() && !loading ? "#fff" : "#9CA3AF"} />
            </button>
          </div>
          <div className="flex items-center justify-between mt-2 px-1">
            <span style={{ fontSize: 9, color: "#9CA3AF" }}>Powered by on-premise LLMs · RAG-enabled · Data never leaves the division network</span>
            <span style={{ fontSize: 9, color: "#9CA3AF" }}>Verify critical data with field records</span>
          </div>
        </div>
      </div>
      <style>{`@keyframes bounce { 0%,80%,100%{transform:scale(0)} 40%{transform:scale(1)} }`}</style>
    </div>
  );
}
