import { FaGithub, FaLinkedin, FaXTwitter, FaWhatsapp } from "react-icons/fa6";
import { useEffect, useRef, useState } from "react";

const SEA = "#1aab74";

const socials = [
  { icon: <FaGithub />,   href: "https://github.com/Azuka-ekene",   label: "GitHub" },
  { icon: <FaLinkedin />, href: "https://www.linkedin.com/in/ekenedilichukwu-azuka-445864351", label: "LinkedIn" },
  { icon: <FaXTwitter />, href: "https://x.com/socialmediabby",      label: "Twitter / X" },
  { icon: <FaWhatsapp />, href: "https://wa.me/2348037203442",        label: "WhatsApp" },
];

const Footer = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={ref}
      style={{
        backgroundColor: "#000",
        borderTop: "1px solid rgba(26,171,116,0.15)",
        padding: "4rem 5rem 2.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "200px",
          background: "radial-gradient(ellipse at bottom, rgba(26,171,116,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "3rem",
        }}
      >
        {/* Top row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          {/* Left — CTA */}
          <div style={{ maxWidth: "400px" }}>
            <p
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.62rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: SEA,
                marginBottom: "0.8rem",
              }}
            >
              Open to work
            </p>
            <h3
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2rem, 3.5vw, 3.2rem)",
                color: "#fff",
                margin: "0 0 1rem 0",
                letterSpacing: "0.03em",
                lineHeight: 0.95,
              }}
            >
              Let's build something
              <br />
              <span style={{ color: SEA }}>extraordinary.</span>
            </h3>
            <a
              href="mailto:azukaekene03@gmail.com"
              style={{
                display: "inline-block",
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.65rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                backgroundColor: SEA,
                color: "#000",
                padding: "11px 28px",
                border: `2px solid ${SEA}`,
                borderRadius: "2px",
                textDecoration: "none",
                fontWeight: 500,
                transition: "background 0.3s, color 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = SEA;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = SEA;
                e.currentTarget.style.color = "#000";
              }}
            >
              Hire Me →
            </a>
          </div>

          {/* Right — contact + socials */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: "1.2rem",
            }}
          >
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.67rem",
                color: "#6b7280",
                letterSpacing: "0.06em",
                lineHeight: 1.9,
                textAlign: "right",
              }}
            >
              <p style={{ margin: 0 }}>
                <span style={{ color: SEA }}>E</span> azukaekene03@gmail.com
              </p>
              <p style={{ margin: 0 }}>
                <span style={{ color: SEA }}>T</span> +234 8037203442
              </p>
            </div>

            <div style={{ display: "flex", gap: "1.2rem" }}>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  style={{
                    color: "#4b5563",
                    fontSize: "1.05rem",
                    display: "flex",
                    transition: "color 0.25s ease, transform 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = SEA;
                    e.currentTarget.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#4b5563";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            width: "100%",
            height: "1px",
            background: "linear-gradient(to right, rgba(26,171,116,0.3), transparent)",
            opacity: visible ? 1 : 0,
            transition: "opacity 0.9s 0.2s ease",
          }}
        />

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            opacity: visible ? 1 : 0,
            transition: "opacity 0.7s 0.3s ease",
          }}
        >
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.6rem",
              color: "#374151",
              letterSpacing: "0.1em",
              margin: 0,
            }}
          >
            © 2025 — Azuka Ekenedilichukwu
          </p>
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.6rem",
              color: "#374151",
              letterSpacing: "0.1em",
              margin: 0,
            }}
          >
            Built with React + Vite
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;