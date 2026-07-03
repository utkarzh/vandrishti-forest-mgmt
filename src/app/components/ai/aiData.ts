export type AIModule =
  | "home" | "chat" | "gis" | "nursery" | "assets"
  | "predictive" | "reports" | "knowledge" | "documents" | "executive";

export interface SourceCard {
  title: string;
  type: "nursery" | "asset" | "patrol" | "task" | "document" | "inspection";
  date: string;
  confidence: number;
}

export interface AIResponse {
  id: string;
  question: string;
  answer: string;
  sources: SourceCard[];
  data?: { label: string; value: string | number; color: string }[];
  chartType?: "bar" | "line" | "pie";
  actions?: string[];
  module: string;
}

export const aiResponses: AIResponse[] = [
  {
    id: "r1",
    question: "Which nurseries have survival below 60%?",
    answer: "I found **2 nurseries** with survival rates critically below the 60% threshold. Sonepur Division Nursery is the most critical at 48% — well below the minimum 60% benchmark. Kantabanji Nursery is in the warning zone at 57%. I recommend immediate irrigation audit and pest assessment at both sites.",
    sources: [
      { title: "Sonepur Nursery Monthly Report — May 2026", type: "nursery", date: "Jun 01, 2026", confidence: 97 },
      { title: "Kantabanji Nursery Inspection Record", type: "inspection", date: "May 28, 2026", confidence: 91 },
      { title: "Division Nursery Summary — Q2 2026", type: "document", date: "Jun 05, 2026", confidence: 88 },
    ],
    data: [
      { label: "Sonepur Division Nursery", value: "48% survival", color: "#DC2626" },
      { label: "Kantabanji Nursery", value: "57% (warning)", color: "#F59E0B" },
      { label: "Barpali Nursery", value: "82% (good)", color: "#1F6B3A" },
      { label: "Salebhata Nursery", value: "79% (good)", color: "#1F6B3A" },
    ],
    actions: ["Schedule irrigation audit at Sonepur", "Assign inspection task to ACF", "Generate Nursery Health Report"],
    module: "nursery",
  },
  {
    id: "r2",
    question: "Which road assets need urgent repair?",
    answer: "Based on the latest asset inspection records, **14 road assets** require attention across Bolangir Division. 3 are classified as Critical — requiring immediate action to avoid access disruption. Total estimated repair expenditure is ₹18.4 lakhs, which should be prioritized in the Q3 maintenance budget.",
    sources: [
      { title: "Road Asset Inspection Log — RF-RD-048", type: "asset", date: "Jun 08, 2026", confidence: 96 },
      { title: "Infrastructure Assessment Q2 2026", type: "document", date: "Jun 01, 2026", confidence: 93 },
      { title: "Asset Registry — Titilagarh Range", type: "asset", date: "Jun 10, 2026", confidence: 89 },
    ],
    data: [
      { label: "Critical — Immediate", value: "3 assets", color: "#DC2626" },
      { label: "High — 30 days", value: "6 assets", color: "#F59E0B" },
      { label: "Medium — Quarter", value: "5 assets", color: "#3B82F6" },
    ],
    actions: ["Raise maintenance tasks for 3 critical assets", "Request PWD coordination", "Export asset report"],
    module: "assets",
  },
  {
    id: "r3",
    question: "Summarize patrol coverage this week",
    answer: "This week's patrol coverage across Bolangir Division stands at **84% overall** — slightly above the 80% target. Titilagarh range leads with 92% coverage. Sonepur range is lagging at 68% and needs attention. 3 patrol routes had no activity logged in the last 48 hours, which is flagged for supervisor review.",
    sources: [
      { title: "Patrol Log — Barpali Range — Jun 12", type: "patrol", date: "Jun 12, 2026", confidence: 98 },
      { title: "Weekly Patrol Summary — W24 2026", type: "patrol", date: "Jun 11, 2026", confidence: 94 },
      { title: "Range Officer Report — Sonepur", type: "document", date: "Jun 10, 2026", confidence: 87 },
    ],
    data: [
      { label: "Titilagarh Range", value: "92%", color: "#1F6B3A" },
      { label: "Barpali Range", value: "88%", color: "#1F6B3A" },
      { label: "Padampur Range", value: "78%", color: "#D97706" },
      { label: "Sonepur Range", value: "68%", color: "#DC2626" },
    ],
    actions: ["Flag Sonepur routes for supervisor", "Generate patrol compliance report", "View routes on GIS map"],
    module: "patrol",
  },
  {
    id: "r4",
    question: "Generate weekly division summary",
    answer: "Here is the **AI-generated Weekly Division Summary** for Bolangir Forest Division (Jun 6–12, 2026):\n\n**Tasks**: 431 completed, 178 open, 12 overdue. Completion rate improved by 8% vs last week.\n\n**Nurseries**: 42 nurseries active. Average survival rate: 76%. 2 nurseries below threshold.\n\n**Assets**: 3,128 assets tracked. 14 road assets flagged for repair. 98 inspections due.\n\n**Patrol**: 84% coverage. 12 guards deployed. 3 incidents logged.\n\n**AI Recommendation**: Prioritize Sonepur Range — patrol and nursery metrics are both below target.",
    sources: [
      { title: "Division Weekly Data Aggregate — W24", type: "document", date: "Jun 12, 2026", confidence: 95 },
      { title: "Task Management System Export", type: "task", date: "Jun 12, 2026", confidence: 99 },
      { title: "Patrol Intelligence Summary", type: "patrol", date: "Jun 11, 2026", confidence: 92 },
    ],
    actions: ["Export as PDF", "Share with DFO", "Schedule next week summary"],
    module: "executive",
  },
];

