import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

/* ── Mock data ────────────────────────────────────────────── */
const STATS = [
  { icon: "💼", label: "Active Internships",         value: "8",  trend: "+2 this month",  trendDir: "up",   bg: "#eff6ff", color: "#1e3a8a" },
  { icon: "📨", label: "Total Applications Received", value: "134", trend: "+18 this week",  trendDir: "up",   bg: "#d1fae5", color: "#065f46" },
  { icon: "🎓", label: "Interns Currently Selected",  value: "24", trend: "3 pending review", trendDir: "neutral", bg: "#fef3c7", color: "#92400e" },
  { icon: "✅", label: "Completed Internships",       value: "41", trend: "All time",        trendDir: "up",   bg: "#f3e8ff", color: "#6b21a8" },
];

const QUICK_ACTIONS = [
  { icon: "➕", label: "Post New Internship",       to: "/employer/post",         color: "btn-primary" },
  { icon: "📋", label: "View Applications",          to: "/employer/applications", color: "btn-secondary" },
  { icon: "⚙️", label: "Manage Internships",        to: "/employer/internships",   color: "btn-secondary" },
  { icon: "📈", label: "Track Intern Progress",     to: "/employer/progress",     color: "btn-secondary" },
];

const RECENT_ACTIVITY = [
  { icon: "📨", color: "#3b82f6", text: "New application received for", highlight: "Frontend Developer Intern", time: "5 min ago" },
  { icon: "🆕", color: "#10b981", text: "You posted a new internship:", highlight: "Data Analyst Intern",       time: "2 hours ago" },
  { icon: "✅", color: "#8b5cf6", text: "Application accepted for",    highlight: "UI/UX Design Intern",       time: "Yesterday" },
  { icon: "📨", color: "#3b82f6", text: "New application received for", highlight: "Backend Developer Intern", time: "Yesterday" },
  { icon: "🔔", color: "#f59e0b", text: "Deadline approaching for",    highlight: "Full Stack Intern",         time: "2 days ago" },
  { icon: "❌", color: "#ef4444", text: "Application rejected for",    highlight: "Cloud Engineer Intern",     time: "3 days ago" },
];

/* ── Component ────────────────────────────────────────────── */
const EmployerDashboard = () => {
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

        <div className="sidebar-section-label" style={{ marginTop: "var(--space-6)" }}>Main Menu</div>
        <nav className="sidebar-nav">
          {[
            { icon: "🏠", label: "Dashboard",          to: "/employer/dashboard"    },
            { icon: "➕", label: "Post Internship",    to: "/employer/post"         },
            { icon: "💼", label: "Manage Internships", to: "/employer/internships"  },
            { icon: "📋", label: "Applications",       to: "/employer/applications" },
            { icon: "📈", label: "Track Progress",     to: "/employer/progress"     },
            { icon: "👤", label: "Profile",            to: "/employer/profile"      },
          ].map((item) => (
            <Link key={item.to} to={item.to}
              className={`sidebar-nav-item${window.location.pathname === item.to ? " active" : ""}`}>
              <span className="sidebar-nav-icon">{item.icon}</span>
              {item.label}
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

        {/* Page Header */}
        <div className="page-header">
          <div>
            <h1 className="page-title">Employer Dashboard</h1>
            <p className="page-subtitle">
              Manage your internship postings, applications, and intern progress from one place.
            </p>
          </div>
          <div style={{ display: "flex", gap: "var(--space-3)", alignItems: "center" }}>
            <div className="avatar avatar-lg" style={{ background: "var(--primary-ghost)", color: "var(--primary)", fontSize: "1.3rem" }}>
              🏢
            </div>
            <div>
              <p style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--text-primary)", margin: 0 }}>
                {user?.name || "Employer"}
              </p>
              <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", margin: 0 }}>{user?.email}</p>
            </div>
          </div>
        </div>

        {/* ── Stat Cards ── */}
        <div className="stat-cards-row">
          {STATS.map((s, i) => (
            <div key={i} className="stat-card">
              <div className="stat-card-top">
                <div className="stat-card-icon" style={{ background: s.bg, color: s.color, fontSize: "1.4rem" }}>
                  {s.icon}
                </div>
              </div>
              <div className="stat-card-value">{s.value}</div>
              <div className="stat-card-label">{s.label}</div>
              <div className={`stat-card-trend ${s.trendDir === "up" ? "up" : s.trendDir === "down" ? "down" : ""}`}
                style={s.trendDir === "neutral" ? { color: "var(--text-muted)" } : {}}>
                {s.trendDir === "up" ? "↑" : s.trendDir === "down" ? "↓" : "•"} {s.trend}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-6)" }}>

          {/* ── Quick Actions ── */}
          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">⚡ Quick Actions</div>
                <div className="card-subtitle">Jump to the most common tasks</div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
              {QUICK_ACTIONS.map((a, i) => (
                <Link key={i} to={a.to}
                  className={`btn ${a.color}`}
                  style={{ width: "100%", justifyContent: "flex-start", gap: "var(--space-3)", padding: "var(--space-3) var(--space-4)" }}>
                  <span style={{ fontSize: "1.1rem" }}>{a.icon}</span>
                  {a.label}
                </Link>
              ))}
            </div>
          </div>

          {/* ── Recent Activity ── */}
          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">📌 Recent Activity</div>
                <div className="card-subtitle">Latest updates on your account</div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
              {RECENT_ACTIVITY.map((act, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "var(--space-3)" }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: "var(--radius-md)", flexShrink: 0,
                    background: act.color + "18", display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "1rem"
                  }}>
                    {act.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)", margin: 0, lineHeight: 1.5 }}>
                      {act.text}{" "}
                      <strong style={{ color: "var(--text-primary)" }}>{act.highlight}</strong>
                    </p>
                    <span style={{ fontSize: "var(--text-xs)", color: "var(--text-light)" }}>{act.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EmployerDashboard;
