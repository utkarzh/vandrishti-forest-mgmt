import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle, Circle, Play, ExternalLink } from "lucide-react";

interface ScenarioStep {
  title: string;
  description: string;
  module?: string;
  visual: string;
  detail: string;
}

interface Scenario {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  role: string;
  story: string;
  steps: ScenarioStep[];
}

const scenarios: Scenario[] = [
  {
    id: "dfo-command",
    number: "01",
    title: "DFO Command Center",
    subtitle: "Executive Decision Making",
    icon: "👨‍💼",
    color: "#1F6B3A",
    role: "DFO",
    story: "A DFO starts the day reviewing division performance, receiving AI-powered insights and approving critical decisions for Redhakhol Forest Division.",
    steps: [
      { title: "Login & Authentication", description: "DFO logs in with role-based credentials", module: "Authentication", visual: "🔐", detail: "Secure login with OTP verification. Role-based access automatically loads DFO-specific dashboard layout with executive-level KPIs." },
      { title: "Executive Dashboard", description: "Division performance at a glance", module: "Executive Dashboard", visual: "📊", detail: "Real-time metrics: 8 ranges, 52 nurseries, 847 km² patrol coverage. Live alerts panel, pending approvals, and performance scores for all ranges." },
      { title: "AI Recommendations", description: "AI-generated strategic insights", module: "AI Assistant", visual: "🤖", detail: "AI highlights: Nursery Bed 7-C survival rate dropped to 58%. Patrol gap detected in Barapali range. Recommends immediate action with supporting data." },
      { title: "Critical Alerts Review", description: "Prioritized alerts requiring DFO attention", module: "Dashboard", visual: "🚨", detail: "3 critical alerts: unauthorized tree felling reported, watch tower maintenance overdue, road washout near Range 3. Each with GPS coordinates and assigned guard info." },
      { title: "Range Performance Analysis", description: "Comparative range performance metrics", module: "Executive Dashboard", visual: "📈", detail: "Interactive charts showing Padampur leads with 91% patrol coverage. Gaisama range flagged in red. Drill-down available to individual forester performance." },
      { title: "Nursery Health Overview", description: "Division-wide nursery status", module: "Nursery Management", visual: "🌱", detail: "52 nurseries mapped. Average survival rate 74.2%. 6 nurseries below threshold. Pending dispatch approvals: 12,400 seedlings for Plantation Season 2025." },
      { title: "Patrol Coverage Map", description: "GIS-powered patrol visualization", module: "GIS Dashboard", visual: "🗺️", detail: "Heat map showing patrol density across division. 78% coverage achieved. Blind spots highlighted in Sundergarh boundary zone. Route optimization suggestions available." },
      { title: "Pending Approvals", description: "Tasks awaiting DFO authorization", module: "Tasks", visual: "✅", detail: "14 pending items: 3 maintenance budgets, 7 seedling dispatches, 4 staff transfers. One-click approval with digital signature. Automated notification to teams." },
      { title: "Weekly Briefing Generation", description: "AI compiles executive weekly report", module: "Reports", visual: "📋", detail: "AI auto-generates 12-page weekly briefing: performance summary, incident log, financial utilization, compliance status. Ready for submission to ACF office in 30 seconds." },
    ],
  },
  {
    id: "nursery",
    number: "02",
    title: "Nursery Management",
    subtitle: "Seedling Lifecycle Operations",
    icon: "🌱",
    color: "#16A34A",
    role: "Nursery Manager",
    story: "Nursery Manager Priya reviews morning operations, records activities, and prepares the seasonal dispatch plan for Redhakhol Main Nursery.",
    steps: [
      { title: "Open Nursery Dashboard", description: "Daily nursery status overview", module: "Nursery Management", visual: "🌿", detail: "Dashboard shows: 24 active beds, 48,500 seedlings, 6 species. Today's tasks: water 12 beds, inspect Teak section, prepare dispatch of 8,000 seedlings." },
      { title: "Check Bed Status", description: "Bed-by-bed health monitoring", module: "Nursery Management", visual: "🛏️", detail: "Interactive bed map with color-coded status: Green (healthy), Yellow (attention needed), Red (critical). Bed 7-C flagged: Survival 58%, fungal infection suspected." },
      { title: "Review Survival Rates", description: "Species-wise survival analysis", module: "Nursery Management", visual: "📊", detail: "Teak: 82% ✅ | Sal: 79% ✅ | Mahua: 71% ⚠️ | Bamboo: 91% ✅ | Eucalyptus: 64% ❌. Trend charts showing improvement or decline over 30 days." },
      { title: "Record Watering Activity", description: "Log daily irrigation activities", module: "Nursery Management", visual: "💧", detail: "Digital activity log: Select beds → Record volume → Note observations. GPS timestamp auto-added. Offline-capable. Replaces traditional paper registers." },
      { title: "Inspect Seedling Health", description: "Visual health assessment with photo", module: "Nursery Management", visual: "🔍", detail: "Tap bed on map → Open inspection form → Camera capture → AI-assisted health scoring → Submit. Photos geotagged and stored in cloud. Creates audit trail." },
      { title: "Generate Dispatch Plan", description: "AI-optimized seedling dispatch schedule", module: "Nursery Management", visual: "📦", detail: "AI recommends dispatch of 8,200 Teak and 3,400 Sal seedlings to Range 2 plantation sites. Optimal transport routing calculated. Vehicle requirements generated." },
      { title: "Approve Seedling Dispatch", description: "Digital dispatch authorization", module: "Nursery Management", visual: "✅", detail: "Digital challan generated: Species, quantity, destination range, transport vehicle, driver details, estimated arrival. QR code for recipient confirmation. Automatic inventory deduction." },
      { title: "Generate Nursery Report", description: "Automated monthly nursery report", module: "Reports", visual: "📋", detail: "One-click report generation: Bed utilization, species performance, dispatch records, survival rates, watering compliance. PDF ready for submission to Range Officer." },
    ],
  },
  {
    id: "field-operations",
    number: "03",
    title: "Forest Guard Field Operations",
    subtitle: "Mobile-First Patrol Experience",
    icon: "🛡️",
    color: "#D97706",
    role: "Forest Guard",
    story: "Forest Guard Ramesh Patra starts his morning patrol in Padampur Range, using the mobile app to track his route, record observations, and capture evidence.",
    steps: [
      { title: "Open Mobile App", description: "Field-optimized mobile interface", module: "Field App", visual: "📱", detail: "Lightweight PWA loads even on 2G. Shows today's assignment: Sector 4B patrol, 3 asset inspections, 1 plantation check. Weather: 32°C, Clear. Network: Available." },
      { title: "Start Patrol", description: "GPS patrol session initiated", module: "Patrolling", visual: "▶️", detail: "Tap START PATROL → GPS begins tracking. Route pre-loaded on offline map. Patrol timer starts. Supervisor can monitor live location on web dashboard. Checkpoint auto-detection enabled." },
      { title: "Track GPS Route", description: "Real-time route mapping", module: "Patrolling", visual: "📍", detail: "Live blue trail shows completed path. Green checkpoints turn ✅ as guard passes through. 4.2 km covered of 8.7 km route. Deviation alert if guard moves off-route by >200m." },
      { title: "Record Wildlife Observation", description: "Structured wildlife sighting report", module: "Field App", visual: "🐘", detail: "Tap RECORD SIGHTING → Select: Elephant herd (7 animals) → Take photo → Add notes → Submit. GPS coordinates auto-captured. Automatic alert to Range Officer. Added to movement database." },
      { title: "Inspect Asset", description: "Field asset inspection checklist", module: "Assets", visual: "🏗️", detail: "Navigate to Watch Tower WT-04. Open digital checklist: Structure condition, door lock, solar panel, wireless radio, water barrel. Each item photographed. Overall condition: Fair (67%). Maintenance flag raised." },
      { title: "Capture Evidence Photos", description: "Geotagged photo evidence", module: "Field App", visual: "📷", detail: "Captured 6 photos with automatic GPS, timestamp, and device signature. Photos encrypted and synced to server. Used as legal evidence for encroachment reports and incident documentation." },
      { title: "Complete Assigned Task", description: "Task completion with digital sign-off", module: "Tasks", visual: "✅", detail: "Task: Verify plantation survival in Plot 23B. Count completed: 847 of 1,000 seedlings alive = 84.7% survival. Photos attached. Submit → Automatically notifies Forester and Range Officer." },
      { title: "Sync Offline Data", description: "Data sync when connectivity restored", module: "Field App", visual: "🔄", detail: "6 records queued during offline stretch. Connectivity restored at 3:42 PM. Auto-sync in background: 6/6 records uploaded. Server confirms receipt. Offline indicators clear." },
      { title: "Submit Daily Patrol Report", description: "End-of-day digital report submission", module: "Patrolling", visual: "📋", detail: "System auto-compiles patrol: 8.7km completed, 4h 23min, 2 checkpoints, 1 wildlife sighting, 2 asset inspections, 1 task completed. Guard reviews and submits. Supervisor notified." },
    ],
  },
  {
    id: "asset-management",
    number: "04",
    title: "Asset Management",
    subtitle: "Infrastructure Lifecycle Management",
    icon: "🏗️",
    color: "#0891B2",
    role: "Range Officer",
    story: "Range Officer Sanjay Kumar manages Padampur Range infrastructure, tracking 43 assets including watch towers, roads, and water bodies.",
    steps: [
      { title: "Open GIS Dashboard", description: "Asset overview on interactive map", module: "GIS Dashboard", visual: "🗺️", detail: "43 assets plotted on satellite map. Color coded by health: 28 Green, 11 Yellow, 4 Red. Filter by type: Watch Towers (8), Roads (12), Check Posts (6), Water Points (9), Others (8)." },
      { title: "View Asset Registry", description: "Complete asset inventory list", module: "Assets", visual: "📋", detail: "Sortable asset register with name, location, type, last inspection, condition score, and responsible guard. Quick filters: Overdue inspection (3), Maintenance needed (7), Recently updated (12)." },
      { title: "Inspect Watch Tower WT-04", description: "Detailed asset inspection record", module: "Assets", visual: "🗼", detail: "WT-04: Padampur South Tower. Built 2019. Last inspected 47 days ago (overdue). Guard: Ramesh Patra. Previous condition: Good. Current field report: Fair. History: 3 maintenance events." },
      { title: "Review Asset History", description: "Complete maintenance timeline", module: "Assets", visual: "🕐", detail: "Timeline view: 2024-Dec: Solar panel replaced ✅ | 2024-Sep: Roof repair ✅ | 2024-Jun: Structural inspection ✅ | 2025-Jan: Door lock broken ⚠️ (pending). Budget spent: ₹48,200." },
      { title: "Record Maintenance Need", description: "Digital maintenance request creation", module: "Assets", visual: "🔧", detail: "Create work order: Asset: WT-04 | Issue: Door lock damaged, staircase handrail loose | Priority: Medium | Photos: 3 attached | Estimated cost: ₹3,500 | Assigned to: Range maintenance team." },
      { title: "Assign Repair Task", description: "Task assignment to field team", module: "Tasks", visual: "👤", detail: "Task created and assigned to Forest Guard Suresh Nayak with deadline: 7 days. Notifications sent: Suresh's mobile app and Range Officer email. Task appears in Suresh's daily assignment list." },
      { title: "Verify Completion", description: "Photo-verified task completion", module: "Tasks", visual: "✅", detail: "Suresh submits completion: 4 photos of repaired lock and handrail, materials used, time taken. Range Officer reviews photos in app. Approves → Asset condition updated to Good. History logged." },
      { title: "Generate Asset Health Report", description: "Range asset condition report", module: "Reports", visual: "📊", detail: "Automated report: 43 assets, average health 76%, 4 critical items, maintenance backlog 7 items, budget utilization ₹2.3L of ₹4L allocated. Ready for ACF submission." },
    ],
  },
  {
    id: "gis-operations",
    number: "05",
    title: "GIS Operations",
    subtitle: "Spatial Intelligence & Map Management",
    icon: "🗺️",
    color: "#7C3AED",
    role: "GIS Administrator",
    story: "GIS Administrator Arjun updates forest boundary datasets and publishes new orthomosaic imagery for Redhakhol Division's monsoon season mapping.",
    steps: [
      { title: "Upload KML Dataset", description: "Spatial data import and validation", module: "GIS Dashboard", visual: "📁", detail: "Drag-drop KML upload: Plantation_Blocks_2025.kml (2.3MB). Auto-validation: 847 polygons, 12,400 hectares, coordinate system WGS84. 2 geometry errors flagged and auto-corrected. Ready to publish." },
      { title: "Update Forest Boundary", description: "Boundary revision with audit trail", module: "GIS Dashboard", visual: "✏️", detail: "Edit mode: Select boundary segment → Adjust vertices on satellite backdrop → Add change annotation: 'Monsoon erosion correction, approved by DCF order dated 12-Jun-2025'. Change saved with user and timestamp." },
      { title: "Publish GIS Layer", description: "Layer activation for all users", module: "GIS Dashboard", visual: "📡", detail: "Publish to: All DFO users ✅ | Range Officers ✅ | Mobile app (offline tiles) ✅. Layer goes live in 3 minutes across all devices. Version control: v2025.06.12. Previous version archived." },
      { title: "View Orthomosaic", description: "High-resolution aerial imagery", module: "GIS Dashboard", visual: "🛸", detail: "Drone survey imagery (5cm/pixel) for 340 hectares loaded. Time-lapse comparison: Monsoon 2024 vs Current. Deforestation detection: 2 alerts flagged. Download tiles for offline field use." },
      { title: "Analyze Patrol Coverage", description: "Spatial patrol gap analysis", module: "GIS Dashboard", visual: "📊", detail: "Heatmap overlay: Last 30 days patrol paths. Coverage: 78.3% of division area. Uncovered zones: Baramul sector (4.2km²), Tikarpada buffer zone (2.8km²). Guard route adjustment recommended." },
      { title: "Generate GIS Analytics", description: "Spatial performance analytics", module: "Reports", visual: "📈", detail: "Auto-generated: Forest cover change analysis, plantation survival spatial distribution, encroachment risk zones, patrol efficiency score by range. Export to PDF with embedded maps." },
      { title: "Publish Updated Maps", description: "Division-wide map distribution", module: "GIS Dashboard", visual: "🌐", detail: "Updated maps pushed to: Executive Dashboard ✅, Range Officer tablets ✅, Field app offline cache ✅. Notification sent to all users. Map effective from 00:00 hours tomorrow." },
    ],
  },
  {
    id: "ai-assistant",
    number: "06",
    title: "AI Assistant",
    subtitle: "Natural Language Forest Intelligence",
    icon: "🤖",
    color: "#8B5CF6",
    role: "DFO",
    story: "DFO Rajesh Mishra uses the AI Assistant to query division data in natural language, getting instant insights with maps and charts.",
    steps: [
      { title: "Open AI Command Interface", description: "Natural language query interface", module: "AI Assistant", visual: "💬", detail: "Clean conversational interface. AI greets: 'Good morning, DFO Mishra. Division health score today: 74/100. 3 alerts need your attention. What would you like to explore?' Voice input also available." },
      { title: "Query: Nursery Survival", description: "'Which nurseries have survival below 60%?'", module: "AI Assistant", visual: "🌱", detail: "AI responds in 1.2s: '5 nurseries below 60% threshold: Barapali-2 (54%), Padampur-7 (58%), Sundergarh-3 (57%), Gaisama-1 (52%), Jharbhoj-4 (59%). Interactive map rendered. Root cause: Water stress and pest infestation in 3 cases. Recommendation: Emergency intervention protocol.' Source: Nursery database, last updated 6 hours ago." },
      { title: "Query: Road Conditions", description: "'Show roads requiring repair'", module: "AI Assistant", visual: "🛣️", detail: "AI renders GIS map with 7 road segments highlighted. 'Total: 23.4 km of roads require maintenance. 2 critical: Padampur-Range road (washout) and Sundergarh forest road (landslide damage). Estimated repair cost: ₹8.4L. 3 pending work orders already raised.'" },
      { title: "Query: Monthly Summary", description: "'Generate monthly summary'", module: "AI Assistant", visual: "📊", detail: "AI compiles in 4 seconds: 'June 2025 Summary — Patrols: 847 (94% target met). Plantations: 12,400 seedlings dispatched. Incidents: 14 logged, 12 resolved. Assets: 4 critical maintenance items. Budget: ₹18.2L of ₹24L utilized (75.8%).' Formatted report attached." },
      { title: "Query: Patrol Coverage", description: "'Which range has lowest patrol coverage?'", module: "AI Assistant", visual: "🗺️", detail: "AI: 'Gaisama Range has lowest patrol coverage at 61.2% — 18.7 points below division average. Primary gap: Northern sector (8.2 km²) patrolled only 2 times in 30 days. Cause: 2 guards on medical leave. Recommendation: Temporary redeployment from Padampur Range.'" },
      { title: "Query: Plantation Report", description: "'Create plantation performance report'", module: "AI Assistant", visual: "📋", detail: "AI generates 8-page report with charts, maps, and tables in 12 seconds. Covers: 28 plantation blocks, 2024-25 targets vs actuals, species-wise survival, cost per hectare, top and bottom performing ranges. Auto-formatted for ACF submission." },
      { title: "AI Recommendations Panel", description: "Proactive AI-generated insights", module: "AI Assistant", visual: "💡", detail: "AI proactively highlights: 1) Monsoon season approaching — pre-position 40,000 seedlings. 2) 3 guards have completed 90+ days without leave — schedule rotation. 3) Range-4 fire risk elevated based on weather data. All recommendations with one-click action buttons." },
    ],
  },
  {
    id: "emergency",
    number: "07",
    title: "Emergency Response",
    subtitle: "Forest Fire Incident Management",
    icon: "🚨",
    color: "#DC2626",
    role: "Forest Guard → Range Officer → DFO",
    story: "A forest fire is reported near Barapali Range. The platform orchestrates a rapid multi-level emergency response across field staff, Range Officer, and DFO Command.",
    steps: [
      { title: "Fire Reported by Guard", description: "Field incident report submitted", module: "Field App", visual: "🔥", detail: "Forest Guard Mahesh Sahu submits emergency report at 14:23: 'Fire sighting in Barapali North, Grid 4C.' Category: FIRE (Critical). GPS: 21.4821°N, 83.7142°E. 3 photos uploaded. Auto-escalation triggered." },
      { title: "GPS Location Captured", description: "Precise location mapped instantly", module: "GIS Dashboard", visual: "📍", detail: "Fire location pinned on GIS map. Buffer analysis: 2.4km² potentially affected. Nearest water source: Barapali reservoir (1.1km). Nearest road: 400m. 3 watch towers within 2km identified for monitoring." },
      { title: "Photos Evidence Uploaded", description: "Visual evidence in cloud", module: "Field App", visual: "📷", detail: "4 photos auto-uploaded with metadata: time 14:23, GPS coordinates, device ID, guard identity. Photos show smoke plume direction (NE), estimated fire size (0.5 hectares), proximity to plantation blocks." },
      { title: "Alert Generated", description: "Multi-level automatic notification", module: "Dashboard", visual: "🚨", detail: "CRITICAL ALERT sent simultaneously to: Range Officer Sanjay Kumar (SMS + App), DFO Rajesh Mishra (App + Email), ACF office, Division control room. Alert: Fire in Barapali North, coordinates shared, guard on site." },
      { title: "Task Assigned", description: "Emergency response team deployed", module: "Tasks", visual: "👥", detail: "Range Officer creates emergency task: 'Fire suppression team to Barapali North.' Assigned to 4 forest guards with equipment. Route calculated. ETA: 35 minutes. Water tanker requested from forest HQ." },
      { title: "Range Officer Responds", description: "Field coordination in real time", module: "Dashboard", visual: "🌲", detail: "Range Officer Sanjay arrives at 15:01. Updates status: 'Fire contained at 1.2 hectares. Firebreak being created. 6 personnel deployed. Plantation blocks A7 and A8 at risk. Air support not required.'" },
      { title: "DFO Monitors Situation", description: "Executive situational awareness", module: "Executive Dashboard", visual: "👁️", detail: "DFO monitors live on executive dashboard: Team locations on GIS map, personnel count, fire perimeter updates, resource utilization, weather data (wind speed and direction). Communication log visible." },
      { title: "Incident Closed", description: "Incident resolved with full documentation", module: "Tasks", visual: "✅", detail: "Fire extinguished at 16:47. Total: 2.4 hours, 8 personnel, 1.6 hectares affected, no casualties, 0.3 hectares plantation damaged. Auto-generated incident report sent to DFO, ACF, and State HQ. Insurance documentation initiated." },
    ],
  },
  {
    id: "elephant-monitoring",
    number: "08",
    title: "Elephant Movement Monitoring",
    subtitle: "Wildlife Intelligence & Community Safety",
    icon: "🐘",
    color: "#059669",
    role: "Forest Guard → Range Officer → DFO",
    story: "A herd of 11 elephants is sighted near human settlements in Sundergarh buffer zone. The platform tracks their movement and coordinates community alerts.",
    steps: [
      { title: "Record Herd Sighting", description: "Wildlife observation logged", module: "Field App", visual: "🐘", detail: "Guard Pradeep records sighting: Species: Asian Elephant | Count: 11 (3 adults, 5 females, 3 calves) | Behavior: Foraging | Distance from settlement: 800m | Sighting direction: Moving NE | 3 photos uploaded." },
      { title: "Map Movement on GIS", description: "Herd trajectory plotted", module: "GIS Dashboard", visual: "🗺️", detail: "Elephant movement layer activated. Current sighting added as point. Historical movement data shows: This herd (tagged as H-12) has visited this area 3 times in 2024. Predictive path overlay shown based on historical patterns." },
      { title: "Alert Nearby Teams", description: "Community and field team notifications", module: "Dashboard", visual: "📢", detail: "Automated alerts sent: 3 nearby forest guards (GPS proximity), Revenue Department (Sundergarh Block), Village sarpanch contact list (14 villages), Anti-Depredation Team. Alert includes herd location and movement direction." },
      { title: "Create Monitoring Task", description: "Continuous monitoring assignment", module: "Tasks", visual: "👁️", detail: "Task: 'Track H-12 herd until clear of settlement zone.' Assigned to 3 guards in relay shifts (6-hour each). Each guard reports position every hour. Nightly thermal drone survey requested (if available)." },
      { title: "Analyze Movement Pattern", description: "Historical movement intelligence", module: "GIS Dashboard", visual: "📊", detail: "AI analysis: H-12 herd's 18 recorded movements in 2024-25. Seasonal corridor identified. Peak human-elephant conflict risk: October-December (crop harvest season). High-risk villages: Baramul (3km from corridor), Tikarpada (5km)." },
      { title: "Generate Advisory", description: "Community safety advisory issued", module: "Reports", visual: "📋", detail: "Advisory generated: Movement update for Sundergarh buffer zone. Recommendations: Avoid night travel in Baramul-Tikarpada road, Harvest crops early in 3 villages, Light barriers at farm borders. Submitted to District Collector office." },
    ],
  },
  {
    id: "offline-ops",
    number: "09",
    title: "Offline Field Operations",
    subtitle: "No-Connectivity Zone Operations",
    icon: "📵",
    color: "#6B7280",
    role: "Forest Guard",
    story: "Forest Guard Bikash enters a deep forest zone with no mobile connectivity. The app continues working offline — capturing all data and syncing when network returns.",
    steps: [
      { title: "Offline Mode Activated", description: "Network lost — app continues", module: "Field App", visual: "📵", detail: "At 09:47, network drops to zero bars. App displays: 'OFFLINE MODE — All features available. Data stored locally. Will sync when connectivity returns.' Patrol continues uninterrupted. 47 MB of offline map tiles pre-loaded." },
      { title: "Continue Patrol on Offline Map", description: "GPS tracking without internet", module: "Field App", visual: "🗺️", detail: "GPS continues working (no internet needed). Offline map tiles load from local storage. Patrol path recorded locally. Checkpoints detected and logged. Guard cannot be tracked by supervisor until sync." },
      { title: "Capture Evidence Offline", description: "Photos stored locally with metadata", module: "Field App", visual: "📷", detail: "6 photos captured while offline. Stored in encrypted local storage with: GPS coordinates, timestamp, compass bearing, altitude. Photos queued for upload. Local database grows: 6 records pending sync." },
      { title: "Create Tasks Offline", description: "New task created without connectivity", module: "Field App", visual: "📝", detail: "Guard creates task while offline: 'Fallen tree blocking road at Grid 7D, requires chainsaw crew.' Task saved locally with priority: High. Will appear in Range Officer's dashboard when synced." },
      { title: "Asset Inspection Offline", description: "Full inspection checklist offline", module: "Field App", visual: "🔍", detail: "Watch Tower WT-07 inspection completed offline. All 12 checklist items answered, 4 photos attached, condition score calculated: 73%. Asset data stored locally. Previous inspection data available from pre-downloaded cache." },
      { title: "Data Stored Locally", description: "Encrypted local database summary", module: "Field App", visual: "💾", detail: "Local storage summary: 14 records pending sync (2 observations, 6 photos, 3 task updates, 1 asset inspection, 2 patrol checkpoints). All data encrypted with AES-256. Storage used: 48 MB of 2 GB available." },
      { title: "Connectivity Restored", description: "Network detected — sync begins", module: "Field App", visual: "📶", detail: "At 15:34, network restored. App detects signal and displays: 'Connectivity restored. Syncing 14 records...' Progress bar fills. Sync completes in 8 seconds. Server timestamp reconciliation: all records accepted." },
      { title: "Automatic Data Sync", description: "All records uploaded and verified", module: "Field App", visual: "✅", detail: "Sync complete: 14/14 records uploaded. Server response: All accepted. Patrol path reconstructed on supervisor map. Photos processed. Tasks published to Range Officer. No data lost. Guard receives: 'Sync successful' notification." },
    ],
  },
  {
    id: "end-to-end",
    number: "10",
    title: "End-to-End Operational Workflow",
    subtitle: "Watch Tower Inspection Full Lifecycle",
    icon: "🔄",
    color: "#C8A45A",
    role: "DFO → Range Officer → Forest Guard",
    story: "Complete lifecycle: DFO creates task → Range Officer assigns → Guard executes → Evidence uploaded → Supervisor verifies → Asset updated → Analytics refreshed → AI generates insight → Executive dashboard updated.",
    steps: [
      { title: "DFO Creates Inspection Task", description: "Executive task initiation", module: "Executive Dashboard", visual: "👨‍💼", detail: "DFO Rajesh reviews monthly asset report. Watch Tower WT-03 hasn't been inspected in 60 days. Creates task: 'Comprehensive inspection of WT-03, Barapali Range.' Priority: High. Deadline: 3 days. Category: Asset Inspection." },
      { title: "Range Officer Assigns to Guard", description: "Task delegation and routing", module: "Tasks", visual: "📋", detail: "Task arrives in Range Officer's dashboard. Sanjay reviews and assigns to nearest available guard: Bikash Patra (2.3km from WT-03). Task pushed to Bikash's mobile app with WT-03 location pinpointed on offline map." },
      { title: "Guard Executes Inspection", description: "Field inspection with checklist", module: "Field App", visual: "🛡️", detail: "Bikash arrives at WT-03 at 09:15. Opens digital inspection form: 12-point checklist. Condition: Structure OK ✅, Steps ⚠️ (3 loose bolts), Solar panel ✅, Radio ❌ (not working), Water barrel ✅. Notes added. 8 photos captured." },
      { title: "Evidence Uploaded to Cloud", description: "Photos and data synced instantly", module: "Field App", visual: "☁️", detail: "8 photos uploaded with GPS+timestamp+device signatures. Inspection form submitted. Server processes and creates inspection record ID: INS-2025-0847. Immediate notification to Range Officer and DFO. Asset record updated." },
      { title: "Supervisor Verifies Remotely", description: "Photo evidence reviewed and approved", module: "Assets", visual: "✅", detail: "Range Officer Sanjay reviews 8 photos on web dashboard. Zooms into photo of damaged steps. Approves inspection record. Flags: Steps repair (Medium) and Radio replacement (High). Two maintenance tasks auto-created." },
      { title: "Asset Record Updated", description: "Asset database reflects current state", module: "Assets", visual: "🗄️", detail: "WT-03 asset record updated: Last inspection: Today, Condition score: 72% (was 85%), Issues: 2 open work orders, Next inspection: 30 days. Asset appears in maintenance queue. GIS map icon updated to amber." },
      { title: "Analytics Refreshed", description: "Division analytics recalculated", module: "Dashboard", visual: "📊", detail: "Division asset health score recalculated: 76.4% → 74.1%. Barapali Range asset score drops by 3 points. Watch Tower category average updated. Monthly trend chart updated. Range Officer performance metric adjusted." },
      { title: "AI Generates Insight", description: "AI detects pattern and recommends", module: "AI Assistant", visual: "🤖", detail: "AI: 'Pattern detected: 4 of 8 watch towers in Barapali Range have radio equipment failures. Likely cause: Same vendor batch from 2022. Recommend: Emergency procurement of 4 replacement radios (₹28,000). Affects patrol communication for 3 guards.'" },
      { title: "Executive Dashboard Updated", description: "DFO informed with full context", module: "Executive Dashboard", visual: "👁️", detail: "DFO's executive dashboard shows: Asset health alert → Barapali Range WT-03 inspection completed → 2 issues found → AI insight: Radio failure pattern detected. One-click action: 'Approve emergency procurement' button presented. Total cycle time: 6.5 hours." },
    ],
  },
];

