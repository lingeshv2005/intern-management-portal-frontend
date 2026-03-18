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

/* ── Mock Report Data ────────────────────────────────────── */
const REPORT_CATEGORIES = [
  {
    id: "user-growth",
    icon: "📈",
    title: "User Growth Report",
    desc: "Track new registrations over time across all roles.",
    color: "#1e3a8a",
    bg: "#eff6ff",
    border: "#bfdbfe",
    data: [
      { month: "Jan", students: 120, employers: 18, total: 138 },
      { month: "Feb", students: 185, employers: 24, total: 209 },
      { month: "Mar", students: 240, employers: 31, total: 271 },
      { month: "Apr", students: 310, employers: 42, total: 352 },
      { month: "May", students: 280, employers: 39, total: 319 },
      { month: "Jun", students: 113, employers: 15, total: 128 },
    ],
    columns: ["Month", "New Students", "New Employers", "Total"],
    rows: (d) => [d.month, d.students, d.employers, d.total],
  },
  {
    id: "internship-activity",
    icon: "💼",
    title: "Internship Activity Report",
    desc: "Overview of posted, active, and closed internships by month.",
    color: "#065f46",
    bg: "#f0fdf4",
    border: "#86efac",
    data: [
      { month: "Jan", posted: 32, active: 28, closed: 4 },
      { month: "Feb", posted: 45, active: 38, closed: 7 },
      { month: "Mar", posted: 58, active: 50, closed: 8 },
      { month: "Apr", posted: 72, active: 60, closed: 12 },
      { month: "May", posted: 64, active: 52, closed: 12 },
      { month: "Jun", posted: 29, active: 22, closed: 7 },
    ],
    columns: ["Month", "Posted", "Active", "Closed"],
    rows: (d) => [d.month, d.posted, d.active, d.closed],
  },
  {
    id: "application-stats",
    icon: "📋",
    title: "Application Statistics",
    desc: "Total applications submitted and their outcomes.",
    color: "#6b21a8",
    bg: "#faf5ff",
    border: "#d8b4fe",
    data: [
      { month: "Jan", submitted: 420, shortlisted: 180, rejected: 240 },
      { month: "Feb", submitted: 610, shortlisted: 270, rejected: 340 },
      { month: "Mar", submitted: 850, shortlisted: 380, rejected: 470 },
      { month: "Apr", submitted: 1020, shortlisted: 460, rejected: 560 },
      { month: "May", submitted: 980,  shortlisted: 430, rejected: 550 },
      { month: "Jun", submitted: 430,  shortlisted: 192, rejected: 238 },
    ],
    columns: ["Month", "Submitted", "Shortlisted", "Rejected"],
    rows: (d) => [d.month, d.submitted, d.shortlisted, d.rejected],
  },
  {
    id: "completion-rates",
    icon: "🏆",
    title: "Completion Rates",
    desc: "Internship completion and dropout analysis.",
    color: "#b45309",
    bg: "#fff7ed",
    border: "#fed7aa",
    data: [
      { month: "Q1 2025", started: 85, completed: 72, dropped: 13, rate: "84.7%" },
      { month: "Q2 2025", started: 120, completed: 105, dropped: 15, rate: "87.5%" },
      { month: "Q3 2025", started: 140, completed: 128, dropped: 12, rate: "91.4%" },
      { month: "Q4 2025", started: 95, completed: 88, dropped: 7, rate: "92.6%" },
      { month: "Q1 2026", started: 98, completed: 82, dropped: 16, rate: "83.7%" },
    ],
    columns: ["Period", "Started", "Completed", "Dropped", "Rate"],
    rows: (d) => [d.month, d.started, d.completed, d.dropped, d.rate],
  },
  {
    id: "system-usage",
    icon: "⚙️",
    title: "System Usage Metrics",
    desc: "Platform engagement: logins, sessions, and peak usage.",
    color: "#0f172a",
    bg: "#f8fafc",
    border: "#e2e8f0",
    data: [
      { month: "Jan", logins: 3200, sessions: 5400, avgDuration: "12 min" },
      { month: "Feb", logins: 4800, sessions: 7900, avgDuration: "15 min" },
      { month: "Mar", logins: 6100, sessions: 9800, avgDuration: "14 min" },
      { month: "Apr", logins: 7400, sessions: 11200, avgDuration: "17 min" },
      { month: "May", logins: 6800, sessions: 10600, avgDuration: "16 min" },
      { month: "Jun", logins: 3100, sessions: 4900, avgDuration: "11 min" },
    ],
    columns: ["Month", "Logins", "Sessions", "Avg Duration"],
    rows: (d) => [d.month, d.logins, d.sessions, d.avgDuration],
  },
];

