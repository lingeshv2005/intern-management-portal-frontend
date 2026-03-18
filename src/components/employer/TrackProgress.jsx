import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

/* ── Mock Data ───────────────────────────────────────────── */
const MOCK_INTERNS = [
  {
    id: 1, student: "Aarav Sharma", avatar: "AS",
    internship: "Frontend Developer Intern",
    milestones: [
      { id: 1, title: "Complete Module 1: HTML & CSS",   status: "completed", dueDate: "2026-02-15", report: true  },
      { id: 2, title: "Build React Component Library",   status: "completed", dueDate: "2026-03-01", report: true  },
      { id: 3, title: "Build Responsive Dashboard UI",   status: "in-review", dueDate: "2026-03-20", report: true  },
      { id: 4, title: "Final Project Submission",        status: "pending",   dueDate: "2026-04-10", report: false },
    ],
  },
  {
    id: 2, student: "Priya Nair", avatar: "PN",
    internship: "Data Analyst Intern",
    milestones: [
      { id: 1, title: "Data Cleaning & EDA",             status: "completed", dueDate: "2026-02-20", report: true  },
      { id: 2, title: "Visualisation using Matplotlib",  status: "completed", dueDate: "2026-03-05", report: true  },
      { id: 3, title: "Machine Learning Model Training", status: "pending",   dueDate: "2026-03-25", report: false },
      { id: 4, title: "Report & Presentation",           status: "pending",   dueDate: "2026-04-15", report: false },
    ],
  },
  {
    id: 3, student: "Rohit Verma", avatar: "RV",
    internship: "UI/UX Design Intern",
    milestones: [
      { id: 1, title: "Research & Wireframes",           status: "completed", dueDate: "2026-02-28", report: true  },
      { id: 2, title: "High-Fidelity Prototypes",        status: "in-review", dueDate: "2026-03-18", report: true  },
      { id: 3, title: "Usability Testing Report",        status: "pending",   dueDate: "2026-04-01", report: false },
    ],
  },
];

const STATUS_MAP = {
  completed: { label: "Completed", cls: "approved",   icon: "✅" },
  "in-review":{ label: "In Review", cls: "pending",   icon: "🔍" },
  pending:    { label: "Pending",   cls: "completed",  icon: "⏳" },
};

const SIDEBAR_ITEMS = [
  { icon: "🏠", label: "Dashboard",          to: "/employer/dashboard" },
  { icon: "➕", label: "Post Internship",    to: "/employer/post" },
  { icon: "💼", label: "Manage Internships", to: "/employer/internships" },
  { icon: "📋", label: "Applications",       to: "/employer/applications" },
  { icon: "📈", label: "Track Progress",     to: "/employer/progress" },
  { icon: "👤", label: "Profile",            to: "/employer/profile" },
];