export const recommendations = [
  { id: "rec1", title: "Survival rate falling at Sonepur Nursery", desc: "Dropped from 62% to 48% over 3 weeks. Irrigation failure suspected.", priority: "critical", module: "Nursery", time: "2h ago" },
  { id: "rec2", title: "Watch Tower WT-203 inspection overdue", desc: "Last inspection was 47 days ago. Structural assessment required.", priority: "high", module: "Assets", time: "5h ago" },
  { id: "rec3", title: "Sonepur patrol coverage below target", desc: "Coverage at 68%, target is 80%. 3 routes with zero activity.", priority: "high", module: "Patrol", time: "1d ago" },
  { id: "rec4", title: "12 asset maintenance tasks overdue", desc: "Including 3 critical road assets in Titilagarh range.", priority: "medium", module: "Tasks", time: "1d ago" },
  { id: "rec5", title: "Monsoon plantation readiness: 71%", desc: "14 plantation sites not ready. Target: 95% by July 1.", priority: "medium", module: "Nursery", time: "2d ago" },
];

export const knowledgeArticles = [
  { id: "k1", title: "How to conduct a watchtower inspection", category: "Field Procedures", views: 234, updated: "May 2026" },
  { id: "k2", title: "Nursery management guidelines — Odisha Forest Dept", category: "Nursery Operations", views: 189, updated: "Apr 2026" },
  { id: "k3", title: "Asset inspection SOP — Forest roads and culverts", category: "Asset Management", views: 167, updated: "Mar 2026" },
  { id: "k4", title: "GIS data collection procedures for field officers", category: "GIS & Mapping", views: 145, updated: "Jun 2026" },
  { id: "k5", title: "Government circular — plantation target 2026-27", category: "Policy & Circulars", views: 312, updated: "Jun 2026" },
  { id: "k6", title: "Fire risk assessment and response protocol", category: "Emergency Response", views: 201, updated: "Apr 2026" },
  { id: "k7", title: "Elephant corridor management guidelines", category: "Wildlife Management", views: 178, updated: "Mar 2026" },
  { id: "k8", title: "Patrol reporting format and GPS requirements", category: "Field Procedures", views: 156, updated: "May 2026" },
];
