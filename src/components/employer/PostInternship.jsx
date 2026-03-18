import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import axios from "../../api/axiosConfig";

const LOCATIONS   = ["Remote", "On-site", "Hybrid"];
const SKILLS_POOL = ["React", "Node.js", "Python", "SQL", "Figma", "AWS", "JavaScript", "TypeScript", "Java", "Machine Learning"];

const SIDEBAR_ITEMS = [
  { icon: "🏠", label: "Dashboard",          to: "/employer/dashboard" },
  { icon: "➕", label: "Post Internship",    to: "/employer/post" },
  { icon: "💼", label: "Manage Internships", to: "/employer/internships" },
  { icon: "📋", label: "Applications",       to: "/employer/applications" },
  { icon: "📈", label: "Track Progress",     to: "/employer/progress" },
  { icon: "👤", label: "Profile",            to: "/employer/profile" },
];

const INIT = {
  title: "", description: "", location: "",
  duration: "", stipend: "", skills: [],
  positions: "", deadline: "",
};

const PostInternship = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(INIT);
  const [skillInput, setSkillInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  const handleLogout = () => { logout(); navigate("/login"); };

  const handle = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const addSkill = (skill) => {
    const s = skill.trim();
    if (s && !form.skills.includes(s)) {
      setForm((prev) => ({ ...prev, skills: [...prev.skills, s] }));
    }
    setSkillInput("");
  };

  const removeSkill = (skill) =>
    setForm((prev) => ({ ...prev, skills: prev.skills.filter((s) => s !== skill) }));

  const validate = () => {
    const e = {};
    if (!form.title.trim())        e.title       = "Internship title is required.";
    if (!form.description.trim())  e.description = "Description is required.";
    if (!form.location)            e.location    = "Please select a location type.";
    if (!form.duration.trim())     e.duration    = "Duration is required.";
    if (!form.positions || +form.positions < 1) e.positions = "Enter a valid number of positions.";
    if (!form.deadline)            e.deadline    = "Application deadline is required.";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      const modeMap = { Remote: "online", "On-site": "offline", Hybrid: "hybrid" };
      const payload = {
        title: form.title,
        description: form.description,
        mode: modeMap[form.location] || "online",
        location: { address: form.location },
        startDate: new Date().toISOString(),
        registerEndDate: form.deadline || new Date().toISOString(),
        endDate: form.deadline || new Date().toISOString(),
        stipend: Number(String(form.stipend).replace(/[^0-9.-]+/g, "")) || 0,
        skillsRequired: form.skills,
        eligibility: "",
        maxApplicants: form.positions || 1
      };

      const employeeId = user?.id || user?._id || localStorage.getItem("user") && JSON.parse(localStorage.getItem("user")).id;
      await axios.post(`/interns/internship/${employeeId}`, payload);
      setLoading(false);
      setSuccess(true);
    } catch (err) {
      setLoading(false);
      setErrors({ form: err.response?.data?.message || err.message });
    }
  };

  if (success) {
    return (
      <div className="dashboard-layout">
        <aside className="sidebar">
          <div className="sidebar-brand">
            <span style={{ fontSize: "1.5rem" }}>🎓</span>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--primary)" }}>InternPortal</span>
          </div>
          <nav className="sidebar-nav" style={{ marginTop: "var(--space-6)" }}>
            {SIDEBAR_ITEMS.map((item) => (
              <Link key={item.to} to={item.to} className="sidebar-nav-item">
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
        <main className="dashboard-content" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div className="card animate-scale-in" style={{ maxWidth: 480, textAlign: "center", padding: "var(--space-12)" }}>
            <div style={{ fontSize: "4rem", marginBottom: "var(--space-4)", animation: "float 3s ease-in-out infinite" }}>🎉</div>
            <h2 className="page-title" style={{ marginBottom: "var(--space-3)" }}>Internship Published!</h2>
            <p style={{ color: "var(--text-muted)", marginBottom: "var(--space-8)", fontSize: "var(--text-sm)" }}>
              <strong style={{ color: "var(--primary)" }}>"{form.title}"</strong> has been successfully posted and is now live.
            </p>
            <div style={{ display: "flex", gap: "var(--space-3)", justifyContent: "center" }}>
              <button className="btn btn-primary" onClick={() => { setForm(INIT); setSuccess(false); }}>
                ➕ Post Another
              </button>
              <Link to="/employer/internships" className="btn btn-secondary">
                💼 Manage Internships
              </Link>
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
            <h1 className="page-title">Post New Internship</h1>
            <p className="page-subtitle">Create and publish a new internship opportunity for students.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate style={{ maxWidth: 800 }}>

          {/* Section: Basic Info */}
          <div className="card" style={{ marginBottom: "var(--space-6)" }}>
            <div className="card-header">
              <div className="card-title">📄 Basic Information</div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
              {/* Title */}
              <div className="form-group">
                <label className="form-label">Internship Title *</label>
                <input name="title" type="text" className={`form-input${errors.title ? " border-error" : ""}`}
                  placeholder="e.g. Frontend Developer Intern" value={form.title} onChange={handle} />
                {errors.title && <span style={{ color: "var(--error)", fontSize: "var(--text-xs)" }}>{errors.title}</span>}
              </div>

              {/* Description */}
              <div className="form-group">
                <label className="form-label">Description *</label>
                <textarea name="description" rows={4} className={`form-input${errors.description ? " border-error" : ""}`}
                  placeholder="Describe the role, responsibilities, and requirements…"
                  value={form.description} onChange={handle}
                  style={{ resize: "vertical", minHeight: 100 }} />
                {errors.description && <span style={{ color: "var(--error)", fontSize: "var(--text-xs)" }}>{errors.description}</span>}
              </div>

              {/* Location + Duration */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }}>
                <div className="form-group">
                  <label className="form-label">Location *</label>
                  <select name="location" className={`form-input${errors.location ? " border-error" : ""}`}
                    value={form.location} onChange={handle} style={{ appearance: "none" }}>
                    <option value="">Select type</option>
                    {LOCATIONS.map((l) => <option key={l} value={l}>{l}</option>)}
                  </select>
                  {errors.location && <span style={{ color: "var(--error)", fontSize: "var(--text-xs)" }}>{errors.location}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Duration *</label>
                  <input name="duration" type="text" className={`form-input${errors.duration ? " border-error" : ""}`}
                    placeholder="e.g. 3 Months" value={form.duration} onChange={handle} />
                  {errors.duration && <span style={{ color: "var(--error)", fontSize: "var(--text-xs)" }}>{errors.duration}</span>}
                </div>
              </div>

              {/* Stipend + Positions */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }}>
                <div className="form-group">
                  <label className="form-label">
                    Stipend <span style={{ color: "var(--text-light)", fontWeight: 400, fontSize: "var(--text-xs)" }}>(optional)</span>
                  </label>
                  <input name="stipend" type="text" className="form-input"
                    placeholder="e.g. ₹15,000/month or Unpaid" value={form.stipend} onChange={handle} />
                </div>
                <div className="form-group">
                  <label className="form-label">Number of Positions *</label>
                  <input name="positions" type="number" min={1} className={`form-input${errors.positions ? " border-error" : ""}`}
                    placeholder="e.g. 5" value={form.positions} onChange={handle} />
                  {errors.positions && <span style={{ color: "var(--error)", fontSize: "var(--text-xs)" }}>{errors.positions}</span>}
                </div>
              </div>

              {/* Deadline */}
              <div className="form-group" style={{ maxWidth: 300 }}>
                <label className="form-label">Application Deadline *</label>
                <input name="deadline" type="date" className={`form-input${errors.deadline ? " border-error" : ""}`}
                  value={form.deadline} onChange={handle} />
                {errors.deadline && <span style={{ color: "var(--error)", fontSize: "var(--text-xs)" }}>{errors.deadline}</span>}
              </div>
            </div>
          </div>

          {/* Section: Skills */}
          <div className="card" style={{ marginBottom: "var(--space-6)" }}>
            <div className="card-header">
              <div className="card-title">🛠️ Required Skills</div>
            </div>

            {/* Quick-add chips */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)", marginBottom: "var(--space-4)" }}>
              {SKILLS_POOL.map((s) => (
                <button key={s} type="button"
                  className={`tag${form.skills.includes(s) ? " btn-primary" : ""}`}
                  style={{ cursor: "pointer", ...(form.skills.includes(s) ? { background: "var(--primary)", color: "white", border: "none" } : {}) }}
                  onClick={() => form.skills.includes(s) ? removeSkill(s) : addSkill(s)}>
                  {form.skills.includes(s) ? "✔ " : "+ "}{s}
                </button>
              ))}
            </div>

            {/* Custom skill input */}
            <div style={{ display: "flex", gap: "var(--space-3)" }}>
              <input type="text" className="form-input" placeholder="Add a custom skill…"
                value={skillInput} onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addSkill(skillInput); } }} />
              <button type="button" className="btn btn-secondary"
                onClick={() => addSkill(skillInput)}>Add</button>
            </div>

            {/* Selected skills */}
            {form.skills.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)", marginTop: "var(--space-4)" }}>
                {form.skills.map((s) => (
                  <span key={s} className="badge badge-primary" style={{ cursor: "default" }}>
                    {s}
                    <button type="button" onClick={() => removeSkill(s)}
                      style={{ marginLeft: "4px", background: "none", border: "none", cursor: "pointer", color: "var(--primary)", fontSize: "0.8rem", padding: 0 }}>
                      ✕
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Submit */}
          <div style={{ display: "flex", gap: "var(--space-4)" }}>
            <button id="post-internship-submit" type="submit"
              className={`btn btn-primary btn-lg${loading ? " btn-loading" : ""}`}
              disabled={loading} style={{ minWidth: 200 }}>
              {loading ? "" : "🚀 Publish Internship"}
            </button>
            <button type="button" className="btn btn-ghost btn-lg" onClick={() => setForm(INIT)}>
              Reset
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default PostInternship;