const TrackProgress = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [interns, setInterns]    = useState(MOCK_INTERNS);
  const [expanded, setExpanded]  = useState(1); // default first intern open
  const [feedback, setFeedback]  = useState({});

  const handleLogout = () => { logout(); navigate("/login"); };

  const toggleMilestoneStatus = (internId, milestoneId, newStatus) => {
    setInterns((prev) => prev.map((intern) =>
      intern.id !== internId ? intern : {
        ...intern,
        milestones: intern.milestones.map((m) =>
          m.id === milestoneId ? { ...m, status: newStatus } : m
        ),
      }
    ));
  };

  const getProgress = (milestones) => {
    const done = milestones.filter((m) => m.status === "completed").length;
    return Math.round((done / milestones.length) * 100);
  };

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
            <h1 className="page-title">Track Intern Progress</h1>
            <p className="page-subtitle">Monitor the performance and milestone completion of selected interns.</p>
          </div>
          <div className="badge badge-primary" style={{ fontSize: "var(--text-sm)", padding: "var(--space-2) var(--space-4)" }}>
            {interns.length} Active Interns
          </div>
        </div>

        {/* Stat Summary */}
        <div className="stat-cards-row" style={{ gridTemplateColumns: "repeat(3, 1fr)", marginBottom: "var(--space-8)" }}>
          {[
            { icon: "✅", label: "Total Milestones Completed", value: interns.flatMap(i => i.milestones).filter(m => m.status === "completed").length, bg: "#d1fae5", color: "#065f46" },
            { icon: "🔍", label: "Submissions In Review",       value: interns.flatMap(i => i.milestones).filter(m => m.status === "in-review").length, bg: "#fef3c7", color: "#92400e" },
            { icon: "⏳", label: "Pending Milestones",           value: interns.flatMap(i => i.milestones).filter(m => m.status === "pending").length,   bg: "#eff6ff", color: "#1e3a8a" },
          ].map((s, i) => (
            <div key={i} className="stat-card">
              <div className="stat-card-top">
                <div className="stat-card-icon" style={{ background: s.bg, color: s.color, fontSize: "1.4rem" }}>{s.icon}</div>
              </div>
              <div className="stat-card-value">{s.value}</div>
              <div className="stat-card-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Intern Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
          {interns.map((intern) => {
            const pct = getProgress(intern.milestones);
            const isOpen = expanded === intern.id;
            return (
              <div key={intern.id} className="card" style={{ padding: 0, overflow: "hidden" }}>

                {/* Card Header */}
                <div
                  style={{ display: "flex", alignItems: "center", gap: "var(--space-4)", padding: "var(--space-5) var(--space-6)",
                    cursor: "pointer", borderBottom: isOpen ? "1px solid var(--border-light)" : "none",
                    background: isOpen ? "var(--bg-light)" : "var(--bg-white)", transition: "var(--transition-fast)" }}
                  onClick={() => setExpanded(isOpen ? null : intern.id)}>

                  <div className="avatar avatar-lg" style={{ background: "var(--primary-ghost)", color: "var(--primary)", fontWeight: 700 }}>
                    {intern.avatar}
                  </div>

                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", marginBottom: "var(--space-2)" }}>
                      <span style={{ fontWeight: 700, fontSize: "var(--text-base)", color: "var(--text-primary)" }}>{intern.student}</span>
                      <span className="tag">{intern.internship}</span>
                    </div>
                    {/* Progress bar */}
                    <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
                      <div className="hero-progress-bar" style={{ flex: 1, height: 6, margin: 0 }}>
                        <div style={{ height: "100%", width: `${pct}%`, background: "linear-gradient(90deg, var(--primary), var(--primary-light))", borderRadius: "var(--radius-full)", transition: "width 0.5s ease" }} />
                      </div>
                      <span style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--primary)", minWidth: 36 }}>{pct}%</span>
                    </div>
                    <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", margin: "var(--space-1) 0 0" }}>
                      {intern.milestones.filter(m => m.status === "completed").length} of {intern.milestones.length} milestones completed
                    </p>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
                    {pct === 100 && <span className="badge badge-success">Completed</span>}
                    <span style={{ fontSize: "1.2rem", color: "var(--text-muted)", transition: "transform 0.3s", display: "inline-block",
                      transform: isOpen ? "rotate(180deg)" : "rotate(0)" }}>⌄</span>
                  </div>
                </div>

                {/* Expanded Milestones */}
                {isOpen && (
                  <div style={{ padding: "var(--space-6)" }}>
                    <div className="table-wrapper" style={{ borderRadius: "var(--radius-lg)" }}>
                      <table className="table">
                        <thead>
                          <tr>
                            <th>#</th>
                            <th>Milestone</th>
                            <th>Due Date</th>
                            <th>Report</th>
                            <th>Status</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {intern.milestones.map((m, idx) => {
                            const s = STATUS_MAP[m.status];
                            return (
                              <tr key={m.id}>
                                <td style={{ color: "var(--text-muted)", fontWeight: 600 }}>{idx + 1}</td>
                                <td style={{ fontWeight: 500, color: "var(--text-primary)" }}>{m.title}</td>
                                <td style={{ color: "var(--text-muted)", whiteSpace: "nowrap" }}>
                                  {new Date(m.dueDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                                </td>
                                <td>
                                  {m.report ? (
                                    <button className="btn btn-ghost btn-sm">📄 View</button>
                                  ) : (
                                    <span style={{ color: "var(--text-light)", fontSize: "var(--text-xs)" }}>Not submitted</span>
                                  )}
                                </td>
                                <td>
                                  <span className={`status-badge ${s.cls}`}>
                                    <span className="status-dot" /> {s.label}
                                  </span>
                                </td>
                                <td>
                                  <div style={{ display: "flex", gap: "var(--space-2)" }}>
                                    {m.status === "in-review" && (
                                      <>
                                        <button className="btn btn-success btn-sm"
                                          onClick={() => toggleMilestoneStatus(intern.id, m.id, "completed")}>
                                          ✅ Approve
                                        </button>
                                        <button className="btn btn-danger btn-sm"
                                          onClick={() => toggleMilestoneStatus(intern.id, m.id, "pending")}>
                                          🔁 Revise
                                        </button>
                                      </>
                                    )}
                                    {m.status === "completed" && (
                                      <span style={{ fontSize: "var(--text-xs)", color: "var(--success)", fontWeight: 600 }}>
                                        ✔ Approved
                                      </span>
                                    )}
                                    {m.status === "pending" && (
                                      <span style={{ fontSize: "var(--text-xs)", color: "var(--text-light)" }}>
                                        Awaiting submission
                                      </span>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>

                    {/* Mark Complete */}
                    {pct === 100 && (
                      <div className="alert alert-success" style={{ marginTop: "var(--space-5)" }}>
                        <span className="alert-icon">🎓</span>
                        All milestones completed —
                        <button className="btn btn-success btn-sm" style={{ marginLeft: "var(--space-4)" }}>
                          Mark Internship as Completed ✅
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default TrackProgress;
