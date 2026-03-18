import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

/* ── Sidebar ─────────────────────────────────────────────── */
const SIDEBAR_ITEMS = [
  { icon: "👑", label: "Dashboard",          to: "/admin/dashboard" },
  { icon: "👥", label: "Manage Users",       to: "/admin/users" },
  { icon: "💼", label: "Manage Internships", to: "/admin/internships" },
  { icon: "✅", label: "Approvals",          to: "/admin/approvals" },
  { icon: "📊", label: "Reports",            to: "/admin/reports" },
];

/* ── Mock Requests ───────────────────────────────────────── */
const INITIAL_REQUESTS = [
  {
    id: 1, type: "Employer Registration", submittedBy: "Priya Verma",
    org: "NovaTech Solutions", date: "2026-03-15", status: "pending",
    docs: ["Business Registration Cert.", "GST Certificate"],
    email: "priya@novatech.com",
  },
  {
    id: 2, type: "Internship Posting", submittedBy: "Rahul Singh",
    org: "DataInsight Inc.", date: "2026-03-16", status: "pending",
    docs: ["Internship Details PDF"],
    email: "rahul@datainsight.com",
  },
  {
    id: 3, type: "Special Access Request", submittedBy: "Amit Kumar",
    org: "Govt. of India — MoE", date: "2026-03-14", status: "pending",
    docs: ["Official Letter", "Authorization Letter"],
    email: "amit@moe.gov.in",
  },
  {
    id: 4, type: "Employer Registration", submittedBy: "Sneha Pillai",
    org: "GreenLeaf Startups", date: "2026-03-13", status: "approved",
    docs: ["MSME Certificate"],
    email: "sneha@greenleaf.io",
  },
  {
    id: 5, type: "Internship Posting", submittedBy: "Vikram Nair",
    org: "CloudWave Ltd.", date: "2026-03-12", status: "rejected",
    docs: ["Role Description"],
    email: "vikram@cloudwave.com",
  },
];

const TYPE_ICON = {
  "Employer Registration":  "🏢",
  "Internship Posting":     "💼",
  "Special Access Request": "🔐",
};

const TYPE_COLOR = {
  "Employer Registration":  { bg:"#eff6ff", color:"#1e3a8a" },
  "Internship Posting":     { bg:"#f0fdf4", color:"#065f46" },
  "Special Access Request": { bg:"#fff7ed", color:"#d97706" },
};

