import { useNavigate } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import FeatureCard from "../../components/common/FeatureCard";
import RoleCard from "../../components/common/RoleCard";

/* ── DATA ────────────────────────────────────────────────── */

const features = [
  {
    icon: "📋",
    title: "Application Tracking",
    description: "Monitor every application in real time — from submission to final decision — with a transparent, audit-ready pipeline.",
    colorClass: "blue",
  },
  {
    icon: "✅",
    title: "Approval Workflow Management",
    description: "Structured multi-step approval flows with role-based authority, automatic notifications, and complete history logs.",
    colorClass: "green",
  },
  {
    icon: "📂",
    title: "Document Upload & Storage",
    description: "Securely upload, manage, and share resumes, offer letters, and certificates from one centralised repository.",
    colorClass: "amber",
  },
  {
    icon: "🎯",
    title: "Milestone Monitoring",
    description: "Define internship milestones, track progress, and receive alerts when deadlines or checkpoints are reached.",
    colorClass: "blue",
  },
  {
    icon: "📊",
    title: "Progress Reporting",
    description: "Automated dashboards and exportable reports give administrators and employers full visibility into program health.",
    colorClass: "amber",
  },
  {
    icon: "🎓",
    title: "Completion Certification",
    description: "Generate and digitally issue verified completion certificates upon successful internship sign-off.",
    colorClass: "green",
  },
  {
    icon: "🔐",
    title: "Role-Based Access Control",
    description: "Fine-grained permissions ensure every user sees and can do only what their role permits — secure by design.",
    colorClass: "blue",
  },
  {
    icon: "🔔",
    title: "Real-Time Status Updates",
    description: "Instant in-app and email notifications keep all parties informed of every status change as it happens.",
    colorClass: "amber",
  },
  {
    icon: "🏛️",
    title: "University Administration",
    description: "University coordinators get dedicated tools to oversee cohorts, manage employer relationships, and run analytics.",
    colorClass: "green",
  },
];

const howItWorksSteps = [
  { number: "1", emoji: "🔍", title: "Browse & Apply", description: "Students explore verified listings and submit applications with their resume." },
  { number: "2", emoji: "👀", title: "Employer Review", description: "Employers review applications, shortlist, and schedule interviews." },
  { number: "3", emoji: "✅", title: "Approval Decision", description: "Applications are accepted or declined with reasoning provided." },
  { number: "4", emoji: "📈", title: "Track Progress", description: "Interns submit progress updates and milestones are verified." },
  { number: "5", emoji: "🎓", title: "Get Certified", description: "On completion, a verified certificate is issued automatically." },
];

const stats = [
  { emoji: "🎯", number: "5,000+", label: "Students Onboarded" },
  { emoji: "🏢", number: "300+",   label: "Partner Organizations" },
  { emoji: "📄", number: "12,000+",label: "Applications Processed" },
  { emoji: "🎓", number: "4,200+", label: "Successful Completions" },
];

const testimonials = [
  {
    text: "This portal has completely simplified how we manage internship cycles. What once took days of emails now takes minutes.",
    author: "Priya Sharma",
    role: "HR Manager, TechCorp",
    avatar: "👩‍💼",
    bg: "#eff6ff",
  },
  {
    text: "Applying for internships has never been this transparent. I could track every step and knew exactly where my application stood.",
    author: "Arjun Mehta",
    role: "Final Year Student, MIT",
    avatar: "👨‍🎓",
    bg: "#f0fdf4",
  },
  {
    text: "Our administrative overhead dropped significantly. The platform handles approvals, documents, and certificates seamlessly.",
    author: "Dr. Anitha Rao",
    role: "Internship Coordinator, VIT University",
    avatar: "👩‍🏫",
    bg: "#fef9c3",
  },
];

const studentFeatures = [
  "Discover verified internship opportunities",
  "Submit applications online in minutes",
  "Upload resumes and supporting documents",
  "Track application status in real time",
  "Submit progress reports and milestones",
  "Receive digitally-verified completion certificates",
];

const employerFeatures = [
  "Post internship opportunities easily",
  "Review and shortlist candidates efficiently",
  "Select best-fit interns for your team",
  "Monitor intern performance and progress",
  "Approve milestones and reports online",
  "Issue verified completion certificates",
];

