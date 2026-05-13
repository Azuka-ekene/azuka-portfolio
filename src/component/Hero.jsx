import ME from "../assets/me.jpg";
import { useEffect, useRef } from "react";

import {
  FaGithub,
  FaLinkedin,
  FaXTwitter,
  FaWhatsapp,
} from "react-icons/fa6";

const Hero = () => {
  const revealRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.15 }
    );

    revealRefs.current.forEach((el) => el && observer.observe(el));
  }, []);

  const stack = [
    "React",
    "JavaScript",
    "Tailwind",
    "Figma",
    "Git & GitHub",
    "Responsive Design",
    "API Integration",
  ];

  const projects = [
    {
      title: "Gift Brand E-commerce Experience",
      desc: "Brand Identity • Frontend Execution",
    },
    {
      title: "Legaltech Dashboard",
      desc: "Figma • Responsive UI System",
    },
  ];

  return (
    <>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes glow {
          0%, 100% { box-shadow: 0 0 6px rgba(26,171,116,0.15); }
          50% { box-shadow: 0 0 14px rgba(26,171,116,0.35); }
        }

        @keyframes scrollBlink {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
      `}</style>

      <section
        style={{
          position: "relative",
          width: "100%",
          height: "100vh",
          overflow: "hidden",
          background: "#000",
        }}
      >
        {/* IMAGE */}
        <img
          src={ME}
          alt="Azuka"
          style={{
            position: "absolute",
            inset: 0,
            width: "40%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top center",
            opacity: 0.92,
            filter: "grayscale(15%) contrast(125%) brightness(58%)",
            mixBlendMode: "lighten",
            zIndex: 1,
            animation: "fadeIn 1.2s ease both",
          }}
        />

        {/* OVERLAY */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right, rgba(0,0,0,0.18), rgba(0,0,0,0.94))",
            zIndex: 2,
          }}
        />

        {/* CONTENT */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            right: "6%",
            transform: "translateY(-50%)",
            width: "45%",
            zIndex: 5,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* INTRO */}
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              color: "#1aab74",
              letterSpacing: "0.25em",
              fontSize: "0.65rem",
              marginBottom: "0.7rem",
              animation: "fadeUp 0.7s ease both",
            }}
          >
            FRONT-END DEVELOPER • DESIGNER
          </p>

          {/* NAME (UNCHANGED SIZE AS REQUESTED) */}
          <h1
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(2.4rem, 3.2vw, 3.2rem)",
              lineHeight: 0.95,
              color: "#fff",
              margin: 0,
              letterSpacing: "0.03em",
              textTransform: "uppercase",
              animation: "fadeIn 1s ease both",
            }}
          >
            AZUKA
            <br />
            EKENEDILICHUKWU
          </h1>

          {/* SUBTITLE */}
          <h2
            style={{
              fontFamily: "'DM Mono', monospace",
              color: "#9ca3af",
              fontSize: "0.82rem",
              marginTop: "0.7rem",
              letterSpacing: "0.12em",
              animation: "fadeUp 0.9s ease both",
            }}
          >
            Front-End Developer & Creative Designer
          </h2>

          {/* ABOUT */}
          <p
            ref={(el) => (revealRefs.current[0] = el)}
            style={{
              marginTop: "0.9rem",
              maxWidth: "520px",
              color: "#6b7280",
              fontSize: "0.82rem",
              lineHeight: 1.7,
              opacity: 0,
              transform: "translateY(18px)",
              transition: "0.7s ease",
              animation: "fadeUp 1s ease both",
            }}
          >
            I build immersive and responsive digital experiences that blend clean
            frontend engineering with intentional visual storytelling.
          </p>

          {/* STACK PILLS (UPGRADED FEEL) */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.35rem",
              marginTop: "0.9rem",
            }}
          >
            {stack.map((item, i) => (
              <span
                key={i}
                style={{
                  padding: "0.28rem 0.6rem",
                  fontSize: "0.62rem",
                  borderRadius: "999px",
                  border: "1px solid rgba(26,171,116,0.35)",
                  color: "#1aab74",
                  background: "rgba(26,171,116,0.04)",
                  animation: "glow 2.8s infinite ease-in-out",
                }}
              >
                {item}
              </span>
            ))}
          </div>

          {/* PROJECTS (MORE PREMIUM CARD FEEL) */}
          <div
            style={{
              marginTop: "1rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.6rem",
            }}
          >
            {projects.map((p, i) => (
              <div
                key={i}
                ref={(el) => (revealRefs.current[i + 1] = el)}
                style={{
                  padding: "0.75rem",
                  borderRadius: "10px",
                  border: "1px solid rgba(255,255,255,0.07)",
                  background:
                    "linear-gradient(145deg, rgba(255,255,255,0.03), rgba(0,0,0,0.25))",
                  opacity: 0,
                  transform: "translateY(18px)",
                  transition: "0.7s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 0 16px rgba(26,171,116,0.18)";
                  e.currentTarget.style.border =
                    "1px solid rgba(26,171,116,0.35)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.border =
                    "1px solid rgba(255,255,255,0.07)";
                }}
              >
                <h3 style={{ color: "#fff", margin: 0, fontSize: "0.85rem" }}>
                  {p.title}
                </h3>
                <p style={{ color: "#9ca3af", fontSize: "0.72rem" }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>

          {/* CONTACT */}
          <div
            style={{
              marginTop: "0.9rem",
              color: "#9ca3af",
              fontSize: "0.72rem",
            }}
          >
            <p style={{ margin: "2px 0" }}>azukaekene03@gmail.com</p>
            <p style={{ margin: "2px 0" }}>+234 8037203442</p>
          </div>

          {/* SOCIALS */}
          <div
            style={{
              display: "flex",
              gap: "0.9rem",
              marginTop: "0.9rem",
            }}
          >
            {[
              { icon: <FaGithub />, link: "https://github.com/Azuka-ekene" },
              { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/ekenedilichukwu-azuka-445864351" },
              { icon: <FaXTwitter />, link: "https://x.com/socialmediabby" },
              { icon: <FaWhatsapp />, link: "https://wa.me/2348037203442" },
            ].map((s, i) => (
              <a
                key={i}
                href={s.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#6b7280", fontSize: "0.95rem" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#1aab74")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#6b7280")}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* SCROLL */}
        <p
          style={{
            position: "absolute",
            right: "-1.4rem",
            top: "50%",
            transform: "translateY(-50%) rotate(90deg)",
            color: "#4b5563",
            fontSize: "0.5rem",
            letterSpacing: "0.2em",
            animation: "scrollBlink 2.5s infinite",
          }}
        >
          Scroll
        </p>
      </section>
    </>
  );
};

export default Hero;