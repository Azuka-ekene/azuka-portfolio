import ME from "../assets/me.jpg";
import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin, FaXTwitter, FaWhatsapp } from "react-icons/fa6";

const SEA = "#1aab74";

const stack = [
  "React", "JavaScript", "Tailwind",
  "Figma", "Git & GitHub", "Responsive Design", "API Integration",
];

const socials = [
  { icon: <FaGithub />,   href: "https://github.com/Azuka-ekene" },
  { icon: <FaLinkedin />, href: "https://www.linkedin.com/in/ekenedilichukwu-azuka-445864351" },
  { icon: <FaXTwitter />, href: "https://x.com/socialmediabby" },
  { icon: <FaWhatsapp />, href: "https://wa.me/2348037203442" },
];

const Hero = () => {
  const revealRefs = useRef([]);
  const [cursor, setCursor] = useState({ x: 30, y: 60 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.style.opacity = "1";
            e.target.style.transform = "translateY(0)";
          }
        }),
      { threshold: 0.12 }
    );
    revealRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const addRef = (el) => {
    if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el);
  };

  return (
    <>
      <style>{`
        @keyframes fadeIn  { from{opacity:0} to{opacity:1} }
        @keyframes fadeUp  { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes glow    { 0%,100%{box-shadow:0 0 0 1px rgba(26,171,116,0.3)} 50%{box-shadow:0 0 0 1px rgba(26,171,116,0.7),0 0 18px rgba(26,171,116,0.2)} }
        @keyframes blink   { 0%,100%{opacity:0.25} 50%{opacity:1} }
        @keyframes scanline{ 0%{transform:translateY(-100%)} 100%{transform:translateY(100vh)} }
      `}</style>

      <section
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setCursor({
            x: ((e.clientX - r.left) / r.width)  * 100,
            y: ((e.clientY - r.top)  / r.height) * 100,
          });
        }}
        style={{
          position: "relative",
          width: "100%",
          height: "100vh",
          overflow: "hidden",
          background: `radial-gradient(ellipse 55% 65% at ${cursor.x}% ${cursor.y}%, rgba(26,171,116,0.15) 0%, #000 65%)`,
          transition: "background 0.15s ease",
        }}
      >
        {/* Scanline sweep */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(255,255,255,0.012) 3px,rgba(255,255,255,0.012) 4px)",
            zIndex: 0,
            pointerEvents: "none",
          }}
        />

        {/* Photo */}
        <img
          src={ME}
          alt="Azuka Ekenedilichukwu"
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "42%",
            height: "95%",
            objectFit: "cover",
            objectPosition: "top center",
            filter: "grayscale(12%) contrast(125%) brightness(52%)",
            mixBlendMode: "lighten",
            zIndex: 1,
            animation: "fadeIn 1.2s ease both",
          }}
        />

        {/* Gradient — photo fades into dark */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.96) 52%)",
            zIndex: 2,
            pointerEvents: "none",
          }}
        />

        {/* ── RIGHT COLUMN ── */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            right: "5%",
            transform: "translateY(-50%)",
            width: "52%",
            zIndex: 5,
            display: "flex",
            flexDirection: "column",
            gap: 0,
          }}
        >
          {/* Eyebrow */}
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              color: SEA,
              letterSpacing: "0.22em",
              fontSize: "0.62rem",
              marginBottom: "0.6rem",
              animation: "fadeUp 0.6s 0.05s ease both",
              textTransform: "uppercase",
            }}
          >
            Front-End Developer • Designer
          </p>

          {/* Name */}
          <h1
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(2.6rem, 3.4vw, 3.4rem)",
              lineHeight: 0.95,
              color: "#fff",
              margin: 0,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              animation: "fadeIn 1s 0.1s ease both",
            }}
          >
            AZUKA
            <br />
            EKENEDILICHUKWU
          </h1>

          {/* Subtitle */}
          <h2
            style={{
              fontFamily: "'DM Mono', monospace",
              color: "#9ca3af",
              fontSize: "0.78rem",
              marginTop: "0.6rem",
              letterSpacing: "0.1em",
              fontWeight: 400,
              animation: "fadeUp 0.7s 0.15s ease both",
            }}
          >
            Building interfaces that feel inevitable.
          </h2>

          {/* Bio */}
          <p
            ref={addRef}
            style={{
              marginTop: "0.8rem",
              maxWidth: "480px",
              color: "#6b7280",
              fontSize: "0.78rem",
              lineHeight: 1.75,
              opacity: 0,
              transform: "translateY(18px)",
              transition: "opacity 0.7s ease, transform 0.7s ease",
            }}
          >
            I build immersive, responsive digital experiences that merge
            clean frontend engineering with intentional visual storytelling.
            Currently open to new opportunities.
          </p>

          {/* Stack pills */}
          <div
            ref={addRef}
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.3rem",
              marginTop: "0.85rem",
              opacity: 0,
              transform: "translateY(18px)",
              transition: "opacity 0.7s 0.1s ease, transform 0.7s 0.1s ease",
            }}
          >
            {stack.map((item) => (
              <span
                key={item}
                style={{
                  padding: "0.26rem 0.65rem",
                  fontSize: "0.58rem",
                  borderRadius: "999px",
                  border: "1px solid rgba(26,171,116,0.3)",
                  color: SEA,
                  background: "rgba(26,171,116,0.04)",
                  fontFamily: "'DM Mono', monospace",
                  letterSpacing: "0.06em",
                  animation: "glow 3s infinite ease-in-out",
                }}
              >
                {item}
              </span>
            ))}
          </div>

          {/* Contact row */}
          <div
            ref={addRef}
            style={{
              marginTop: "0.9rem",
              opacity: 0,
              transform: "translateY(18px)",
              transition: "opacity 0.7s 0.2s ease, transform 0.7s 0.2s ease",
            }}
          >
            <p
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.65rem",
                color: "#9ca3af",
                letterSpacing: "0.06em",
                lineHeight: 1.9,
                margin: 0,
              }}
            >
              <span style={{ color: SEA }}>E</span> azukaekene03@gmail.com
              <br />
              <span style={{ color: SEA }}>T</span> +234 8037203442
            </p>
          </div>

          {/* Socials */}
          <div
            ref={addRef}
            style={{
              display: "flex",
              gap: "1rem",
              marginTop: "0.8rem",
              opacity: 0,
              transform: "translateY(18px)",
              transition: "opacity 0.7s 0.25s ease, transform 0.7s 0.25s ease",
            }}
          >
            {socials.map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#4b5563",
                  fontSize: "1.1rem",
                  transition: "color 0.25s ease, transform 0.25s ease",
                  display: "flex",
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

          {/* CTA */}
          <div
            ref={addRef}
            style={{
              marginTop: "1rem",
              display: "flex",
              gap: "0.75rem",
              opacity: 0,
              transform: "translateY(18px)",
              transition: "opacity 0.7s 0.3s ease, transform 0.7s 0.3s ease",
            }}
          >
            <a
              href="mailto:azukaekene03@gmail.com"
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.65rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                backgroundColor: SEA,
                color: "#000",
                padding: "10px 24px",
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
              Hire Me
            </a>
            <a
              href="#projects"
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.65rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#6b7280",
                padding: "10px 22px",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "2px",
                textDecoration: "none",
                transition: "color 0.3s, border-color 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#e5e7eb";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#6b7280";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
              }}
            >
              View Work ↓
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <p
          aria-hidden="true"
          style={{
            position: "absolute",
            right: "-1.2rem",
            top: "50%",
            transform: "translateY(-50%) rotate(90deg)",
            fontFamily: "'DM Mono', monospace",
            color: "#374151",
            fontSize: "0.5rem",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            zIndex: 6,
            animation: "blink 2.5s infinite",
          }}
        >
          Scroll
        </p>

        {/* Vertical line */}
        <div
          style={{
            position: "absolute",
            right: "2.5rem",
            top: "30%",
            width: "1px",
            height: "60px",
            background: "linear-gradient(to bottom, transparent, rgba(26,171,116,0.45), transparent)",
            zIndex: 6,
          }}
        />
      </section>
    </>
  );
};

export default Hero;