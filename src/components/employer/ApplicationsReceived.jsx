import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

/* ── Mock Data ───────────────────────────────────────────── */
const MOCK_APPS = [
  { id: 1,  student: "Aarav Sharma",    avatar: "AS", internship: "Frontend Developer Intern",  applied: "2026-03-15", status: "pending",   resume: "#" },
  { id: 2,  student: "Priya Nair",      avatar: "PN", internship: "Data Analyst Intern",         applied: "2026-03-14", status: "shortlisted",resume: "#" },
  { id: 3,  student: "Rohit Verma",     avatar: "RV", internship: "UI/UX Design Intern",         applied: "2026-03-13", status: "accepted",  resume: "#" },
  { id: 4,  student: "Sneha Iyer",      avatar: "SI", internship: "Backend Developer Intern",    applied: "2026-03-12", status: "rejected",  resume: "#" },
  { id: 5,  student: "Kunal Mehta",     avatar: "KM", internship: "Cloud Engineer Intern",       applied: "2026-03-11", status: "pending",   resume: "#" },
  { id: 6,  student: "Divya Patel",     avatar: "DP", internship: "Full Stack Intern",           applied: "2026-03-10", status: "shortlisted",resume: "#" },
  { id: 7,  student: "Arjun Das",       avatar: "AD", internship: "Frontend Developer Intern",  applied: "2026-03-09", status: "pending",   resume: "#" },
  { id: 8,  student: "Meera Krishnan",  avatar: "MK", internship: "Data Analyst Intern",         applied: "2026-03-08", status: "accepted",  resume: "#" },
];

const STATUS_LABELS = { pending: "Pending", shortlisted: "Shortlisted", accepted: "Accepted", rejected: "Rejected" };
const STATUS_CLASS  = { pending: "pending", shortlisted: "active", accepted: "approved", rejected: "rejected" };
const TAB_FILTERS   = ["all", "pending", "shortlisted", "accepted", "rejected"];

const SIDEBAR_ITEMS = [
  { icon: "🏠", label: "Dashboard",          to: "/employer/dashboard" },
  { icon: "➕", label: "Post Internship",    to: "/employer/post" },
  { icon: "💼", label: "Manage Internships", to: "/employer/internships" },
  { icon: "📋", label: "Applications",       to: "/employer/applications" },
  { icon: "📈", label: "Track Progress",     to: "/employer/progress" },
  { icon: "👤", label: "Profile",            to: "/employer/profile" },
];

const ApplicationsReceived = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("all");
  const [apps, setApps] = useState(MOCK_APPS);
  const [search, setSearch] = useState("");

  const handleLogout = () => { logout(); navigate("/login"); };

  const updateStatus = (id, newStatus) =>
    setApps((prev) => prev.map((a) => a.id === id ? { ...a, status: newStatus } : a));

  const filtered = apps.filter((a) => {
    const matchTab = tab === "all" || a.status === tab;
    const matchSearch =
      a.student.toLowerCase().includes(search.toLowerCase()) ||
      a.internship.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span style={{ fontSize: "1.5rem" }}>🎓</span>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--primary)" }}>InternPortal</span>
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

      {/* Main Content */}
      <main className="dashboard-content">
        <div className="page-header">
          <div>
            <h1 className="page-title">Applications Received</h1>
            <p className="page-subtitle">
              Review and manage applications submitted by students for your internship postings.
            </p>
          </div>
          <div className="badge badge-primary" style={{ fontSize: "var(--text-sm)", padding: "var(--space-2) var(--space-4)" }}>
            {apps.length} Total Applications
          </div>
        </div>

        {/* Search + Filter Bar */}
        <div className="card" style={{ marginBottom: "var(--space-6)", padding: "var(--space-4) var(--space-6)" }}>
          <div style={{ display: "flex", gap: "var(--space-4)", alignItems: "center", flexWrap: "wrap" }}>
            <div className="auth-input-wrap" style={{ flex: 1, minWidth: 220 }}>
              <span className="auth-input-icon">🔍</span>
              <input
                type="text"
                className="form-input auth-input"
                placeholder="Search by student or internship…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="tabs" style={{ border: "none", margin: 0 }}>
              {TAB_FILTERS.map((t) => (
                <button key={t} className={`tab-btn${tab === t ? " active" : ""}`}
                  onClick={() => setTab(t)} style={{ textTransform: "capitalize" }}>
                  {t === "all" ? "All" : STATUS_LABELS[t]}
                  {" "}
                  <span style={{ fontSize: "var(--text-xs)", color: "inherit", opacity: 0.7 }}>
                    ({apps.filter((a) => t === "all" || a.status === t).length})
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Applications Table */}
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <h3>No applications found</h3>
            <p>Try adjusting your filters or search query.</p>
          </div>
        ) : (
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            <div className="table-wrapper" style={{ borderRadius: "var(--radius-xl)", border: "none" }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Internship Title</th>
                    <th>Applied Date</th>
                    <th>Resume</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((app) => (
                    <tr key={app.id}>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                          <div className="avatar avatar-sm" style={{ background: "var(--primary-ghost)", color: "var(--primary)", fontWeight: 700, fontSize: "0.7rem" }}>
                            {app.avatar}
                          </div>
                          <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>{app.student}</span>
                        </div>
                      </td>
                      <td style={{ color: "var(--text-secondary)" }}>{app.internship}</td>
                      <td style={{ color: "var(--text-muted)", whiteSpace: "nowrap" }}>
                        {new Date(app.applied).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </td>
                      <td>
                        <a href={app.resume} className="btn btn-ghost btn-sm" style={{ gap: "var(--space-1)" }}>
                          📄 View
                        </a>
                      </td>
                      <td>
                        <span className={`status-badge ${STATUS_CLASS[app.status]}`}>
                          <span className="status-dot" />
                          {STATUS_LABELS[app.status]}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap" }}>
                          {app.status === "pending" && (
                            <>
                              <button className="btn btn-primary btn-sm"
                                onClick={() => updateStatus(app.id, "shortlisted")}>Shortlist</button>
                              <button className="btn btn-success btn-sm"
                                onClick={() => updateStatus(app.id, "accepted")}>Accept</button>
                              <button className="btn btn-danger btn-sm"
                                onClick={() => updateStatus(app.id, "rejected")}>Reject</button>
                            </>
                          )}
                          {app.status === "shortlisted" && (
                            <>
                              <button className="btn btn-success btn-sm"
                                onClick={() => updateStatus(app.id, "accepted")}>Accept</button>
                              <button className="btn btn-danger btn-sm"
                                onClick={() => updateStatus(app.id, "rejected")}>Reject</button>
                            </>
                          )}
                          {(app.status === "accepted" || app.status === "rejected") && (
                            <button className="btn btn-ghost btn-sm"
                              onClick={() => updateStatus(app.id, "pending")}>
                              ↩ Undo
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ApplicationsReceived;
