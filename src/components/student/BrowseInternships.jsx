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

/* ── Mock Internships ────────────────────────────────────── */
const INTERNSHIPS = [
  {
    id: 1, title: "Frontend Developer Intern", company: "TechCorp Pvt. Ltd.",
    location: "Remote", duration: "3 Months", stipend: "₹15,000/mo",
    deadline: "2026-04-10", skills: ["React", "CSS", "JavaScript"],
    desc: "Build beautiful, responsive web interfaces using React and modern CSS frameworks. Work alongside senior engineers on real projects.",
    type: "Tech",
  },
  {
    id: 2, title: "Data Analyst Intern", company: "DataInsight Inc.",
    location: "On-site", duration: "6 Months", stipend: "₹20,000/mo",
    deadline: "2026-04-15", skills: ["Python", "SQL", "Tableau"],
    desc: "Analyse large datasets to extract business insights. You will work with Python, SQL, and BI tools to create dashboards and reports.",
    type: "Data",
  },
  {
    id: 3, title: "UI/UX Design Intern", company: "PixelCraft Studios",
    location: "Hybrid", duration: "3 Months", stipend: "₹12,000/mo",
    deadline: "2026-03-31", skills: ["Figma", "Prototyping", "User Research"],
    desc: "Design user-centric digital experiences. Create wireframes, prototypes, and conduct usability research.",
    type: "Design",
  },
  {
    id: 4, title: "Cloud Engineer Intern", company: "NovaTech Systems",
    location: "Remote", duration: "6 Months", stipend: "₹22,000/mo",
    deadline: "2026-04-30", skills: ["AWS", "Docker", "Linux"],
    desc: "Deploy and manage cloud infrastructure using AWS services. Gain hands-on experience with containerisation and DevOps pipelines.",
    type: "Tech",
  },
  {
    id: 5, title: "Machine Learning Intern", company: "AIVision Labs",
    location: "Remote", duration: "6 Months", stipend: "₹25,000/mo",
    deadline: "2026-05-01", skills: ["Python", "TensorFlow", "NLP"],
    desc: "Build and train ML models for computer vision and NLP tasks. Work with state-of-the-art deep learning architectures.",
    type: "Data",
  },
  {
    id: 6, title: "Marketing & Content Intern", company: "BrandBoost Agency",
    location: "On-site", duration: "3 Months", stipend: "₹8,000/mo",
    deadline: "2026-04-05", skills: ["Content Writing", "SEO", "Social Media"],
    desc: "Create compelling marketing content, manage social media accounts, and support SEO strategies for client campaigns.",
    type: "Marketing",
  },
  {
    id: 7, title: "Business Development Intern", company: "GreenLeaf Startups",
    location: "Hybrid", duration: "4 Months", stipend: "₹10,000/mo",
    deadline: "2026-04-20", skills: ["Communication", "Research", "Excel"],
    desc: "Identify new business opportunities, conduct market research, and assist in client acquisition strategies.",
    type: "Business",
  },
  {
    id: 8, title: "Cybersecurity Analyst Intern", company: "SecureNet Corp.",
    location: "On-site", duration: "3 Months", stipend: "₹18,000/mo",
    deadline: "2026-04-25", skills: ["Network Security", "Ethical Hacking", "SIEM"],
    desc: "Assist in monitoring security incidents, conducting vulnerability assessments, and supporting penetration testing activities.",
    type: "Tech",
  },
];

const LOCATION_ICON = { Remote: "🌐", "On-site": "🏢", Hybrid: "🔀" };

const formatLocation = (loc) => {
  if (!loc) return "";
  if (typeof loc === "string") return loc;
  if (loc.address) return loc.address;
  const parts = [loc.city, loc.state, loc.country].filter(Boolean);
  return parts.join(", ");
};
const LOCATION_COLOR = { Remote: "#eff6ff", "On-site": "#f0fdf4", Hybrid: "#fff7ed" };
const TYPE_COLORS = {
  Tech: { bg: "#eff6ff", color: "#1e3a8a" },
  Data: { bg: "#faf5ff", color: "#6b21a8" },
  Design: { bg: "#fff7ed", color: "#d97706" },
  Marketing: { bg: "#f0fdf4", color: "#065f46" },
  Business: { bg: "#fefce8", color: "#854d0e" },
};

