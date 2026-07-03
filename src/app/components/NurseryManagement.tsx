import { useState } from "react";
import {
  LayoutDashboard, TreePine, Layers, Leaf, Truck, Activity,
  Heart, MapPin, QrCode, BarChart3, Smartphone, ChevronRight
} from "lucide-react";
import { NurseryDashboard } from "./nursery/NurseryDashboard";
import { NurseryDirectory } from "./nursery/NurseryDirectory";
import { NurseryDetails } from "./nursery/NurseryDetails";
import { BedManagement } from "./nursery/BedManagement";
import { ActivityMonitoring } from "./nursery/ActivityMonitoring";
import { HealthMonitoring } from "./nursery/HealthMonitoring";
import { GeofencingManagement } from "./nursery/GeofencingManagement";
import { IndentsDispatch } from "./nursery/IndentsDispatch";
import { QRCodeTracking } from "./nursery/QRCodeTracking";
import { NurseryReports } from "./nursery/NurseryReports";
import { MobileAppView } from "./nursery/MobileAppView";

type NurserySection =
  | "dashboard"
  | "directory"
  | "details"
  | "beds"
  | "bed-detail"
  | "activities"
  | "health"
  | "geofencing"
  | "indents"
  | "qr"
  | "reports"
  | "mobile";

const navItems = [
  { id: "dashboard", label: "Nursery Dashboard", icon: LayoutDashboard },
  { id: "directory", label: "Nursery Directory", icon: TreePine },
  { id: "beds", label: "Bed Management", icon: Layers },
  { id: "activities", label: "Activity Monitoring", icon: Activity },
  { id: "health", label: "Health & Survival", icon: Heart },
  { id: "geofencing", label: "Geofencing", icon: MapPin },
  { id: "indents", label: "Indents & Dispatch", icon: Truck },
  { id: "qr", label: "QR Code Tracking", icon: QrCode },
  { id: "reports", label: "Reports & Analytics", icon: BarChart3 },
  { id: "mobile", label: "Mobile App", icon: Smartphone },
];

export function NurseryManagement() {
  const [section, setSection] = useState<NurserySection>("dashboard");
  const [selectedNurseryId, setSelectedNurseryId] = useState<string>("N001");
  const [selectedBedId, setSelectedBedId] = useState<string>("BED-001");

  const handleNavigate = (sec: string, id?: string) => {
    if (id) {
      if (sec === "details") setSelectedNurseryId(id);
      if (sec === "bed-detail") setSelectedBedId(id);
    }
    setSection(sec as NurserySection);
  };

  const handleSelectNursery = (id: string) => {
    setSelectedNurseryId(id);
    setSection("details");
  };

  const handleSelectBed = (id: string) => {
    setSelectedBedId(id);
    setSection("bed-detail");
  };

  const sectionLabels: Record<string, string> = {
    dashboard: "Nursery Dashboard",
    directory: "Nursery Directory",
    details: "Nursery Details",
    beds: "Bed Management",
    "bed-detail": "Bed Detail",
    activities: "Activity Monitoring",
    health: "Health & Survival",
    geofencing: "Geofencing",
    indents: "Indents & Dispatch",
    qr: "QR Code Tracking",
    reports: "Reports & Analytics",
    mobile: "Mobile App",
  };

  const renderContent = () => {
    switch (section) {
      case "dashboard":
        return <NurseryDashboard onNavigate={handleNavigate} />;
      case "directory":
        return <NurseryDirectory onSelectNursery={handleSelectNursery} />;
      case "details":
        return (
          <NurseryDetails
            nurseryId={selectedNurseryId}
            onBack={() => setSection("directory")}
            onSelectBed={handleSelectBed}
          />
        );
      case "beds":
        return <NurseryDetails nurseryId={selectedNurseryId} onBack={() => setSection("directory")} onSelectBed={handleSelectBed} />;
      case "bed-detail":
        return (
          <BedManagement
            bedId={selectedBedId}
            onBack={() => setSection(section === "bed-detail" ? "details" : "beds")}
          />
        );
      case "activities":
        return <ActivityMonitoring />;
      case "health":
        return <HealthMonitoring />;
      case "geofencing":
        return <GeofencingManagement />;
      case "indents":
        return <IndentsDispatch />;
      case "qr":
        return <QRCodeTracking />;
      case "reports":
        return <NurseryReports />;
      case "mobile":
        return <MobileAppView />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-full overflow-hidden">
      {/* Module sub-navigation */}
      <div
        className="flex flex-col border-r shrink-0"
        style={{ width: 220, background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}
      >
        {/* Module header */}
        <div
          className="px-4 py-4 border-b"
          style={{ borderColor: "rgba(31,107,58,0.1)", background: "linear-gradient(135deg,#1F6B3A,#2E8B57)" }}
        >
          <div className="flex items-center gap-2">
            <Leaf size={16} color="#fff" />
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>Nursery Management</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.75)" }}>42 nurseries · 2.4M seedlings</div>
            </div>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto py-2 px-2">
          {navItems.map(({ id, label, icon: Icon }) => {
            const isActive = section === id || (section === "details" && id === "directory") || (section === "bed-detail" && id === "beds");
            return (
              <button
                key={id}
                onClick={() => setSection(id as NurserySection)}
                className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2.5 mb-0.5 transition-all group"
                style={{
                  background: isActive ? "#E8F5ED" : "transparent",
                  color: isActive ? "#1F6B3A" : "#4B5563",
                }}
              >
                <Icon size={15} style={{ color: isActive ? "#1F6B3A" : "#9CA3AF", flexShrink: 0 }} />
                <span style={{ fontSize: 12, fontWeight: isActive ? 600 : 400 }}>{label}</span>
                {isActive && <ChevronRight size={12} style={{ color: "#1F6B3A", marginLeft: "auto" }} />}
              </button>
            );
          })}
        </nav>

        {/* Bottom info */}
        <div className="p-3 border-t" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
          <div className="rounded-xl p-3" style={{ background: "#F0F8F3" }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: "#1F6B3A", marginBottom: 4 }}>THIS MONTH</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#1F2937" }}>87%</div>
            <div style={{ fontSize: 11, color: "#6B7280" }}>Avg Survival Rate</div>
            <div style={{ marginTop: 6, height: 4, background: "#D1FAE5", borderRadius: 999, overflow: "hidden" }}>
              <div style={{ width: "87%", height: "100%", background: "#1F6B3A", borderRadius: 999 }} />
            </div>
          </div>
        </div>
      </div>

      {/* Breadcrumb + content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Breadcrumb */}
        <div
          className="flex items-center gap-1.5 px-5 py-2.5 border-b shrink-0"
          style={{ background: "#fff", borderColor: "rgba(31,107,58,0.08)", fontSize: 12, color: "#9CA3AF" }}
        >
          <span>VanDrishti</span>
          <ChevronRight size={13} />
          <span>Nursery Management</span>
          {section !== "dashboard" && (
            <>
              <ChevronRight size={13} />
              <span style={{ color: "#1F6B3A", fontWeight: 500 }}>{sectionLabels[section]}</span>
            </>
          )}
          {section === "details" && selectedNurseryId && (
            <>
              <ChevronRight size={13} />
              <span style={{ color: "#4B5563" }}>{selectedNurseryId}</span>
            </>
          )}
          {section === "bed-detail" && selectedBedId && (
            <>
              <ChevronRight size={13} />
              <span style={{ color: "#4B5563" }}>{selectedBedId}</span>
            </>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden" style={{ background: "#F7F9F7" }}>
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
