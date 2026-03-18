import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

/* ── Sidebar ─────────────────────────────────────────────── */
const SIDEBAR_ITEMS = [
  { icon: "🏠", label: "Dashboard",          to: "/student/dashboard" },
  { icon: "🔎", label: "Browse Internships", to: "/student/browse" },
  { icon: "📋", label: "My Applications",    to: "/student/applications" },
  { icon: "📈", label: "Progress",           to: "/student/milestones" },
  { icon: "👤", label: "Profile",            to: "/student/profile" },
];

/* ── Mock Internship Data (keyed by id) ──────────────────── */
const INTERNSHIPS = {
  1: { id: 1, title: "Frontend Developer Intern", company: "TechCorp Pvt. Ltd.", location: "Remote",  duration: "3 Months", stipend: "₹15,000/mo", deadline: "2026-04-10", skills: ["React", "CSS", "JavaScript"], desc: "Build beautiful, responsive web interfaces using React and modern CSS frameworks. Work alongside senior engineers on real client-facing projects.", requirements: "Basic knowledge of HTML, CSS, and JavaScript. Prior exposure to React is a plus. Good communication skills and ability to work in an Agile team." },
  2: { id: 2, title: "Data Analyst Intern", company: "DataInsight Inc.",     location: "On-site", duration: "6 Months", stipend: "₹20,000/mo", deadline: "2026-04-15", skills: ["Python", "SQL", "Tableau"],          desc: "Analyse large datasets to extract business insights. You will work with Python, SQL, and BI tools.",                                             requirements: "Knowledge of Python or R for data analysis. Familiarity with SQL databases. Strong analytical thinking and problem-solving abilities." },
  3: { id: 3, title: "UI/UX Design Intern",   company: "PixelCraft Studios",  location: "Hybrid",  duration: "3 Months", stipend: "₹12,000/mo", deadline: "2026-03-31", skills: ["Figma", "Prototyping", "User Research"], desc: "Design user-centric digital experiences. Create wireframes, prototypes, and conduct usability research.",                                          requirements: "Proficiency in Figma or Adobe XD. Understanding of UX principles. Portfolio of previous design work is required." },
  default: { id: 0, title: "Software Engineer Intern", company: "Generic Tech Co.", location: "Remote", duration: "3 Months", stipend: "₹10,000/mo", deadline: "2026-05-01", skills: ["Problem Solving", "Communication"], desc: "A general internship opportunity to gain industry experience.", requirements: "Strong fundamentals in any programming language. Willingness to learn and adapt." },
};