/* ── Component ───────────────────────────────────────────── */
const BrowseInternships = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [locFilter, setLocFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [detailModal, setDetailModal] = useState(null);
  const [appliedIds, setAppliedIds] = useState([]);
  const [toast, setToast] = useState(null);

  const handleLogout = () => { logout(); navigate("/login"); };

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2500); };

  const handleApply = (internship) => {
    navigate(`/student/apply/${internship.id}`);
  };

  const filtered = INTERNSHIPS.filter(i =>
    (locFilter === "all" || i.location === locFilter) &&
    (typeFilter === "all" || i.type === typeFilter) &&
    (i.title.toLowerCase().includes(search.toLowerCase()) ||
     i.company.toLowerCase().includes(search.toLowerCase()) ||
     i.skills.some(s => s.toLowerCase().includes(search.toLowerCase())))
  );

  const daysLeft = (deadline) => {
    const diff = Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24));
    return diff;
  };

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

      {/* Main */}
      <main className="dashboard-content">
        <div className="page-header">
          <div>
            <h1 className="page-title">🔎 Browse Internships</h1>
            <p className="page-subtitle">Explore available internship opportunities and find the best match for your skills.</p>
          </div>
          <span style={{ padding: "var(--space-2) var(--space-4)", background: "var(--primary-ghost)", borderRadius: "var(--radius-full)", fontSize: "var(--text-sm)", fontWeight: 700, color: "var(--primary)", border: "1px solid var(--primary-lighter)" }}>
            {filtered.length} opportunities
          </span>
        </div>

        {/* Search + Filters */}
        <div className="card" style={{ padding: "var(--space-5)", marginBottom: "var(--space-6)" }}>
          <div style={{ display: "flex", gap: "var(--space-4)", alignItems: "center", flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 220, position: "relative" }}>
              <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}>🔍</span>
              <input className="form-input" value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search by title, company, or skill…" style={{ paddingLeft: "2.2rem" }} />
            </div>
            <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap" }}>
              {["all", "Remote", "On-site", "Hybrid"].map(loc => (
                <button key={loc} onClick={() => setLocFilter(loc)}
                  className={`btn btn-sm ${locFilter === loc ? "btn-primary" : "btn-ghost"}`}
                  style={{ textTransform: "capitalize" }}>
                  {loc === "all" ? "📍 All Locations" : `${LOCATION_ICON[loc]} ${loc}`}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap" }}>
              {["all", "Tech", "Data", "Design", "Marketing", "Business"].map(t => (
                <button key={t} onClick={() => setTypeFilter(t)}
                  className={`btn btn-sm ${typeFilter === t ? "btn-primary" : "btn-ghost"}`}>
                  {t === "all" ? "All Types" : t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔎</div>
            <h3>No internships found</h3>
            <p>Try adjusting your search criteria or filters.</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(340px,1fr))", gap: "var(--space-5)" }}>
            {filtered.map((inte, idx) => {
              const days = daysLeft(inte.deadline);
              const tc = TYPE_COLORS[inte.type] || { bg: "#f8fafc", color: "#334155" };
              const isApplied = appliedIds.includes(inte.id);
              return (
                      <div key={inte.id || inte._id || idx} className="card card-hover" style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)", position: "relative" }}>

                  {/* Header */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <span style={{ padding: "2px 10px", borderRadius: "var(--radius-full)", fontSize: "var(--text-xs)", fontWeight: 700, background: tc.bg, color: tc.color, display: "inline-block", marginBottom: "var(--space-2)" }}>
                        {inte.type}
                      </span>
                      <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: "var(--text-base)", color: "var(--text-primary)", lineHeight: 1.3, margin: 0 }}>
                        {inte.title}
                      </h3>
                      <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", margin: "4px 0 0" }}>🏢 {inte.company}</p>
                    </div>
                    {isApplied && (
                      <span style={{ padding: "3px 10px", borderRadius: "var(--radius-full)", fontSize: "var(--text-xs)", fontWeight: 700, background: "#f0fdf4", color: "#16a34a", flexShrink: 0 }}>✓ Applied</span>
                    )}
                  </div>

                  {/* Details Grid */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-2)" }}>
                      {[
                      { icon: LOCATION_ICON[typeof inte.location === 'string' ? inte.location : 'Remote'], label: "Location", val: formatLocation(inte.location) },
                      { icon: "⏱️", label: "Duration", val: inte.duration },
                      { icon: "💰", label: "Stipend", val: inte.stipend },
                      { icon: "📅", label: "Deadline", val: new Date(inte.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) },
                    ].map((d, i) => (
                      <div key={i} style={{ background: "var(--bg-light)", borderRadius: "var(--radius-md)", padding: "var(--space-2) var(--space-3)" }}>
                        <p style={{ fontSize: "var(--text-xs)", color: "var(--text-light)", margin: "0 0 2px", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600 }}>{d.label}</p>
                        <p style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--text-primary)", margin: 0 }}>{d.icon} {d.val}</p>
                      </div>
                    ))}
                  </div>

                  {/* Skills */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-1)" }}>
                    {inte.skills.map(skill => (
                      <span key={skill} className="tag" style={{ fontSize: "var(--text-xs)" }}>🔹 {skill}</span>
                    ))}
                  </div>

                  {/* Deadline warning */}
                  {days <= 7 && days > 0 && (
                    <div style={{ padding: "var(--space-2) var(--space-3)", background: "#fff7ed", borderRadius: "var(--radius-md)", fontSize: "var(--text-xs)", fontWeight: 700, color: "#d97706", border: "1px solid #fed7aa" }}>
                      ⚠️ Closes in {days} day{days !== 1 ? "s" : ""}!
                    </div>
                  )}
                  {days <= 0 && (
                    <div style={{ padding: "var(--space-2) var(--space-3)", background: "var(--error-light)", borderRadius: "var(--radius-md)", fontSize: "var(--text-xs)", fontWeight: 700, color: "#991b1b" }}>
                      ❌ Application closed
                    </div>
                  )}

                  {/* Actions */}
                  <div style={{ display: "flex", gap: "var(--space-2)", marginTop: "auto" }}>
                    <button className="btn btn-ghost btn-sm" style={{ flex: 1 }} onClick={() => setDetailModal(inte)}>
                      👁️ View Details
                    </button>
                    {!isApplied && days > 0 && (
                      <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={() => handleApply(inte)}>
                        📝 Apply Now
                      </button>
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
        <div style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: "var(--z-modal)", backdropFilter: "blur(4px)", padding: "var(--space-4)" }}>
          <div className="card animate-scale-in" style={{ maxWidth: 560, width: "100%", maxHeight: "85vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "var(--space-5)" }}>
              <div>
                <span style={{ padding: "2px 10px", borderRadius: "var(--radius-full)", fontSize: "var(--text-xs)", fontWeight: 700, background: TYPE_COLORS[detailModal.type]?.bg, color: TYPE_COLORS[detailModal.type]?.color, display: "inline-block", marginBottom: "var(--space-2)" }}>
                  {detailModal.type}
                </span>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)" }}>{detailModal.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "var(--text-sm)", marginTop: 4 }}>🏢 {detailModal.company}</p>
              </div>
              <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setDetailModal(null)}>✕</button>
            </div>

            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: "var(--space-5)" }}>{detailModal.desc}</p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-3)", marginBottom: "var(--space-5)" }}>
              {[
                [LOCATION_ICON[typeof detailModal.location === 'string' ? detailModal.location : 'Remote'] + " Location", formatLocation(detailModal.location)],
                ["⏱️ Duration", detailModal.duration],
                ["💰 Stipend", detailModal.stipend],
                ["📅 Deadline", new Date(detailModal.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })],
              ].map(([label, value]) => (
                <div key={label} style={{ padding: "var(--space-3) var(--space-4)", background: "var(--bg-light)", borderRadius: "var(--radius-md)" }}>
                  <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", fontWeight: 600, margin: "0 0 4px" }}>{label}</p>
                  <p style={{ fontSize: "var(--text-sm)", fontWeight: 700, color: "var(--text-primary)", margin: 0 }}>{value}</p>
                </div>
              ))}
            </div>

            <div style={{ marginBottom: "var(--space-5)" }}>
              <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "var(--space-2)" }}>Required Skills</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
                {detailModal.skills.map(s => <span key={s} className="tag">🔹 {s}</span>)}
              </div>
            </div>

            <div style={{ display: "flex", gap: "var(--space-3)", justifyContent: "flex-end" }}>
              <button className="btn btn-ghost" onClick={() => setDetailModal(null)}>Close</button>
              {!appliedIds.includes(detailModal.id) && (
                <button className="btn btn-primary" onClick={() => { setDetailModal(null); handleApply(detailModal); }}>
                  📝 Apply Now
                </button>
              )}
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

export default BrowseInternships;
