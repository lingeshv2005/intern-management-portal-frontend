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

/* ── Mock Milestones Data ────────────────────────────────── */
const INTERNSHIPS = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    company: "TechCorp Pvt. Ltd.",
    startDate: "2026-02-01",
    endDate: "2026-05-01",
    progress: 68,
    mentor: "Mr. Ankit Sharma",
    milestones: [
      { id: 1, title: "Onboarding & Setup",              deadline: "2026-02-07", status: "done",    desc: "Set up development environment, attend orientation." },
      { id: 2, title: "UI Component Library",             deadline: "2026-02-28", status: "done",    desc: "Build reusable React components for the design system." },
      { id: 3, title: "Dashboard Feature Implementation", deadline: "2026-03-20", status: "active",  desc: "Implement the main analytics dashboard with charts." },
      { id: 4, title: "API Integration",                  deadline: "2026-04-05", status: "pending", desc: "Connect frontend to REST APIs and handle authentication." },
      { id: 5, title: "Final Review & Presentation",      deadline: "2026-04-28", status: "pending", desc: "Code review, documentation, and final stakeholder demo." },
    ],
  },
  {
    id: 2,
    title: "UI/UX Design Intern",
    company: "PixelCraft Studios",
    startDate: "2025-11-01",
    endDate: "2026-01-31",
    progress: 100,
    mentor: "Ms. Divya Krishnan",
    milestones: [
      { id: 1, title: "Research & Discovery",  deadline: "2025-11-14", status: "done", desc: "Conduct user interviews and competitive analysis." },
      { id: 2, title: "Wireframing",           deadline: "2025-11-30", status: "done", desc: "Low-fidelity wireframes for all 12 screens." },
      { id: 3, title: "Prototype Development", deadline: "2025-12-20", status: "done", desc: "High-fidelity Figma prototype with interactions." },
      { id: 4, title: "Usability Testing",     deadline: "2026-01-15", status: "done", desc: "Conduct usability tests and iterate on findings." },
      { id: 5, title: "Handoff & Docs",        deadline: "2026-01-31", status: "done", desc: "Design handoff to developers with documentation." },
    ],
  },
];

const STATUS_STYLE = {
  done:    { bg: "#f0fdf4", color: "#16a34a", label: "Completed", icon: "✅" },
  active:  { bg: "#eff6ff", color: "#1e40af", label: "In Progress", icon: "🔄" },
  pending: { bg: "#f8fafc", color: "#64748b", label: "Upcoming", icon: "🕐" },
};

