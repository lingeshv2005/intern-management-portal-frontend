const Footer = () => {
  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "Features", href: "#features" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  const legalLinks = [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms & Conditions", href: "#" },
  ];

  const scrollTo = (href) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <footer className="footer" id="contact">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <div className="footer-logo">
                <span className="footer-logo-icon">🎓</span>
                Internship Portal
              </div>
              <p>
                A comprehensive platform designed to connect students, employers, and
                administrators for seamless internship management, from application to
                completion certification.
              </p>
              <div className="footer-social">
                {["🐦", "💼", "📘", "📸"].map((emoji, i) => (
                  <a key={i} href="#" className="footer-social-btn" aria-label="Social link">
                    {emoji}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul className="footer-links">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}>
                      → {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div className="footer-col">
              <h4>Legal</h4>
              <ul className="footer-links">
                {legalLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>→ {link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="footer-col">
              <h4>Contact Us</h4>

              <div className="footer-contact-item">
                <div className="footer-contact-icon">✉️</div>
                <div className="footer-contact-text">
                  <strong>Email</strong>
                  support@internshipportal.com
                </div>
              </div>

              <div className="footer-contact-item">
                <div className="footer-contact-icon">📞</div>
                <div className="footer-contact-text">
                  <strong>Phone</strong>
                  +91 XXXXX XXXXX
                </div>
              </div>

              <div className="footer-contact-item">
                <div className="footer-contact-icon">📍</div>
                <div className="footer-contact-text">
                  <strong>Location</strong>
                  India
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p className="footer-copyright">
              © 2026 Internship Management Portal. All rights reserved.
            </p>
            <ul className="footer-legal-links">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;