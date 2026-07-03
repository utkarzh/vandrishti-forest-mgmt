import { useState } from "react";
import { Upload, FileText, Sparkles, Check, ChevronRight, AlertTriangle, BookOpen } from "lucide-react";

const sampleDocs = [
  { name: "Q2_Nursery_Report_2026.pdf", size: "2.4 MB", type: "pdf", pages: 18, icon: "📊" },
  { name: "Asset_Inspection_Titilagarh.xlsx", size: "1.1 MB", type: "excel", pages: 0, icon: "📈" },
  { name: "Forest_Act_Circular_2026.docx", size: "0.8 MB", type: "word", pages: 12, icon: "📄" },
  { name: "Plantation_Map_Barpali.pdf", size: "5.2 MB", type: "pdf", pages: 4, icon: "🗺️" },
];

const analysisResult = {
  summary: "This Q2 nursery report covers performance data for all 42 nurseries across Bolangir Division. The division recorded an average survival rate of 69%, a decline of 11% from Q1. Two nurseries — Sonepur and Kantabanji — are critically below the 60% threshold. Total seedling production this quarter: 1.84 million against a target of 2.2 million.",
  keyFindings: [
    "Sonepur Nursery survival at 48% — 12% below minimum threshold",
    "Kantabanji dropped 14% in 3 months — irrigation failure suspected",
    "Cashew and Arjuna species show highest mortality across all sites",
    "Barpali range leads with 82% average survival",
    "Division is at 71% of annual dispatch readiness target",
  ],
  actionItems: [
    "Schedule emergency irrigation audit at Sonepur and Kantabanji",
    "Reassign 2 nursery managers pending review",
    "Submit Q2 performance report to DFO by June 15",
    "Increase patrol frequency at high-mortality sites",
    "Procure 50,000 replacement seedlings for Cashew species",
  ],
  risks: [
    "Monsoon delay may further reduce survival rates in 3 nurseries",
    "Kantabanji nursery may fail to meet annual target by 40%",
  ],
  executiveNote: "Q2 performance is below expectations primarily due to irregular irrigation and increased pest activity in the Sonepur range. Immediate intervention is required to prevent further decline ahead of the monsoon plantation season.",
};

