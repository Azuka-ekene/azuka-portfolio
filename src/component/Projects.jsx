import { useEffect, useRef, useState } from "react";

const GREEN = "#69a77c";
const GREEN_DARK = "#1d5a34";

const projects = [
  {
    number: "01",
    title: "Lendsqr Admin Console",
    category: "Fintech • Technical Assessment",
    description:
      "The take-home assessment for a Lendsqr frontend role: a full admin console with protected auth routes, a 500-record user table with search, filtering and pagination, and cached data fetching throughout. Written in strict TypeScript with unit tests covering every page state.",
    stack: ["React", "TypeScript", "React Query", "Vitest"],
    live: "https://azuka-ekenedilichukwu-lendsqr-fe-test.vercel.app",
    year: "2026",
  },
  {
    number: "02",
    title: "Fintech Dashboard",
    category: "Frontend • Data Visualization",
    description:
      "A sleek, data-rich fintech dashboard built for clarity and speed. Features real-time chart rendering, transaction tracking, and a fully responsive layout built for scale.",
    stack: ["React", "JavaScript", "CSS", "Recharts"],
    live: "https://fintech-dashboard-wheat.vercel.app/",
    year: "2026",
  },
  {
    number: "03",
    title: "The Real Thing",
    category: "E-Commerce • UI/UX",
    description:
      "A full e-commerce storefront with product listing, cart flow, and responsive design. Every interaction was crafted to feel native and intentional — built for conversion.",
    stack: ["React", "JavaScript", "Tailwind", "API Integration"],
    live: "https://the-real-thing-website.vercel.app/",
    year: "2026",
  },
  {
    number: "04",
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
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`project-card ${
        visible ? "project-card-visible" : ""
      }`}
      style={{
        transitionDelay: `${index * 80}ms`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* NUMBER */}

      <span
        className={`project-number ${
          hovered ? "project-number-active" : ""
        }`}
        aria-hidden="true"
      >
        {project.number}
      </span>

      {/* PROJECT INFORMATION */}

      <div className="project-content">
        <p className="project-category">
          {project.category} — {project.year}
        </p>

        <h3 className="project-title">
          {project.title}
        </h3>

        <p className="project-description">
          {project.description}
        </p>

        <div
          className="project-stack"
          aria-label={`Technologies used for ${project.title}`}
        >
          {project.stack.map((technology) => (
            <span key={technology}>
              {technology}
            </span>
          ))}
        </div>
      </div>

      {/* LIVE PROJECT */}

      <a
        href={project.live}
        target="_blank"
        rel="noopener noreferrer"
        className="project-live-link"
        aria-label={`View ${project.title} live`}
      >
        View live
        <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
};

const Projects = () => {
  return (
    <section
      id="projects"
      className="projects-section"
    >
      <div className="projects-container">

        {/* HEADER */}

        <div className="projects-header">
          <div>
            <p className="projects-label">
              SELECTED WORK
            </p>

            <h2>
              Projects
            </h2>
          </div>

          <p className="projects-count">
            {projects.length} selected projects
          </p>
        </div>

        {/* PROJECT LIST */}

        <div className="projects-list">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;