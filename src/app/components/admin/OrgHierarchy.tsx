import { useState } from "react";
import { User, ChevronDown, ChevronRight, Edit, ArrowRight, Plus, Users } from "lucide-react";

interface OrgNode {
  id: string;
  name: string;
  role: string;
  range?: string;
  count?: number;
  color: string;
  bg: string;
  children?: OrgNode[];
}

const orgTree: OrgNode = {
  id: "dfo", name: "Rajesh Sharma", role: "DFO", color: "#1F6B3A", bg: "#E8F5ED",
  children: [
    {
      id: "acf1", name: "Deepa Jena", role: "ACF", color: "#059669", bg: "#ECFDF5",
      children: [
        {
          id: "ro1", name: "Priya Kumar", role: "Range Officer", range: "Redhakhol", color: "#3B82F6", bg: "#EFF6FF",
          children: [
            { id: "f1", name: "Suresh Nayak", role: "Forester", range: "Redhakhol", count: 4, color: "#8B5CF6", bg: "#F5F3FF" },
            { id: "f2", name: "Ankit Sahu", role: "Forester", range: "Redhakhol", count: 3, color: "#8B5CF6", bg: "#F5F3FF" },
          ]
        },
        {
          id: "ro2", name: "Bikash Singh", role: "Range Officer", range: "Badbahal", color: "#3B82F6", bg: "#EFF6FF",
          children: [
            { id: "f3", name: "Ravi Behera", role: "Forester", range: "Badbahal", count: 5, color: "#8B5CF6", bg: "#F5F3FF" },
          ]
        },
        {
          id: "ro3", name: "Manoj Panda", role: "Range Officer", range: "Charmal", color: "#3B82F6", bg: "#EFF6FF",
          children: [
            { id: "f4", name: "Sanjay Dash", role: "Forester", range: "Charmal", count: 4, color: "#8B5CF6", bg: "#F5F3FF" },
          ]
        },
      ]
    },
    {
      id: "acf2", name: "Vivek Mohanty", role: "ACF", color: "#059669", bg: "#ECFDF5",
      children: [
        {
          id: "ro4", name: "Seema Patel", role: "Range Officer", range: "Naktideul", color: "#3B82F6", bg: "#EFF6FF",
          children: [
            { id: "f5", name: "Arun Kumar", role: "Forester", range: "Naktideul", count: 6, color: "#8B5CF6", bg: "#F5F3FF" },
          ]
        },
        {
          id: "ro5", name: "Dilip Rath", role: "Range Officer", range: "Jujumura", color: "#3B82F6", bg: "#EFF6FF",
          children: [
            { id: "f6", name: "Pramod Mishra", role: "Forester", range: "Jujumura", count: 3, color: "#8B5CF6", bg: "#F5F3FF" },
          ]
        },
      ]
    }
  ]
};

