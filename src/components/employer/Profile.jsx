import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const ORG_TYPES   = ["Private Company","Public Sector","Non-Profit / NGO","Startup","Government","Educational Institution","Other"];
const INDUSTRIES  = ["Technology","Finance","Healthcare","Education","Manufacturing","Retail","Media","Consulting","Other"];

const SIDEBAR_ITEMS = [
  { icon: "🏠", label: "Dashboard",          to: "/employer/dashboard" },
  { icon: "➕", label: "Post Internship",    to: "/employer/post" },
  { icon: "💼", label: "Manage Internships", to: "/employer/internships" },
  { icon: "📋", label: "Applications",       to: "/employer/applications" },
  { icon: "📈", label: "Track Progress",     to: "/employer/progress" },
  { icon: "👤", label: "Profile",            to: "/employer/profile" },
];

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [editing, setEditing] = useState(false);
  const [saved, setSaved]     = useState(false);
  const [form, setForm]       = useState({
    companyName:  user?.companyName  || "TechNova Solutions",
    orgType:      user?.orgType      || "Private Company",
    industry:     user?.industry     || "Technology",
    website:      user?.website      || "https://technova.io",
    location:     user?.location     || "Bengaluru, India",
    contactEmail: user?.email        || "contact@technova.io",
    phone:        user?.phone        || "+91 98765 43210",
    about:        user?.about        || "TechNova Solutions is a leading software product company specialising in cloud-based enterprise solutions. We provide internship opportunities to passionate students who want to build real-world skills.",
  });

  const handle = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleLogout = () => { logout(); navigate("/login"); };

  const handleSave = (e) => {
    e.preventDefault();
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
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
            <h1 className="page-title">Employer Profile</h1>
            <p className="page-subtitle">Manage your organization's details and contact information.</p>
          </div>
          {!editing && (
            <button className="btn btn-primary" onClick={() => setEditing(true)}>
              ✏️ Edit Profile
            </button>
          )}
        </div>

        {/* Success Alert */}
        {saved && (
          <div className="alert alert-success" style={{ marginBottom: "var(--space-6)" }}>
            <span className="alert-icon">✅</span>
            Profile updated successfully!
          </div>
        )}

        <form onSubmit={handleSave} style={{ maxWidth: 800 }}>

          {/* ── Company Banner ── */}
          <div className="card" style={{
            background: "linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 100%)",
            marginBottom: "var(--space-6)", padding: "var(--space-8)", position: "relative", overflow: "hidden"
          }}>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.07) 0%, transparent 60%)", pointerEvents: "none" }} />
            <div style={{ display: "flex", alignItems: "center", gap: "var(--space-6)", position: "relative", zIndex: 1 }}>
              <div style={{
                width: 80, height: 80, borderRadius: "var(--radius-xl)",
                background: "rgba(255,255,255,0.15)", border: "2px solid rgba(255,255,255,0.25)",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2.5rem", flexShrink: 0
              }}>
                🏢
              </div>
              <div>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-2xl)", fontWeight: 800, color: "white", margin: "0 0 var(--space-1)" }}>
                  {form.companyName}
                </h2>
                <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "var(--text-sm)", color: "rgba(255,255,255,0.75)", display: "flex", alignItems: "center", gap: "4px" }}>
                    🏷️ {form.orgType}
                  </span>
                  <span style={{ fontSize: "var(--text-sm)", color: "rgba(255,255,255,0.75)", display: "flex", alignItems: "center", gap: "4px" }}>
                    📍 {form.location}
                  </span>
                  <span style={{ fontSize: "var(--text-sm)", color: "rgba(255,255,255,0.75)", display: "flex", alignItems: "center", gap: "4px" }}>
                    🌐 {form.industry}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ── Organisation Details ── */}
          <div className="card" style={{ marginBottom: "var(--space-6)" }}>
            <div className="card-header">
              <div className="card-title">🏢 Organisation Details</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-5)" }}>
              {[
                { label: "Company Name",       name: "companyName",  type: "text",   placeholder: "Company Name" },
                { label: "Website",            name: "website",      type: "url",    placeholder: "https://example.com" },
              ].map((f) => (
                <div key={f.name} className="form-group">
                  <label className="form-label">{f.label}</label>
                  {editing ? (
                    <input name={f.name} type={f.type} className="form-input"
                      placeholder={f.placeholder} value={form[f.name]} onChange={handle} />
                  ) : (
                    <p style={{ padding: "var(--space-3) var(--space-4)", background: "var(--bg-light)",
                      borderRadius: "var(--radius-md)", fontSize: "var(--text-sm)", color: "var(--text-primary)",
                      margin: 0, fontWeight: 500 }}>
                      {form[f.name] || "—"}
                    </p>
                  )}
                </div>
              ))}

              {/* Org Type */}
              <div className="form-group">
                <label className="form-label">Organisation Type</label>
                {editing ? (
                  <select name="orgType" className="form-input" value={form.orgType} onChange={handle} style={{ appearance: "none" }}>
                    {ORG_TYPES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                ) : (
                  <p style={{ padding: "var(--space-3) var(--space-4)", background: "var(--bg-light)",
                    borderRadius: "var(--radius-md)", fontSize: "var(--text-sm)", color: "var(--text-primary)", margin: 0, fontWeight: 500 }}>
                    {form.orgType}
                  </p>
                )}
              </div>

              {/* Industry */}
              <div className="form-group">
                <label className="form-label">Industry</label>
                {editing ? (
                  <select name="industry" className="form-input" value={form.industry} onChange={handle} style={{ appearance: "none" }}>
                    {INDUSTRIES.map((i) => <option key={i}>{i}</option>)}
                  </select>
                ) : (
                  <p style={{ padding: "var(--space-3) var(--space-4)", background: "var(--bg-light)",
                    borderRadius: "var(--radius-md)", fontSize: "var(--text-sm)", color: "var(--text-primary)", margin: 0, fontWeight: 500 }}>
                    {form.industry}
                  </p>
                )}
              </div>

              {/* Location */}
              <div className="form-group">
                <label className="form-label">Location</label>
                {editing ? (
                  <input name="location" type="text" className="form-input" placeholder="e.g. Bengaluru, India" value={form.location} onChange={handle} />
                ) : (
                  <p style={{ padding: "var(--space-3) var(--space-4)", background: "var(--bg-light)",
                    borderRadius: "var(--radius-md)", fontSize: "var(--text-sm)", color: "var(--text-primary)", margin: 0, fontWeight: 500 }}>
                    {form.location}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* ── Contact Info ── */}
          <div className="card" style={{ marginBottom: "var(--space-6)" }}>
            <div className="card-header">
              <div className="card-title">📞 Contact Information</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-5)" }}>
              {[
                { label: "Contact Email", name: "contactEmail", type: "email" },
                { label: "Phone Number", name: "phone",         type: "tel"   },
              ].map((f) => (
                <div key={f.name} className="form-group">
                  <label className="form-label">{f.label}</label>
                  {editing ? (
                    <input name={f.name} type={f.type} className="form-input" value={form[f.name]} onChange={handle} />
                  ) : (
                    <p style={{ padding: "var(--space-3) var(--space-4)", background: "var(--bg-light)",
                      borderRadius: "var(--radius-md)", fontSize: "var(--text-sm)", color: "var(--text-primary)", margin: 0, fontWeight: 500 }}>
                      {form[f.name] || "—"}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* ── About ── */}
          <div className="card" style={{ marginBottom: "var(--space-6)" }}>
            <div className="card-header">
              <div className="card-title">📝 About Organisation</div>
            </div>
            {editing ? (
              <textarea name="about" rows={5} className="form-input" style={{ resize: "vertical" }}
                placeholder="Short description of your company and activities…"
                value={form.about} onChange={handle} />
            ) : (
              <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)", lineHeight: 1.8, margin: 0 }}>
                {form.about}
              </p>
            )}
          </div>

          {/* Action Buttons */}
          {editing && (
            <div style={{ display: "flex", gap: "var(--space-4)" }}>
              <button id="profile-save" type="submit" className="btn btn-primary btn-lg">
                💾 Save Changes
              </button>
              <button type="button" className="btn btn-ghost btn-lg" onClick={() => setEditing(false)}>
                Cancel
              </button>
            </div>
          )}
        </form>
      </main>
    </div>
  );
};

export default Profile;
