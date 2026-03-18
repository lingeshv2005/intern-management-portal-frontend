import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import axios from "../../api/axiosConfig";

/* (Data loaded from API) */

const LOCATION_ICON = { Remote: "🌐", "On-site": "🏢", Hybrid: "🔀" };

const formatLocation = (loc) => {
  if (!loc) return "";
  if (typeof loc === "string") return loc;
  if (loc.address) return loc.address;
  const parts = [loc.city, loc.state, loc.country].filter(Boolean);
  return parts.join(", ");
};

const SIDEBAR_ITEMS = [
  { icon: "🏠", label: "Dashboard",          to: "/employer/dashboard" },
  { icon: "➕", label: "Post Internship",    to: "/employer/post" },
  { icon: "💼", label: "Manage Internships", to: "/employer/internships" },
  { icon: "📋", label: "Applications",       to: "/employer/applications" },
  { icon: "📈", label: "Track Progress",     to: "/employer/progress" },
  { icon: "👤", label: "Profile",            to: "/employer/profile" },
];

const ManageInternships = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [internships, setInternships] = useState([]);
  const [filter, setFilter] = useState("all");
  const [deleteId, setDeleteId] = useState(null);

  const handleLogout = () => { logout(); navigate("/login"); };

  useEffect(() => {
    const load = async () => {
      try {
        const employeeId = user?.id || user?._id;
        if (!employeeId) return;
        const { data } = await axios.get(`/interns/employee/${employeeId}`);
        setInternships(data.internships || []);
      } catch (err) {
        console.error("Failed to load internships", err);
      }
    };
    load();
  }, [user]);

  const toggleStatus = async (id) => {
    try {
      const target = internships.find(i => i._id === id || i.id === id);
      if (!target) return;
      const newStatus = (target.status === "open" ? "closed" : "open");
      await axios.put(`/interns/${id}`, { status: newStatus });
      setInternships((prev) => prev.map((i) => (i._id === id || i.id === id) ? { ...i, status: newStatus } : i));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/interns/${id}`);
      setInternships((prev) => prev.filter((i) => (i._id || i.id) !== id));
      setDeleteId(null);
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = internships.filter((i) => filter === "all" || i.status === filter || (filter === "all" && true));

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
            <h1 className="page-title">Manage Internships</h1>
            <p className="page-subtitle">View, edit, or update your posted internship opportunities.</p>
          </div>
          <Link to="/employer/post" className="btn btn-primary">
            ➕ Post New Internship
          </Link>
        </div>

        {/* Filter Tabs */}
        <div className="tabs" style={{ marginBottom: "var(--space-6)" }}>
          {["all", "open", "closed"].map((f) => (
            <button key={f} className={`tab-btn${filter === f ? " active" : ""}`}
              onClick={() => setFilter(f)} style={{ textTransform: "capitalize" }}>
              {f === "all" ? `All (${internships.length})` : f === "open" ? `Open (${internships.filter(i => i.status === "open").length})` : `Closed (${internships.filter(i => i.status === "closed").length})`}
            </button>
          ))}
        </div>

        {/* Internship Cards Grid */}
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">💼</div>
            <h3>No internships found</h3>
            <p>Try changing the filter or post a new internship.</p>
            <Link to="/employer/post" className="btn btn-primary">Post New Internship</Link>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "var(--space-5)" }}>
            {filtered.map((inte, idx) => (
              <div key={inte._id || inte.id || idx} className="card card-hover"
                style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)", position: "relative" }}>

                {/* Status Badge */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
                    <span style={{ fontSize: "1.4rem" }}>💼</span>
                    <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: "var(--text-base)",
                      color: "var(--text-primary)", margin: 0, lineHeight: 1.3 }}>
                      {inte.title}
                    </h3>
                  </div>
                  <span className={`status-badge ${inte.status === "open" ? "active" : "completed"}`}>
                    <span className="status-dot" />
                    {inte.status === "open" ? "Open" : "Closed"}
                  </span>
                </div>

                {/* Details */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-3)" }}>
                    {[
                    { icon: LOCATION_ICON[typeof inte.location === 'string' ? inte.location : 'Remote'], label: "Location",  val: formatLocation(inte.location) },
                    { icon: "⏱️",  label: "Duration",  val: inte.duration },
                    { icon: "💰",  label: "Stipend",   val: inte.stipend },
                    { icon: "📅",  label: "Deadline",  val: new Date(inte.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) },
                  ].map((d, i) => (
                    <div key={i} style={{ background: "var(--bg-light)", borderRadius: "var(--radius-md)",
                      padding: "var(--space-2) var(--space-3)" }}>
                      <p style={{ fontSize: "var(--text-xs)", color: "var(--text-light)", margin: "0 0 2px", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600 }}>
                        {d.label}
                      </p>
                      <p style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--text-primary)", margin: 0 }}>
                        {d.icon} {d.val}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Applications count */}
                <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)",
                  padding: "var(--space-2) var(--space-3)", background: "var(--primary-ghost)",
                  borderRadius: "var(--radius-md)", width: "fit-content" }}>
                  <span style={{ fontSize: "0.9rem" }}>📨</span>
                  <span style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--primary)" }}>
                    {inte.apps} Applications Received
                  </span>
                </div>

                {/* Action Buttons */}
                <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap", marginTop: "auto" }}>
                  <button className="btn btn-secondary btn-sm" style={{ flex: 1 }}>✏️ Edit</button>
                  <Link to="/employer/applications" className="btn btn-ghost btn-sm" style={{ flex: 1 }}>
                    📋 Applications
                  </Link>
                  <button
                    className={`btn btn-sm ${inte.status === "open" ? "btn-ghost" : "btn-accent"}`}
                    style={{ flex: 1 }}
                    onClick={() => toggleStatus(inte.id)}>
                    {inte.status === "open" ? "🔒 Close" : "🔓 Reopen"}
                  </button>
                  <button className="btn btn-danger btn-sm" style={{ flex: "0 0 auto" }}
                    onClick={() => setDeleteId(inte.id)}>
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deleteId && (
          <div style={{
            position: "fixed", inset: 0, background: "rgba(15,23,42,0.5)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: "var(--z-modal)", backdropFilter: "blur(4px)"
          }}>
            <div className="card animate-scale-in" style={{ maxWidth: 400, width: "90%", textAlign: "center" }}>
              <div style={{ fontSize: "3rem", marginBottom: "var(--space-4)" }}>⚠️</div>
              <h3 style={{ fontFamily: "var(--font-display)", marginBottom: "var(--space-3)" }}>Delete Internship?</h3>
              <p style={{ color: "var(--text-muted)", marginBottom: "var(--space-6)", fontSize: "var(--text-sm)" }}>
                This will permanently remove the internship and all associated data.
              </p>
              <div style={{ display: "flex", gap: "var(--space-3)", justifyContent: "center" }}>
                <button className="btn btn-ghost" onClick={() => setDeleteId(null)}>Cancel</button>
                <button className="btn btn-danger" onClick={() => handleDelete(deleteId)}>Yes, Delete</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ManageInternships;
