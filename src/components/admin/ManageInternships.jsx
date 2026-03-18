import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import axios from "../../api/axiosConfig";

/* ── Sidebar ─────────────────────────────────────────────── */
const SIDEBAR_ITEMS = [
  { icon: "👑", label: "Dashboard",          to: "/admin/dashboard" },
  { icon: "👥", label: "Manage Users",       to: "/admin/users" },
  { icon: "💼", label: "Manage Internships", to: "/admin/internships" },
  { icon: "✅", label: "Approvals",          to: "/admin/approvals" },
  { icon: "📊", label: "Reports",            to: "/admin/reports" },
];

/* (Data loaded from API) */

// map internship `mode` to a small icon
const LOC_ICON = { online: "🌐", offline: "🏢", hybrid: "🔀" };

const formatLocation = (loc) => {
  if (!loc) return "";
  if (typeof loc === "string") return loc;
  if (loc.address) return loc.address;
  const parts = [loc.city, loc.state, loc.country].filter(Boolean);
  return parts.join(", ");
};

/* ── Component ───────────────────────────────────────────── */
const ManageInternships = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [internships, setInternships] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [removeId, setRemoveId] = useState(null);
  const [editModal, setEditModal] = useState(null);
  const [detailModal, setDetailModal] = useState(null);

  const handleLogout = () => { logout(); navigate("/login"); };

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await axios.get("/interns");
        setInternships(data.internships || []);
      } catch (err) {
        console.error("Failed to load internships", err);
      }
    };
    load();
  }, []);

  const toggleStatus = async (id) => {
    try {
      const target = internships.find(i => (i._id || i.id) === id);
      if (!target) return;
      const newStatus = target.status === "active" ? "disabled" : "active";
      await axios.put(`/interns/${id}`, { status: newStatus });
      setInternships(prev => prev.map(i => (i._id === id || i.id === id) ? { ...i, status: newStatus } : i));
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemove = async (id) => {
    try {
      await axios.delete(`/interns/${id}`);
      setInternships(prev => prev.filter(i => (i._id || i.id) !== id));
      setRemoveId(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditSave = async (updated) => {
    try {
      const id = updated._id || updated.id;
      const { data } = await axios.put(`/interns/${id}`, updated);
      setInternships(prev => prev.map(i => (i._id === id || i.id === id) ? data.internship || data : i));
      setEditModal(null);
    } catch (err) {
      console.error(err);
    }
  };

  const counts = {
    all:      internships.length,
    active:   internships.filter(i => i.status === "active").length,
    closed:   internships.filter(i => i.status === "closed").length,
    disabled: internships.filter(i => i.status === "disabled").length,
  };

  const filtered = internships.filter(i =>
    (filter === "all" || i.status === filter) &&
    (i.title?.toLowerCase().includes(search.toLowerCase()) ||
     (i.company || "").toLowerCase().includes(search.toLowerCase()))
  );

  const statusStyle = {
    active:   { bg:"var(--primary-ghost)", color:"var(--primary)" },
    closed:   { bg:"#f3e8ff",             color:"#6b21a8" },
    disabled: { bg:"var(--error-light)",  color:"#991b1b" },
  };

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
            <h1 className="page-title">💼 Manage Internships</h1>
            <p className="page-subtitle">Oversee all internship opportunities posted on the platform.</p>
          </div>
        </div>

        {/* Stats Row */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"var(--space-4)", marginBottom:"var(--space-6)" }}>
          {[
            { label:"Total",    value:counts.all,      icon:"📋", bg:"#eff6ff", color:"#1e3a8a" },
            { label:"Active",   value:counts.active,   icon:"✅", bg:"#f0fdf4", color:"#16a34a" },
            { label:"Closed",   value:counts.closed,   icon:"🔒", bg:"#faf5ff", color:"#6b21a8" },
            { label:"Disabled", value:counts.disabled, icon:"⛔", bg:"#fef2f2", color:"#dc2626" },
          ].map((s, i) => (
            <div key={i} className="card" style={{ textAlign:"center", padding:"var(--space-4)" }}>
              <div style={{ fontSize:"1.5rem", marginBottom:"var(--space-1)" }}>{s.icon}</div>
              <div style={{ fontFamily:"var(--font-display)", fontSize:"var(--text-2xl)", fontWeight:800, color:s.color }}>{s.value}</div>
              <div style={{ fontSize:"var(--text-xs)", color:"var(--text-muted)", fontWeight:600 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Search + Filter */}
        <div style={{ display:"flex", gap:"var(--space-4)", alignItems:"center", marginBottom:"var(--space-5)", flexWrap:"wrap" }}>
          <div style={{ flex:1, minWidth:200, position:"relative" }}>
            <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", fontSize:"1rem" }}>🔍</span>
            <input className="form-input" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search by title or company…"
              style={{ paddingLeft:"2.2rem" }} />
          </div>
          <div className="tabs" style={{ margin:0, border:"none", gap:"var(--space-1)" }}>
            {["all","active","closed","disabled"].map(f => (
              <button key={f} className={`tab-btn${filter === f ? " active" : ""}`}
                onClick={() => setFilter(f)} style={{ textTransform:"capitalize" }}>
                {f} ({counts[f] ?? filtered.length})
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">💼</div>
            <h3>No internships found</h3>
            <p>Try changing the filter or search term.</p>
          </div>
        ) : (
          <div className="card" style={{ padding:0 }}>
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Internship</th>
                    <th>Company</th>
                    <th>Location</th>
                    <th>Duration</th>
                    <th>Deadline</th>
                    <th>Apps</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((inte, idx) => {
                    const ss = statusStyle[inte.status] || statusStyle.active;
                    return (
                                  <tr key={inte._id || inte.id || idx}>
                                    <td style={{ color:"var(--text-light)", fontWeight:600 }}>{idx + 1}</td>
                        <td>
                          <div style={{ fontWeight:700, color:"var(--text-primary)", fontSize:"var(--text-sm)" }}>{inte.title}</div>
                        </td>
                                    <td style={{ fontWeight:500 }}>{LOC_ICON[inte.mode] || "🏢"} {inte.company}</td>
                                    <td><span className="tag">{formatLocation(inte.location)}</span></td>
                        <td>{inte.duration}</td>
                        <td>
                          <span style={{ fontSize:"var(--text-xs)", color:"var(--text-muted)" }}>
                            {new Date(inte.deadline).toLocaleDateString("en-IN", { day:"numeric", month:"short", year:"numeric" })}
                          </span>
                        </td>
                        <td>
                          <span style={{ fontWeight:700, color:"var(--primary-light)" }}>{inte.apps}</span>
                        </td>
                        <td>
                          <span style={{ padding:"3px 10px", borderRadius:"var(--radius-full)", fontSize:"var(--text-xs)", fontWeight:700, background:ss.bg, color:ss.color, textTransform:"capitalize" }}>
                            {inte.status}
                          </span>
                        </td>
                        <td>
                          <div style={{ display:"flex", gap:"var(--space-1)" }}>
                            <button className="btn btn-ghost btn-sm" onClick={() => setDetailModal(inte)} title="View Details">👁️</button>
                            <button className="btn btn-secondary btn-sm" onClick={() => setEditModal({...inte})} title="Edit">✏️</button>
                            <button className={`btn btn-sm ${inte.status === "active" ? "btn-ghost" : "btn-accent"}`}
                              onClick={() => toggleStatus(inte._id || inte.id)}
                              title={inte.status === "active" ? "Disable" : "Enable"}>
                              {inte.status === "active" ? "⛔" : "✅"}
                            </button>
                            <button className="btn btn-danger btn-sm" onClick={() => setRemoveId(inte._id || inte.id)} title="Remove">🗑️</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* ── View Details Modal ── */}
      {detailModal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(15,23,42,0.55)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:"var(--z-modal)", backdropFilter:"blur(4px)", padding:"var(--space-4)" }}>
          <div className="card animate-scale-in" style={{ maxWidth:500, width:"100%" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"var(--space-5)" }}>
              <h3 style={{ fontFamily:"var(--font-display)" }}>Internship Details</h3>
              <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setDetailModal(null)}>✕</button>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:"var(--space-3)" }}>
              {[
                ["Title",    detailModal.title],
                ["Company",  detailModal.company],
                ["Location", formatLocation(detailModal.location)],
                ["Duration", detailModal.duration],
                ["Deadline", new Date(detailModal.deadline).toLocaleDateString("en-IN", { day:"numeric", month:"long", year:"numeric" })],
                ["Applications", String(detailModal.apps)],
                ["Status",   detailModal.status.toUpperCase()],
              ].map(([label, value]) => (
                <div key={label} style={{ display:"flex", justifyContent:"space-between", padding:"var(--space-3) var(--space-4)", background:"var(--bg-light)", borderRadius:"var(--radius-md)" }}>
                  <span style={{ fontSize:"var(--text-sm)", color:"var(--text-muted)", fontWeight:600 }}>{label}</span>
                  <span style={{ fontSize:"var(--text-sm)", color:"var(--text-primary)", fontWeight:700 }}>{value}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop:"var(--space-5)", textAlign:"right" }}>
              <button className="btn btn-ghost" onClick={() => setDetailModal(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Edit Modal ── */}
      {editModal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(15,23,42,0.55)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:"var(--z-modal)", backdropFilter:"blur(4px)", padding:"var(--space-4)" }}>
          <div className="card animate-scale-in" style={{ maxWidth:480, width:"100%" }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--space-5)" }}>
              <h3 style={{ fontFamily:"var(--font-display)" }}>Edit Internship</h3>
              <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setEditModal(null)}>✕</button>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:"var(--space-4)" }}>
              {[
                ["title",    "Internship Title"],
                ["company",  "Company Name"],
                ["location", "Location"],
                ["duration", "Duration"],
              ].map(([field, label]) => (
                <div key={field} className="form-group">
                  <label className="form-label">{label}</label>
                  <input className="form-input" value={editModal[field]}
                    onChange={e => setEditModal(prev => ({ ...prev, [field]: e.target.value }))} />
                </div>
              ))}
              <div className="form-group">
                <label className="form-label">Deadline</label>
                <input type="date" className="form-input" value={editModal.deadline}
                  onChange={e => setEditModal(prev => ({ ...prev, deadline: e.target.value }))} />
              </div>
            </div>
            <div style={{ display:"flex", gap:"var(--space-3)", justifyContent:"flex-end", marginTop:"var(--space-5)" }}>
              <button className="btn btn-ghost" onClick={() => setEditModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => handleEditSave(editModal)}>💾 Save Changes</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Remove Confirm Modal ── */}
      {removeId && (
        <div style={{ position:"fixed", inset:0, background:"rgba(15,23,42,0.55)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:"var(--z-modal)", backdropFilter:"blur(4px)" }}>
          <div className="card animate-scale-in" style={{ maxWidth:380, width:"90%", textAlign:"center" }}>
            <div style={{ fontSize:"3rem", marginBottom:"var(--space-4)" }}>⚠️</div>
            <h3 style={{ fontFamily:"var(--font-display)", marginBottom:"var(--space-3)" }}>Remove Internship?</h3>
            <p style={{ color:"var(--text-muted)", marginBottom:"var(--space-6)", fontSize:"var(--text-sm)" }}>
              This will permanently remove the internship and all associated data. This action cannot be undone.
            </p>
            <div style={{ display:"flex", gap:"var(--space-3)", justifyContent:"center" }}>
              <button className="btn btn-ghost" onClick={() => setRemoveId(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={() => handleRemove(removeId)}>Yes, Remove</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageInternships;
