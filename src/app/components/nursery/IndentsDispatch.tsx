import { useState } from "react";
import { Plus, Truck, CheckCircle, Clock, FileText, ChevronRight, ArrowRight } from "lucide-react";

const indents = [
  { id: "IND-2026-0892", nursery: "Badbahal Central Nursery", scheme: "CAMPA", destination: "Barpali Plantation Block 4 — Sector A", species: "Sal", requestedQty: 25000, approvedQty: 22000, dispatched: 22000, status: "completed", raised: "Jun 1, 2026", approvedDate: "Jun 3, 2026", dispatchDate: "Jun 6, 2026", raisedBy: "Santosh Nayak", approvedBy: "Meena Nayak (ACF)" },
  { id: "IND-2026-0891", nursery: "Charmal Nursery", scheme: "CAMPA", destination: "Titilagarh South Plantation — Zone 3", species: "Teak + Bamboo", requestedQty: 40000, approvedQty: 38000, dispatched: 18000, status: "in_progress", raised: "May 28, 2026", approvedDate: "May 30, 2026", dispatchDate: "Jun 4, 2026", raisedBy: "Dipak Sahoo", approvedBy: "Rajendra Panda (DFO)" },
  { id: "IND-2026-0890", nursery: "Jujumura Nursery", scheme: "MGNREGS", destination: "Salebhata Community Plantation", species: "Neem + Karanja", requestedQty: 15000, approvedQty: null, dispatched: 0, status: "pending_approval", raised: "Jun 10, 2026", approvedDate: null, dispatchDate: null, raisedBy: "Meena Devi", approvedBy: null },
  { id: "IND-2026-0889", nursery: "Redhakhol Nursery", scheme: "State Plan", destination: "Redhakhol Range — Block 7", species: "Eucalyptus", requestedQty: 30000, approvedQty: 30000, dispatched: 30000, status: "completed", raised: "May 20, 2026", approvedDate: "May 22, 2026", dispatchDate: "May 25, 2026", raisedBy: "Anita Panda", approvedBy: "Meena Nayak (ACF)" },
  { id: "IND-2026-0888", nursery: "Padampur Forest Nursery", scheme: "CAMPA", destination: "Padampur Eco-Restoration Zone", species: "Mixed (6 species)", requestedQty: 50000, approvedQty: 45000, dispatched: 0, status: "approved", raised: "Jun 8, 2026", approvedDate: "Jun 10, 2026", dispatchDate: null, raisedBy: "Raju Biswal", approvedBy: "Rajendra Panda (DFO)" },
];

const statusConfig = {
  pending_approval: { bg: "#FFF3E0", color: "#EA580C", label: "Pending Approval", step: 1 },
  approved: { bg: "#EFF6FF", color: "#2563EB", label: "Approved", step: 2 },
  in_progress: { bg: "#F5F3FF", color: "#7C3AED", label: "Dispatch In Progress", step: 3 },
  completed: { bg: "#E8F5ED", color: "#1F6B3A", label: "Completed", step: 4 },
};

const workflowSteps = ["Indent Raised", "Review", "Approval", "Dispatch", "Completion"];