/* ── Mini bar chart (CSS-based) ─────────────────────────── */
const BarChart = ({ data, valueKey, color }) => {
  const max = Math.max(...data.map(d => d[valueKey]));
  return (
    <div style={{ display:"flex", alignItems:"flex-end", gap:6, height:80 }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
          <div style={{
            width:"100%", borderRadius:"4px 4px 0 0",
            height:`${Math.max(8, (d[valueKey]/max)*72)}px`,
            background: color,
            transition: "height 0.5s ease",
            opacity: 0.7 + (i / data.length) * 0.3,
          }} />
          <span style={{ fontSize:"9px", color:"var(--text-light)", fontWeight:600 }}>{d.month || d.period}</span>
        </div>
      ))}
    </div>
  );
};

/* ── Component ───────────────────────────────────────────── */
const Reports = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeReport, setActiveReport] = useState(null);
  const [generated, setGenerated] = useState({});
  const [toast, setToast] = useState(null);

  const handleLogout = () => { logout(); navigate("/login"); };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const handleGenerate = (id) => {
    setGenerated(prev => ({ ...prev, [id]: true }));
    const cat = REPORT_CATEGORIES.find(c => c.id === id);
    setActiveReport(cat);
    showToast(`✅ "${cat.title}" generated successfully!`);
  };

  const handleExport = (title) => {
    showToast(`📤 Exporting "${title}" as CSV…`);
  };

  const handleDownload = (title) => {
    showToast(`📥 Downloading "${title}" summary PDF…`);
  };

  /* Summary KPIs */
  const kpis = [
    { icon:"🎓", label:"Total Students",      value:"1,248", color:"#1e3a8a", bg:"#eff6ff" },
    { icon:"🏢", label:"Total Employers",     value:"342",   color:"#065f46", bg:"#f0fdf4" },
    { icon:"📋", label:"Applications",        value:"4,572", color:"#6b21a8", bg:"#faf5ff" },
    { icon:"🏆", label:"Completion Rate",     value:"87.5%", color:"#d97706", bg:"#fff7ed" },
  ];

  return (
    <div className="dashboard-layout">
      {/* ── Sidebar ── */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span style={{ fontSize:"1.5rem" }}>👑</span>
          <span style={{ fontFamily:"var(--font-display)", fontWeight:700, color:"var(--primary)" }}>AdminPortal</span>
        </div>
        <div className="sidebar-section-label" style={{ marginTop:"var(--space-6)" }}>Main Menu</div>
        <nav className="sidebar-nav">
          {SIDEBAR_ITEMS.map((item) => (
            <Link key={item.to} to={item.to}
              className={`sidebar-nav-item${window.location.pathname === item.to ? " active" : ""}`}>
              <span className="sidebar-nav-icon">{item.icon}</span>{item.label}
            </Link>
          ))}
        </nav>
        <div style={{ borderTop:"1px solid var(--border-light)", paddingTop:"var(--space-4)", marginTop:"auto" }}>
          <button className="sidebar-nav-item" style={{ color:"var(--error)", width:"100%" }} onClick={handleLogout}>
            <span className="sidebar-nav-icon">🚪</span> Logout
          </button>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main className="dashboard-content">
        <div className="page-header">
          <div>
            <h1 className="page-title">📊 Reports & Analytics</h1>
            <p className="page-subtitle">Analyze platform performance and generate administrative insights.</p>
          </div>
          <button className="btn btn-primary" onClick={() => showToast("📤 Exporting all reports…")}>
            📤 Export All
          </button>
        </div>

        {/* KPIs */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"var(--space-4)", marginBottom:"var(--space-8)" }}>
          {kpis.map((kpi, i) => (
            <div key={i} className="card" style={{ textAlign:"center", padding:"var(--space-5)", borderColor: kpi.bg }}>
              <div style={{ fontSize:"2rem", marginBottom:"var(--space-2)" }}>{kpi.icon}</div>
              <div style={{ fontFamily:"var(--font-display)", fontSize:"var(--text-2xl)", fontWeight:800, color:kpi.color }}>{kpi.value}</div>
              <div style={{ fontSize:"var(--text-sm)", color:"var(--text-muted)", fontWeight:600 }}>{kpi.label}</div>
            </div>
          ))}
        </div>

        {/* Report Cards Grid */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:"var(--space-5)", marginBottom:"var(--space-8)" }}>
          {REPORT_CATEGORIES.map((cat) => (
            <div key={cat.id} className="card card-hover" style={{ borderColor: generated[cat.id] ? cat.border : "var(--border-light)" }}>
              <div style={{ display:"flex", alignItems:"flex-start", gap:"var(--space-4)", marginBottom:"var(--space-5)" }}>
                <div style={{ width:48, height:48, borderRadius:"var(--radius-md)", background:cat.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.5rem", flexShrink:0 }}>
                  {cat.icon}
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700, fontSize:"var(--text-base)", color:"var(--text-primary)", marginBottom:4 }}>{cat.title}</div>
                  <div style={{ fontSize:"var(--text-xs)", color:"var(--text-muted)" }}>{cat.desc}</div>
                </div>
                {generated[cat.id] && (
                  <span style={{ padding:"3px 10px", borderRadius:"var(--radius-full)", fontSize:"var(--text-xs)", fontWeight:700, background:"#f0fdf4", color:"#16a34a" }}>✓ Generated</span>
                )}
              </div>

              {/* Mini Chart */}
              {generated[cat.id] && (
                <div style={{ marginBottom:"var(--space-4)", padding:"var(--space-3)", background:"var(--bg-light)", borderRadius:"var(--radius-md)" }}>
                  <BarChart
                    data={cat.data}
                    valueKey={Object.keys(cat.data[0]).filter(k => k !== "month" && k !== "period")[0]}
                    color={cat.color}
                  />
                </div>
              )}

              {/* Actions */}
              <div style={{ display:"flex", gap:"var(--space-2)", flexWrap:"wrap", paddingTop:"var(--space-3)", borderTop:"1px solid var(--border-light)" }}>
                <button className="btn btn-primary btn-sm" onClick={() => handleGenerate(cat.id)}>
                  📊 Generate Report
                </button>
                {generated[cat.id] && (
                  <>
                    <button className="btn btn-secondary btn-sm" onClick={() => { setActiveReport(cat); }}>
                      👁️ View Data
                    </button>
                    <button className="btn btn-ghost btn-sm" onClick={() => handleExport(cat.title)}>
                      📤 Export CSV
                    </button>
                    <button className="btn btn-ghost btn-sm" onClick={() => handleDownload(cat.title)}>
                      📥 Download PDF
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* ── Report Detail Modal ── */}
      {activeReport && (
        <div style={{ position:"fixed", inset:0, background:"rgba(15,23,42,0.6)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:"var(--z-modal)", backdropFilter:"blur(4px)", padding:"var(--space-4)" }}>
          <div className="card animate-scale-in" style={{ maxWidth:700, width:"100%", maxHeight:"85vh", overflowY:"auto" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"var(--space-5)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:"var(--space-3)" }}>
                <div style={{ width:44, height:44, borderRadius:"var(--radius-md)", background:activeReport.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.3rem" }}>{activeReport.icon}</div>
                <h3 style={{ fontFamily:"var(--font-display)" }}>{activeReport.title}</h3>
              </div>
              <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setActiveReport(null)}>✕</button>
            </div>

            {/* Chart */}
            <div style={{ padding:"var(--space-4)", background:"var(--bg-light)", borderRadius:"var(--radius-lg)", marginBottom:"var(--space-5)" }}>
              <p style={{ fontSize:"var(--text-xs)", color:"var(--text-muted)", fontWeight:700, textTransform:"uppercase", letterSpacing:"0.05em", marginBottom:"var(--space-3)" }}>Visual Summary</p>
              <BarChart
                data={activeReport.data}
                valueKey={Object.keys(activeReport.data[0]).filter(k => k !== "month" && k !== "period")[0]}
                color={activeReport.color}
              />
            </div>

            {/* Data Table */}
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    {activeReport.columns.map(col => <th key={col}>{col}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {activeReport.data.map((row, i) => (
                    <tr key={i}>
                      {activeReport.rows(row).map((cell, j) => (
                        <td key={j} style={{ fontWeight: j === 0 ? 700 : 400 }}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ display:"flex", gap:"var(--space-3)", marginTop:"var(--space-5)", justifyContent:"flex-end" }}>
              <button className="btn btn-ghost" onClick={() => setActiveReport(null)}>Close</button>
              <button className="btn btn-secondary" onClick={() => handleExport(activeReport.title)}>📤 Export CSV</button>
              <button className="btn btn-primary" onClick={() => handleDownload(activeReport.title)}>📥 Download PDF</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Toast ── */}
      {toast && (
        <div style={{
          position:"fixed", bottom:"var(--space-6)", right:"var(--space-6)",
          background:"var(--text-primary)", color:"white",
          padding:"var(--space-3) var(--space-5)", borderRadius:"var(--radius-lg)",
          fontSize:"var(--text-sm)", fontWeight:600, fontFamily:"var(--font-body)",
          boxShadow:"var(--shadow-xl)", zIndex:"var(--z-toast)",
          animation:"fadeIn 0.3s ease"
        }}>
          {toast}
        </div>
      )}
    </div>
  );
};

export default Reports;