/* ── Component ───────────────────────────────────────────── */
const Milestones = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [activeInternship, setActiveInternship] = useState(INTERNSHIPS[0]);
  const [uploadModal, setUploadModal] = useState(null);
  const [reportFile, setReportFile] = useState(null);
  const [reportNote, setReportNote] = useState("");
  const [submitted, setSubmitted] = useState([]);
  const [toast, setToast] = useState(null);

  const handleLogout = () => { logout(); navigate("/login"); };

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2500); };

  const handleSubmitReport = (milestoneId) => {
    if (!reportFile) { showToast("⚠️ Please attach a file first."); return; }
    setSubmitted(prev => [...prev, milestoneId]);
    setUploadModal(null);
    setReportFile(null);
    setReportNote("");
    showToast("✅ Report submitted successfully!");
  };

  const done = activeInternship.milestones.filter(m => m.status === "done").length;
  const total = activeInternship.milestones.length;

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
            <h1 className="page-title">📈 Internship Progress</h1>
            <p className="page-subtitle">Track assigned tasks, milestones, and submission deadlines for your internship.</p>
          </div>
        </div>

        {/* Internship Selector Tab */}
        <div className="tabs" style={{ marginBottom: "var(--space-6)" }}>
          {INTERNSHIPS.map(i => (
            <button key={i.id} className={`tab-btn${activeInternship.id === i.id ? " active" : ""}`}
              onClick={() => setActiveInternship(i)}>
              💼 {i.title}
              {i.progress === 100 && <span style={{ marginLeft: "var(--space-2)", color: "var(--success)" }}>✓</span>}
            </button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "var(--space-6)", alignItems: "flex-start" }}>

          {/* Left: Info Panel */}
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>

            {/* Internship Card */}
            <div className="card" style={{ borderTop: "4px solid var(--primary)" }}>
              <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: "var(--text-base)", color: "var(--text-primary)", marginBottom: "var(--space-1)" }}>{activeInternship.title}</h3>
              <p style={{ fontSize: "var(--text-sm)", color: "var(--primary)", fontWeight: 600, marginBottom: "var(--space-4)" }}>🏢 {activeInternship.company}</p>
              {[
                ["👨‍💼 Mentor",   activeInternship.mentor],
                ["📅 Start Date", new Date(activeInternship.startDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })],
                ["📅 End Date",   new Date(activeInternship.endDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })],
              ].map(([l, v]) => (
                <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "var(--space-2) 0", borderBottom: "1px solid var(--border-light)" }}>
                  <span style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", fontWeight: 600 }}>{l}</span>
                  <span style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--text-primary)" }}>{v}</span>
                </div>
              ))}
            </div>

            {/* Progress Ring */}
            <div className="card" style={{ textAlign: "center", padding: "var(--space-6)" }}>
              <div style={{ position: "relative", width: 120, height: 120, margin: "0 auto var(--space-4)" }}>
                <svg width="120" height="120" style={{ transform: "rotate(-90deg)" }}>
                  <circle cx="60" cy="60" r="50" fill="none" stroke="var(--primary-lighter)" strokeWidth="10" />
                  <circle cx="60" cy="60" r="50" fill="none"
                    stroke={activeInternship.progress === 100 ? "var(--success)" : "var(--primary-light)"}
                    strokeWidth="10"
                    strokeDasharray={`${2 * Math.PI * 50}`}
                    strokeDashoffset={`${2 * Math.PI * 50 * (1 - activeInternship.progress / 100)}`}
                    strokeLinecap="round"
                    style={{ transition: "stroke-dashoffset 1s ease" }}
                  />
                </svg>
                <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", fontWeight: 800, color: activeInternship.progress === 100 ? "var(--success)" : "var(--primary)" }}>
                    {activeInternship.progress}%
                  </span>
                </div>
              </div>
              <div style={{ fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>Overall Progress</div>
              <div style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>{done} of {total} milestones completed</div>
            </div>

            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "var(--space-3)" }}>
              {[
                { label: "Completed", value: activeInternship.milestones.filter(m=>m.status==="done").length,    color: "#16a34a", bg: "#f0fdf4" },
                { label: "Active",    value: activeInternship.milestones.filter(m=>m.status==="active").length,  color: "#1e40af", bg: "#eff6ff" },
                { label: "Upcoming",  value: activeInternship.milestones.filter(m=>m.status==="pending").length, color: "#64748b", bg: "#f8fafc" },
              ].map((s, i) => (
                <div key={i} className="card" style={{ textAlign: "center", padding: "var(--space-3)" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", fontWeight: 800, color: s.color }}>{s.value}</div>
                  <div style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", fontWeight: 600 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Milestones Timeline */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">📌 Milestones & Tasks</div>
            </div>
            <div style={{ position: "relative" }}>
              {/* Vertical line */}
              <div style={{ position: "absolute", left: 23, top: 0, bottom: 0, width: 2, background: "var(--border-light)" }} />

              <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
                {activeInternship.milestones.map((ms, idx) => {
                  const cfg = STATUS_STYLE[ms.status];
                  const isSubmitted = submitted.includes(ms.id);
                  const deadlineDays = Math.ceil((new Date(ms.deadline) - new Date()) / (1000 * 60 * 60 * 24));

                  return (
                    <div key={ms.id} style={{ display: "flex", gap: "var(--space-4)", position: "relative", zIndex: 1 }}>
                      {/* Timeline dot */}
                      <div style={{ width: 48, height: 48, borderRadius: "var(--radius-full)", background: cfg.bg, border: `2px solid ${ms.status === "done" ? "#86efac" : ms.status === "active" ? "#bfdbfe" : "var(--border)"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", flexShrink: 0, boxShadow: ms.status === "active" ? "0 0 0 4px rgba(59,130,246,0.15)" : "none" }}>
                        {cfg.icon}
                      </div>

                      {/* Content */}
                      <div style={{ flex: 1, paddingBottom: "var(--space-4)", borderBottom: idx < activeInternship.milestones.length - 1 ? "1px solid var(--border-light)" : "none" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "var(--space-2)" }}>
                          <div>
                            <div style={{ fontWeight: 700, color: "var(--text-primary)", fontSize: "var(--text-sm)", marginBottom: 4 }}>{ms.title}</div>
                            <span style={{ padding: "2px 10px", borderRadius: "var(--radius-full)", fontSize: "11px", fontWeight: 700, background: cfg.bg, color: cfg.color }}>
                              {cfg.icon} {cfg.label}
                            </span>
                          </div>
                          <div style={{ textAlign: "right", flexShrink: 0 }}>
                            <div style={{ fontSize: "var(--text-xs)", color: "var(--text-light)", fontWeight: 600 }}>📅 Deadline</div>
                            <div style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: deadlineDays < 3 && ms.status !== "done" ? "var(--error)" : "var(--text-secondary)" }}>
                              {new Date(ms.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                              {deadlineDays > 0 && ms.status !== "done" && <span style={{ color: deadlineDays <= 3 ? "var(--error)" : "var(--text-muted)", fontSize: 10, display: "block" }}>({deadlineDays}d left)</span>}
                            </div>
                          </div>
                        </div>

                        <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", lineHeight: 1.6, marginBottom: "var(--space-3)" }}>{ms.desc}</p>

                        {/* Actions */}
                        {ms.status !== "done" && (
                          <div style={{ display: "flex", gap: "var(--space-2)" }}>
                            {isSubmitted ? (
                              <span style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--success)" }}>✓ Report Submitted</span>
                            ) : (
                              <>
                                <button className="btn btn-primary btn-sm" onClick={() => setUploadModal(ms)}>📤 Submit Report</button>
                                <button className="btn btn-ghost btn-sm">🔄 Update Progress</button>
                              </>
                            )}
                          </div>
                        )}
                        {ms.status === "done" && (
                          <span style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--success)" }}>✅ Milestone Completed</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Upload Report Modal */}
      {uploadModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: "var(--z-modal)", backdropFilter: "blur(4px)", padding: "var(--space-4)" }}>
          <div className="card animate-scale-in" style={{ maxWidth: 480, width: "100%" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "var(--space-5)" }}>
              <h3 style={{ fontFamily: "var(--font-display)" }}>📤 Submit Progress Report</h3>
              <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setUploadModal(null)}>✕</button>
            </div>
            <div style={{ padding: "var(--space-3) var(--space-4)", background: "var(--primary-ghost)", borderRadius: "var(--radius-md)", marginBottom: "var(--space-5)" }}>
              <div style={{ fontWeight: 700, color: "var(--primary)", fontSize: "var(--text-sm)" }}>{uploadModal.title}</div>
              <div style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>Deadline: {new Date(uploadModal.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
              {/* File Upload */}
              <div className="form-group">
                <label className="form-label">📄 Progress Report File <span style={{ color: "var(--error)" }}>*</span></label>
                <div style={{ border: `2px dashed ${reportFile ? "var(--success)" : "var(--border)"}`, borderRadius: "var(--radius-lg)", padding: "var(--space-5)", textAlign: "center", background: "var(--bg-light)", cursor: "pointer" }}
                  onClick={() => document.getElementById("report-file").click()}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "var(--primary-light)"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = reportFile ? "var(--success)" : "var(--border)"}>
                  <input id="report-file" type="file" accept=".pdf,.doc,.docx,.ppt,.pptx" onChange={e => setReportFile(e.target.files[0])} style={{ display: "none" }} />
                  {reportFile ? (
                    <>
                      <div style={{ fontSize: "1.5rem", marginBottom: "var(--space-2)" }}>📄</div>
                      <p style={{ fontWeight: 700, color: "var(--success)", fontSize: "var(--text-sm)" }}>{reportFile.name}</p>
                      <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>Click to change</p>
                    </>
                  ) : (
                    <>
                      <div style={{ fontSize: "1.5rem", marginBottom: "var(--space-2)" }}>📤</div>
                      <p style={{ fontWeight: 600, color: "var(--text-secondary)", fontSize: "var(--text-sm)" }}>Click to upload report</p>
                      <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>PDF, DOC, DOCX, PPT</p>
                    </>
                  )}
                </div>
              </div>
              {/* Note */}
              <div className="form-group">
                <label className="form-label">📝 Notes / Updates</label>
                <textarea className="form-input" rows={3} placeholder="Briefly describe your progress, challenges, and next steps…"
                  value={reportNote} onChange={e => setReportNote(e.target.value)} style={{ resize: "vertical" }} />
              </div>
            </div>
            <div style={{ display: "flex", gap: "var(--space-3)", justifyContent: "flex-end", marginTop: "var(--space-5)" }}>
              <button className="btn btn-ghost" onClick={() => setUploadModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => handleSubmitReport(uploadModal.id)}>🚀 Submit Report</button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div style={{ position: "fixed", bottom: "var(--space-6)", right: "var(--space-6)", background: "var(--text-primary)", color: "white", padding: "var(--space-3) var(--space-5)", borderRadius: "var(--radius-lg)", fontSize: "var(--text-sm)", fontWeight: 600, boxShadow: "var(--shadow-xl)", zIndex: "var(--z-toast)", animation: "fadeIn 0.3s ease" }}>
          {toast}
        </div>
      )}
    </div>
  );
};

export default Milestones;
