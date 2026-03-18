import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const ORG_TYPES = [
  "Private Company",
  "Public Sector",
  "Non-Profit / NGO",
  "Startup",
  "Government",
  "Educational Institution",
  "Other",
];

const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year", "5th Year+"];

const Register = () => {
  const { register } = useAuth();
  const navigate      = useNavigate();

  const [role, setRole]         = useState("student"); // "student" | "employer"
  const [showPwd, setShowPwd]   = useState(false);
  const [showCpwd, setShowCpwd] = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");
  const [agree, setAgree]       = useState(false);

  const [form, setForm] = useState({
    fullName:        "",
    email:           "",
    password:        "",
    confirmPassword: "",
    // Student
    university:  "",

    // Employer
    companyName:  "",

  });

  const handle = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const validate = () => {
    if (!form.fullName.trim())    return "Full name is required.";
    if (!form.email.trim())       return "Email address is required.";
    if (!/\S+@\S+\.\S+/.test(form.email)) return "Please enter a valid email.";
    if (form.password.length < 6) return "Password must be at least 6 characters.";
    if (form.password !== form.confirmPassword) return "Passwords do not match.";
    if (role === "student") {
      if (!form.university.trim())  return "University / Institution is required.";

    }
    if (role === "employer") {
      if (!form.companyName.trim()) return "Company name is required.";
    }
    if (!agree) return "Please accept the Terms & Conditions to continue.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const err = validate();
    if (err) { setError(err); return; }

    setLoading(true);
    try {
      const payload = {
        name:     form.fullName,
        email:    form.email,
        password: form.password,
        role,
        ...(role === "student"
          ? { university: form.university}
          : { companyName: form.companyName }),
      };
      const user = await register(payload);
      if (user.role === "student")       navigate("/student/dashboard");
      else if (user.role === "employer") navigate("/employer/dashboard");
      else navigate("/");
    } catch (err) {
      setError(err?.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page auth-page--register">
      {/* ── Left Panel ── */}
      <div className="auth-left">
        <div className="auth-left-inner">
          <div className="auth-brand">
            <span className="auth-brand-icon">🎓</span>
            <span className="auth-brand-name">InternPortal</span>
          </div>

          <div className="auth-left-content">
            <div className="auth-left-badge">
              <span>✦</span> Get Started Today
            </div>
            <h1 className="auth-left-title">
              Your career<br />
              <span className="auth-left-highlight">starts right here.</span>
            </h1>
            <p className="auth-left-desc">
              Join thousands of students and employers on the platform built to connect talent with opportunity.
            </p>

            <div className="auth-features">
              {[
                { icon: "🎯", text: "Find internships that match your skills" },
                { icon: "🤝", text: "Connect students with top employers" },
                { icon: "📈", text: "Track progress and growth together" },
              ].map((f, i) => (
                <div className="auth-feature-item" key={i}>
                  <span className="auth-feature-icon">{f.icon}</span>
                  <span>{f.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="auth-left-stats">
            {[
              { num: "5K+",  label: "Students" },
              { num: "800+", label: "Employers" },
              { num: "95%",  label: "Placement" },
            ].map((s, i) => (
              <div className="auth-left-stat" key={i}>
                <span className="auth-left-stat-num">{s.num}</span>
                <span className="auth-left-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="auth-deco-circle auth-deco-1" />
        <div className="auth-deco-circle auth-deco-2" />
      </div>

      {/* ── Right Panel ── */}
      <div className="auth-right auth-right--scroll">
        <div className="auth-form-card animate-fade-in">

          {/* Header */}
          <div className="auth-form-header">
            <div className="auth-form-icon-wrap">
              <span>📝</span>
            </div>
            <h2 className="auth-form-title">Create Your Account</h2>
            <p className="auth-form-subtitle">
              Join the platform to manage internships efficiently and securely.
            </p>
          </div>

          {/* Role Toggle */}
          <div className="auth-role-toggle">
            <p className="auth-role-label">Register As</p>
            <div className="auth-role-pills">
              <button
                type="button"
                id="role-student"
                className={`auth-role-pill${role === "student" ? " active" : ""}`}
                onClick={() => setRole("student")}
              >
                <span>🎓</span> Student
              </button>
              <button
                type="button"
                id="role-employer"
                className={`auth-role-pill${role === "employer" ? " active" : ""}`}
                onClick={() => setRole("employer")}
              >
                <span>🏢</span> Employer
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="alert alert-error" style={{ marginBottom: "var(--space-5)" }}>
              <span className="alert-icon">⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="auth-form" noValidate>

            {/* ── Common Fields ── */}
            <div className="auth-section-label">Personal Information</div>

            <div className="form-group">
              <label htmlFor="reg-fullname" className="form-label">Full Name</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon"></span>
                <input
                  id="reg-fullname"
                  type="text"
                  name="fullName"
                  className="form-input auth-input"
                  placeholder="John Doe"
                  value={form.fullName}
                  onChange={handle}
                  autoComplete="name"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="reg-email" className="form-label">Email Address</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon"></span>
                <input
                  id="reg-email"
                  type="email"
                  name="email"
                  className="form-input auth-input"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handle}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="auth-grid-2">
              <div className="form-group">
                <label htmlFor="reg-password" className="form-label">Password</label>
                <div className="auth-input-wrap">
                  <span className="auth-input-icon"></span>
                  <input
                    id="reg-password"
                    type={showPwd ? "text" : "password"}
                    name="password"
                    className="form-input auth-input"
                    placeholder="Min. 6 characters"
                    value={form.password}
                    onChange={handle}
                    autoComplete="new-password"
                    required
                  />
                  <button
                    type="button"
                    className="auth-pwd-toggle"
                    onClick={() => setShowPwd((v) => !v)}
                    aria-label="Toggle password"
                  >
                    {showPwd ? "🙈" : "👁️"}
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="reg-confirm-password" className="form-label">Confirm Password</label>
                <div className="auth-input-wrap">
                  <span className="auth-input-icon"></span>
                  <input
                    id="reg-confirm-password"
                    type={showCpwd ? "text" : "password"}
                    name="confirmPassword"
                    className="form-input auth-input"
                    placeholder="Re-enter password"
                    value={form.confirmPassword}
                    onChange={handle}
                    autoComplete="new-password"
                    required
                  />
                  <button
                    type="button"
                    className="auth-pwd-toggle"
                    onClick={() => setShowCpwd((v) => !v)}
                    aria-label="Toggle confirm password"
                  >
                    {showCpwd ? "🙈" : "👁️"}
                  </button>
                </div>
              </div>
            </div>

            {/* ── Student Extra Fields ── */}
            {role === "student" && (
              <>
                <div className="auth-section-label auth-section-label--student">
                  <span></span> Academic Details
                </div>

                <div className="form-group">
                  <label htmlFor="reg-university" className="form-label">University / Institution</label>
                  <div className="auth-input-wrap">
                    <span className="auth-input-icon"></span>
                    <input
                      id="reg-university"
                      type="text"
                      name="university"
                      className="form-input auth-input"
                      placeholder="e.g. MIT, IIT Bombay"
                      value={form.university}
                      onChange={handle}
                      required
                    />
                  </div>
                </div>


              </>
            )}

            {/* ── Employer Extra Fields ── */}
            {role === "employer" && (
              <>
                <div className="auth-section-label auth-section-label--employer">
                  <span></span> Company Details
                </div>

                <div className="form-group">
                  <label htmlFor="reg-company" className="form-label">Company Name</label>
                  <div className="auth-input-wrap">
                    <span className="auth-input-icon"></span>
                    <input
                      id="reg-company"
                      type="text"
                      name="companyName"
                      className="form-input auth-input"
                      placeholder="e.g. Acme Corp."
                      value={form.companyName}
                      onChange={handle}
                      required
                    />
                  </div>
                </div>

             
              </>
            )}

            {/* ── Terms Agreement ── */}
            <div className="auth-remember-row" style={{ marginTop: "var(--space-2)" }}>
              <label className="auth-checkbox-label">
                <input
                  id="reg-agree"
                  type="checkbox"
                  className="auth-checkbox"
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                />
                <span className="auth-checkbox-custom" />
                <span>
                  I agree to the{" "}
                  <a href="#" className="auth-link">Terms &amp; Conditions</a>
                  {" "}and{" "}
                  <a href="#" className="auth-link">Privacy Policy</a>
                </span>
              </label>
            </div>

            {/* Submit */}
            <button
              id="register-submit"
              type="submit"
              className={`btn btn-primary btn-lg auth-submit-btn${loading ? " btn-loading" : ""}`}
              disabled={loading}
            >
              {loading ? "" : "Register"}
            </button>
          </form>

          <div className="auth-divider">
            <span className="auth-divider-line" />
            <span className="auth-divider-text">or</span>
            <span className="auth-divider-line" />
          </div>

          <p className="auth-secondary-text">
            Already have an account?{" "}
            <Link to="/login" className="auth-link">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
