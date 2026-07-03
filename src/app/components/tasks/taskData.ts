export type Priority = "critical" | "high" | "medium" | "low";
export type TaskStatus = "todo" | "assigned" | "in_progress" | "submitted" | "verified" | "completed";
export type TaskCategory =
  | "Patrolling"
  | "Nursery Activity"
  | "Asset Inspection"
  | "Road Maintenance"
  | "Watch Tower Inspection"
  | "Boundary Verification"
  | "Fire Monitoring"
  | "Elephant Monitoring"
  | "Plantation Monitoring"
  | "Infrastructure Maintenance"
  | "Administrative Task"
  | "Emergency Task";

export interface Task {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  priority: Priority;
  status: TaskStatus;
  assignee: string;
  assigneeRole: string;
  supervisor: string;
  verificationOfficer: string;
  dueDate: string;
  location: string;
  range: string;
  progress: number;
  checklist: { label: string; done: boolean }[];
  attachments: number;
  comments: number;
  lat: number;
  lng: number;
  createdAt: string;
}

export const TASKS: Task[] = [
  {
    id: "T001", title: "Morning patrol — Barpali North sector", description: "Cover all 12 patrol points along the north perimeter. Report any encroachment or suspicious activity.", category: "Patrolling", priority: "high", status: "in_progress", assignee: "Suresh Kumar", assigneeRole: "Forest Guard", supervisor: "Bijay Sahu", verificationOfficer: "Meena Nayak", dueDate: "Jun 14, 2026", location: "Barpali North", range: "Barpali", progress: 55, checklist: [{ label: "Check Point 1 — NH boundary", done: true }, { label: "Check Point 2 — River crossing", done: true }, { label: "Check Point 3 — Village edge", done: false }, { label: "Capture photos at each CP", done: false }, { label: "Submit GPS track", done: false }], attachments: 3, comments: 2, lat: 21.18, lng: 83.57, createdAt: "Jun 12, 2026",
  },
  {
    id: "T002", title: "Quarterly nursery inspection — Salebhata", description: "Inspect seedling stock, irrigation infrastructure, soil quality, and pest control records.", category: "Nursery Activity", priority: "high", status: "assigned", assignee: "Meena Nayak", assigneeRole: "ACF", supervisor: "Rajendra Panda", verificationOfficer: "Rajendra Panda", dueDate: "Jun 15, 2026", location: "Salebhata Nursery", range: "Salebhata", progress: 0, checklist: [{ label: "Inspect seedling beds", done: false }, { label: "Check water supply", done: false }, { label: "Review pest control log", done: false }, { label: "Photo evidence", done: false }, { label: "Submit inspection report", done: false }], attachments: 0, comments: 1, lat: 21.39, lng: 83.45, createdAt: "Jun 10, 2026",
  },
  {
    id: "T003", title: "Asset verification — Checkpost RF-CH-089", description: "Physical verification of the checkpost assets including furniture, equipment, and structural integrity.", category: "Asset Inspection", priority: "medium", status: "submitted", assignee: "Bijay Sahu", assigneeRole: "Forester", supervisor: "Anita Panda", verificationOfficer: "Meena Nayak", dueDate: "Jun 16, 2026", location: "Checkpost RF-CH-089", range: "Titilagarh", progress: 85, checklist: [{ label: "Verify equipment list", done: true }, { label: "Check structural damage", done: true }, { label: "Record serial numbers", done: true }, { label: "Photo documentation", done: true }, { label: "Submit verification form", done: false }], attachments: 7, comments: 4, lat: 20.29, lng: 83.15, createdAt: "Jun 05, 2026",
  },
  {
    id: "T004", title: "Patrol route update — Padampur East", description: "Update GPS waypoints for the eastern patrol route after new road construction.", category: "Patrolling", priority: "low", status: "completed", assignee: "Anita Panda", assigneeRole: "Forest Guard", supervisor: "Bijay Sahu", verificationOfficer: "Bijay Sahu", dueDate: "Jun 10, 2026", location: "Padampur East", range: "Padampur", progress: 100, checklist: [{ label: "Survey new road", done: true }, { label: "Mark new waypoints", done: true }, { label: "Update GIS system", done: true }, { label: "Submit route report", done: true }], attachments: 5, comments: 3, lat: 20.10, lng: 83.07, createdAt: "Jun 07, 2026",
  },
  {
    id: "T005", title: "Fire risk zone boundary survey", description: "Demarcate fire-prone zones in Sonepur Division before the dry season. Priority escalated by DFO.", category: "Fire Monitoring", priority: "critical", status: "in_progress", assignee: "Praveen Patel", assigneeRole: "Range Officer", supervisor: "Meena Nayak", verificationOfficer: "Rajendra Panda", dueDate: "Jun 16, 2026", location: "Sonepur Division", range: "Sonepur", progress: 40, checklist: [{ label: "Identify high-risk zones", done: true }, { label: "GPS mark boundaries", done: true }, { label: "Collect vegetation samples", done: false }, { label: "Fire line clearance check", done: false }, { label: "Submit risk assessment", done: false }], attachments: 4, comments: 6, lat: 20.83, lng: 83.90, createdAt: "Jun 09, 2026",
  },
  {
    id: "T006", title: "Road maintenance — Titilagarh-Patnagarh stretch", description: "Identify and document potholes, damaged culverts, and blocked drains on the forest road.", category: "Road Maintenance", priority: "medium", status: "todo", assignee: "Dipak Sahoo", assigneeRole: "Forester", supervisor: "Bijay Sahu", verificationOfficer: "Anita Panda", dueDate: "Jun 18, 2026", location: "Titilagarh-Patnagarh Road", range: "Titilagarh", progress: 0, checklist: [{ label: "Survey 15km stretch", done: false }, { label: "Document damage points", done: false }, { label: "Estimate repair cost", done: false }, { label: "Coordinate with PWD", done: false }], attachments: 0, comments: 0, lat: 20.30, lng: 83.16, createdAt: "Jun 11, 2026",
  },
  {
    id: "T007", title: "Monthly plantation progress report", description: "Compile survival rate data from all plantation sites for June monthly report.", category: "Plantation Monitoring", priority: "high", status: "verified", assignee: "Rajendra Panda", assigneeRole: "DFO", supervisor: "Rajendra Panda", verificationOfficer: "Rajendra Panda", dueDate: "Jun 12, 2026", location: "Bolangir Division HQ", range: "HQ", progress: 100, checklist: [{ label: "Collect data from all ranges", done: true }, { label: "Compute survival rates", done: true }, { label: "Prepare charts", done: true }, { label: "Review with ACF", done: true }, { label: "Submit to DFO", done: true }], attachments: 8, comments: 5, lat: 20.70, lng: 83.48, createdAt: "Jun 01, 2026",
  },
  {
    id: "T008", title: "Water source inventory — Sonepur", description: "Map and document all water sources (ponds, check dams, wells) in Sonepur range.", category: "Nursery Activity", priority: "medium", status: "todo", assignee: "Rekha Singh", assigneeRole: "Forester", supervisor: "Praveen Patel", verificationOfficer: "Meena Nayak", dueDate: "Jun 20, 2026", location: "Sonepur Range", range: "Sonepur", progress: 0, checklist: [{ label: "Identify all water sources", done: false }, { label: "GPS mark locations", done: false }, { label: "Record water levels", done: false }, { label: "Submit inventory report", done: false }], attachments: 0, comments: 0, lat: 20.84, lng: 83.91, createdAt: "Jun 10, 2026",
  },
  {
    id: "T009", title: "Watch tower inspection — Tower WT-017", description: "Full structural inspection of tower WT-017, equipment check, and radio communication test.", category: "Watch Tower Inspection", priority: "high", status: "submitted", assignee: "Mohan Patel", assigneeRole: "Forest Guard", supervisor: "Bijay Sahu", verificationOfficer: "Bijay Sahu", dueDate: "Jun 13, 2026", location: "Tower WT-017, Padampur", range: "Padampur", progress: 90, checklist: [{ label: "Reach site", done: true }, { label: "Capture exterior photos", done: true }, { label: "Check structural integrity", done: true }, { label: "Test radio equipment", done: true }, { label: "Record defects", done: false }, { label: "Submit inspection report", done: false }], attachments: 6, comments: 3, lat: 20.10, lng: 83.09, createdAt: "Jun 11, 2026",
  },
  {
    id: "T010", title: "Elephant corridor monitoring — June", description: "Track elephant movement along the designated corridor and record any crop conflict incidents.", category: "Elephant Monitoring", priority: "critical", status: "in_progress", assignee: "Sanjay Behera", assigneeRole: "Forester", supervisor: "Meena Nayak", verificationOfficer: "Meena Nayak", dueDate: "Jun 30, 2026", location: "Elephant Corridor — Block A", range: "Sonepur", progress: 30, checklist: [{ label: "Deploy camera traps", done: true }, { label: "Monitor corridor daily", done: false }, { label: "Record sightings in log", done: false }, { label: "Report conflict incidents", done: false }, { label: "Submit monthly report", done: false }], attachments: 2, comments: 7, lat: 20.86, lng: 83.94, createdAt: "Jun 01, 2026",
  },
  {
    id: "T011", title: "Boundary pillar verification — Western boundary", description: "Verify and document all 34 boundary pillars on the western boundary of Bolangir Division.", category: "Boundary Verification", priority: "medium", status: "assigned", assignee: "Kavitha Rao", assigneeRole: "Range Officer", supervisor: "Meena Nayak", verificationOfficer: "Meena Nayak", dueDate: "Jun 25, 2026", location: "Western Boundary — Bolangir", range: "Bolangir", progress: 0, checklist: [{ label: "Verify pillars 1-12", done: false }, { label: "Verify pillars 13-24", done: false }, { label: "Verify pillars 25-34", done: false }, { label: "Document damaged pillars", done: false }, { label: "Submit boundary report", done: false }], attachments: 0, comments: 1, lat: 20.69, lng: 83.45, createdAt: "Jun 12, 2026",
  },
  {
    id: "T012", title: "Emergency: Illegal tree felling report", description: "Immediate response required. Informer reported illegal felling in compartment C-45.", category: "Emergency Task", priority: "critical", status: "in_progress", assignee: "Dinesh Nayak", assigneeRole: "Forest Guard", supervisor: "Bijay Sahu", verificationOfficer: "Meena Nayak", dueDate: "Jun 12, 2026", location: "Compartment C-45, Barpali", range: "Barpali", progress: 20, checklist: [{ label: "Reach site immediately", done: true }, { label: "Assess damage extent", done: false }, { label: "Record evidence", done: false }, { label: "File FIR if required", done: false }, { label: "Submit emergency report", done: false }], attachments: 1, comments: 9, lat: 21.20, lng: 83.55, createdAt: "Jun 12, 2026",
  },
];

