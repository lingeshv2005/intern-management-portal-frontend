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

const SKILLS_LIST = [
  "React", "JavaScript", "Python", "Figma", "Node.js", "SQL", "CSS", "Java", "C++", "Machine Learning", "Communication", "Leadership",
];

/* ── Component ───────────────────────────────────────────── */
const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [editing, setEditing] = useState(false);
  const [toast, setToast] = useState(null);

  const [profile, setProfile] = useState({
    name:        user?.name || "Priya Sharma",
    email:       user?.email || "priya.sharma@example.com",
    phone:       "+91 98765 43210",
    address:     "42, MG Road, Bengaluru, Karnataka - 560001",
    university:  "Indian Institute of Technology, Bombay",
    department:  "Computer Science & Engineering",
    year:        "3rd Year",
    gpa:         "8.7 / 10",
    skills:      ["React", "JavaScript", "Python", "Figma"],
    about:       "Passionate software engineering student with a keen interest in full-stack development and UI/UX design. Eager to apply academic knowledge in real-world environments.",
    resumeName:  "Priya_Sharma_Resume.pdf",
    resumeFile:  null,
    certificates: ["AWS Cloud Practitioner", "React Developer Certification"],
    linkedin:    "linkedin.com/in/priyasharma",
    github:      "github.com/priyasharma",
  });

  const [draft, setDraft] = useState({ ...profile });
  const [resumeFile, setResumeFile] = useState(null);
  const [certFile, setCertFile] = useState(null);

  const handleLogout = () => { logout(); navigate("/login"); };

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2500); };

  const toggleSkill = (skill) => {
    setDraft(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const handleSave = () => {
    const updatedProfile = { ...draft };
    if (resumeFile) updatedProfile.resumeName = resumeFile.name;
    if (certFile) updatedProfile.certificates = [...draft.certificates, certFile.name.replace(/\.[^/.]+$/, "")];
    setProfile(updatedProfile);
    setEditing(false);
    setResumeFile(null);
    setCertFile(null);
    showToast("✅ Profile saved successfully!");
  };

  const handleCancel = () => { setDraft({ ...profile }); setEditing(false); setResumeFile(null); };

  const data = editing ? draft : profile;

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
            <h1 className="page-title">👤 Student Profile</h1>
            <p className="page-subtitle">Manage your personal information, academic details, and documents.</p>
          </div>
          {!editing ? (
            <button className="btn btn-primary" onClick={() => setEditing(true)}>✏️ Edit Profile</button>
          ) : (
            <div style={{ display: "flex", gap: "var(--space-3)" }}>
              <button className="btn btn-ghost" onClick={handleCancel}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>💾 Save Changes</button>
            </div>
          )}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: "var(--space-6)", alignItems: "flex-start" }}>

          {/* ── Left: Avatar + Summary ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>

            {/* Avatar Card */}
            <div className="card" style={{ textAlign: "center", padding: "var(--space-8)" }}>
              <div style={{ width: 96, height: 96, borderRadius: "var(--radius-full)", background: "linear-gradient(135deg,#1e3a8a,#3b82f6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.5rem", margin: "0 auto var(--space-4)", boxShadow: "var(--shadow-md)" }}>
                🎓
              </div>
              <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 800, fontSize: "var(--text-lg)", marginBottom: 4 }}>{profile.name}</h3>
              <p style={{ fontSize: "var(--text-sm)", color: "var(--primary)", fontWeight: 600, marginBottom: 4 }}>{profile.department}</p>
              <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>{profile.university}</p>
              <div style={{ marginTop: "var(--space-4)", padding: "var(--space-3)", background: "var(--primary-ghost)", borderRadius: "var(--radius-md)" }}>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", fontWeight: 600 }}>GPA</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", fontWeight: 800, color: "var(--primary)" }}>{profile.gpa}</div>
              </div>
            </div>

            {/* Links */}
            <div className="card" style={{ padding: "var(--space-4)" }}>
              <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "var(--space-3)" }}>🔗 Links</p>
              {[["💼", profile.linkedin], ["🐱", profile.github]].map(([icon, link]) => (
                <div key={link} style={{ fontSize: "var(--text-sm)", color: "var(--primary)", fontWeight: 600, marginBottom: "var(--space-2)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {icon} {link}
                </div>
              ))}
            </div>

            {/* Documents */}
            <div className="card" style={{ padding: "var(--space-4)" }}>
              <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "var(--space-3)" }}>📄 Documents</p>
              <div style={{ padding: "var(--space-3)", background: "var(--primary-ghost)", borderRadius: "var(--radius-md)", marginBottom: "var(--space-3)", display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
                <span style={{ fontSize: "1.2rem" }}>📄</span>
                <div>
                  <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", fontWeight: 600, margin: 0 }}>Resume</p>
                  <p style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--primary)", margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 180 }}>{profile.resumeName}</p>
                </div>
              </div>
              {profile.certificates.map(cert => (
                <div key={cert} style={{ padding: "var(--space-2) var(--space-3)", background: "#f0fdf4", borderRadius: "var(--radius-md)", marginBottom: "var(--space-2)", display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
                  <span>🏆</span>
                  <span style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: "#065f46" }}>{cert}</span>
                </div>
              ))}
              {editing && (
                <button className="btn btn-ghost btn-sm" style={{ width: "100%", marginTop: "var(--space-2)" }}
                  onClick={() => document.getElementById("cert-upload").click()}>
                  <input id="cert-upload" type="file" style={{ display: "none" }} onChange={e => setCertFile(e.target.files[0])} />
                  ＋ Add Certificate
                </button>
              )}
            </div>
          </div>

          {/* ── Right: Edit / View Form ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>

            {/* Personal Details */}
            <div className="card">
              <div className="card-header">
                <div className="card-title">👤 Personal Details</div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }}>
                {[
                  { label: "Full Name",      field: "name",    type: "text" },
                  { label: "Email Address",  field: "email",   type: "email" },
                  { label: "Phone Number",   field: "phone",   type: "tel" },
                ].map(({ label, field, type }) => (
                  <div key={field} className="form-group">
                    <label className="form-label">{label}</label>
                    {editing
                      ? <input type={type} className="form-input" value={draft[field]} onChange={e => setDraft(p => ({ ...p, [field]: e.target.value }))} />
                      : <p style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--text-primary)", padding: "var(--space-3) var(--space-4)", background: "var(--bg-light)", borderRadius: "var(--radius-md)", margin: 0 }}>{profile[field]}</p>}
                  </div>
                ))}
                <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                  <label className="form-label">Address</label>
                  {editing
                    ? <input type="text" className="form-input" value={draft.address} onChange={e => setDraft(p => ({ ...p, address: e.target.value }))} />
                    : <p style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--text-primary)", padding: "var(--space-3) var(--space-4)", background: "var(--bg-light)", borderRadius: "var(--radius-md)", margin: 0 }}>{profile.address}</p>}
                </div>
              </div>
            </div>

            {/* Academic Details */}
            <div className="card">
              <div className="card-header">
                <div className="card-title">🎓 Academic Details</div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }}>
                {[
                  { label: "University / Institution", field: "university" },
                  { label: "Department",               field: "department" },
                  { label: "Year of Study",            field: "year" },
                  { label: "GPA / CGPA",               field: "gpa" },
                ].map(({ label, field }) => (
                  <div key={field} className="form-group">
                    <label className="form-label">{label}</label>
                    {editing
                      ? <input type="text" className="form-input" value={draft[field]} onChange={e => setDraft(p => ({ ...p, [field]: e.target.value }))} />
                      : <p style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--text-primary)", padding: "var(--space-3) var(--space-4)", background: "var(--bg-light)", borderRadius: "var(--radius-md)", margin: 0 }}>{profile[field]}</p>}
                  </div>
                ))}
              </div>
            </div>

            {/* About */}
            <div className="card">
              <div className="card-header">
                <div className="card-title">📝 About Me</div>
              </div>
              {editing
                ? <textarea className="form-input" rows={3} value={draft.about} onChange={e => setDraft(p => ({ ...p, about: e.target.value }))} style={{ resize: "vertical" }} />
                : <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)", lineHeight: 1.7, margin: 0 }}>{profile.about}</p>}
            </div>

            {/* Skills */}
            <div className="card">
              <div className="card-header">
                <div className="card-title">🔧 Skills</div>
                {editing && <span style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>Click to toggle</span>}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
                {editing
                  ? SKILLS_LIST.map(skill => (
                    <button key={skill} onClick={() => toggleSkill(skill)}
                      style={{ padding: "var(--space-2) var(--space-4)", borderRadius: "var(--radius-full)", fontSize: "var(--text-xs)", fontWeight: 700, cursor: "pointer", transition: "var(--transition-fast)", border: "2px solid", fontFamily: "var(--font-body)", background: draft.skills.includes(skill) ? "var(--primary)" : "var(--bg-light)", color: draft.skills.includes(skill) ? "white" : "var(--text-muted)", borderColor: draft.skills.includes(skill) ? "var(--primary)" : "var(--border)" }}>
                      {draft.skills.includes(skill) ? "✓ " : "+"}{skill}
                    </button>
                  ))
                  : profile.skills.map(skill => (
                    <span key={skill} style={{ padding: "var(--space-2) var(--space-4)", background: "var(--primary-ghost)", color: "var(--primary)", borderRadius: "var(--radius-full)", fontSize: "var(--text-xs)", fontWeight: 700, border: "1px solid var(--primary-lighter)" }}>
                      🔹 {skill}
                    </span>
                  ))}
              </div>
            </div>

            {/* Resume Update */}
            {editing && (
              <div className="card">
                <div className="card-header">
                  <div className="card-title">📄 Update Resume</div>
                </div>
                <div style={{ border: `2px dashed ${resumeFile ? "var(--success)" : "var(--border)"}`, borderRadius: "var(--radius-lg)", padding: "var(--space-6)", textAlign: "center", background: "var(--bg-light)", cursor: "pointer" }}
                  onClick={() => document.getElementById("resume-prof-upload").click()}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "var(--primary-light)"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = resumeFile ? "var(--success)" : "var(--border)"}>
                  <input id="resume-prof-upload" type="file" accept=".pdf,.doc,.docx" onChange={e => setResumeFile(e.target.files[0])} style={{ display: "none" }} />
                  {resumeFile
                    ? <><div style={{ fontSize: "1.5rem" }}>📄</div><p style={{ fontWeight: 700, color: "var(--success)", fontSize: "var(--text-sm)", marginTop: "var(--space-2)" }}>{resumeFile.name}</p></>
                    : <><div style={{ fontSize: "1.5rem" }}>📤</div><p style={{ fontWeight: 600, color: "var(--text-secondary)", fontSize: "var(--text-sm)", marginTop: "var(--space-2)" }}>Click to upload new resume</p><p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>Current: {profile.resumeName}</p></>}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {toast && (
        <div style={{ position: "fixed", bottom: "var(--space-6)", right: "var(--space-6)", background: "var(--text-primary)", color: "white", padding: "var(--space-3) var(--space-5)", borderRadius: "var(--radius-lg)", fontSize: "var(--text-sm)", fontWeight: 600, boxShadow: "var(--shadow-xl)", zIndex: "var(--z-toast)", animation: "fadeIn 0.3s ease" }}>
          {toast}
        </div>
      )}
    </div>
  );
};

export default Profile;