/* ── Component ───────────────────────────────────────────── */
const ApplyInternship = () => {
  const { id } = useParams();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const internship = INTERNSHIPS[id] || INTERNSHIPS.default;

  const [form, setForm] = useState({
    coverLetter: "",
    resumeFile: null,
    resumeName: "",
    additionalDocs: [],
    additionalDocNames: [],
    agreeTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogout = () => { logout(); navigate("/login"); };

  const handleResumeChange = (e) => {
    const file = e.target.files[0];
    if (file) setForm(p => ({ ...p, resumeFile: file, resumeName: file.name }));
  };

  const handleAdditionalDocs = (e) => {
    const files = Array.from(e.target.files);
    setForm(p => ({ ...p, additionalDocs: files, additionalDocNames: files.map(f => f.name) }));
  };

  const validate = () => {
    const errs = {};
    if (!form.coverLetter.trim() || form.coverLetter.trim().length < 50) errs.coverLetter = "Please write at least 50 characters.";
    if (!form.resumeFile) errs.resume = "Please upload your resume.";
    if (!form.agreeTerms) errs.terms = "You must agree to the terms.";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1500);
  };

  if (submitted) {
    return (
      <div className="dashboard-layout">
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
        <main className="dashboard-content">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "70vh" }}>
            <div className="card animate-scale-in" style={{ maxWidth: 480, width: "100%", textAlign: "center", padding: "var(--space-12)" }}>
              <div style={{ fontSize: "4rem", marginBottom: "var(--space-4)" }}>🎉</div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", marginBottom: "var(--space-3)", color: "var(--success)" }}>Application Submitted!</h2>
              <p style={{ color: "var(--text-muted)", fontSize: "var(--text-base)", marginBottom: "var(--space-8)", lineHeight: 1.7 }}>
                Your application for <strong style={{ color: "var(--text-primary)" }}>{internship.title}</strong> at <strong style={{ color: "var(--primary)" }}>{internship.company}</strong> has been successfully submitted. We'll notify you of any updates.
              </p>
              <div style={{ display: "flex", gap: "var(--space-3)", justifyContent: "center" }}>
                <Link to="/student/applications" className="btn btn-primary">📋 View My Applications</Link>
                <Link to="/student/browse" className="btn btn-ghost">🔎 Browse More</Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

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
            <button className="btn btn-ghost btn-sm" style={{ marginBottom: "var(--space-3)" }} onClick={() => navigate(-1)}>
              ← Back
            </button>
            <h1 className="page-title">📝 Apply for Internship</h1>
            <p className="page-subtitle">Submit your application and required documents for this opportunity.</p>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "var(--space-6)", alignItems: "flex-start" }}>

          {/* ── Internship Info Panel ── */}
          <div>
            <div className="card" style={{ borderTop: "4px solid var(--primary)", marginBottom: "var(--space-4)" }}>
              <div style={{ marginBottom: "var(--space-4)" }}>
                <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: "var(--text-lg)", color: "var(--text-primary)", marginBottom: "var(--space-1)" }}>{internship.title}</h3>
                <p style={{ color: "var(--primary)", fontWeight: 600, fontSize: "var(--text-sm)" }}>🏢 {internship.company}</p>
              </div>
              {[
                ["📍", "Location", internship.location],
                ["⏱️", "Duration", internship.duration],
                ["💰", "Stipend",  internship.stipend],
                ["📅", "Deadline", new Date(internship.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })],
              ].map(([icon, label, value]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "var(--space-2) 0", borderBottom: "1px solid var(--border-light)" }}>
                  <span style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", fontWeight: 600 }}>{icon} {label}</span>
                  <span style={{ fontSize: "var(--text-xs)", fontWeight: 700, color: "var(--text-primary)" }}>{value}</span>
                </div>
              ))}
              <div style={{ marginTop: "var(--space-4)" }}>
                <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "var(--space-2)" }}>Skills Required</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-1)" }}>
                  {internship.skills.map(s => <span key={s} className="tag" style={{ fontSize: "11px" }}>🔹 {s}</span>)}
                </div>
              </div>
            </div>

            <div className="card">
              <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "var(--space-3)" }}>Description</p>
              <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)", lineHeight: 1.7, margin: 0 }}>{internship.desc}</p>
              <div style={{ marginTop: "var(--space-4)", paddingTop: "var(--space-4)", borderTop: "1px solid var(--border-light)" }}>
                <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "var(--space-3)" }}>Requirements</p>
                <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)", lineHeight: 1.7, margin: 0 }}>{internship.requirements}</p>
              </div>
            </div>
          </div>

          {/* ── Application Form ── */}
          <div className="card">
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-xl)", marginBottom: "var(--space-2)" }}>Your Application</h3>
            <p style={{ fontSize: "var(--text-sm)", color: "var(--text-muted)", marginBottom: "var(--space-6)" }}>Fill in the details below and attach your documents to complete your application.</p>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>

              {/* Resume Upload */}
              <div className="form-group">
                <label className="form-label">📄 Resume / CV <span style={{ color: "var(--error)" }}>*</span></label>
                <div style={{
                  border: `2px dashed ${errors.resume ? "var(--error)" : "var(--border)"}`,
                  borderRadius: "var(--radius-lg)", padding: "var(--space-6)",
                  textAlign: "center", transition: "var(--transition-fast)",
                  background: form.resumeName ? "var(--primary-ghost)" : "var(--bg-light)",
                  cursor: "pointer"
                }}
                  onClick={() => document.getElementById("resume-upload").click()}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "var(--primary-light)"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = errors.resume ? "var(--error)" : "var(--border)"}>
                  <input id="resume-upload" type="file" accept=".pdf,.doc,.docx" onChange={handleResumeChange} style={{ display: "none" }} />
                  {form.resumeName ? (
                    <>
                      <div style={{ fontSize: "2rem", marginBottom: "var(--space-2)" }}>📄</div>
                      <p style={{ fontWeight: 700, color: "var(--primary)", fontSize: "var(--text-sm)" }}>{form.resumeName}</p>
                      <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>Click to change file</p>
                    </>
                  ) : (
                    <>
                      <div style={{ fontSize: "2rem", marginBottom: "var(--space-2)" }}>📤</div>
                      <p style={{ fontWeight: 600, color: "var(--text-secondary)", fontSize: "var(--text-sm)" }}>Click to upload your resume</p>
                      <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>PDF, DOC, DOCX — max 5MB</p>
                    </>
                  )}
                </div>
                {errors.resume && <p style={{ fontSize: "var(--text-xs)", color: "var(--error)", fontWeight: 600 }}>⚠️ {errors.resume}</p>}
              </div>

              {/* Cover Letter */}
              <div className="form-group">
                <label className="form-label">
                  ✍️ Cover Letter / Statement of Interest <span style={{ color: "var(--error)" }}>*</span>
                </label>
                <textarea
                  className="form-input"
                  rows={6}
                  placeholder="Tell the employer why you are interested in this internship, what skills you bring, and what you hope to learn…"
                  value={form.coverLetter}
                  onChange={e => { setForm(p => ({ ...p, coverLetter: e.target.value })); setErrors(p => ({ ...p, coverLetter: "" })); }}
                  style={{ resize: "vertical", borderColor: errors.coverLetter ? "var(--error)" : undefined }}
                />
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  {errors.coverLetter
                    ? <p style={{ fontSize: "var(--text-xs)", color: "var(--error)", fontWeight: 600 }}>⚠️ {errors.coverLetter}</p>
                    : <span />}
                  <p style={{ fontSize: "var(--text-xs)", color: "var(--text-light)" }}>{form.coverLetter.length} characters</p>
                </div>
              </div>

              {/* Additional Documents */}
              <div className="form-group">
                <label className="form-label">📎 Additional Documents <span style={{ color: "var(--text-light)", fontWeight: 400 }}>(Optional)</span></label>
                <div style={{
                  border: "2px dashed var(--border)", borderRadius: "var(--radius-lg)",
                  padding: "var(--space-5)", textAlign: "center",
                  background: "var(--bg-light)", cursor: "pointer"
                }}
                  onClick={() => document.getElementById("additional-upload").click()}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "var(--primary-light)"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}>
                  <input id="additional-upload" type="file" multiple accept=".pdf,.doc,.docx,.png,.jpg" onChange={handleAdditionalDocs} style={{ display: "none" }} />
                  {form.additionalDocNames.length > 0 ? (
                    <div>
                      {form.additionalDocNames.map(n => (
                        <p key={n} style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--primary)", margin: "2px 0" }}>📄 {n}</p>
                      ))}
                      <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)", marginTop: "var(--space-2)" }}>Click to change</p>
                    </div>
                  ) : (
                    <>
                      <div style={{ fontSize: "1.5rem", marginBottom: "var(--space-2)" }}>📎</div>
                      <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)", fontWeight: 600 }}>Certificates, portfolio, or other supporting documents</p>
                      <p style={{ fontSize: "var(--text-xs)", color: "var(--text-muted)" }}>Multiple files allowed</p>
                    </>
                  )}
                </div>
              </div>

              {/* Terms */}
              <label style={{ display: "flex", alignItems: "flex-start", gap: "var(--space-3)", cursor: "pointer" }}>
                <input type="checkbox" checked={form.agreeTerms}
                  onChange={e => { setForm(p => ({ ...p, agreeTerms: e.target.checked })); setErrors(p => ({ ...p, terms: "" })); }}
                  style={{ marginTop: 3, accentColor: "var(--primary)", width: 16, height: 16 }} />
                <span style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                  I confirm that all information provided is accurate and I agree to the platform's <strong style={{ color: "var(--primary)" }}>Terms & Conditions</strong>.
                </span>
              </label>
              {errors.terms && <p style={{ fontSize: "var(--text-xs)", color: "var(--error)", fontWeight: 600 }}>⚠️ {errors.terms}</p>}

              {/* Submit */}
              <div style={{ display: "flex", gap: "var(--space-3)", paddingTop: "var(--space-2)" }}>
                <button type="button" className="btn btn-ghost" onClick={() => navigate(-1)}>Cancel</button>
                <button type="submit" className={`btn btn-primary btn-lg ${loading ? "btn-loading" : ""}`} style={{ flex: 1 }} disabled={loading}>
                  {loading ? "" : "🚀 Submit Application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ApplyInternship;
