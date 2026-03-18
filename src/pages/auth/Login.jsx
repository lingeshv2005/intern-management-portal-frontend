import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [remember, setRemember] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      if (user.role === "student") navigate("/student/dashboard");
      else if (user.role === "employer") navigate("/employer/dashboard");
      else if (user.role === "admin") navigate("/admin/dashboard");
      else navigate("/");
    } catch (err) {
      setError(
        err?.response?.data?.message || "Invalid email or password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* ── Left Panel ── */}
      <div className="auth-left">
        <div className="auth-left-inner">
          <div className="auth-brand">
            <span className="auth-brand-icon">🎓</span>
            <span className="auth-brand-name">InternPortal</span>
          </div>

          <div className="auth-left-content">
            <div className="auth-left-badge">
              <span>✦</span> Welcome Back
            </div>
            <h1 className="auth-left-title">
              Manage your<br />
              <span className="auth-left-highlight">internship journey</span><br />
              all in one place.
            </h1>
            <p className="auth-left-desc">
              Track applications, milestones, and opportunities seamlessly across students, employers, and admins.
            </p>

            <div className="auth-features">
              {[
                { icon: "🚀", text: "Browse & apply to top internships" },
                { icon: "📊", text: "Real-time progress tracking" },
                { icon: "🔒", text: "Secure, role-based access" },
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
              { num: "5K+", label: "Students" },
              { num: "800+", label: "Employers" },
              { num: "95%", label: "Placement" },
            ].map((s, i) => (
              <div className="auth-left-stat" key={i}>
                <span className="auth-left-stat-num">{s.num}</span>
                <span className="auth-left-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative circles */}
        <div className="auth-deco-circle auth-deco-1" />
        <div className="auth-deco-circle auth-deco-2" />
      </div>

      {/* ── Right Panel ── */}
      <div className="auth-right">
        <div className="auth-form-card animate-fade-in">

          {/* Header */}
          <div className="auth-form-header">
            <div className="auth-form-icon-wrap">
              <span>🔐</span>
            </div>
            <h2 className="auth-form-title">Login to Your Account</h2>
            <p className="auth-form-subtitle">
              Access your dashboard to manage internships, applications, and progress.
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="alert alert-error" style={{ marginBottom: "var(--space-5)" }}>
              <span className="alert-icon"></span>
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="auth-form" noValidate>

            {/* Email */}
            <div className="form-group">
              <label htmlFor="login-email" className="form-label">
                Email Address
              </label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon"></span>
                <input
                  id="login-email"
                  type="email"
                  name="email"
                  className="form-input auth-input"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="form-group">
              <div className="auth-label-row">
                <label htmlFor="login-password" className="form-label">
                  Password
                </label>
                <Link to="/forgot-password" className="auth-forgot-link">
                  Forgot Password?
                </Link>
              </div>
              <div className="auth-input-wrap">
                <span className="auth-input-icon"></span>
                <input
                  id="login-password"
                  type={showPwd ? "text" : "password"}
                  name="password"
                  className="form-input auth-input"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="auth-pwd-toggle"
                  onClick={() => setShowPwd((v) => !v)}
                  aria-label={showPwd ? "Hide password" : "Show password"}
                >
                  {showPwd ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div className="auth-remember-row">
              <label className="auth-checkbox-label">
                <input
                  id="login-remember"
                  type="checkbox"
                  className="auth-checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <span className="auth-checkbox-custom" />
                <span>Remember me</span>
              </label>
            </div>

            {/* Submit */}
            <button
              id="login-submit"
              type="submit"
              className={`btn btn-primary btn-lg auth-submit-btn${loading ? " btn-loading" : ""}`}
              disabled={loading}
            >
              {loading ? "" : "Login"}
            </button>
          </form>

          {/* Divider */}
          <div className="auth-divider">
            <span className="auth-divider-line" />
            <span className="auth-divider-text">or</span>
            <span className="auth-divider-line" />
          </div>

          {/* Secondary text */}
          <p className="auth-secondary-text">
            Don't have an account?{" "}
            <Link to="/register" className="auth-link">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
