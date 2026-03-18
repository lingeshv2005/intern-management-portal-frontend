import React, { useState } from "react";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail]     = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent]       = useState(false);
  const [error, setError]     = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!email.trim()) { setError("Please enter your email address."); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError("Please enter a valid email address."); return; }

    setLoading(true);
    try {
      // Replace with your actual API call
      // await axiosInstance.post("/auth/forgot-password", { email });
      await new Promise((res) => setTimeout(res, 1200)); // simulate delay
      setSent(true);
    } catch (err) {
      setError(err?.response?.data?.message || "Something went wrong. Please try again.");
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
              <span>🔐</span> Account Security
            </div>
            <h1 className="auth-left-title">
              Secure &amp;<br />
              <span className="auth-left-highlight">seamless recovery</span><br />
              for your account.
            </h1>
            <p className="auth-left-desc">
              Forgot passwords happen. We'll send a secure reset link straight to your inbox so you can get back in minutes.
            </p>

            <div className="auth-features">
              {[
                { icon: "⚡", text: "Reset link sent within seconds" },
                { icon: "🛡️", text: "Secure, time-limited reset tokens" },
                { icon: "📩", text: "Check your spam folder if needed" },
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
              { num: "< 1min", label: "Avg. Recovery" },
              { num: "100%",   label: "Secure" },
              { num: "24/7",   label: "Support" },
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
      <div className="auth-right">
        <div className="auth-form-card animate-fade-in">

          {/* Success State */}
          {sent ? (
            <div className="auth-success-state">
              <div className="auth-success-icon">📬</div>
              <h2 className="auth-form-title" style={{ marginTop: "var(--space-4)" }}>
                Check Your Inbox
              </h2>
              <p className="auth-form-subtitle" style={{ marginTop: "var(--space-3)" }}>
                We've sent a password reset link to{" "}
                <strong style={{ color: "var(--primary)" }}>{email}</strong>.
                Please check your email (and spam folder) and follow the instructions.
              </p>
              <div className="auth-success-tips">
                <p>📌 The link expires in <strong>15 minutes</strong>.</p>
                <p>🔄 Didn't receive it?{" "}
                  <button
                    type="button"
                    className="auth-link"
                    style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
                    onClick={() => { setSent(false); setEmail(""); }}
                  >
                    Try again
                  </button>
                </p>
              </div>
              <Link to="/login" className="btn btn-primary btn-lg auth-submit-btn" style={{ marginTop: "var(--space-6)", textDecoration: "none" }}>
                ← Back to Login
              </Link>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="auth-form-header">
                <div className="auth-form-icon-wrap">
                  <span>🔑</span>
                </div>
                <h2 className="auth-form-title">Reset Your Password</h2>
                <p className="auth-form-subtitle">
                  Enter your registered email address to receive password reset instructions.
                </p>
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
                <div className="form-group">
                  <label htmlFor="fp-email" className="form-label">
                    Email Address
                  </label>
                  <div className="auth-input-wrap">
                    <span className="auth-input-icon">✉️</span>
                    <input
                      id="fp-email"
                      type="email"
                      name="email"
                      className="form-input auth-input"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <button
                  id="fp-submit"
                  type="submit"
                  className={`btn btn-primary btn-lg auth-submit-btn${loading ? " btn-loading" : ""}`}
                  disabled={loading}
                >
                  {loading ? "" : "Send Reset Link"}
                </button>
              </form>

              <div className="auth-divider">
                <span className="auth-divider-line" />
                <span className="auth-divider-text">or</span>
                <span className="auth-divider-line" />
              </div>

              <p className="auth-secondary-text">
                Remember your password?{" "}
                <Link to="/login" className="auth-link">Back to Login</Link>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