interface ScenarioPlayerProps {
  scenarioId: string;
  onBack: () => void;
  onNext: () => void;
  onOpenModule?: (module: string) => void;
  hasNext: boolean;
}

export function ScenarioPlayer({ scenarioId, onBack, onNext, onOpenModule, hasNext }: ScenarioPlayerProps) {
  const scenario = scenarios.find((s) => s.id === scenarioId) || scenarios[0];
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState<Set<number>>(new Set());

  const step = scenario.steps[currentStep];

  const goNext = () => {
    setCompleted((prev) => new Set([...prev, currentStep]));
    if (currentStep < scenario.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const goPrev = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  return (
    <div
      className="w-full h-full flex flex-col overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #050D06 0%, #0A1F0F 100%)",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-4 px-6 py-4"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
      >
        <button
          onClick={onBack}
          style={{ color: "rgba(255,255,255,0.4)", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}
        >
          <ArrowLeft size={15} /> Scenarios
        </button>
        <div className="flex items-center gap-3 flex-1">
          <div
            style={{
              background: scenario.color + "20",
              border: `1px solid ${scenario.color}40`,
              borderRadius: 8,
              padding: "4px 10px",
              color: scenario.color,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.5px",
            }}
          >
            SCENARIO {scenario.number}
          </div>
          <div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>{scenario.title}</div>
            <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 11 }}>{scenario.role}</div>
          </div>
        </div>
        {hasNext && (
          <button
            onClick={onNext}
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.6)",
              padding: "6px 14px",
              borderRadius: 7,
              fontSize: 12,
              fontWeight: 500,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            Next Scenario <ArrowRight size={13} />
          </button>
        )}
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Steps sidebar */}
        <div
          className="w-56 flex-shrink-0 overflow-y-auto py-4 px-3"
          style={{ borderRight: "1px solid rgba(255,255,255,0.06)" }}
        >
          <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 10, fontWeight: 600, letterSpacing: "1px", textTransform: "uppercase", paddingLeft: 8, marginBottom: 8 }}>
            Flow Steps
          </div>
          {scenario.steps.map((s, i) => (
            <button
              key={i}
              onClick={() => setCurrentStep(i)}
              style={{
                width: "100%",
                textAlign: "left",
                background: i === currentStep ? scenario.color + "15" : "transparent",
                border: i === currentStep ? `1px solid ${scenario.color}30` : "1px solid transparent",
                borderRadius: 8,
                padding: "8px 10px",
                marginBottom: 2,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div style={{ flexShrink: 0 }}>
                {completed.has(i) ? (
                  <CheckCircle size={14} style={{ color: scenario.color }} />
                ) : i === currentStep ? (
                  <Play size={14} style={{ color: scenario.color }} fill={scenario.color} />
                ) : (
                  <Circle size={14} style={{ color: "rgba(255,255,255,0.2)" }} />
                )}
              </div>
              <span
                style={{
                  color: i === currentStep ? "#fff" : "rgba(255,255,255,0.45)",
                  fontSize: 12,
                  fontWeight: i === currentStep ? 600 : 400,
                  lineHeight: 1.3,
                }}
              >
                {s.title}
              </span>
            </button>
          ))}
        </div>

        {/* Main content */}
        <div className="flex-1 flex flex-col overflow-hidden p-6">
          {/* Story context */}
          <div
            className="mb-5 p-4 rounded-xl"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, fontWeight: 600, letterSpacing: "0.8px", textTransform: "uppercase", marginBottom: 4 }}>Scenario Context</div>
            <div style={{ color: "rgba(255,255,255,0.65)", fontSize: 13, lineHeight: 1.5 }}>{scenario.story}</div>
          </div>

          {/* Step card */}
          <div
            className="flex-1 rounded-2xl overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: `1px solid ${scenario.color}25`,
            }}
          >
            {/* Step header */}
            <div
              className="p-6"
              style={{
                background: `linear-gradient(135deg, ${scenario.color}15, transparent)`,
                borderBottom: `1px solid ${scenario.color}20`,
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 16,
                    background: scenario.color + "20",
                    border: `1px solid ${scenario.color}40`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 28,
                    flexShrink: 0,
                  }}
                >
                  {step.visual}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <div style={{ color: scenario.color, fontSize: 11, fontWeight: 600, letterSpacing: "0.8px" }}>
                      STEP {currentStep + 1} OF {scenario.steps.length}
                    </div>
                    {step.module && (
                      <div
                        style={{
                          background: "rgba(255,255,255,0.06)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          borderRadius: 4,
                          padding: "2px 8px",
                          color: "rgba(255,255,255,0.5)",
                          fontSize: 10,
                          fontWeight: 500,
                        }}
                      >
                        {step.module}
                      </div>
                    )}
                  </div>
                  <div style={{ color: "#fff", fontWeight: 700, fontSize: 20, marginBottom: 4, letterSpacing: "-0.3px" }}>{step.title}</div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13 }}>{step.description}</div>
                </div>
              </div>
            </div>

            {/* Step detail */}
            <div className="p-6">
              <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 11, fontWeight: 600, letterSpacing: "0.8px", textTransform: "uppercase", marginBottom: 12 }}>
                What Happens
              </div>
              <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 14, lineHeight: 1.8 }}>
                {step.detail}
              </div>

              {step.module && onOpenModule && (
                <button
                  onClick={() => onOpenModule(step.module!)}
                  style={{
                    marginTop: 20,
                    background: scenario.color + "20",
                    border: `1px solid ${scenario.color}40`,
                    color: scenario.color,
                    padding: "10px 18px",
                    borderRadius: 8,
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <ExternalLink size={13} /> Open {step.module} in Platform
                </button>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-4">
            <button
              onClick={goPrev}
              disabled={currentStep === 0}
              style={{
                background: currentStep === 0 ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: currentStep === 0 ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.7)",
                padding: "10px 18px",
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 500,
                cursor: currentStep === 0 ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <ArrowLeft size={14} /> Previous
            </button>

            {/* Progress dots */}
            <div className="flex items-center gap-2">
              {scenario.steps.map((_, i) => (
                <div
                  key={i}
                  onClick={() => setCurrentStep(i)}
                  style={{
                    width: i === currentStep ? 20 : 6,
                    height: 6,
                    borderRadius: 3,
                    background: i === currentStep ? scenario.color : completed.has(i) ? scenario.color + "60" : "rgba(255,255,255,0.15)",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                />
              ))}
            </div>

            <button
              onClick={goNext}
              style={{
                background: `linear-gradient(135deg, ${scenario.color}, ${scenario.color}CC)`,
                border: "none",
                color: "#fff",
                padding: "10px 18px",
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              {currentStep === scenario.steps.length - 1 ? "Complete" : "Next Step"} <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export { scenarios };