/* ── Component ───────────────────────────────────────────── */
const Approvals = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [tab, setTab] = useState("pending");
  const [detailModal, setDetailModal] = useState(null);
  const [confirmAction, setConfirmAction] = useState(null); // { id, action }

  const handleLogout = () => { logout(); navigate("/login"); };

  const applyAction = (id, action) => {
    setRequests(prev =>
      prev.map(r => r.id === id ? { ...r, status: action } : r)
    );
    setConfirmAction(null);
    setDetailModal(null);
  };

  const filtered = requests.filter(r => r.status === tab);
  const counts = {
    pending: requests.filter(r => r.status === "pending").length,
    approved: requests.filter(r => r.status === "approved").length,
    rejected: requests.filter(r => r.status === "rejected").length,
  };

  return (
    <div className="dashboard-layout">
      {/* ── Sidebar ── */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span style={{ fontSize: "1.5rem" }}>👑</span>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--primary)" }}>AdminPortal</span>
        </div>
        <div className="sidebar-section-label" style={{ marginTop: "var(--space-6)" }}>Main Menu</div>
        <nav className="sidebar-nav">
          {SIDEBAR_ITEMS.map((item) => (
            <Link key={item.to} to={item.to}
              className={`sidebar-nav-item${window.location.pathname === item.to ? " active" : ""}`}>
              <span className="sidebar-nav-icon">{item.icon}</span>{item.label}
            </Link>
          ))}
        </nav>
        <div style={{ borderTop: "1px solid var(--border-light)", paddingTop: "var(--space-4)", marginTop: "auto" }}>
          <button className="sidebar-nav-item" style={{ color: "var(--error)", width: "100%" }} onClick={handleLogout}>
            <span className="sidebar-nav-icon">🚪</span> Logout
          </button>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main className="dashboard-content">

        {/* Header */}
        <div className="page-header">
          <div>
            <h1 className="page-title">✅ Approval Requests</h1>
            <p className="page-subtitle">Review and approve pending requests from users and internship postings.</p>
          </div>
          <div style={{ display:"flex", gap:"var(--space-3)" }}>
            {counts.pending > 0 && (
              <span style={{ padding:"var(--space-2) var(--space-4)", background:"#fff7ed", border:"1px solid #fed7aa", borderRadius:"var(--radius-full)", fontSize:"var(--text-sm)", fontWeight:700, color:"#d97706" }}>
                ⏳ {counts.pending} Pending
              </span>
            )}
          </div>
        </div>

        {/* Summary Tiles */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"var(--space-4)", marginBottom:"var(--space-6)" }}>
          {[
            { label:"Pending",  count:counts.pending,  icon:"⏳", bg:"#fff7ed", color:"#d97706", border:"#fed7aa" },
            { label:"Approved", count:counts.approved, icon:"✅", bg:"#f0fdf4", color:"#16a34a", border:"#86efac" },
            { label:"Rejected", count:counts.rejected, icon:"❌", bg:"#fef2f2", color:"#dc2626", border:"#fca5a5" },
          ].map((s, i) => (
            <div key={i} className="card" style={{ borderColor:s.border, textAlign:"center", padding:"var(--space-5)" }}>
              <div style={{ fontSize:"1.8rem", marginBottom:"var(--space-2)" }}>{s.icon}</div>
              <div style={{ fontFamily:"var(--font-display)", fontSize:"var(--text-3xl)", fontWeight:800, color:s.color }}>{s.count}</div>
              <div style={{ fontSize:"var(--text-sm)", color:"var(--text-muted)", fontWeight:600 }}>{s.label} Requests</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="tabs">
          {["pending","approved","rejected"].map((t) => (
            <button key={t} className={`tab-btn${tab === t ? " active" : ""}`}
              onClick={() => setTab(t)} style={{ textTransform:"capitalize" }}>
              {t} ({counts[t]})
            </button>
          ))}
        </div>

        {/* Request Cards */}
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <h3>No {tab} requests</h3>
            <p>There are currently no {tab} approval requests.</p>
          </div>
        ) : (
          <div style={{ display:"flex", flexDirection:"column", gap:"var(--space-4)" }}>
            {filtered.map((req) => {
              const tc = TYPE_COLOR[req.type] || { bg:"#f8fafc", color:"#334155" };
              return (
                <div key={req.id} className="card card-hover" style={{ display:"flex", flexDirection:"column", gap:"var(--space-4)" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:"var(--space-3)" }}>
                    <div style={{ display:"flex", alignItems:"flex-start", gap:"var(--space-4)" }}>
                      <div style={{ width:48, height:48, borderRadius:"var(--radius-md)", background:tc.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.4rem", flexShrink:0 }}>
                        {TYPE_ICON[req.type]}
                      </div>
                      <div>
                        <div style={{ fontWeight:700, fontSize:"var(--text-base)", color:"var(--text-primary)", marginBottom:4 }}>{req.type}</div>
                        <div style={{ fontSize:"var(--text-sm)", color:"var(--text-muted)" }}>
                          <strong style={{ color:"var(--text-secondary)" }}>{req.submittedBy}</strong>
                          {" · "}{req.org}
                        </div>
                        <div style={{ fontSize:"var(--text-xs)", color:"var(--text-light)", marginTop:2 }}>📧 {req.email}</div>
                      </div>
                    </div>
                    <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:"var(--space-2)" }}>
                      <span className={`status-badge ${req.status}`}>
                        <span className="status-dot" /> {req.status}
                      </span>
                      <span style={{ fontSize:"var(--text-xs)", color:"var(--text-light)" }}>
                        📅 {new Date(req.date).toLocaleDateString("en-IN", { day:"numeric", month:"short", year:"numeric" })}
                      </span>
                    </div>
                  </div>

                  {/* Docs */}
                  <div style={{ display:"flex", alignItems:"center", gap:"var(--space-2)", flexWrap:"wrap" }}>
                    <span style={{ fontSize:"var(--text-xs)", color:"var(--text-muted)", fontWeight:600 }}>📎 Documents:</span>
                    {req.docs.map((d, i) => (
                      <span key={i} className="tag">📄 {d}</span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div style={{ display:"flex", gap:"var(--space-3)", flexWrap:"wrap", paddingTop:"var(--space-2)", borderTop:"1px solid var(--border-light)" }}>
                    <button className="btn btn-ghost btn-sm" onClick={() => setDetailModal(req)}>
                      👁️ View Details
                    </button>
                    {req.status === "pending" && (
                      <>
                        <button className="btn btn-success btn-sm" onClick={() => setConfirmAction({ id: req.id, action: "approved" })}>
                          ✅ Approve
                        </button>
                        <button className="btn btn-danger btn-sm" onClick={() => setConfirmAction({ id: req.id, action: "rejected" })}>
                          ❌ Reject
                        </button>
                      </>
                    )}
                    {req.status === "approved" && (
                      <button className="btn btn-danger btn-sm" onClick={() => setConfirmAction({ id: req.id, action: "rejected" })}>❌ Revoke</button>
                    )}
                    {req.status === "rejected" && (
                      <button className="btn btn-success btn-sm" onClick={() => setConfirmAction({ id: req.id, action: "approved" })}>✅ Re-approve</button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* ── Detail Modal ── */}
      {detailModal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(15,23,42,0.55)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:"var(--z-modal)", backdropFilter:"blur(4px)", padding:"var(--space-4)" }}>
          <div className="card animate-scale-in" style={{ maxWidth:520, width:"100%", maxHeight:"80vh", overflowY:"auto" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"var(--space-6)" }}>
              <h3 style={{ fontFamily:"var(--font-display)", fontSize:"var(--text-xl)" }}>Request Details</h3>
              <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setDetailModal(null)}>✕</button>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:"var(--space-4)" }}>
              {[
                ["Request Type",    detailModal.type],
                ["Submitted By",    detailModal.submittedBy],
                ["Organisation",   detailModal.org],
                ["Email",           detailModal.email],
                ["Submission Date", new Date(detailModal.date).toLocaleDateString("en-IN", { day:"numeric", month:"long", year:"numeric" })],
                ["Status",          detailModal.status.toUpperCase()],
              ].map(([label, value]) => (
                <div key={label} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"var(--space-3) var(--space-4)", background:"var(--bg-light)", borderRadius:"var(--radius-md)" }}>
                  <span style={{ fontSize:"var(--text-sm)", color:"var(--text-muted)", fontWeight:600 }}>{label}</span>
                  <span style={{ fontSize:"var(--text-sm)", color:"var(--text-primary)", fontWeight:700 }}>{value}</span>
                </div>
              ))}
              <div style={{ padding:"var(--space-3) var(--space-4)", background:"var(--bg-light)", borderRadius:"var(--radius-md)" }}>
                <p style={{ fontSize:"var(--text-xs)", color:"var(--text-muted)", fontWeight:600, marginBottom:"var(--space-2)" }}>📎 Supporting Documents</p>
                <div style={{ display:"flex", flexWrap:"wrap", gap:"var(--space-2)" }}>
                  {detailModal.docs.map((d, i) => (
                    <span key={i} className="tag">📄 {d}</span>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ display:"flex", gap:"var(--space-3)", marginTop:"var(--space-6)", justifyContent:"flex-end" }}>
              <button className="btn btn-ghost" onClick={() => setDetailModal(null)}>Close</button>
              {detailModal.status === "pending" && (
                <>
                  <button className="btn btn-success" onClick={() => { applyAction(detailModal.id, "approved"); }}>✅ Approve</button>
                  <button className="btn btn-danger" onClick={() => { applyAction(detailModal.id, "rejected"); }}>❌ Reject</button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Confirm Action Modal ── */}
      {confirmAction && (
        <div style={{ position:"fixed", inset:0, background:"rgba(15,23,42,0.55)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:"var(--z-modal)", backdropFilter:"blur(4px)" }}>
          <div className="card animate-scale-in" style={{ maxWidth:380, width:"90%", textAlign:"center" }}>
            <div style={{ fontSize:"3rem", marginBottom:"var(--space-4)" }}>
              {confirmAction.action === "approved" ? "✅" : "❌"}
            </div>
            <h3 style={{ fontFamily:"var(--font-display)", marginBottom:"var(--space-3)" }}>
              {confirmAction.action === "approved" ? "Approve Request?" : "Reject Request?"}
            </h3>
            <p style={{ color:"var(--text-muted)", marginBottom:"var(--space-6)", fontSize:"var(--text-sm)" }}>
              {confirmAction.action === "approved"
                ? "This will grant the requested access and notify the applicant."
                : "This will deny the request and notify the applicant."}
            </p>
            <div style={{ display:"flex", gap:"var(--space-3)", justifyContent:"center" }}>
              <button className="btn btn-ghost" onClick={() => setConfirmAction(null)}>Cancel</button>
              <button
                className={`btn ${confirmAction.action === "approved" ? "btn-success" : "btn-danger"}`}
                onClick={() => applyAction(confirmAction.id, confirmAction.action)}>
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Approvals;
