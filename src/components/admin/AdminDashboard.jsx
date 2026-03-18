import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

/* ── Sidebar Config ──────────────────────────────────────── */
const SIDEBAR_ITEMS = [
  { icon: "👑", label: "Dashboard",         to: "/admin/dashboard" },
  { icon: "👥", label: "Manage Users",      to: "/admin/users" },
  { icon: "💼", label: "Manage Internships",to: "/admin/internships" },
  { icon: "✅", label: "Approvals",         to: "/admin/approvals" },
  { icon: "📊", label: "Reports",           to: "/admin/reports" },
];

/* ── Mock Stats ──────────────────────────────────────────── */
const STATS = [
  { icon: "🎓", label: "Total Students",          value: "1,248", trend: "+12%", dir: "up",   color: "#eff6ff", border: "#bfdbfe" },
  { icon: "🏢", label: "Total Employers",         value: "342",   trend: "+8%",  dir: "up",   color: "#f0fdf4", border: "#86efac" },
  { icon: "💼", label: "Active Internships",      value: "186",   trend: "+5%",  dir: "up",   color: "#fefce8", border: "#fde68a" },
  { icon: "📋", label: "Applications Submitted",  value: "4,572", trend: "+23%", dir: "up",   color: "#faf5ff", border: "#d8b4fe" },
  { icon: "⏳", label: "Pending Approvals",       value: "37",    trend: "-4%",  dir: "down", color: "#fff7ed", border: "#fed7aa" },
  { icon: "🏆", label: "Completed Internships",   value: "891",   trend: "+18%", dir: "up",   color: "#ecfdf5", border: "#6ee7b7" },
];

/* ── Mock Recent Activity ────────────────────────────────── */
const ACTIVITIES = [
  { icon: "🆕", type: "New Registration", desc: "Priya Sharma registered as a Student",         time: "2 min ago",  color: "#eff6ff" },
  { icon: "💼", type: "Internship Posted", desc: "TechCorp posted 'ML Engineer Intern'",        time: "15 min ago", color: "#fefce8" },
  { icon: "✅", type: "Approval Request",  desc: "StartupXYZ awaits employer registration",    time: "1 hr ago",   color: "#fff7ed" },
  { icon: "🏆", type: "Completed",         desc: "Arjun Kumar completed internship at Infosys", time: "3 hr ago",   color: "#f0fdf4" },
  { icon: "🆕", type: "New Registration", desc: "Rahul Gupta registered as an Employer",        time: "4 hr ago",   color: "#eff6ff" },
  { icon: "📋", type: "Application",       desc: "25 new applications for 'Data Analyst Intern'",time: "6 hr ago",  color: "#faf5ff" },
];

/* ── Quick Actions ───────────────────────────────────────── */
const QUICK_ACTIONS = [
  { icon: "👥", label: "Manage Users",       to: "/admin/users",       bg: "linear-gradient(135deg,#1e3a8a,#3b82f6)" },
  { icon: "✅", label: "Review Approvals",   to: "/admin/approvals",   bg: "linear-gradient(135deg,#d97706,#f59e0b)" },
  { icon: "💼", label: "Manage Internships", to: "/admin/internships",  bg: "linear-gradient(135deg,#065f46,#10b981)" },
  { icon: "📊", label: "View Reports",       to: "/admin/reports",     bg: "linear-gradient(135deg,#6b21a8,#a855f7)" },
];

