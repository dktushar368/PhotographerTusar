import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/siteData";
import "./Navbar.css";

/** Fixed navbar: transparent over the hero, solid once the page scrolls. */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Smooth scroll to a section and close the mobile menu.
  const goTo = (id) => (e) => {
    e.preventDefault();
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className={`nav ${scrolled ? "nav--solid" : ""}`}>
      <div className="nav__inner">
        <a href="#top" className="nav__brand" onClick={goTo("top")}>
          {site.name}
          <span className="nav__brand-role">{site.role}</span>
        </a>

        <nav className={`nav__links ${menuOpen ? "is-open" : ""}`}>
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={goTo(link.id)}>
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className={`nav__burger ${menuOpen ? "is-open" : ""}`}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
