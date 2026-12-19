import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EASE, useMotionFlags } from "../motion";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Activities", href: "#activities" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onResumeClick }) {
  const { reduced } = useMotionFlags();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const ids = navLinks.map((link) => link.href.slice(1));
      for (let i = ids.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(ids[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(`#${ids[i]}`);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (event, href) => {
    event.preventDefault();
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <motion.nav
      className={`navbar${scrolled ? " navbar--scrolled" : ""}`}
      initial={reduced ? false : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: EASE }}
    >
      <div className="navbar-inner">
        <a href="#hero" onClick={(event) => go(event, "#hero")} className="navbar-logo">
          Prabesh Kattel<span className="navbar-logo-dot">.</span>
        </a>

        <ul className="nav-desktop-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(event) => go(event, link.href)}
                className={`nav-link${active === link.href ? " nav-link--active" : ""}`}
              >
                {link.label}
                {active === link.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="nav-underline"
                    transition={{ duration: 0.35, ease: EASE }}
                  />
                )}
              </a>
            </li>
          ))}
          <li>
            <button type="button" onClick={onResumeClick} className="nav-resume-btn">
              Resume
            </button>
          </li>
        </ul>

        <button
          type="button"
          className={`nav-hamburger${menuOpen ? " nav-hamburger--open" : ""}`}
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span className="nav-bar" />
          <span className="nav-bar" />
          <span className="nav-bar" />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="nav-mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0.01 : 0.4, ease: EASE }}
          >
            <ul className="nav-mobile-list">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={(event) => go(event, link.href)} className="nav-mobile-link">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onResumeClick();
                  }}
                  className="nav-mobile-resume"
                >
                  View Resume
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