function OrgCard({ node, level = 0 }: { node: OrgNode; level?: number }) {
  const [expanded, setExpanded] = useState(level < 2);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div style={{ marginLeft: level * 32 }}>
      <div className="flex items-start gap-3 mb-2">
        {level > 0 && (
          <div style={{ width: 1, background: "#E5E7EB", alignSelf: "stretch", marginLeft: -20, marginRight: 12, marginTop: 20 }} />
        )}
        <div className="rounded-xl p-4 flex-1 transition-all hover:shadow-md"
          style={{ background: "#fff", border: `1px solid ${node.bg}`, boxShadow: "0 1px 4px rgba(0,0,0,0.04)", maxWidth: 280 }}>
          <div className="flex items-center gap-3">
            <div className="rounded-full flex items-center justify-center shrink-0"
              style={{ width: 36, height: 36, background: node.bg }}>
              <User size={16} style={{ color: node.color }} />
            </div>
            <div className="flex-1 min-w-0">
              <div style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>{node.name}</div>
              <div style={{ fontSize: 11, color: node.color, fontWeight: 500 }}>{node.role}</div>
              {node.range && <div style={{ fontSize: 10, color: "#9CA3AF" }}>{node.range}</div>}
              {node.count && <div style={{ fontSize: 10, color: "#9CA3AF" }}>{node.count} guards</div>}
            </div>
            <div className="flex items-center gap-1">
              <button className="p-1 rounded hover:bg-gray-100"><Edit size={12} style={{ color: "#9CA3AF" }} /></button>
              {hasChildren && (
                <button onClick={() => setExpanded(!expanded)} className="p-1 rounded hover:bg-gray-100">
                  {expanded ? <ChevronDown size={14} style={{ color: "#9CA3AF" }} /> : <ChevronRight size={14} style={{ color: "#9CA3AF" }} />}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {expanded && hasChildren && (
        <div className="ml-8 border-l-2 pl-4" style={{ borderColor: "#E8F5ED" }}>
          {node.children!.map(child => (
            <OrgCard key={child.id} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

const positions = [
  { title: "DFO", count: 1, filled: 1, vacant: 0 },
  { title: "ACF", count: 2, filled: 2, vacant: 0 },
  { title: "Range Officer", count: 5, filled: 5, vacant: 0 },
  { title: "Forester", count: 20, filled: 18, vacant: 2 },
  { title: "Forest Guard", count: 128, filled: 120, vacant: 8 },
  { title: "Nursery Manager", count: 8, filled: 7, vacant: 1 },
];

export function OrgHierarchy() {
  return (
    <div className="h-full overflow-y-auto" style={{ background: "#F7F9F7" }}>
      <div className="p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#111827" }}>Organizational Hierarchy</div>
            <div style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Visual org chart · Reporting structure · Position management</div>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg"
              style={{ background: "#fff", border: "1px solid #E5E7EB", fontSize: 13, color: "#374151" }}>
              <ArrowRight size={13} />
              Transfer Personnel
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-white"
              style={{ background: "linear-gradient(135deg, #1F6B3A, #2E8B57)", fontSize: 13 }}>
              <Plus size={13} />
              Add Position
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-5">
          {/* Org Chart */}
          <div className="col-span-2 rounded-xl p-5 overflow-auto" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", maxHeight: "70vh" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 20 }}>Organization Chart</div>
            <OrgCard node={orgTree} level={0} />
          </div>

          {/* Position Summary */}
          <div className="space-y-4">
            <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 16 }}>Position Summary</div>
              <div className="space-y-3">
                {positions.map((pos) => (
                  <div key={pos.title}>
                    <div className="flex items-center justify-between mb-1">
                      <span style={{ fontSize: 12, color: "#374151" }}>{pos.title}</span>
                      <span style={{ fontSize: 11, color: "#6B7280" }}>{pos.filled}/{pos.count}</span>
                    </div>
                    <div className="flex rounded-full overflow-hidden" style={{ height: 5, background: "#F3F4F6" }}>
                      <div style={{ width: `${(pos.filled / pos.count) * 100}%`, background: "#1F6B3A" }} />
                    </div>
                    {pos.vacant > 0 && (
                      <span style={{ fontSize: 10, color: "#DC2626" }}>{pos.vacant} vacant</span>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 rounded-lg" style={{ background: "#FFFBEB", border: "1px solid #FDE68A" }}>
                <div style={{ fontSize: 12, color: "#92400E", fontWeight: 500 }}>11 positions currently vacant across the division</div>
              </div>
            </div>

            <div className="rounded-xl p-5" style={{ background: "#fff", border: "1px solid #F3F4F6", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 12 }}>Quick Actions</div>
              <div className="space-y-2">
                {[
                  "Assign Reporting Manager",
                  "Transfer Personnel",
                  "Reassign Jurisdiction",
                  "Update Position",
                  "Create Vacancy",
                  "Print Org Chart",
                ].map(action => (
                  <button key={action} className="w-full text-left flex items-center justify-between px-3 py-2.5 rounded-lg transition-all hover:bg-green-50"
                    style={{ background: "#FAFAFA", border: "1px solid #F3F4F6", fontSize: 13, color: "#374151" }}>
                    {action}
                    <ChevronRight size={13} style={{ color: "#9CA3AF" }} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
