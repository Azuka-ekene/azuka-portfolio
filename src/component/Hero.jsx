import ME from "../assets/me.jpg";
import { Link } from "react-router-dom";
import {
  FiArrowDownRight,
  FiArrowUpRight,
} from "react-icons/fi";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">

        {/* LEFT SIDE */}
        <div className="hero-content">
          <p className="hero-label">
            FRONTEND DEVELOPER + DEVOPS ENGINEER
          </p>

          <h1 className="hero-title">
            Hi, I'm Azuka.
            <span>
              I build websites that work beautifully.
            </span>
          </h1>

          <p className="hero-description">
            I'm a Frontend Developer and DevOps Engineer
            focused on building responsive web experiences
            and working with the tools that get them reliably
            into production.
          </p>

          <div className="hero-actions">
            <a
              href="#projects"
              className="primary-button"
            >
              View my work
              <FiArrowDownRight />
            </a>

            <Link
              to="/hire-me"
              className="text-button"
            >
              Let's talk
              <FiArrowUpRight />
            </Link>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="hero-photo-wrapper">
          <img
            src={ME}
            alt="Azuka Ekenedilichukwu"
            className="hero-photo"
          />

          <div className="photo-tag">
            <span className="status-dot"></span>
            Open to opportunities
          </div>
        </div>

      </div>

      {/* STACK */}
      <div className="hero-stack">
        <span>React</span>
        <span>JavaScript</span>
        <span>Git</span>
        <span>Linux</span>
        <span>AWS</span>
        <span>Figma</span>
      </div>
    </section>
  );
};

export default Hero;