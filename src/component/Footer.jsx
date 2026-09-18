import {
  FaGithub,
  FaLinkedinIn,
  FaXTwitter,
  FaWhatsapp,
} from "react-icons/fa6";

import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const socials = [
  {
    icon: <FaGithub />,
    href: "https://github.com/Azuka-ekene",
    label: "GitHub",
  },
  {
    icon: <FaLinkedinIn />,
    href: "https://www.linkedin.com/in/ekenedilichukwu-azuka-445864351",
    label: "LinkedIn",
  },
  {
    icon: <FaXTwitter />,
    href: "https://x.com/socialmediabby",
    label: "X",
  },
  {
    icon: <FaWhatsapp />,
    href: "https://wa.me/2348037203442",
    label: "WhatsApp",
  },
];

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* MAIN CTA */}

        <div className="footer-main">

          <div className="footer-cta">
            <p className="footer-label">
              AVAILABLE FOR OPPORTUNITIES
            </p>

            <h2>
              Have a project
              <span>or opportunity?</span>
            </h2>

            <p className="footer-description">
              I'm open to frontend development, DevOps roles,
              collaborations, and interesting projects.
            </p>

            <Link
              to="/hire-me"
              className="footer-contact-button"
            >
              Let's talk
              <FiArrowUpRight />
            </Link>
          </div>


          {/* CONTACT + SOCIALS */}

          <div className="footer-connect">
            <p className="footer-connect-title">
              GET IN TOUCH
            </p>

            <a
              href="mailto:azukaekene03@gmail.com"
              className="footer-email"
            >
              azukaekene03@gmail.com
            </a>

            <div className="footer-socials">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

        </div>


        {/* BOTTOM */}

        <div className="footer-bottom">
          <p>
            © 2026 Azuka Ekenedilichukwu
          </p>

          <p>
            Frontend Developer + DevOps Engineer
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;