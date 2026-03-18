import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const formatLocation = (loc) => {
  if (!loc) return "";
  if (typeof loc === "string") return loc;
  if (loc.address) return loc.address;
  const parts = [loc.city, loc.state, loc.country].filter(Boolean);
  return parts.join(", ");
};

/* ── Sidebar ─────────────────────────────────────────────── */
const SIDEBAR_ITEMS = [
  { icon: "🏠", label: "Dashboard",          to: "/student/dashboard" },
  { icon: "🔎", label: "Browse Internships", to: "/student/browse" },
  { icon: "📋", label: "My Applications",    to: "/student/applications" },
  { icon: "📈", label: "Progress",           to: "/student/milestones" },
  { icon: "👤", label: "Profile",            to: "/student/profile" },
];

/* ── Mock Applications ───────────────────────────────────── */
const INITIAL_APPLICATIONS = [
  { id: 1,  title: "Frontend Developer Intern",   company: "TechCorp Pvt. Ltd.",   appliedDate: "2026-03-10", status: "shortlisted", location: "Remote",  stipend: "₹15,000/mo" },
  { id: 2,  title: "Data Analyst Intern",          company: "DataInsight Inc.",      appliedDate: "2026-03-12", status: "pending",     location: "On-site", stipend: "₹20,000/mo" },
  { id: 3,  title: "UI/UX Design Intern",          company: "PixelCraft Studios",    appliedDate: "2026-03-05", status: "accepted",    location: "Hybrid",  stipend: "₹12,000/mo" },
  { id: 4,  title: "Cloud Engineer Intern",        company: "NovaTech Systems",      appliedDate: "2026-02-20", status: "rejected",    location: "Remote",  stipend: "₹22,000/mo" },
  { id: 5,  title: "ML Engineer Intern",           company: "AIVision Labs",         appliedDate: "2026-03-14", status: "pending",     location: "Remote",  stipend: "₹25,000/mo" },
  { id: 6,  title: "Backend Developer Intern",     company: "CloudWave Solutions",   appliedDate: "2026-02-15", status: "rejected",    location: "On-site", stipend: "₹18,000/mo" },
  { id: 7,  title: "Business Dev Intern",          company: "GreenLeaf Startups",    appliedDate: "2026-03-01", status: "shortlisted", location: "Hybrid",  stipend: "₹10,000/mo" },
  { id: 8,  title: "Cybersecurity Analyst Intern", company: "SecureNet Corp.",       appliedDate: "2026-03-08", status: "pending",     location: "On-site", stipend: "₹18,000/mo" },
];

const STATUS_CONFIG = {
  pending:     { label: "Pending",     icon: "⏳", bg: "#fefce8", color: "#854d0e", border: "#fde68a" },
  shortlisted: { label: "Shortlisted", icon: "⭐", bg: "#eff6ff", color: "#1e3a8a", border: "#bfdbfe" },
  accepted:    { label: "Accepted",    icon: "✅", bg: "#f0fdf4", color: "#065f46", border: "#86efac" },
  rejected:    { label: "Rejected",    icon: "❌", bg: "#fef2f2", color: "#991b1b", border: "#fca5a5" },
};

