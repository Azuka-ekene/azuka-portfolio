import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="navbar">
      <nav className="nav-container" aria-label="Main navigation">
        <Link
          to="/"
          className="nav-brand"
          aria-label="Azuka Ekenedilichukwu home"
        >
          <span>[</span>
          <strong>AE</strong>
          <span>]</span>
        </Link>

        <div className="desktop-nav">
          <Link
            to="/"
            className={location.pathname === "/" ? "nav-active" : ""}
          >
            Home
          </Link>

          <Link
            to="/about"
            className={location.pathname === "/about" ? "nav-active" : ""}
          >
            About
          </Link>

          <Link to="/#projects">Work</Link>

          <Link to="/hire-me" className="nav-contact">
            Let's Talk
            <FiArrowUpRight />
          </Link>
        </div>

        <button
          className="menu-button"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {menuOpen && (
        <div className="mobile-nav">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/#projects">Work</Link>

          <Link to="/hire-me" className="mobile-contact">
            Let's Talk
            <FiArrowUpRight />
          </Link>
        </div>
      )}
    </header>
  );
};

export default NavBar;