const adminFeatures = [
  "Manage all users and role assignments",
  "Monitor platform-wide activities",
  "Oversee approvals and escalations",
  "Maintain system configurations",
  "Generate comprehensive reports and analytics",
  "Ensure compliance and audit trails",
];

/* ── COMPONENT ───────────────────────────────────────────── */

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div>
      <Navbar />

      {/* ── HERO ───────────────────────────────────────────── */}
      <section className="hero" id="home">
        <div className="hero-inner">
          {/* Left — Content */}
          <div className="hero-content">
            <div className="hero-eyebrow">
              🏛️ Universities &bull; Employers &bull; Students
            </div>

            <h1 className="hero-title">
              🎓 Internship
              <br />
              <span className="highlight">Management</span>
              <br />
              Portal
            </h1>

            <p className="hero-tagline">
              From application to certification — all in one place.
            </p>

            <p className="hero-description">
              A centralised system designed to connect students, employers, and
              administrators for seamless internship management, tracking,
              approvals, and certification.
            </p>

            <div className="hero-actions">
              <button
                className="btn btn-primary btn-lg"
                onClick={() => navigate("/register")}
              >
                🚀 Get Started
              </button>
              <button
                className="btn btn-secondary btn-lg"
                onClick={() => navigate("/register?role=student")}
              >
                👨‍🎓 Student
              </button>
              <button
                className="btn btn-accent btn-lg"
                onClick={() => navigate("/register?role=employer")}
              >
                🏢 Employer
              </button>
              <button
                className="btn btn-ghost btn-lg"
                onClick={() => navigate("/login")}
              >
                🔐 Login
              </button>
            </div>

            <div className="hero-stats">
              {stats.slice(0, 3).map((s, i) => (
                <div className="hero-stat-item" key={i}>
                  <span className="hero-stat-number">{s.number}</span>
                  <span className="hero-stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Visual Card */}
          <div className="hero-visual">
            <div className="hero-card-stack">
              {/* Main card */}
              <div className="hero-main-card">
                <div className="hero-card-header">
                  <div className="hero-card-icon">📋</div>
                  <div className="hero-card-header-text">
                    <h3>My Internship</h3>
                    <p>Software Engineering Intern · TechCorp</p>
                  </div>
                </div>

                <div className="hero-card-progress-label">
                  <span>Overall Progress</span>
                  <span>68%</span>
                </div>
                <div className="hero-progress-bar">
                  <div className="hero-progress-fill" />
                </div>

                <div className="hero-card-milestones">
                  {[
                    { label: "Application Submitted",  status: "done" },
                    { label: "Employer Shortlisted",   status: "done" },
                    { label: "Onboarding Completed",   status: "done" },
                    { label: "Mid-term Report",        status: "active" },
                    { label: "Final Certificate",      status: "todo" },
                  ].map((m, i) => (
                    <div className="hero-milestone-item" key={i}>
                      <span className={`hero-milestone-dot ${m.status}`} />
                      <span className="hero-milestone-text">{m.label}</span>
                      {m.status === "done" && (
                        <span className="hero-milestone-check">✓</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge top-right */}
              <div className="hero-float-badge hero-float-badge-1">
                <span className="badge-emoji">✅</span>
                <span className="badge-text">
                  <span className="badge-title">Application Approved</span>
                  <span className="badge-sub">2 hours ago</span>
                </span>
              </div>

              {/* Floating badge bottom-left */}
              <div className="hero-float-badge hero-float-badge-2">
                <span className="badge-emoji">🎓</span>
                <span className="badge-text">
                  <span className="badge-title">Certificate Ready</span>
                  <span className="badge-sub">Download now</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ───────────────────────────────────────── */}
      <section className="features-section section-padding" id="features">
        <div className="container">
          <div className="section-header-center">
            <span className="section-tag">✨ Platform Capabilities</span>
            <h2 className="section-title">Everything You Need to Manage Internships</h2>
            <p className="section-subtitle">
              A robust toolkit for every stakeholder — students, employers, and administrators — built for efficiency and transparency.
            </p>
          </div>

          <div className="features-grid stagger-children">
            {features.map((f, i) => (
              <FeatureCard
                key={i}
                icon={f.icon}
                title={f.title}
                description={f.description}
                colorClass={f.colorClass}
                delay={i * 0.08}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ───────────────────────────────────── */}
      <section className="how-it-works section-padding" id="how-it-works">
        <div className="container">
          <div className="section-header-center">
            <span className="section-tag">⚙️ The Process</span>
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">
              Five clear steps take a student from discovering an opportunity to holding their verified completion certificate.
            </p>
          </div>

          <div className="steps-grid stagger-children">
            {howItWorksSteps.map((step, i) => (
              <div className="step-card" key={i}>
                <div className="step-number-ring">
                  <span className="step-number">{step.number}</span>
                  <span className="step-emoji">{step.emoji}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROLE CARDS ─────────────────────────────────────── */}
      <section className="roles-section section-padding" id="students">
        <div className="container">
          <div className="section-header-center">
            <span className="section-tag">👥 Role-Based Access</span>
            <h2 className="section-title">Tailored for Every Stakeholder</h2>
            <p className="section-subtitle">
              Each user type gets a dedicated, purpose-built experience with exactly the tools and visibility they need.
            </p>
          </div>

          <div className="roles-grid" id="employers">
            <RoleCard
              role="student"
              icon="👨‍🎓"
              title="For Students"
              subtitle="Discover, apply, and grow your career"
              features={studentFeatures}
              ctaLabel="Register as Student"
              ctaPath="/register?role=student"
              delay={0.1}
            />
            <RoleCard
              role="employer"
              icon="🏢"
              title="For Employers"
              subtitle="Find, mentor, and certify top talent"
              features={employerFeatures}
              ctaLabel="Register as Employer"
              ctaPath="/register?role=employer"
              delay={0.25}
            />
            <RoleCard
              role="admin"
              icon="👑"
              title="For Administrators"
              subtitle="Oversee, manage, and report at scale"
              features={adminFeatures}
              ctaLabel="Admin Access"
              ctaPath="/login"
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* ── STATS ──────────────────────────────────────────── */}
      <section className="stats-section section-padding" id="about">
        <div className="container">
          <div className="section-header-center" style={{ marginBottom: "var(--space-12)" }}>
            <span
              className="section-tag"
              style={{
                background: "rgba(255,255,255,0.12)",
                border: "1px solid rgba(255,255,255,0.2)",
                color: "white",
              }}
            >
               Platform Impact
            </span>
            <h2 className="section-title" style={{ color: "white" }}>
              Trusted by Students &amp; Organisations
            </h2>
            <p className="section-subtitle" style={{ color: "rgba(255,255,255,0.7)", maxWidth: "480px" }}>
              Numbers that reflect the reach and reliability of the platform across universities and industries.
            </p>
          </div>

          <div className="stats-grid stagger-children">
            {stats.map((s, i) => (
              <div className="stat-item" key={i}>
                <span className="stat-emoji">{s.emoji}</span>
                <div className="stat-number">{s.number}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ───────────────────────────────────── */}
      <section className="testimonials-section section-padding">
        <div className="container">
          <div className="section-header-center">
            <span className="section-tag"> User Stories</span>
            <h2 className="section-title">What Our Users Say</h2>
            <p className="section-subtitle">
              Real feedback from the students, employers, and administrators who use the portal every day.
            </p>
          </div>

          <div className="testimonials-grid stagger-children">
            {testimonials.map((t, i) => (
              <div className="testimonial-card" key={i}>
                <div className="testimonial-stars">
                  {Array(5).fill(0).map((_, j) => (
                    <span key={j} className="star">★</span>
                  ))}
                </div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">
                  <div
                    className="testimonial-avatar"
                    style={{ background: t.bg }}
                  >
                    {t.avatar}
                  </div>
                  <div className="testimonial-author-info">
                    <h4>{t.author}</h4>
                    <p>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────── */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-inner">
            <span className="cta-tag"> Ready to Begin?</span>

            <h2 className="cta-title">
              Start Your Internship
              <br />
              Journey Today
            </h2>

            <p className="cta-description">
              Join the platform to connect students with meaningful opportunities and organisations with tomorrow's talent.
            </p>

            <div className="cta-actions">
              <button
                className="btn btn-white btn-xl"
                onClick={() => navigate("/register")}
              >
                 Register Now
              </button>
              <button
                className="btn btn-lg"
                style={{
                  background: "rgba(255,255,255,0.12)",
                  border: "2px solid rgba(255,255,255,0.3)",
                  color: "white",
                  borderRadius: "var(--radius-lg)",
                  padding: "var(--space-4) var(--space-8)",
                  fontSize: "var(--text-lg)",
                }}
                onClick={() => navigate("/login")}
              >
                 Login
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;