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

/* ── Runtime Users (fetched from API) ─────────────────────── */
const INITIAL_USERS = [];

const ROLE_CONFIG = {
  student:  { icon:"🎓", bg:"#eff6ff", color:"#1e3a8a" },
  employer: { icon:"🏢", bg:"#f0fdf4", color:"#065f46" },
  admin:    { icon:"👑", bg:"#fff7ed", color:"#d97706" },
};

/* ── Component ───────────────────────────────────────────── */
const ManageUsers = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = useState(INITIAL_USERS);
  const [roleFilter, setRoleFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [removeId, setRemoveId] = useState(null);
  const [profileModal, setProfileModal] = useState(null);
  const [editModal, setEditModal] = useState(null);

  const handleLogout = () => { logout(); navigate("/login"); };

  const toggleStatus = (id) =>
    setUsers(prev => prev.map(u =>
      u.id === id ? { ...u, status: u.status === "active" ? "inactive" : "active" } : u
    ));

  const handleRemove = (id) => { setUsers(prev => prev.filter(u => u.id !== id)); setRemoveId(null); };

  const handleEditSave = (updated) => {
    setUsers(prev => prev.map(u => u.id === updated.id ? updated : u));
    setEditModal(null);
  };

  useEffect(() => {
    const loadPending = async () => {
      try {
        const res = await axios.get("/users/pending");
        const list = res.data.map(u => ({
          id: u._id || u.id,
          name: u.name,
          email: u.email,
          role: u.role,
          regDate: u.createdAt || u.regDate || new Date().toISOString(),
          status: u.approved ? "active" : "pending",
        }));
        setUsers(list);
      } catch (err) {
        console.error("Failed to load pending users", err);
      }
    };
    loadPending();
  }, []);

  const approveUser = async (userId) => {
    try {
      await axios.put(`/users/approve/${userId}`);
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: "active" } : u));
      alert("User approved");
    } catch (err) {
      console.error(err);
      alert("Failed to approve user");
    }
  };

  const counts = {
    all:      users.length,
    student:  users.filter(u => u.role === "student").length,
    employer: users.filter(u => u.role === "employer").length,
    admin:    users.filter(u => u.role === "admin").length,
    active:   users.filter(u => u.status === "active").length,
    inactive: users.filter(u => u.status === "inactive").length,
  };

  const filtered = users.filter(u =>
    (roleFilter === "all" || u.role === roleFilter) &&
    (u.name.toLowerCase().includes(search.toLowerCase()) ||
     u.email.toLowerCase().includes(search.toLowerCase()))
  );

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

      {/* ── Main ── */}
      <main className="dashboard-content">
        <div className="page-header">
          <div>
            <h1 className="page-title">👥 Manage Users</h1>
            <p className="page-subtitle">View, manage, and control all registered users on the platform.</p>
          </div>
        </div>

        {/* Summary Stats */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"var(--space-4)", marginBottom:"var(--space-6)" }}>
          {[
            { label:"Students",  value:counts.student,  icon:"🎓", bg:"#eff6ff", color:"#1e3a8a" },
            { label:"Employers", value:counts.employer, icon:"🏢", bg:"#f0fdf4", color:"#065f46" },
            { label:"Admins",    value:counts.admin,    icon:"👑", bg:"#fff7ed", color:"#d97706" },
          ].map((s, i) => (
            <div key={i} className="card" style={{ textAlign:"center", padding:"var(--space-5)" }}>
              <div style={{ fontSize:"1.8rem", marginBottom:"var(--space-2)" }}>{s.icon}</div>
              <div style={{ fontFamily:"var(--font-display)", fontSize:"var(--text-3xl)", fontWeight:800, color:s.color }}>{s.value}</div>
              <div style={{ fontSize:"var(--text-sm)", color:"var(--text-muted)", fontWeight:600 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Search + Filter */}
        <div style={{ display:"flex", gap:"var(--space-4)", alignItems:"center", marginBottom:"var(--space-5)", flexWrap:"wrap" }}>
          <div style={{ flex:1, minWidth:200, position:"relative" }}>
            <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)" }}>🔍</span>
            <input className="form-input" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search by name or email…" style={{ paddingLeft:"2.2rem" }} />
          </div>
          <div className="tabs" style={{ margin:0, border:"none" }}>
            {["all","student","employer","admin"].map(r => (
              <button key={r} className={`tab-btn${roleFilter === r ? " active" : ""}`}
                onClick={() => setRoleFilter(r)} style={{ textTransform:"capitalize" }}>
                {r} ({counts[r] ?? 0})
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">👤</div>
            <h3>No users found</h3>
            <p>Try adjusting your search or filter.</p>
          </div>
        ) : (
          <div className="card" style={{ padding:0 }}>
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>User</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Registered</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((u, idx) => {
                    const rc = ROLE_CONFIG[u.role];
                    return (
                      <tr key={u.id}>
                        <td style={{ color:"var(--text-light)", fontWeight:600 }}>{idx + 1}</td>
                        <td>
                          <div style={{ display:"flex", alignItems:"center", gap:"var(--space-3)" }}>
                            <div className="avatar" style={{ background:rc.bg, color:rc.color, fontSize:"0.9rem", fontWeight:800 }}>
                              {rc.icon}
                            </div>
                            <span style={{ fontWeight:700, color:"var(--text-primary)", fontSize:"var(--text-sm)" }}>{u.name}</span>
                          </div>
                        </td>
                        <td style={{ fontSize:"var(--text-sm)", color:"var(--text-muted)" }}>{u.email}</td>
                        <td>
                          <span style={{ padding:"3px 10px", borderRadius:"var(--radius-full)", fontSize:"var(--text-xs)", fontWeight:700, background:rc.bg, color:rc.color, textTransform:"capitalize" }}>
                            {rc.icon} {u.role}
                          </span>
                        </td>
                        <td style={{ fontSize:"var(--text-xs)", color:"var(--text-muted)" }}>
                          {new Date(u.regDate).toLocaleDateString("en-IN", { day:"numeric", month:"short", year:"numeric" })}
                        </td>
                        <td>
                          <span className={`status-badge ${u.status === "active" ? "approved" : "rejected"}`}>
                            <span className="status-dot" />
                            {u.status}
                          </span>
                        </td>
                        <td>
                          <div style={{ display:"flex", gap:"var(--space-1)", flexWrap:"wrap" }}>
                            <button className="btn btn-ghost btn-sm" onClick={() => setProfileModal(u)} title="View Profile">👁️</button>
                            <button className="btn btn-secondary btn-sm" onClick={() => setEditModal({...u})} title="Edit">✏️</button>
                            <button
                              className={`btn btn-sm ${u.status === "active" ? "btn-ghost" : "btn-success"}`}
                              onClick={() => toggleStatus(u.id)}
                              title={u.status === "active" ? "Deactivate" : "Activate"}>
                              {u.status === "active" ? "⛔" : "✅"}
                            </button>
                            {u.status === "pending" && u.role !== "admin" && (
                              <button className="btn btn-success btn-sm" onClick={() => approveUser(u.id)} title="Approve">✅ Approve</button>
                            )}
                            {u.role !== "admin" && (
                              <button className="btn btn-danger btn-sm" onClick={() => setRemoveId(u.id)} title="Remove">🗑️</button>
                            )}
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

      {/* ── Profile Modal ── */}
      {profileModal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(15,23,42,0.55)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:"var(--z-modal)", backdropFilter:"blur(4px)", padding:"var(--space-4)" }}>
          <div className="card animate-scale-in" style={{ maxWidth:420, width:"100%" }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--space-5)" }}>
              <h3 style={{ fontFamily:"var(--font-display)" }}>User Profile</h3>
              <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setProfileModal(null)}>✕</button>
            </div>
            <div style={{ textAlign:"center", marginBottom:"var(--space-6)" }}>
              <div className="avatar avatar-xl" style={{ margin:"0 auto var(--space-4)", background:ROLE_CONFIG[profileModal.role].bg, color:ROLE_CONFIG[profileModal.role].color, fontSize:"2.2rem" }}>
                {ROLE_CONFIG[profileModal.role].icon}
              </div>
              <h3 style={{ fontFamily:"var(--font-body)", fontWeight:700 }}>{profileModal.name}</h3>
              <p style={{ color:"var(--text-muted)", fontSize:"var(--text-sm)" }}>{profileModal.email}</p>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:"var(--space-3)" }}>
              {[["Role", profileModal.role], ["Registered", new Date(profileModal.regDate).toLocaleDateString("en-IN", { day:"numeric", month:"long", year:"numeric" })], ["Status", profileModal.status]].map(([l, v]) => (
                <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"var(--space-3) var(--space-4)", background:"var(--bg-light)", borderRadius:"var(--radius-md)" }}>
                  <span style={{ fontSize:"var(--text-sm)", color:"var(--text-muted)", fontWeight:600 }}>{l}</span>
                  <span style={{ fontSize:"var(--text-sm)", color:"var(--text-primary)", fontWeight:700, textTransform:"capitalize" }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop:"var(--space-5)", textAlign:"right" }}>
              <button className="btn btn-ghost" onClick={() => setProfileModal(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Edit Modal ── */}
      {editModal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(15,23,42,0.55)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:"var(--z-modal)", backdropFilter:"blur(4px)", padding:"var(--space-4)" }}>
          <div className="card animate-scale-in" style={{ maxWidth:440, width:"100%" }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--space-5)" }}>
              <h3 style={{ fontFamily:"var(--font-display)" }}>Edit User</h3>
              <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setEditModal(null)}>✕</button>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:"var(--space-4)" }}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" value={editModal.name} onChange={e => setEditModal(p => ({ ...p, name: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input type="email" className="form-input" value={editModal.email} onChange={e => setEditModal(p => ({ ...p, email: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Role</label>
                <select className="form-input" value={editModal.role} onChange={e => setEditModal(p => ({ ...p, role: e.target.value }))}>
                  <option value="student">Student</option>
                  <option value="employer">Employer</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Account Status</label>
                <select className="form-input" value={editModal.status} onChange={e => setEditModal(p => ({ ...p, status: e.target.value }))}>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
            <div style={{ display:"flex", gap:"var(--space-3)", justifyContent:"flex-end", marginTop:"var(--space-5)" }}>
              <button className="btn btn-ghost" onClick={() => setEditModal(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => handleEditSave(editModal)}>💾 Save Changes</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Remove Confirm ── */}
      {removeId && (
        <div style={{ position:"fixed", inset:0, background:"rgba(15,23,42,0.55)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:"var(--z-modal)", backdropFilter:"blur(4px)" }}>
          <div className="card animate-scale-in" style={{ maxWidth:380, width:"90%", textAlign:"center" }}>
            <div style={{ fontSize:"3rem", marginBottom:"var(--space-4)" }}>⚠️</div>
            <h3 style={{ fontFamily:"var(--font-display)", marginBottom:"var(--space-3)" }}>Remove User?</h3>
            <p style={{ color:"var(--text-muted)", marginBottom:"var(--space-6)", fontSize:"var(--text-sm)" }}>
              This will permanently delete the user account and all associated data. This action cannot be undone.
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

export default ManageUsers;
