import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const SEA = "#1aab74";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=DM+Mono:wght@400;500&display=swap');

  .nav-root {
    position: sticky;
    top: 0;
    z-index: 999;
    background: #000;
    border-bottom: 1px solid rgba(26,171,116,0.18);
    transition: border-color 0.45s ease, box-shadow 0.45s ease;
  }

  .nav-root.nav-scrolled {
    border-bottom-color: rgba(26,171,116,0.45);
    box-shadow: 0 4px 48px rgba(26,171,116,0.06);
  }

  .nav-inner {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 2.5rem;
    height: 70px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .nav-logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.5rem;
    font-weight: 600;
    color: #fff;
    text-decoration: none;
    letter-spacing: 0.03em;
    display: flex;
    align-items: center;
    gap: 0;
    user-select: none;
  }

  .nav-logo .bracket {
    color: ${SEA};
    font-weight: 400;
    font-size: 1.75rem;
    line-height: 1;
    transition: opacity 0.3s ease;
  }

  .nav-logo:hover .bracket {
    opacity: 0.7;
  }

  .nav-logo .initials {
    padding: 0 4px;
    letter-spacing: 0.08em;
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 2.8rem;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .nav-link {
    position: relative;
    text-decoration: none;
    color: #6b7280;
    font-family: 'DM Mono', monospace;
    font-size: 0.72rem;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    padding-bottom: 3px;
    transition: color 0.3s ease;
  }

  .nav-link::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 1px;
    background: ${SEA};
    transition: width 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .nav-link:hover {
    color: #e5e7eb;
  }

  .nav-link:hover::after {
    width: 100%;
  }

  .nav-link.nav-active {
    color: #e5e7eb;
  }

  .nav-link.nav-active::after {
    width: 60%;
    background: ${SEA};
    opacity: 0.6;
  }

  .nav-cta {
    color: ${SEA} !important;
    border: 1px solid rgba(26,171,116,0.35);
    padding: 8px 22px;
    border-radius: 2px;
    font-size: 0.72rem;
    letter-spacing: 0.14em;
    transition: background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
  }

  .nav-cta::after {
    display: none !important;
  }

  .nav-cta:hover {
    color: ${SEA} !important;
    background: rgba(26,171,116,0.08);
    border-color: ${SEA};
    box-shadow: 0 0 16px rgba(26,171,116,0.12);
  }

  @keyframes navFadeDown {
    from { opacity: 0; transform: translateY(-6px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .nav-root {
    animation: navFadeDown 0.5s ease both;
  }

  .nav-links li {
    animation: navFadeDown 0.5s ease both;
  }

  .nav-links li:nth-child(1) { animation-delay: 0.05s; }
  .nav-links li:nth-child(2) { animation-delay: 0.10s; }
  .nav-links li:nth-child(3) { animation-delay: 0.15s; }
`;

const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
];

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{styles}</style>

      <nav
        className={`nav-root${
          scrolled ? " nav-scrolled" : ""
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="nav-inner">

          {/* LOGO */}
          <Link
            to="/"
            className="nav-logo"
            aria-label="Azuka Ekenedilichukwu — Home"
          >
            <span
              className="bracket"
              aria-hidden="true"
            >
              [
            </span>

            <span className="initials">
              AE
            </span>

            <span
              className="bracket"
              aria-hidden="true"
            >
              ]
            </span>
          </Link>

          {/* NAVIGATION */}
          <ul className="nav-links">

            {NAV_LINKS.map(({ label, path }) => {
              const isActive =
                location.pathname === path;

              return (
                <li key={label}>
                  <Link
                    to={path}
                    className={[
                      "nav-link",
                      isActive
                        ? "nav-active"
                        : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    aria-current={
                      isActive
                        ? "page"
                        : undefined
                    }
                  >
                    {label}
                  </Link>
                </li>
              );
            })}

            {/* HIRE ME BUTTON */}
            <li>
              <a
                href="mailto:azukaekene03@gmail.com"
                className="nav-link nav-cta"
              >
                HIRE ME
              </a>
            </li>

          </ul>
        </div>
      </nav>
    </>
  );
};

export default NavBar;