export const priorityConfig: Record<Priority, { bg: string; color: string; label: string; dot: string }> = {
  critical: { bg: "#FEF2F2", color: "#DC2626", label: "Critical", dot: "#DC2626" },
  high: { bg: "#FFFBEB", color: "#D97706", label: "High", dot: "#F59E0B" },
  medium: { bg: "#EFF6FF", color: "#2563EB", label: "Medium", dot: "#3B82F6" },
  low: { bg: "#F3F4F6", color: "#6B7280", label: "Low", dot: "#9CA3AF" },
};

export const statusConfig: Record<TaskStatus, { bg: string; color: string; label: string }> = {
  todo: { bg: "#F3F4F6", color: "#6B7280", label: "To Do" },
  assigned: { bg: "#FFF7ED", color: "#C2410C", label: "Assigned" },
  in_progress: { bg: "#EFF6FF", color: "#2563EB", label: "In Progress" },
  submitted: { bg: "#FAF5FF", color: "#7C3AED", label: "Submitted" },
  verified: { bg: "#F0FDF4", color: "#15803D", label: "Verified" },
  completed: { bg: "#E8F5ED", color: "#1F6B3A", label: "Completed" },
};

export const categoryIcons: Record<TaskCategory, string> = {
  "Patrolling": "🥾",
  "Nursery Activity": "🌱",
  "Asset Inspection": "🔍",
  "Road Maintenance": "🛣️",
  "Watch Tower Inspection": "🗼",
  "Boundary Verification": "📍",
  "Fire Monitoring": "🔥",
  "Elephant Monitoring": "🐘",
  "Plantation Monitoring": "🌳",
  "Infrastructure Maintenance": "🏗️",
  "Administrative Task": "📋",
  "Emergency Task": "🚨",
};

export const hierarchy = [
  { role: "DFO", name: "Rajendra Panda", color: "#1F6B3A", bg: "#E8F5ED" },
  { role: "ACF", name: "Meena Nayak", color: "#2563EB", bg: "#EFF6FF" },
  { role: "Range Officer", name: "Praveen Patel", color: "#7C3AED", bg: "#FAF5FF" },
  { role: "Forester", name: "Bijay Sahu", color: "#D97706", bg: "#FFFBEB" },
  { role: "Forest Guard", name: "Suresh Kumar", color: "#6B7280", bg: "#F3F4F6" },
];
