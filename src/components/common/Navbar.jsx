import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const navLinks = [
    { href: "#home",      label: "Home" },
    { href: "#features",  label: "Features" },
    { href: "#how-it-works", label: "How It Works" },
    { href: "#students",  label: "For Students" },
    { href: "#employers", label: "For Employers" },
    { href: "#about",     label: "About" },
    { href: "#contact",   label: "Contact" },
  ];

  const scrollTo = (href) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
      <div className="navbar-inner">
        {/* Logo */}
        <a
          href="#home"
          className="navbar-logo"
          onClick={(e) => { e.preventDefault(); scrollTo("#home"); }}
        >
          <span className="navbar-logo-icon">🎓</span>
          Internship<span>&nbsp;Portal</span>
        </a>

        {/* Desktop nav */}
        <ul className="navbar-nav">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="navbar-actions">
          <button className="btn btn-ghost" onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="btn btn-primary" onClick={() => navigate("/register")}>
            Register
          </button>

          {/* Hamburger */}
          <button
            className={`navbar-hamburger${menuOpen ? " open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`navbar-mobile${menuOpen ? " open" : ""}`}>
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
          >
            {link.label}
          </a>
        ))}
        <div className="navbar-mobile-actions">
          <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => navigate("/register")}>
            Register
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;