/* ── Component ───────────────────────────────────────────── */
const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <div className="dashboard-layout">
      {/* ── Sidebar ── */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span style={{ fontSize: "1.5rem" }}>👑</span>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--primary)" }}>
            AdminPortal
          </span>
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
          <div style={{ padding: "var(--space-3) var(--space-4)", marginBottom: "var(--space-2)" }}>
            <p style={{ fontSize: "var(--text-xs)", color: "var(--text-light)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Logged in as</p>
            <p style={{ fontSize: "var(--text-sm)", fontWeight: 700, color: "var(--text-primary)" }}>{user?.name || "Admin"}</p>
          </div>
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
            <div style={{ display:"flex", alignItems:"center", gap:"var(--space-3)", marginBottom:"var(--space-2)" }}>
              <span style={{ fontSize:"2rem" }}>👑</span>
              <h1 className="page-title">Admin Dashboard</h1>
            </div>
            <p className="page-subtitle">Monitor platform activities, manage users, and oversee internship operations.</p>
          </div>
          <div style={{ display:"flex", gap:"var(--space-3)", flexWrap:"wrap" }}>
            <span style={{ padding:"var(--space-2) var(--space-4)", background:"var(--primary-ghost)", borderRadius:"var(--radius-full)", fontSize:"var(--text-sm)", fontWeight:600, color:"var(--primary)", border:"1px solid var(--primary-lighter)" }}>
              🟢 System Online
            </span>
            <span style={{ padding:"var(--space-2) var(--space-4)", background:"#fff7ed", borderRadius:"var(--radius-full)", fontSize:"var(--text-sm)", fontWeight:600, color:"#d97706", border:"1px solid #fed7aa" }}>
              ⏳ 37 Pending
            </span>
          </div>
        </div>

        {/* ── Overview Stats ── */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"var(--space-5)", marginBottom:"var(--space-8)" }}>
          {STATS.map((s, i) => (
            <div key={i} className="card card-hover animate-fade-in"
              style={{ borderColor: s.border, animationDelay:`${i * 0.08}s` }}>
              <div className="stat-card-top">
                <div className="stat-card-icon" style={{ background: s.color, fontSize:"1.4rem" }}>{s.icon}</div>
                <span className={`stat-card-trend ${s.dir}`}>{s.dir === "up" ? "▲" : "▼"} {s.trend}</span>
              </div>
              <div className="stat-card-value">{s.value}</div>
              <div className="stat-card-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* ── Quick Actions ── */}
        <div className="card" style={{ marginBottom:"var(--space-8)" }}>
          <div className="card-header">
            <div>
              <div className="card-title">⚡ Quick Actions</div>
              <div className="card-subtitle">Jump directly to key management areas</div>
            </div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"var(--space-4)" }}>
            {QUICK_ACTIONS.map((qa) => (
              <Link key={qa.to} to={qa.to} style={{ textDecoration:"none" }}>
                <div style={{
                  background: qa.bg, borderRadius:"var(--radius-lg)",
                  padding:"var(--space-6)", textAlign:"center",
                  cursor:"pointer", transition:"var(--transition-base)",
                  boxShadow:"var(--shadow-sm)"
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow="var(--shadow-lg)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform="translateY(0)"; e.currentTarget.style.boxShadow="var(--shadow-sm)"; }}>
                  <div style={{ fontSize:"2rem", marginBottom:"var(--space-3)" }}>{qa.icon}</div>
                  <div style={{ fontSize:"var(--text-sm)", fontWeight:700, color:"white", fontFamily:"var(--font-body)" }}>{qa.label}</div>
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
              <div className="card-subtitle">Latest events across the platform</div>
            </div>
            <span style={{ fontSize:"var(--text-xs)", color:"var(--text-muted)", fontWeight:500 }}>Last updated: just now</span>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:"var(--space-3)" }}>
            {ACTIVITIES.map((act, i) => (
              <div key={i} style={{
                display:"flex", alignItems:"flex-start", gap:"var(--space-4)",
                padding:"var(--space-4)", borderRadius:"var(--radius-lg)",
                background:"var(--bg-light)", border:"1px solid var(--border-light)",
                transition:"var(--transition-fast)"
              }}
                onMouseEnter={e => e.currentTarget.style.background="var(--bg-muted)"}
                onMouseLeave={e => e.currentTarget.style.background="var(--bg-light)"}>
                <div style={{ width:40, height:40, borderRadius:"var(--radius-md)", background:act.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.2rem", flexShrink:0 }}>
                  {act.icon}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:"var(--text-sm)", fontWeight:700, color:"var(--text-primary)", marginBottom:2 }}>{act.type}</div>
                  <div style={{ fontSize:"var(--text-sm)", color:"var(--text-muted)", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{act.desc}</div>
                </div>
                <div style={{ fontSize:"var(--text-xs)", color:"var(--text-light)", fontWeight:500, whiteSpace:"nowrap", marginTop:2 }}>{act.time}</div>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
};

export default AdminDashboard;