export function IndentsDispatch() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<typeof indents[0] | null>(null);
  const [showModal, setShowModal] = useState(false);

  const filtered = indents.filter((i) => filter === "all" || i.status === filter);

  return (
    <div className="flex flex-col h-full overflow-y-auto p-6 gap-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: "#1F2937" }}>Indents & Dispatch</h2>
          <p style={{ fontSize: 13, color: "#6B7280", marginTop: 2 }}>Manage seedling dispatch workflow from nurseries to plantation sites</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-white" style={{ background: "linear-gradient(135deg,#1F6B3A,#2E8B57)", fontSize: 13 }}>
          <Plus size={15} />
          Raise Indent
        </button>
      </div>

      {/* Workflow visualization */}
      <div className="rounded-2xl border p-5" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#1F2937", marginBottom: 16 }}>Dispatch Workflow</div>
        <div className="flex items-center gap-0">
          {workflowSteps.map((step, i) => (
            <div key={step} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div
                  className="flex items-center justify-center rounded-full border-2 mb-2"
                  style={{ width: 40, height: 40, background: i <= 3 ? "#E8F5ED" : "#F7F9F7", borderColor: i <= 3 ? "#1F6B3A" : "#E5E7EB" }}
                >
                  {i < 4 ? <CheckCircle size={18} style={{ color: "#1F6B3A" }} /> : <Clock size={18} style={{ color: "#9CA3AF" }} />}
                </div>
                <span style={{ fontSize: 11, color: i <= 3 ? "#1F6B3A" : "#9CA3AF", fontWeight: i <= 3 ? 600 : 400, textAlign: "center" }}>{step}</span>
                <span style={{ fontSize: 10, color: "#9CA3AF", marginTop: 2 }}>
                  {i === 0 ? "42 total" : i === 1 ? "1 pending" : i === 2 ? "38 approved" : i === 3 ? "36 dispatched" : "34 confirmed"}
                </span>
              </div>
              {i < workflowSteps.length - 1 && (
                <div className="flex items-center mb-5">
                  <div style={{ width: 24, height: 2, background: "#1F6B3A", opacity: 0.4 }} />
                  <ArrowRight size={12} style={{ color: "#1F6B3A", opacity: 0.6 }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Status KPIs */}
      <div className="grid grid-cols-4 gap-3">
        {Object.entries(statusConfig).map(([key, val]) => (
          <button
            key={key}
            onClick={() => setFilter(filter === key ? "all" : key)}
            className="rounded-xl border p-3 text-left transition-all hover:shadow-sm"
            style={{ background: filter === key ? val.bg : "#fff", borderColor: filter === key ? val.color + "50" : "rgba(31,107,58,0.1)" }}
          >
            <div style={{ fontSize: 22, fontWeight: 700, color: val.color }}>{indents.filter((i) => i.status === key).length}</div>
            <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2 }}>{val.label}</div>
          </button>
        ))}
      </div>

      {/* Indent list */}
      <div className="rounded-2xl border overflow-hidden" style={{ background: "#fff", borderColor: "rgba(31,107,58,0.1)" }}>
        <table className="w-full">
          <thead>
            <tr style={{ background: "#FAFAFA", borderBottom: "1px solid rgba(31,107,58,0.08)" }}>
              {["Indent No", "Nursery", "Destination", "Species", "Requested", "Approved", "Dispatched", "Status", "Raised By", ""].map((h) => (
                <th key={h} className="text-left px-4 py-3" style={{ fontSize: 10, fontWeight: 600, color: "#9CA3AF", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((indent) => {
              const sc = statusConfig[indent.status as keyof typeof statusConfig];
              return (
                <tr key={indent.id} onClick={() => setSelected(indent)} className="hover:bg-green-50 cursor-pointer transition-colors" style={{ borderBottom: "1px solid rgba(31,107,58,0.05)" }}>
                  <td className="px-4 py-3">
                    <div style={{ fontSize: 12, fontFamily: "monospace", color: "#1F6B3A", fontWeight: 600 }}>{indent.id}</div>
                    <div style={{ fontSize: 10, color: "#9CA3AF" }}>{indent.raised}</div>
                  </td>
                  <td className="px-4 py-3" style={{ fontSize: 12, color: "#1F2937" }}>{indent.nursery}</td>
                  <td className="px-4 py-3" style={{ fontSize: 12, color: "#6B7280", maxWidth: 200 }}>
                    <div className="truncate">{indent.destination}</div>
                    <div style={{ fontSize: 10, color: "#9CA3AF" }}>{indent.scheme}</div>
                  </td>
                  <td className="px-4 py-3" style={{ fontSize: 12, color: "#6B7280" }}>{indent.species}</td>
                  <td className="px-4 py-3" style={{ fontSize: 12, color: "#1F2937", fontWeight: 500 }}>{indent.requestedQty.toLocaleString()}</td>
                  <td className="px-4 py-3" style={{ fontSize: 12, color: "#1F2937" }}>{indent.approvedQty ? indent.approvedQty.toLocaleString() : "—"}</td>
                  <td className="px-4 py-3">
                    {indent.approvedQty ? (
                      <div>
                        <div style={{ fontSize: 12, color: "#1F2937" }}>{indent.dispatched.toLocaleString()}</div>
                        <div style={{ width: 60, height: 4, background: "#F0F4F1", borderRadius: 999, marginTop: 3, overflow: "hidden" }}>
                          <div style={{ width: `${Math.round(indent.dispatched / indent.approvedQty * 100)}%`, height: "100%", background: "#1F6B3A", borderRadius: 999 }} />
                        </div>
                      </div>
                    ) : <span style={{ fontSize: 12, color: "#9CA3AF" }}>—</span>}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full px-2 py-0.5" style={{ fontSize: 10, background: sc.bg, color: sc.color }}>{sc.label}</span>
                  </td>
                  <td className="px-4 py-3" style={{ fontSize: 12, color: "#6B7280" }}>{indent.raisedBy}</td>
                  <td className="px-4 py-3">
                    <button className="p-1.5 rounded-lg hover:bg-green-100 transition-colors">
                      <ChevronRight size={14} style={{ color: "#1F6B3A" }} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Detail panel */}
      {selected && (
        <div className="fixed inset-y-0 right-0 z-40 flex flex-col border-l shadow-2xl" style={{ width: 400, background: "#fff", borderColor: "rgba(31,107,58,0.15)" }}>
          <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: "rgba(31,107,58,0.1)" }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#1F2937" }}>{selected.id}</div>
              <div style={{ fontSize: 11, color: "#6B7280" }}>Indent Details</div>
            </div>
            <button onClick={() => setSelected(null)} style={{ fontSize: 22, color: "#9CA3AF", lineHeight: 1 }}>×</button>
          </div>
          <div className="flex-1 overflow-y-auto p-5">
            {/* Workflow steps */}
            <div className="mb-5">
              <div style={{ fontSize: 12, fontWeight: 600, color: "#1F2937", marginBottom: 10 }}>Workflow Status</div>
              <div className="flex flex-col gap-2">
                {workflowSteps.map((step, i) => {
                  const stepNum = statusConfig[selected.status as keyof typeof statusConfig].step;
                  const done = i < stepNum;
                  const current = i === stepNum - 1;
                  return (
                    <div key={step} className="flex items-center gap-3">
                      <div className="flex items-center justify-center rounded-full shrink-0" style={{ width: 24, height: 24, background: done ? "#1F6B3A" : current ? "#EFF6FF" : "#F3F4F6", border: `2px solid ${done ? "#1F6B3A" : current ? "#3B82F6" : "#E5E7EB"}` }}>
                        {done ? <CheckCircle size={13} color="#fff" /> : <span style={{ fontSize: 10, color: current ? "#3B82F6" : "#9CA3AF", fontWeight: 600 }}>{i + 1}</span>}
                      </div>
                      <span style={{ fontSize: 12, color: done ? "#1F6B3A" : current ? "#1F2937" : "#9CA3AF", fontWeight: done || current ? 500 : 400 }}>{step}</span>
                      {current && <span className="ml-auto rounded-full px-1.5 py-0.5 text-xs" style={{ background: "#EFF6FF", color: "#3B82F6" }}>Current</span>}
                    </div>
                  );
                })}
              </div>
            </div>

            {[
              { label: "Nursery", value: selected.nursery },
              { label: "Scheme", value: selected.scheme },
              { label: "Destination", value: selected.destination },
              { label: "Species", value: selected.species },
              { label: "Requested Qty", value: selected.requestedQty.toLocaleString() },
              { label: "Approved Qty", value: selected.approvedQty ? selected.approvedQty.toLocaleString() : "Pending" },
              { label: "Dispatched", value: selected.dispatched.toLocaleString() },
              { label: "Raised By", value: selected.raisedBy },
              { label: "Raised On", value: selected.raised },
              { label: "Approved By", value: selected.approvedBy || "Pending" },
              { label: "Dispatch Date", value: selected.dispatchDate || "Not yet" },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between py-2 border-b" style={{ borderColor: "rgba(31,107,58,0.06)" }}>
                <span style={{ fontSize: 12, color: "#6B7280" }}>{label}</span>
                <span style={{ fontSize: 12, fontWeight: 500, color: "#1F2937", textAlign: "right", maxWidth: "60%" }}>{value}</span>
              </div>
            ))}

            {selected.status === "pending_approval" && (
              <div className="flex gap-2 mt-5">
                <button className="flex-1 rounded-xl py-2.5 border" style={{ fontSize: 13, color: "#DC2626", borderColor: "#FECACA" }}>Reject</button>
                <button className="flex-1 rounded-xl py-2.5 text-white" style={{ background: "#1F6B3A", fontSize: 13 }}>Approve</button>
              </div>
            )}
            {selected.status === "approved" && (
              <button className="w-full rounded-xl py-2.5 text-white mt-5 flex items-center justify-center gap-2" style={{ background: "#7C3AED", fontSize: 13 }}>
                <Truck size={15} />
                Initiate Dispatch
              </button>
            )}
          </div>
        </div>
      )}

      {/* New indent modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.4)" }}>
          <div className="rounded-2xl border p-6 shadow-2xl" style={{ background: "#fff", width: 520, borderColor: "rgba(31,107,58,0.2)", maxHeight: "80vh", overflowY: "auto" }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#1F2937", marginBottom: 20 }}>Raise New Indent</div>
            <div className="flex flex-col gap-4">
              {[
                { label: "Nursery", el: <select className="w-full rounded-xl px-3 py-2.5 border outline-none" style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", background: "#F7F9F7" }}><option>Badbahal Central Nursery</option><option>Charmal Nursery</option><option>Jujumura Nursery</option></select> },
                { label: "Scheme", el: <select className="w-full rounded-xl px-3 py-2.5 border outline-none" style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", background: "#F7F9F7" }}><option>CAMPA</option><option>MGNREGS</option><option>State Plan</option></select> },
                { label: "Destination Plantation", el: <input type="text" placeholder="Enter destination location..." className="w-full rounded-xl px-3 py-2.5 border outline-none" style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", background: "#F7F9F7" }} /> },
                { label: "Species", el: <select className="w-full rounded-xl px-3 py-2.5 border outline-none" style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", background: "#F7F9F7" }}><option>Sal</option><option>Teak</option><option>Neem</option><option>Bamboo</option><option>Eucalyptus</option></select> },
                { label: "Requested Quantity", el: <input type="number" placeholder="e.g. 25000" className="w-full rounded-xl px-3 py-2.5 border outline-none" style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", background: "#F7F9F7" }} /> },
                { label: "Expected Dispatch Date", el: <input type="date" className="w-full rounded-xl px-3 py-2.5 border outline-none" style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", background: "#F7F9F7" }} /> },
                { label: "Remarks", el: <textarea rows={2} className="w-full rounded-xl px-3 py-2.5 border outline-none resize-none" placeholder="Any special instructions..." style={{ fontSize: 13, borderColor: "rgba(31,107,58,0.2)", background: "#F7F9F7" }} /> },
              ].map(({ label, el }) => (
                <div key={label}>
                  <label style={{ fontSize: 12, fontWeight: 500, color: "#374151", display: "block", marginBottom: 6 }}>{label}</label>
                  {el}
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="flex-1 rounded-xl py-2.5 border" style={{ fontSize: 13, color: "#6B7280", borderColor: "rgba(31,107,58,0.2)" }}>Cancel</button>
              <button onClick={() => setShowModal(false)} className="flex-1 rounded-xl py-2.5 text-white" style={{ background: "#1F6B3A", fontSize: 13 }}>Submit Indent</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
