import { useEffect, useState } from "react";
import "./Navbar.css";
import logo from "../../assets/logo-pic.jpg";
import siteData from "../../assets/site_data";
import useScrollSpy from "../../hooks/useScrollSpy";
import { ArrowUpRight, Close, Menu } from "../Icons/Icons";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

const SECTION_IDS = LINKS.map((link) => link.id);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useScrollSpy(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container navbar">
        <a
          className="brand"
          href="#home"
          onClick={closeMenu}
          aria-label="Birhanu Lamesa — back to top"
        >
          <span className="brand-mark">
            <img src={logo} alt="" />
          </span>
          <span className="brand-name">
            Birhanu<span>.</span>
          </span>
        </a>

        <nav
          id="primary-navigation"
          className={`nav-shell ${open ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          <div className="nav-drawer-head">
            <span className="nav-drawer-label">Navigate</span>
            <button
              type="button"
              className="nav-icon-btn"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              <Close />
            </button>
          </div>

          <ul className="nav-menu">
            {LINKS.map((link) => (
              <li key={link.id}>
                <a
                  className={`nav-link ${active === link.id ? "is-active" : ""}`}
                  href={`#${link.id}`}
                  aria-current={active === link.id ? "location" : undefined}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a className="btn btn-primary nav-cta" href="#contact" onClick={closeMenu}>
            Let&apos;s talk
            <ArrowUpRight />
          </a>

          <div className="nav-drawer-foot">
            <a href={`mailto:${siteData.email}`}>{siteData.email}</a>
            <p>{siteData.location}</p>
          </div>
        </nav>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="primary-navigation"
        >
          <Menu />
        </button>

        <button
          type="button"
          className={`nav-backdrop ${open ? "is-visible" : ""}`}
          onClick={closeMenu}
          aria-label="Close menu"
          tabIndex={-1}
        />
      </div>
    </header>
  );
};

export default Navbar;