export function AIDocumentIntelligence() {
  const [selectedDoc, setSelectedDoc] = useState(sampleDocs[0]);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(true);

  const handleAnalyze = () => {
    setAnalyzing(true);
    setAnalyzed(false);
    setTimeout(() => { setAnalyzing(false); setAnalyzed(true); }, 2000);
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* Left: Document list */}
      <div className="border-r flex flex-col overflow-hidden" style={{ width: 260, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div className="px-4 py-4 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="rounded-xl flex items-center justify-center" style={{ width: 32, height: 32, background: "#F3F4F6" }}>
              <BookOpen size={16} style={{ color: "#6B7280" }} />
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>Document Intelligence</div>
          </div>
          <p style={{ fontSize: 11, color: "#6B7280" }}>AI analysis of PDFs, Excel, Word, and reports</p>
        </div>

        {/* Upload area */}
        <div className="p-3 border-b" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <div className="rounded-xl border-2 border-dashed p-4 flex flex-col items-center gap-2 cursor-pointer hover:bg-green-50 transition-colors" style={{ borderColor: "rgba(31,107,58,0.2)" }}>
            <Upload size={20} style={{ color: "#9CA3AF" }} />
            <div style={{ fontSize: 11, fontWeight: 600, color: "#4B5563" }}>Upload Document</div>
            <div style={{ fontSize: 10, color: "#9CA3AF", textAlign: "center" }}>PDF, Excel, Word, Maps</div>
          </div>
        </div>

        {/* Document list */}
        <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
          <div style={{ fontSize: 10, fontWeight: 700, color: "#9CA3AF", textTransform: "uppercase", marginBottom: 4 }}>Recent Documents</div>
          {sampleDocs.map((doc) => (
            <button
              key={doc.name}
              onClick={() => { setSelectedDoc(doc); setAnalyzed(false); }}
              className="flex items-center gap-3 rounded-xl p-3 text-left border transition-all"
              style={{
                background: selectedDoc.name === doc.name ? "#F3F4F6" : "#FAFAFA",
                borderColor: selectedDoc.name === doc.name ? "rgba(107,114,128,0.3)" : "rgba(31,107,58,0.08)",
                borderLeft: `3px solid ${selectedDoc.name === doc.name ? "#6B7280" : "transparent"}`,
              }}
            >
              <span style={{ fontSize: 20 }}>{doc.icon}</span>
              <div className="flex-1 min-w-0">
                <div style={{ fontSize: 11, fontWeight: 500, color: "#1F2937", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{doc.name}</div>
                <div style={{ fontSize: 10, color: "#9CA3AF" }}>{doc.size} {doc.pages > 0 ? `· ${doc.pages} pages` : ""}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="p-3 border-t" style={{ borderColor: "rgba(31,107,58,0.08)" }}>
          <button
            onClick={handleAnalyze}
            disabled={analyzing}
            className="w-full flex items-center justify-center gap-2 rounded-xl py-2.5 text-white transition-all"
            style={{ background: analyzing ? "#9CA3AF" : "linear-gradient(135deg,#1F2937,#374151)", fontSize: 12, fontWeight: 600 }}
          >
            <Sparkles size={13} />
            {analyzing ? "Analyzing..." : "Analyze with AI"}
          </button>
        </div>
      </div>

      {/* Right: Analysis result */}
      <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4" style={{ background: "#F7F9F7" }}>
        {!analyzed ? (
          <div className="flex flex-col items-center justify-center h-full gap-4">
            <span style={{ fontSize: 48 }}>{selectedDoc.icon}</span>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#1F2937" }}>{selectedDoc.name}</div>
            <div style={{ fontSize: 12, color: "#9CA3AF" }}>Click "Analyze with AI" to extract insights</div>
          </div>
        ) : (
          <>
            {/* Document header */}
            <div className="rounded-2xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
              <div className="flex items-center gap-3 mb-3">
                <span style={{ fontSize: 24 }}>{selectedDoc.icon}</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#1F2937" }}>{selectedDoc.name}</div>
                  <div className="flex items-center gap-1.5">
                    <Sparkles size={10} style={{ color: "#1F6B3A" }} />
                    <span style={{ fontSize: 10, color: "#1F6B3A" }}>AI Analysis Complete · Qwen 2.5 · 3 sources cross-referenced</span>
                  </div>
                </div>
              </div>
              <div style={{ fontSize: 13, color: "#374151", lineHeight: 1.7 }}>{analysisResult.summary}</div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Key findings */}
              <div className="rounded-xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles size={13} style={{ color: "#1F6B3A" }} />
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>Key Findings</div>
                </div>
                {analysisResult.keyFindings.map((f, i) => (
                  <div key={i} className="flex items-start gap-2 mb-2">
                    <div className="rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ width: 16, height: 16, background: "#E8F5ED" }}>
                      <Check size={9} style={{ color: "#1F6B3A" }} />
                    </div>
                    <span style={{ fontSize: 11, color: "#4B5563", lineHeight: 1.5 }}>{f}</span>
                  </div>
                ))}
              </div>

              {/* Action items */}
              <div className="rounded-xl border p-4" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)" }}>
                <div className="flex items-center gap-2 mb-3">
                  <ChevronRight size={13} style={{ color: "#2563EB" }} />
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>AI Action Items</div>
                </div>
                {analysisResult.actionItems.map((a, i) => (
                  <div key={i} className="flex items-start gap-2 mb-2">
                    <div className="rounded shrink-0 mt-0.5 flex items-center justify-center" style={{ width: 16, height: 16, background: "#EFF6FF", fontSize: 9, fontWeight: 700, color: "#2563EB" }}>{i + 1}</div>
                    <span style={{ fontSize: 11, color: "#4B5563", lineHeight: 1.5 }}>{a}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Risks */}
            <div className="rounded-xl border p-4" style={{ background: "#FEF2F2", borderColor: "rgba(220,38,38,0.15)" }}>
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle size={13} style={{ color: "#DC2626" }} />
                <div style={{ fontSize: 12, fontWeight: 600, color: "#DC2626" }}>Identified Risks</div>
              </div>
              {analysisResult.risks.map((r, i) => (
                <div key={i} className="flex items-start gap-2 mb-1.5">
                  <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#DC2626", flexShrink: 0, marginTop: 5 }} />
                  <span style={{ fontSize: 11, color: "#374151", lineHeight: 1.5 }}>{r}</span>
                </div>
              ))}
            </div>

            {/* Executive note */}
            <div className="rounded-xl border p-4" style={{ background: "#FAF5FF", borderColor: "rgba(124,58,237,0.15)" }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#7C3AED", marginBottom: 6 }}>📝 AI Executive Note</div>
              <div style={{ fontSize: 12, color: "#374151", lineHeight: 1.6, fontStyle: "italic" }}>"{analysisResult.executiveNote}"</div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
