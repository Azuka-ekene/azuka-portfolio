import { useEffect, useRef, useState } from "react";

const SEA = "#1aab74";

const projects = [
  {
    number: "01",
    title: "Fintech Dashboard",
    category: "Frontend • Data Visualization",
    description:
      "A sleek, data-rich fintech dashboard built for clarity and speed. Features real-time chart rendering, transaction tracking, and a fully responsive layout built for scale.",
    stack: ["React", "JavaScript", "CSS", "Recharts"],
    live: "https://fintech-dashboard-wheat.vercel.app/",
    year: "2026",
  },
  {
    number: "02",
    title: "The Real Thing",
    category: "E-Commerce • UI/UX",
    description:
      "A full e-commerce storefront with product listing, cart flow, and responsive design. Every interaction was crafted to feel native and intentional — built for conversion.",
    stack: ["React", "JavaScript", "Tailwind", "API Integration"],
    live: "https://the-real-thing-website.vercel.app/",
    year: "2026",
  },
  {
    number: "03",
    title: "Portfolio v1",
    category: "Personal • Design System",
    description:
      "First iteration of my personal portfolio — the foundation this site was built on. Showcases early design sensibility and frontend architecture decisions.",
    stack: ["React", "Vite", "CSS", "React Router"],
    live: "https://azuka-portfolio.vercel.app/",
    year: "2026",
  },
];

const ProjectCard = ({ project, index }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "grid",
        gridTemplateColumns: "80px 1fr auto",
        alignItems: "start",
        gap: "2rem",
        padding: "2.2rem 0",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(36px)",
        transition: `opacity 0.7s ${index * 0.12}s ease, transform 0.7s ${index * 0.12}s ease`,
        cursor: "default",
      }}
    >
      {/* Number */}
      <span
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "3.5rem",
          lineHeight: 1,
          color: hovered ? SEA : "rgba(255,255,255,0.07)",
          transition: "color 0.4s ease",
          letterSpacing: "0.04em",
          paddingTop: "4px",
        }}
      >
        {project.number}
      </span>

      {/* Body */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
        {/* Category */}
        <p
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.6rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: SEA,
            margin: 0,
          }}
        >
          {project.category} — {project.year}
        </p>

        {/* Title */}
        <h3
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
            color: hovered ? "#fff" : "#d1d5db",
            margin: 0,
            letterSpacing: "0.04em",
            transition: "color 0.35s ease",
          }}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.74rem",
            color: "#4b5563",
            lineHeight: 1.8,
            maxWidth: "520px",
            margin: 0,
            transition: "color 0.35s ease",
            ...(hovered && { color: "#6b7280" }),
          }}
        >
          {project.description}
        </p>

        {/* Stack */}
        <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginTop: "0.2rem" }}>
          {project.stack.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.55rem",
                letterSpacing: "0.1em",
                color: hovered ? SEA : "#374151",
                border: `1px solid ${hovered ? "rgba(26,171,116,0.35)" : "rgba(255,255,255,0.08)"}`,
                borderRadius: "999px",
                padding: "0.2rem 0.6rem",
                transition: "all 0.35s ease",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Live link */}
      <a
        href={project.live}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.62rem",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: hovered ? SEA : "#374151",
          textDecoration: "none",
          border: `1px solid ${hovered ? "rgba(26,171,116,0.4)" : "rgba(255,255,255,0.07)"}`,
          padding: "8px 18px",
          borderRadius: "2px",
          whiteSpace: "nowrap",
          marginTop: "6px",
          transition: "all 0.35s ease",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          ...(hovered && { boxShadow: "0 0 18px rgba(26,171,116,0.12)" }),
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "rgba(26,171,116,0.08)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "transparent";
        }}
      >
        Live ↗
      </a>
    </div>
  );
};

const Projects = () => {
  const headingRef = useRef(null);
  const [headingVisible, setHeadingVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setHeadingVisible(true); },
      { threshold: 0.2 }
    );
    if (headingRef.current) observer.observe(headingRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      style={{
        backgroundColor: "#000",
        padding: "7rem 5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Faint background glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "20%",
          left: "-10%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(26,171,116,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        {/* Section heading */}
        <div
          ref={headingRef}
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            marginBottom: "1rem",
            opacity: headingVisible ? 1 : 0,
            transform: headingVisible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.65rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: SEA,
                marginBottom: "0.6rem",
              }}
            >
              Selected Work
            </p>
            <h2
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(3rem, 6vw, 5.5rem)",
                color: "#fff",
                margin: 0,
                letterSpacing: "0.03em",
                lineHeight: 0.95,
              }}
            >
              Projects
            </h2>
          </div>

          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.68rem",
              color: "#374151",
              letterSpacing: "0.08em",
              paddingBottom: "0.6rem",
            }}
          >
            {projects.length} case studies
          </p>
        </div>

        {/* Divider */}
        <div
          style={{
            width: "100%",
            height: "1px",
            background: "linear-gradient(to right, rgba(26,171,116,0.4), transparent)",
            marginBottom: "0.5rem",
            opacity: headingVisible ? 1 : 0,
            transition: "opacity 0.9s 0.2s ease",
          }}
        />

        {/* Project list */}
        {projects.map((p, i) => (
          <ProjectCard key={p.number} project={p} index={i} />
        ))}

      </div>
    </section>
  );
};

export default Projects;