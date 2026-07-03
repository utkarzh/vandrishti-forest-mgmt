import { useState, useEffect } from "react";
import { ArrowRight, Play, Users, ChevronDown } from "lucide-react";

interface DemoLandingProps {
  onExplore: () => void;
  onRoleSelect: () => void;
  onWatchDemo: () => void;
  onEnterPlatform: () => void;
}

const stats = [
  { value: "8+", label: "Forest Ranges" },
  { value: "50+", label: "Nurseries" },
  { value: "200+", label: "Field Staff" },
  { value: "12K+", label: "Hectares Managed" },
];

const features = [
  { icon: "🗺️", label: "GIS Intelligence" },
  { icon: "🤖", label: "AI Analytics" },
  { icon: "📱", label: "Mobile-First" },
  { icon: "🌿", label: "Nursery Ops" },
  { icon: "🛡️", label: "Patrol Tracking" },
  { icon: "📊", label: "Executive Dashboards" },
];

export function DemoLanding({ onExplore, onRoleSelect, onWatchDemo, onEnterPlatform }: DemoLandingProps) {
  const [mounted, setMounted] = useState(false);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setGlowPos({
        x: 30 + Math.random() * 40,
        y: 20 + Math.random() * 60,
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="relative w-full h-full flex flex-col overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #050D06 0%, #0A1F0F 40%, #071A0C 100%)",
        fontFamily: "'Inter', -apple-system, sans-serif",
      }}
    >
      {/* Animated ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 60% 50% at ${glowPos.x}% ${glowPos.y}%, rgba(31,107,58,0.18) 0%, transparent 70%)`,
          transition: "background 4s ease-in-out",
        }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(31,107,58,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(31,107,58,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Particle dots */}
      {mounted && Array.from({ length: 24 }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: i % 3 === 0 ? 3 : 2,
            height: i % 3 === 0 ? 3 : 2,
            background: i % 4 === 0 ? "rgba(200,164,90,0.6)" : "rgba(31,107,58,0.4)",
            left: `${(i * 4.2 + 3) % 97}%`,
            top: `${(i * 7.1 + 5) % 90}%`,
            animation: `pulse ${2 + (i % 3)}s ease-in-out infinite`,
            animationDelay: `${i * 0.3}s`,
          }}
        />
      ))}

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between px-8 py-5">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #1F6B3A, #2E8B57)" }}
          >
            <span style={{ fontSize: 18 }}>🌿</span>
          </div>
          <div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 16, letterSpacing: "-0.3px" }}>VanDrishti</div>
            <div style={{ color: "rgba(200,164,90,0.8)", fontSize: 10, fontWeight: 500, letterSpacing: "1px", textTransform: "uppercase" }}>
              Odisha Forest Department
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onEnterPlatform}
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "rgba(255,255,255,0.8)",
              padding: "8px 18px",
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Enter Platform
          </button>
        </div>
      </div>

      {/* Main hero */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-8 text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 mb-6"
          style={{
            background: "rgba(200,164,90,0.12)",
            border: "1px solid rgba(200,164,90,0.3)",
            borderRadius: 100,
            padding: "6px 16px",
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(-10px)",
            transition: "all 0.8s ease",
          }}
        >
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#C8A45A", animation: "pulse 2s infinite" }} />
          <span style={{ color: "#C8A45A", fontSize: 12, fontWeight: 600, letterSpacing: "0.5px" }}>
            Prototype Demo · Redhakhol Forest Division
          </span>
        </div>

        {/* Title */}
        <h1
          style={{
            fontSize: "clamp(42px, 6vw, 76px)",
            fontWeight: 800,
            color: "#ffffff",
            letterSpacing: "-2px",
            lineHeight: 1,
            marginBottom: 16,
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.9s ease 0.1s",
          }}
        >
          Van
          <span
            style={{
              background: "linear-gradient(90deg, #4ADE80, #2E8B57)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Drishti
          </span>
        </h1>

        <p
          style={{
            fontSize: "clamp(15px, 2vw, 20px)",
            color: "rgba(255,255,255,0.55)",
            fontWeight: 400,
            marginBottom: 10,
            letterSpacing: "-0.3px",
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.9s ease 0.2s",
          }}
        >
          Integrated Forest Management Platform
        </p>

        <p
          style={{
            fontSize: "clamp(12px, 1.4vw, 15px)",
            color: "rgba(255,255,255,0.35)",
            maxWidth: 560,
            lineHeight: 1.7,
            marginBottom: 44,
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.9s ease 0.3s",
          }}
        >
          Transforming Nursery Management, Forest Operations, GIS Intelligence and AI-Driven Decision Making for the Odisha Forest Department
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-wrap items-center justify-center gap-3"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.9s ease 0.4s",
          }}
        >
          <button
            onClick={onExplore}
            style={{
              background: "linear-gradient(135deg, #1F6B3A, #2E8B57)",
              color: "#fff",
              border: "none",
              padding: "14px 28px",
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
              boxShadow: "0 8px 32px rgba(31,107,58,0.4)",
            }}
          >
            Explore Platform <ArrowRight size={16} />
          </button>
          <button
            onClick={onWatchDemo}
            style={{
              background: "rgba(255,255,255,0.06)",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.15)",
              padding: "14px 28px",
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Play size={14} fill="currentColor" /> Watch Demo
          </button>
          <button
            onClick={onRoleSelect}
            style={{
              background: "rgba(200,164,90,0.1)",
              color: "#C8A45A",
              border: "1px solid rgba(200,164,90,0.3)",
              padding: "14px 28px",
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Users size={14} /> Role-Based Experience
          </button>
        </div>

        {/* Feature pills */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mt-10"
          style={{
            opacity: mounted ? 1 : 0,
            transition: "all 0.9s ease 0.6s",
          }}
        >
          {features.map((f) => (
            <div
              key={f.label}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 8,
                padding: "6px 14px",
                display: "flex",
                alignItems: "center",
                gap: 6,
                color: "rgba(255,255,255,0.55)",
                fontSize: 12,
                fontWeight: 500,
              }}
            >
              <span style={{ fontSize: 14 }}>{f.icon}</span>
              {f.label}
            </div>
          ))}
        </div>

        {/* Stats */}
        <div
          className="flex items-center gap-8 mt-12"
          style={{
            opacity: mounted ? 1 : 0,
            transition: "all 0.9s ease 0.7s",
          }}
        >
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <div style={{ fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 800, color: "#fff", letterSpacing: "-1px" }}>{s.value}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="relative z-10 flex flex-col items-center pb-6">
        <ChevronDown size={18} style={{ color: "rgba(255,255,255,0.25)", animation: "bounce 2s infinite" }} />
      </div>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:0.4} 50%{opacity:1} }
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(4px)} }
      `}</style>
    </div>
  );
}