/* ── Component ───────────────────────────────────────────── */
const MyApplications = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [applications, setApplications] = useState(INITIAL_APPLICATIONS);
  const [filter, setFilter] = useState("all");
  const [detailModal, setDetailModal] = useState(null);
  const [withdrawId, setWithdrawId] = useState(null);

  const handleLogout = () => { logout(); navigate("/login"); };

  const handleWithdraw = (id) => {
    setApplications(prev => prev.filter(a => a.id !== id));
    setWithdrawId(null);
  };

  const counts = {
    all:         applications.length,
    pending:     applications.filter(a => a.status === "pending").length,
    shortlisted: applications.filter(a => a.status === "shortlisted").length,
    accepted:    applications.filter(a => a.status === "accepted").length,
    rejected:    applications.filter(a => a.status === "rejected").length,
  };

  const filtered = applications.filter(a => filter === "all" || a.status === filter);

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span style={{ fontSize: "1.5rem" }}>🎓</span>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--primary)" }}>InternPortal</span>
        </div>
        <div className="sidebar-section-label" style={{ marginTop: "var(--space-6)" }}>Student Menu</div>
        <nav className="sidebar-nav">
          {SIDEBAR_ITEMS.map(item => (
            <Link key={item.to} to={item.to} className={`sidebar-nav-item${window.location.pathname === item.to ? " active" : ""}`}>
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

      {/* Main */}
      <main className="dashboard-content">
        <div className="page-header">
          <div>
            <h1 className="page-title">📋 My Applications</h1>
            <p className="page-subtitle">View and track the status of all your submitted internship applications.</p>
          </div>
          <Link to="/student/browse" className="btn btn-primary">🔎 Browse More</Link>
        </div>

        {/* Summary tiles */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "var(--space-4)", marginBottom: "var(--space-6)" }}>
          {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
            <div key={key}
              onClick={() => setFilter(key)}
              style={{
                textAlign: "center", padding: "var(--space-4)",
                borderColor: filter === key ? cfg.border : "var(--border-light)",
                cursor: "pointer", borderWidth: filter === key ? 2 : 1, borderStyle: "solid",
                borderRadius: "var(--radius-xl)", background: filter === key ? cfg.bg : "var(--bg-white)",
                transition: "var(--transition-fast)", boxShadow: filter === key ? "var(--shadow-card-hover)" : "var(--shadow-card)"
              }}>
              <div style={{ fontSize: "1.5rem", marginBottom: "var(--space-1)" }}>{cfg.icon}</div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", fontWeight: 800, color: cfg.color }}>{counts[key]}</div>
              <div style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", fontWeight: 600 }}>{cfg.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="tabs">
          {["all", "pending", "shortlisted", "accepted", "rejected"].map(t => (
            <button key={t} className={`tab-btn${filter === t ? " active" : ""}`}
              onClick={() => setFilter(t)} style={{ textTransform: "capitalize" }}>
              {t === "all" ? `All (${counts.all})` : `${STATUS_CONFIG[t].icon} ${STATUS_CONFIG[t].label} (${counts[t]})`}
            </button>
          ))}
        </div>

        {/* Application Cards */}
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <h3>No {filter !== "all" ? filter : ""} applications</h3>
            <p>
              {filter === "all"
                ? "You haven't applied to any internships yet."
                : `No applications with "${filter}" status found.`}
            </p>
            <Link to="/student/browse" className="btn btn-primary">🔎 Browse Internships</Link>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
            {filtered.map(app => {
              const cfg = STATUS_CONFIG[app.status];
              return (
                <div key={app.id} className="card card-hover"
                  style={{ display: "flex", alignItems: "center", gap: "var(--space-5)", flexWrap: "wrap", borderLeft: `4px solid ${cfg.border}` }}>
                  {/* Status icon */}
                  <div style={{ width: 52, height: 52, borderRadius: "var(--radius-lg)", background: cfg.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.6rem", flexShrink: 0 }}>
                    {cfg.icon}
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ fontWeight: 700, fontSize: "var(--text-base)", color: "var(--text-primary)", marginBottom: 4 }}>{app.title}</div>
                    <div style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>🏢 {app.company} &nbsp;·&nbsp; 📍 {formatLocation ? formatLocation(app.location) : app.location} &nbsp;·&nbsp; 💰 {app.stipend}</div>
                  </div>

                  {/* Applied Date */}
                  <div style={{ textAlign: "center", flexShrink: 0 }}>
                    <div style={{ fontSize: "var(--text-xs)", color: "var(--text-light)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Applied On</div>
                    <div style={{ fontSize: "var(--text-sm)", fontWeight: 700, color: "var(--text-secondary)" }}>
                      {new Date(app.appliedDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </div>
                  </div>

                  {/* Status Badge */}
                  <span style={{ padding: "5px 14px", borderRadius: "var(--radius-full)", fontSize: "var(--text-xs)", fontWeight: 700, background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}`, flexShrink: 0 }}>
                    {cfg.icon} {cfg.label}
                  </span>

                  {/* Actions */}
                  <div style={{ display: "flex", gap: "var(--space-2)", flexShrink: 0 }}>
                    <button className="btn btn-ghost btn-sm" onClick={() => setDetailModal(app)}>👁️ Details</button>
                    {app.status === "pending" && (
                      <button className="btn btn-danger btn-sm" onClick={() => setWithdrawId(app.id)}>↩️ Withdraw</button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Detail Modal */}
      {detailModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: "var(--z-modal)", backdropFilter: "blur(4px)", padding: "var(--space-4)" }}>
          <div className="card animate-scale-in" style={{ maxWidth: 480, width: "100%" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "var(--space-5)" }}>
              <h3 style={{ fontFamily: "var(--font-display)" }}>Application Details</h3>
              <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setDetailModal(null)}>✕</button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
              {[
                ["Internship", detailModal.title],
                ["Company",    detailModal.company],
                ["Location",   formatLocation(detailModal.location)],
                ["Stipend",    detailModal.stipend],
                ["Applied On", new Date(detailModal.appliedDate).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })],
                ["Status",     STATUS_CONFIG[detailModal.status].icon + " " + STATUS_CONFIG[detailModal.status].label],
              ].map(([l, v]) => (
                <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "var(--space-3) var(--space-4)", background: "var(--bg-light)", borderRadius: "var(--radius-md)" }}>
                  <span style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", fontWeight: 600 }}>{l}</span>
                  <span style={{ fontSize: "var(--text-sm)", color: "var(--text-primary)", fontWeight: 700 }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: "var(--space-3)", marginTop: "var(--space-5)", justifyContent: "flex-end" }}>
              <button className="btn btn-ghost" onClick={() => setDetailModal(null)}>Close</button>
              {detailModal.status === "pending" && (
                <button className="btn btn-danger" onClick={() => { setWithdrawId(detailModal.id); setDetailModal(null); }}>↩️ Withdraw</button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Withdraw Confirm */}
      {withdrawId && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: "var(--z-modal)", backdropFilter: "blur(4px)" }}>
          <div className="card animate-scale-in" style={{ maxWidth: 380, width: "90%", textAlign: "center" }}>
            <div style={{ fontSize: "3rem", marginBottom: "var(--space-4)" }}>↩️</div>
            <h3 style={{ fontFamily: "var(--font-display)", marginBottom: "var(--space-3)" }}>Withdraw Application?</h3>
            <p style={{ color: "var(--text-muted)", marginBottom: "var(--space-6)", fontSize: "var(--text-sm)" }}>
              This will permanently withdraw your application. You can re-apply later if the opportunity is still open.
            </p>
            <div style={{ display: "flex", gap: "var(--space-3)", justifyContent: "center" }}>
              <button className="btn btn-ghost" onClick={() => setWithdrawId(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={() => handleWithdraw(withdrawId)}>Yes, Withdraw</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyApplications;
