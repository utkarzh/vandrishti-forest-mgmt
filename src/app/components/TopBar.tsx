import { useState } from "react";
import {
  Search, Bell, RefreshCw, ChevronDown, User, Globe, Calendar
} from "lucide-react";

const roles = ["DFO", "ACF", "Range Officer", "Forester", "Forest Guard", "Nursery Manager"];

interface TopBarProps {
  currentRole: string;
  onRoleChange: (role: string) => void;
}

export function TopBar({ currentRole, onRoleChange }: TopBarProps) {
  const [roleOpen, setRoleOpen] = useState(false);
  const [lang, setLang] = useState<"en" | "od">("en");
  const today = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  return (
    <header
      className="flex items-center gap-4 px-6 border-b shrink-0"
      style={{
        height: 72,
        background: "#fff",
        borderColor: "rgba(31,107,58,0.1)",
        boxShadow: "0 1px 8px rgba(31,107,58,0.05)",
      }}
    >
      {/* Division selector */}
      <div
        className="flex items-center gap-2 rounded-xl px-4 py-2 border cursor-pointer hover:border-green-400 transition-colors"
        style={{ background: "#F0F8F3", borderColor: "rgba(31,107,58,0.2)" }}
      >
        <div
          className="w-2 h-2 rounded-full"
          style={{ background: "#1F6B3A" }}
        />
        <span style={{ fontSize: 13, fontWeight: 500, color: "#1F2937" }}>
          Redhakhol Forest Division
        </span>
        <ChevronDown size={14} style={{ color: "#6B7280" }} />
      </div>

      {/* Search */}
      <div className="flex-1 max-w-md">
        <div
          className="flex items-center gap-2 rounded-xl px-4 py-2 border"
          style={{ background: "#F7F9F7", borderColor: "rgba(31,107,58,0.15)" }}
        >
          <Search size={15} style={{ color: "#9CA3AF" }} />
          <input
            placeholder="Search nurseries, assets, tasks..."
            className="flex-1 bg-transparent outline-none"
            style={{ fontSize: 13, color: "#4B5563" }}
          />
          <kbd
            className="rounded px-1.5 py-0.5"
            style={{ fontSize: 10, color: "#9CA3AF", background: "#E8F0EA", border: "1px solid rgba(0,0,0,0.08)" }}
          >
            ⌘K
          </kbd>
        </div>
      </div>

      <div className="flex items-center gap-1 ml-auto">
        {/* Date */}
        <div
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg"
          style={{ fontSize: 12, color: "#6B7280" }}
        >
          <Calendar size={13} />
          <span>{today}</span>
        </div>

        {/* Sync status */}
        <div
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg"
          style={{ background: "#E8F5ED", fontSize: 12, color: "#1F6B3A" }}
        >
          <RefreshCw size={12} />
          <span>Synced</span>
        </div>

        {/* Language */}
        <button
          className="flex items-center gap-1 px-3 py-2 rounded-lg border transition-colors hover:bg-green-50"
          style={{ fontSize: 12, borderColor: "rgba(31,107,58,0.2)", color: "#4B5563" }}
          onClick={() => setLang(lang === "en" ? "od" : "en")}
        >
          <Globe size={13} />
          <span>{lang === "en" ? "English" : "ଓଡ଼ିଆ"}</span>
        </button>

        {/* Notifications */}
        <button
          className="relative flex items-center justify-center rounded-xl p-2 border hover:bg-green-50 transition-colors"
          style={{ borderColor: "rgba(31,107,58,0.2)" }}
        >
          <Bell size={16} style={{ color: "#4B5563" }} />
          <span
            className="absolute top-1 right-1 rounded-full flex items-center justify-center"
            style={{ width: 14, height: 14, background: "#DC2626", fontSize: 8, color: "#fff", fontWeight: 700 }}
          >
            12
          </span>
        </button>

        {/* Role switcher */}
        <div className="relative ml-2">
          <button
            className="flex items-center gap-2 rounded-xl px-3 py-2 border transition-colors hover:border-green-400"
            style={{ borderColor: "rgba(31,107,58,0.25)", background: "#F0F8F3" }}
            onClick={() => setRoleOpen(!roleOpen)}
          >
            <div
              className="flex items-center justify-center rounded-full"
              style={{ width: 28, height: 28, background: "linear-gradient(135deg,#1F6B3A,#2E8B57)", color: "#fff" }}
            >
              <User size={14} />
            </div>
            <div className="text-left">
              <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937" }}>Rajendra Panda</div>
              <div style={{ fontSize: 10, color: "#6B7280" }}>{currentRole}</div>
            </div>
            <ChevronDown size={13} style={{ color: "#9CA3AF" }} />
          </button>

          {roleOpen && (
            <div
              className="absolute right-0 top-full mt-1 rounded-xl shadow-lg border py-1 z-50"
              style={{ width: 200, background: "#fff", borderColor: "rgba(31,107,58,0.15)" }}
            >
              <div
                className="px-3 py-1.5 mb-1"
                style={{ fontSize: 10, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.05em" }}
              >
                Switch Role
              </div>
              {roles.map((role) => (
                <button
                  key={role}
                  className="w-full text-left px-3 py-2 hover:bg-green-50 transition-colors flex items-center gap-2"
                  style={{ fontSize: 13, color: role === currentRole ? "#1F6B3A" : "#4B5563", fontWeight: role === currentRole ? 600 : 400 }}
                  onClick={() => { onRoleChange(role); setRoleOpen(false); }}
                >
                  {role === currentRole && <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#1F6B3A", flexShrink: 0 }} />}
                  {role !== currentRole && <div className="w-1.5 h-1.5 rounded-full" style={{ background: "transparent", flexShrink: 0 }} />}
                  {role}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
