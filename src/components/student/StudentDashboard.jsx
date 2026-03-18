import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

/* ── Sidebar ─────────────────────────────────────────────── */
const SIDEBAR_ITEMS = [
  { icon: "🏠", label: "Dashboard",          to: "/student/dashboard" },
  { icon: "🔎", label: "Browse Internships", to: "/student/browse" },
  { icon: "📋", label: "My Applications",    to: "/student/applications" },
  { icon: "📈", label: "Progress",           to: "/student/milestones" },
  { icon: "👤", label: "Profile",            to: "/student/profile" },
];

/* ── Mock Stats ──────────────────────────────────────────── */
const STATS = [
  { icon: "📋", label: "Applications Submitted", value: "8",  trend: "+2 this week", dir: "up",   color: "#eff6ff", border: "#bfdbfe", trendColor: "#16a34a" },
  { icon: "💼", label: "Internships Ongoing",     value: "1",  trend: "1 active now",  dir: "up",   color: "#f0fdf4", border: "#86efac", trendColor: "#16a34a" },
  { icon: "🏆", label: "Internships Completed",  value: "2",  trend: "Well done!",    dir: "up",   color: "#faf5ff", border: "#d8b4fe", trendColor: "#7c3aed" },
  { icon: "⏳", label: "Pending Actions",         value: "3",  trend: "Needs attention", dir: "down", color: "#fff7ed", border: "#fed7aa", trendColor: "#d97706" },
];

/* ── Quick Actions ───────────────────────────────────────── */
const QUICK_ACTIONS = [
  { icon: "🔎", label: "Browse Internships", to: "/student/browse",       bg: "linear-gradient(135deg,#1e3a8a,#3b82f6)" },
  { icon: "📝", label: "Apply Now",          to: "/student/browse",        bg: "linear-gradient(135deg,#065f46,#10b981)" },
  { icon: "📋", label: "My Applications",    to: "/student/applications",  bg: "linear-gradient(135deg,#6b21a8,#a855f7)" },
  { icon: "📈", label: "Track Progress",     to: "/student/milestones",    bg: "linear-gradient(135deg,#b45309,#f59e0b)" },
];

/* ── Recent Activity ─────────────────────────────────────── */
const ACTIVITIES = [
  { icon: "✅", type: "Status Update",       desc: "Your application to TechCorp was Shortlisted!",   time: "30 min ago",  color: "#f0fdf4" },
  { icon: "💼", type: "New Opportunity",     desc: "ML Engineer Intern posted by AIVision Labs",       time: "2 hr ago",    color: "#eff6ff" },
  { icon: "📈", type: "Milestone Update",    desc: "Week 3 report due in 2 days for DataInsight Inc.", time: "5 hr ago",    color: "#fff7ed" },
  { icon: "🏆", type: "Completion",          desc: "Congratulations! CloudWave internship completed.", time: "Yesterday",   color: "#faf5ff" },
  { icon: "📋", type: "Application Sent",    desc: "You applied for UI/UX Design Intern at PixelCraft",time: "2 days ago",  color: "#eff6ff" },
  { icon: "🔔", type: "Reminder",            desc: "Deadline: Frontend Dev Intern closes Apr 10",      time: "3 days ago",  color: "#fefce8" },
];

