import { useState } from "react";
import { DemoLanding } from "./DemoLanding";
import { RoleSelection } from "./RoleSelection";
import { ScenarioPlayer, scenarios } from "./ScenarioPlayer";
import { StoryboardNav } from "./StoryboardNav";
import { BenefitsBeforeAfter } from "./BenefitsBeforeAfter";
import { RoadmapFinal } from "./RoadmapFinal";

type DemoScreen =
  | "landing"
  | "roles"
  | "scenario"
  | "storyboard"
  | "benefits"
  | "before-after"
  | "roadmap"
  | "future"
  | "final";

const roleToScenario: Record<string, string> = {
  dfo: "dfo-command",
  "nursery-manager": "nursery",
  "forest-guard": "field-operations",
  "range-officer": "asset-management",
  "gis-admin": "gis-operations",
  acf: "dfo-command",
  forester: "nursery",
  "sys-admin": "dfo-command",
};

const scenarioOrder = scenarios.map((s) => s.id);

interface DemoModeProps {
  onEnterPlatform: (module?: string) => void;
}

export function DemoMode({ onEnterPlatform }: DemoModeProps) {
  const [screen, setScreen] = useState<DemoScreen>("landing");
  const [currentScenario, setCurrentScenario] = useState<string>("dfo-command");

  const currentScenarioIndex = scenarioOrder.indexOf(currentScenario);

  const handleRoleSelect = (roleId: string) => {
    const scenarioId = roleToScenario[roleId] || "dfo-command";
    setCurrentScenario(scenarioId);
    setScreen("scenario");
  };

  const handleOpenModule = (module: string) => {
    const moduleMap: Record<string, string> = {
      "Executive Dashboard": "executive",
      Dashboard: "dashboard",
      "Nursery Management": "nursery",
      "GIS Dashboard": "gis",
      Assets: "assets",
      Patrolling: "patrolling",
      Tasks: "tasks",
      "AI Assistant": "ai",
      Reports: "reports",
      Users: "users",
      Settings: "settings",
      "Field App": "field",
      "System Admin": "sysadmin",
      Authentication: "dashboard",
    };
    const mod = moduleMap[module] || "dashboard";
    onEnterPlatform(mod);
  };

  const goNextScenario = () => {
    const next = scenarioOrder[currentScenarioIndex + 1];
    if (next) {
      setCurrentScenario(next);
    }
  };

  return (
    <div className="w-full h-full">
      {screen === "landing" && (
        <DemoLanding
          onExplore={() => setScreen("storyboard")}
          onRoleSelect={() => setScreen("roles")}
          onWatchDemo={() => {
            setCurrentScenario("dfo-command");
            setScreen("scenario");
          }}
          onEnterPlatform={() => onEnterPlatform()}
        />
      )}

      {screen === "roles" && (
        <RoleSelection
          onBack={() => setScreen("landing")}
          onSelectRole={handleRoleSelect}
        />
      )}

      {screen === "scenario" && (
        <ScenarioPlayer
          scenarioId={currentScenario}
          onBack={() => setScreen("landing")}
          onNext={goNextScenario}
          onOpenModule={handleOpenModule}
          hasNext={currentScenarioIndex < scenarioOrder.length - 1}
        />
      )}

      {screen === "storyboard" && (
        <StoryboardNav onBack={() => setScreen("landing")} />
      )}

      {screen === "benefits" && (
        <BenefitsBeforeAfter
          view="benefits"
          onBack={() => setScreen("landing")}
        />
      )}

      {screen === "before-after" && (
        <BenefitsBeforeAfter
          view="before-after"
          onBack={() => setScreen("landing")}
        />
      )}

      {screen === "roadmap" && (
        <RoadmapFinal view="roadmap" onBack={() => setScreen("landing")} />
      )}

      {screen === "future" && (
        <RoadmapFinal view="future" onBack={() => setScreen("landing")} />
      )}

      {screen === "final" && (
        <RoadmapFinal view="final" onBack={() => setScreen("landing")} />
      )}

      {/* Bottom nav — visible on landing only via floating dock */}
      {screen === "landing" && (
        <div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20"
          style={{
            background: "rgba(10,31,15,0.85)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 100,
            padding: "8px 16px",
          }}
        >
          {[
            { label: "Storyboard", screen: "storyboard" as DemoScreen, icon: "📖" },
            { label: "Benefits", screen: "benefits" as DemoScreen, icon: "✨" },
            { label: "Before/After", screen: "before-after" as DemoScreen, icon: "🔄" },
            { label: "Roadmap", screen: "roadmap" as DemoScreen, icon: "🗓️" },
            { label: "Future", screen: "future" as DemoScreen, icon: "🚀" },
            { label: "Finale", screen: "final" as DemoScreen, icon: "🏁" },
          ].map((item) => (
            <button
              key={item.screen}
              onClick={() => setScreen(item.screen)}
              style={{
                background: "none",
                border: "none",
                color: "rgba(255,255,255,0.55)",
                fontSize: 12,
                fontWeight: 500,
                cursor: "pointer",
                padding: "4px 10px",
                borderRadius: 50,
                display: "flex",
                alignItems: "center",
                gap: 4,
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.08)";
                (e.currentTarget as HTMLElement).style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "none";
                (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.55)";
              }}
            >
              <span>{item.icon}</span>
              <span className="hidden sm:inline">{item.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Scenario selector dock — visible on landing */}
      {screen === "landing" && (
        <div
          className="absolute top-20 right-6 z-20"
          style={{
            background: "rgba(10,31,15,0.85)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 14,
            padding: 12,
            width: 200,
          }}
        >
          <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 10, fontWeight: 600, letterSpacing: "0.8px", textTransform: "uppercase", marginBottom: 8 }}>
            10 Demo Scenarios
          </div>
          {scenarios.map((s) => (
            <button
              key={s.id}
              onClick={() => {
                setCurrentScenario(s.id);
                setScreen("scenario");
              }}
              style={{
                width: "100%",
                textAlign: "left",
                background: "none",
                border: "none",
                padding: "5px 6px",
                borderRadius: 6,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6,
                color: "rgba(255,255,255,0.55)",
                fontSize: 11,
                fontWeight: 500,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.06)";
                (e.currentTarget as HTMLElement).style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "none";
                (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.55)";
              }}
            >
              <span style={{ fontSize: 14 }}>{s.icon}</span>
              <span>{s.number}. {s.title}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
