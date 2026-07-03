import { useState } from "react";
import { FileText, Download, Check, Sparkles, ChevronRight, RefreshCw, Printer } from "lucide-react";

const reportTemplates = [
  { id: "daily", label: "Daily Task Report", icon: "📋", desc: "Task completion, pending, overdue summary", time: "~30s" },
  { id: "weekly", label: "Weekly Activity Summary", icon: "📊", desc: "All modules — week in review", time: "~60s" },
  { id: "monthly", label: "Monthly Division Report", icon: "📈", desc: "Comprehensive monthly performance", time: "~90s" },
  { id: "patrol", label: "Patrol Coverage Report", icon: "🥾", desc: "Route-wise patrol analysis", time: "~45s" },
  { id: "nursery", label: "Nursery Health Report", icon: "🌱", desc: "Survival rates, species, dispatch readiness", time: "~45s" },
  { id: "infrastructure", label: "Infrastructure Inspection Report", icon: "🏗️", desc: "Asset conditions, maintenance backlog", time: "~60s" },
];

const generatedSections = [
  { title: "Executive Summary", done: true, words: 320 },
  { title: "Task Performance Analysis", done: true, words: 580 },
  { title: "Nursery Operations Summary", done: true, words: 410 },
  { title: "Asset & Infrastructure Status", done: true, words: 490 },
  { title: "Patrol Coverage Analysis", done: true, words: 360 },
  { title: "AI Recommendations", done: true, words: 280 },
  { title: "Appendix — Charts & Data Tables", done: true, words: 140 },
];