/* ── Component ───────────────────────────────────────────── */
const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <div className="dashboard-layout">
      {/* ── Sidebar ── */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span style={{ fontSize: "1.5rem" }}>🎓</span>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--primary)" }}>InternPortal</span>
        </div>
        <div className="sidebar-section-label" style={{ marginTop: "var(--space-6)" }}>Student Menu</div>
        <nav className="sidebar-nav">
          {SIDEBAR_ITEMS.map((item) => (
            <Link key={item.to} to={item.to}
              className={`sidebar-nav-item${window.location.pathname === item.to ? " active" : ""}`}>
              <span className="sidebar-nav-icon">{item.icon}</span>{item.label}
            </Link>
          ))}
        </nav>
        <div style={{ borderTop: "1px solid var(--border-light)", paddingTop: "var(--space-4)", marginTop: "auto" }}>
          <div style={{ padding: "var(--space-3) var(--space-4)", marginBottom: "var(--space-2)" }}>
            <p style={{ fontSize: "var(--text-xs)", color: "var(--text-light)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Logged in as</p>
            <p style={{ fontSize: "var(--text-sm)", fontWeight: 700, color: "var(--text-primary)" }}>{user?.name || "Student"}</p>
            <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>{user?.email || ""}</p>
          </div>
          <button className="sidebar-nav-item" style={{ color: "var(--error)", width: "100%" }} onClick={handleLogout}>
            <span className="sidebar-nav-icon">🚪</span> Logout
          </button>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main className="dashboard-content">

        {/* Greeting Header */}
        <div className="page-header" style={{ background: "linear-gradient(135deg,#1e3a8a 0%,#3b82f6 100%)", borderRadius: "var(--radius-xl)", padding: "var(--space-8)", marginBottom: "var(--space-8)", color: "white" }}>
          <div>
            <div style={{ fontSize: "var(--text-xs)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "rgba(255,255,255,0.7)", marginBottom: "var(--space-2)" }}>Welcome back 👋</div>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-3xl)", fontWeight: 800, color: "white", marginBottom: "var(--space-2)" }}>
              {user?.name || "Student"}
            </h1>
            <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "var(--text-base)", margin: 0 }}>
              Track your internship applications, progress, and achievements in one place.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "var(--space-3)" }}>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: "var(--text-xs)", color: "rgba(255,255,255,0.6)", fontWeight: 600 }}>Today</div>
              <div style={{ fontSize: "var(--text-sm)", color: "rgba(255,255,255,0.9)", fontWeight: 700 }}>
                {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}
              </div>
            </div>
            <Link to="/student/browse" className="btn btn-white btn-sm">🔎 Browse Internships</Link>
          </div>
        </div>

        {/* ── Overview Cards ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "var(--space-4)", marginBottom: "var(--space-8)" }}>
          {STATS.map((s, i) => (
            <div key={i} className="card card-hover" style={{ borderColor: s.border, borderTop: `3px solid ${s.border}` }}>
              <div className="stat-card-top">
                <div className="stat-card-icon" style={{ background: s.color, fontSize: "1.3rem" }}>{s.icon}</div>
              </div>
              <div className="stat-card-value" style={{ marginTop: "var(--space-2)" }}>{s.value}</div>
              <div className="stat-card-label">{s.label}</div>
              <div style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: s.trendColor, marginTop: "var(--space-2)" }}>
                {s.dir === "up" ? "▲" : "▼"} {s.trend}
              </div>
            </div>
          ))}
        </div>

        {/* ── Quick Actions ── */}
        <div className="card" style={{ marginBottom: "var(--space-8)" }}>
          <div className="card-header">
            <div>
              <div className="card-title">⚡ Quick Actions</div>
              <div className="card-subtitle">Navigate to key sections instantly</div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "var(--space-4)" }}>
            {QUICK_ACTIONS.map((qa) => (
              <Link key={qa.to} to={qa.to} style={{ textDecoration: "none" }}>
                <div style={{
                  background: qa.bg, borderRadius: "var(--radius-lg)",
                  padding: "var(--space-6)", textAlign: "center",
                  transition: "var(--transition-base)", boxShadow: "var(--shadow-sm)"
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "var(--shadow-lg)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "var(--shadow-sm)"; }}>
                  <div style={{ fontSize: "2rem", marginBottom: "var(--space-3)" }}>{qa.icon}</div>
                  <div style={{ fontSize: "var(--text-sm)", fontWeight: 700, color: "white", fontFamily: "var(--font-body)" }}>{qa.label}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* ── Recent Activity ── */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">📌 Recent Activity</div>
              <div className="card-subtitle">Your latest updates and notifications</div>
            </div>
            <Link to="/student/applications" style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--primary)", textDecoration: "none" }}>View All →</Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
            {ACTIVITIES.map((act, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "flex-start", gap: "var(--space-4)",
                padding: "var(--space-4)", borderRadius: "var(--radius-lg)",
                background: "var(--bg-light)", border: "1px solid var(--border-light)",
                transition: "var(--transition-fast)"
              }}
                onMouseEnter={e => e.currentTarget.style.background = "var(--bg-muted)"}
                onMouseLeave={e => e.currentTarget.style.background = "var(--bg-light)"}>
                <div style={{ width: 40, height: 40, borderRadius: "var(--radius-md)", background: act.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", flexShrink: 0 }}>
                  {act.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: "var(--text-sm)", fontWeight: 700, color: "var(--text-primary)", marginBottom: 2 }}>{act.type}</div>
                  <div style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{act.desc}</div>
                </div>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--text-light)", fontWeight: 500, whiteSpace: "nowrap" }}>{act.time}</div>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
};

export default StudentDashboard;