export function AIReportGeneration() {
  const [selected, setSelected] = useState(reportTemplates[1]);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleGenerate = () => {
    setGenerating(true);
    setGenerated(false);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setGenerating(false);
          setGenerated(true);
          return 100;
        }
        return p + 8;
      });
    }, 120);
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left: Template selector */}
      <div className="border-r flex flex-col overflow-hidden" style={{ width: 260, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="px-4 py-4 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="rounded-xl flex items-center justify-center" style={{ width: 32, height: 32, background: "#FAF5FF" }}>
              <FileText size={16} style={{ color: "#7C3AED" }} />
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>AI Report Generation</div>
          </div>
          <p style={{ fontSize: 11, color: "#6B7280" }}>Generate structured, data-driven reports in seconds</p>
        </div>

        <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
          <div style={{ fontSize: 10, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", marginBottom: 4 }}>Report Templates</div>
          {reportTemplates.map((t) => (
            <button
              key={t.id}
              onClick={() => { setSelected(t); setGenerated(false); }}
              className="flex items-start gap-3 rounded-xl p-3 text-left border transition-all"
              style={{
                background: selected.id === t.id ? "#FAF5FF" : "#FAFAFA",
                borderColor: selected.id === t.id ? "rgba(124,58,237,0.3)" : "rgba(31,107,58,0.08)",
                borderLeft: `3px solid ${selected.id === t.id ? "#7C3AED" : "transparent"}`,
              }}
            >
              <span style={{ fontSize: 18 }}>{t.icon}</span>
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: selected.id === t.id ? "#7C3AED" : "#1F2937" }}>{t.label}</div>
                <div style={{ fontSize: 10, color: "#9CA3AF" }}>{t.desc}</div>
                <div style={{ fontSize: 9, color: "#9CA3AF", marginTop: 2 }}>Gen time: {t.time}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="p-3 border-t" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <button
            onClick={handleGenerate}
            disabled={generating}
            className="w-full flex items-center justify-center gap-2 rounded-xl py-3 text-white transition-all"
            style={{ background: generating ? "#9CA3AF" : "linear-gradient(135deg,#7C3AED,#6D28D9)", fontSize: 13, fontWeight: 600 }}
          >
            {generating ? <RefreshCw size={14} className="animate-spin" /> : <Sparkles size={14} />}
            {generating ? `Generating... ${progress}%` : "Generate Report"}
          </button>
        </div>
      </div>

      {/* Right: Preview */}
      <div className="flex-1 flex flex-col overflow-hidden" style={{ background: "#F7F9F7" }}>
        {/* Toolbar */}
        <div className="flex items-center gap-3 px-5 py-3 border-b" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>{selected.label}</span>
          {generated && (
            <>
              <span className="rounded-full px-2 py-0.5" style={{ fontSize: 9, background: "#E8F5ED", color: "#1F6B3A" }}>✓ Generated</span>
              <div className="ml-auto flex items-center gap-2">
                {[
                  { label: "Export PDF", icon: Download },
                  { label: "Print", icon: Printer },
                ].map((a) => (
                  <button key={a.label} className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 border" style={{ fontSize: 11, borderColor: "rgba(31,107,58,0.2)", color: "#1F6B3A", background: "#E8F5ED" }}>
                    <a.icon size={12} />{a.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {!generated && !generating && (
            <div className="flex flex-col items-center justify-center h-full gap-4">
              <span style={{ fontSize: 48 }}>{selected.icon}</span>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#1F2937" }}>{selected.label}</div>
              <div style={{ fontSize: 12, color: "#9CA3AF", textAlign: "center", maxWidth: 300 }}>
                Click "Generate Report" to create an AI-powered {selected.label.toLowerCase()} using live division data.
              </div>
            </div>
          )}

          {generating && (
            <div className="flex flex-col items-center justify-center h-full gap-5">
              <div className="rounded-2xl border p-6 w-full max-w-md" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles size={16} style={{ color: "#7C3AED" }} />
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#1F2937" }}>AI is generating your report...</span>
                </div>
                <div style={{ height: 8, background: "#F0F4F1", borderRadius: 8, overflow: "hidden", marginBottom: 12 }}>
                  <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg,#7C3AED,#1F6B3A)", borderRadius: 8, transition: "width 0.15s" }} />
                </div>
                <div className="flex flex-col gap-2">
                  {generatedSections.slice(0, Math.ceil(progress / 100 * generatedSections.length)).map((s) => (
                    <div key={s.title} className="flex items-center gap-2">
                      <Check size={12} style={{ color: "#1F6B3A" }} />
                      <span style={{ fontSize: 11, color: "#4B5563" }}>{s.title}</span>
                      <span style={{ fontSize: 10, color: "#9CA3AF", marginLeft: "auto" }}>{s.words} words</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {generated && (
            <div className="max-w-2xl mx-auto">
              {/* Report preview */}
              <div className="rounded-2xl border overflow-hidden shadow-sm" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
                {/* Cover */}
                <div className="p-8 text-center" style={{ background: "linear-gradient(135deg,#1F6B3A,#2E8B57)", color: "#fff" }}>
                  <div style={{ fontSize: 10, opacity: 0.7, marginBottom: 4 }}>ODISHA FOREST DEPARTMENT · BOLANGIR DIVISION</div>
                  <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>{selected.label}</div>
                  <div style={{ fontSize: 12, opacity: 0.8 }}>June 6–12, 2026 · Generated by VanDrishti AI</div>
                  <div className="flex items-center justify-center gap-1.5 mt-4 rounded-full px-3 py-1.5 mx-auto w-fit" style={{ background: "rgba(255,255,255,0.2)" }}>
                    <Sparkles size={11} />
                    <span style={{ fontSize: 10 }}>AI-Generated · Qwen 2.5 72B · RAG-enabled</span>
                  </div>
                </div>

                {/* Sections */}
                <div className="p-6 flex flex-col gap-5">
                  {generatedSections.map((s) => (
                    <div key={s.title} className="border-b pb-4 last:border-0 last:pb-0" style={{ borderColor: "rgba(31,107,58,0.06)" }}>
                      <div className="flex items-center justify-between mb-2">
                        <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>{s.title}</div>
                        <span style={{ fontSize: 10, color: "#9CA3AF" }}>{s.words} words</span>
                      </div>
                      <div style={{ height: 8, background: "#E8F5ED", borderRadius: 4, marginBottom: 6 }} />
                      <div style={{ height: 8, background: "#F0F4F1", borderRadius: 4, width: "90%", marginBottom: 6 }} />
                      <div style={{ height: 8, background: "#F0F4F1", borderRadius: 4, width: "75%", marginBottom: 6 }} />
                      <div style={{ height: 8, background: "#F0F4F1", borderRadius: 4, width: "85%" }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
