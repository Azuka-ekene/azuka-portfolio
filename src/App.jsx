
import { useEffect, useState } from "react";

const C = {
  bg: "#0B0D10",
  panel: "#12151A",
  panelLight: "#191D23",
  border: "#303640",
  white: "#F1F3F5",
  muted: "#9299A3",
  silver: "#C4CAD2",
  lime: "#C7FF55",
};

const socials = [
  {
    name: "GitHub",
    handle: "Azuka-ekene",
    url: "https://github.com/Azuka-ekene",
  },
  {
    name: "LinkedIn",
    handle: "Connect with me",
    url: "https://www.linkedin.com/",
  },
  {
    name: "X",
    handle: "Follow my thoughts",
    url: "https://x.com/",
  },
  {
    name: "Email",
    handle: "azukaekene03@gmail.com",
    url: "mailto:azukaekene03@gmail.com",
  },
  {
    name: "WhatsApp",
    handle: "Let's talk",
    url: "https://wa.me/",
  },
];

const projects = [
  {
    number: "01",
    name: "The Real Thing",
    category: "E-COMMERCE",
    description:
      "A modern e-commerce experience for a gifting and jersey brand. Focused on product discovery, responsive layouts and a seamless shopping experience.",
    stack: ["React", "Vite", "JavaScript", "CSS"],
    role: "Frontend Development",
    mark: "TRT",
    link: "",
    github: "",
  },
  {
    number: "02",
    name: "FinFlow",
    category: "FINTECH / DASHBOARD",
    description:
      "A fintech dashboard concept built around clear financial data presentation, interactive visualisations and a thoughtful user experience.",
    stack: ["React", "Vite", "Recharts", "Zustand"],
    role: "Frontend Development",
    mark: "FF",
    link: "",
    github: "",
  },
  {
    number: "03",
    name: "Lendsqr Admin Console",
    category: "FINTECH / ADMIN",
    description:
      "A frontend implementation of an administration interface, with structured data presentation, dashboard layouts and intuitive user interactions.",
    stack: ["React", "JavaScript", "CSS"],
    role: "Frontend Development",
    mark: "L",
    link: "",
    github: "",
  },
  {
    number: "04",
    name: "Oathlify",
    category: "WEB APPLICATION",
    description:
      "A digital product project showcasing frontend engineering, responsive interface design and the implementation of user-facing web experiences.",
    stack: ["React", "JavaScript", "CSS"],
    role: "Frontend Development",
    mark: "O",
    link: "",
    github: "",
  },
];

function SectionTag({ number, children }) {
  return (
    <div style={s.sectionTag}>
      <span style={{ color: C.lime }}>{number}</span>
      <span>{children}</span>
      <span style={s.tagLine} />
    </div>
  );
}

function ChromeObject() {
  return (
    <div className="chrome-object" style={s.chromeObject}>
      <svg viewBox="0 0 480 550" width="100%" height="100%">
        <defs>
          <linearGradient id="metal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="15%" stopColor="#69717D" />
            <stop offset="29%" stopColor="#E7EBEF" />
            <stop offset="45%" stopColor="#505965" />
            <stop offset="61%" stopColor="#FFFFFF" />
            <stop offset="75%" stopColor="#747D89" />
            <stop offset="90%" stopColor="#E5E9ED" />
            <stop offset="100%" stopColor="#454C56" />
          </linearGradient>
          <linearGradient id="metalHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#69717D" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#69717D" />
          </linearGradient>
          <radialGradient id="metalSphere" cx="32%" cy="25%" r="75%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="30%" stopColor="#DCE1E7" />
            <stop offset="60%" stopColor="#656E7A" />
            <stop offset="100%" stopColor="#171B21" />
          </radialGradient>
        </defs>

        <ellipse
          cx="240"
          cy="485"
          rx="145"
          ry="22"
          fill="#000000"
          opacity=".5"
        />

        <path
          d="M224 45 C320 8 415 73 410 173 C405 257 333 278 321 343 C305 430 377 476 294 500 C220 521 131 479 116 407 C102 340 181 287 195 223 C209 164 125 91 224 45Z"
          fill="url(#metal)"
          stroke="#AEB6C0"
          strokeWidth="2"
        />

        <path
          d="M224 45 C160 106 248 164 270 220 C299 293 218 337 185 388"
          stroke="url(#metalHighlight)"
          strokeWidth="15"
          fill="none"
          strokeLinecap="round"
        />

        <path
          d="M410 173 C405 257 333 278 321 343"
          stroke="#FFFFFF"
          strokeWidth="5"
          fill="none"
          opacity=".8"
        />

        <circle
          cx="333"
          cy="130"
          r="65"
          fill="url(#metalSphere)"
          stroke="#AEB6C0"
          strokeWidth="1.5"
        />

        <ellipse
          cx="310"
          cy="106"
          rx="28"
          ry="10"
          fill="#FFFFFF"
          opacity=".7"
          transform="rotate(-28 310 106)"
        />

        <path
          d="M94 306 C131 256 170 260 192 300 C211 333 189 376 148 393"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3"
          opacity=".5"
        />
      </svg>
    </div>
  );
}

function App() {
  const [active, setActive] = useState("home");
  const [formStatus, setFormStatus] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) setActive(visible[0].target.id);
      },
      { threshold: 0.45 }
    );

    document.querySelectorAll("main section[id]").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const navigate = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const formId = import.meta.env.VITE_FORMSPREE_ID;

    if (!formId) {
      const subject = encodeURIComponent(
        `Portfolio enquiry from ${data.get("name")}`
      );
      const body = encodeURIComponent(
        `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
      );

      window.location.href =
        `mailto:azukaekene03@gmail.com?subject=${subject}&body=${body}`;

      setFormStatus("Opening your email application...");
      return;
    }

    setLoading(true);
    setFormStatus("");

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) throw new Error("Request failed");

      form.reset();
      setFormStatus("Your message has been sent. Thank you!");
    } catch {
      setFormStatus(
        "Message failed. Please email azukaekene03@gmail.com directly."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={s.page}>
      <div style={s.frame}>
        <header style={s.navbar}>
          <button onClick={() => navigate("home")} style={s.logo}>
            AZUKA<span style={{ color: C.lime }}>.</span>
          </button>

          <nav style={s.nav}>
            {["home", "work", "about", "contact"].map((item) => (
              <button
                key={item}
                onClick={() => navigate(item)}
                style={{
                  ...s.navItem,
                  color: active === item ? C.lime : C.muted,
                }}
                aria-current={active === item ? "page" : undefined}
              >
                {item}
              </button>
            ))}
          </nav>

          <a href="mailto:azukaekene03@gmail.com" style={s.navCta}>
            LET'S TALK <span>↗</span>
          </a>
        </header>

        <main>
          {/* HERO */}
          <section id="home" style={s.hero}>
            <div style={s.heroGrid} />

            <div style={s.heroContent}>
              <div style={s.status}>
                <span style={s.statusDot} />
                AVAILABLE FOR OPPORTUNITIES
              </div>

              <p style={s.mono}>HELLO, I'M AZUKA EKENE</p>

              <h1 style={s.heroTitle}>
                Building
                <br />
                digital
                <br />
                <span>experiences.</span>
              </h1>

              <p style={s.heroDescription}>
                Frontend Developer, Designer and DevOps Engineer.
                I build thoughtful digital products through technology,
                design and a little obsession with detail.
              </p>

              <div style={s.heroActions}>
                <button onClick={() => navigate("work")} style={s.primaryBtn}>
                  EXPLORE MY WORK <span>↗</span>
                </button>

                <button onClick={() => navigate("contact")} style={s.secondaryBtn}>
                  GET IN TOUCH <span>→</span>
                </button>
              </div>

              <div style={s.heroBottom}>
                <span>LAGOS, NIGERIA</span>
                <span>FRONTEND / UI-UX / DEVOPS</span>
                <span>01 — 04</span>
              </div>
            </div>

            <ChromeObject />

            <div style={s.heroVertical}>
              INDEPENDENT THINKING / INTENTIONAL BUILDING
            </div>

            <div style={s.heroPortrait}>
              <img
                src="/azuka.png"
                alt="Portrait of Azuka Ekene"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            </div>
          </section>

          {/* WORK */}
          <section id="work" style={s.work}>
            <SectionTag number="01">SELECTED PROJECTS</SectionTag>

            <div style={s.sectionIntro}>
              <h2 style={s.heading}>
                Work that
                <br />
                <span>speaks.</span>
              </h2>
              <p style={s.introCopy}>
                A selection of digital experiences, interfaces and
                products I've worked on. Each project is an opportunity
                to solve problems and create something useful.
              </p>
            </div>

            <div style={s.projects}>
              {projects.map((project) => (
                <article key={project.number} style={s.project}>
                  <div style={s.projectNumber}>{project.number}</div>

                  <div style={s.projectVisual}>
                    <span style={s.projectMark}>{project.mark}</span>
                    <span style={s.projectVisualLabel}>
                      {project.category}
                    </span>
                    <span style={s.visualArrow}>↗</span>
                  </div>

                  <div style={s.projectInfo}>
                    <div style={s.projectTop}>
                      <div>
                        <span style={s.mono}>{project.category}</span>
                        <h3>{project.name}</h3>
                      </div>
                      <span style={s.projectRole}>{project.role}</span>
                    </div>

                    <p>{project.description}</p>

                    <div style={s.stack}>
                      {project.stack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    <div style={s.projectActions}>
                      {project.link ? (
                        <a href={project.link} target="_blank" rel="noreferrer">
                          VIEW PROJECT ↗
                        </a>
                      ) : (
                        <span>LIVE LINK TO BE ADDED</span>
                      )}

                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer">
                          SOURCE CODE ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* ABOUT */}
          <section id="about" style={s.about}>
            <SectionTag number="02">ABOUT ME</SectionTag>

            <div style={s.aboutGrid}>
              <div>
                <h2 style={s.heading}>
                  Curiosity
                  <br />
                  meets <span>execution.</span>
                </h2>
                <p style={s.aboutStatement}>
                  I don't just want to build interfaces. I want to
                  understand the systems, decisions and experiences
                  behind the products people use.
                </p>
              </div>

              <div style={s.aboutText}>
                <p>
                  I'm Azuka Ekene, a frontend developer and designer
                  based in Lagos, Nigeria. I enjoy turning ideas into
                  functional, responsive and visually engaging
                  digital experiences.
                </p>

                <p>
                  My frontend work involves React, JavaScript, HTML
                  and CSS. I also work with Figma for interface design
                  and prototyping.
                </p>

                <p>
                  I'm expanding my engineering capabilities through
                  DevOps, exploring Linux, Docker, AWS and CI/CD
                  workflows.
                </p>

                <div style={s.skills}>
                  <h3>TECHNOLOGIES & TOOLS</h3>
                  <div style={s.skillGrid}>
                    {[
                      "React",
                      "JavaScript",
                      "HTML",
                      "CSS",
                      "Vite",
                      "Figma",
                      "Git",
                      "GitHub",
                      "Docker",
                      "GitHub Actions",
                      "Linux",
                      "AWS",
                    ].map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CONTACT */}
          <section id="contact" style={s.contact}>
            <SectionTag number="03">CONTACT</SectionTag>

            <div style={s.contactGrid}>
              <div>
                <p style={s.mono}>HAVE AN IDEA OR OPPORTUNITY?</p>

                <h2 style={s.contactTitle}>
                  Let's build
                  <br />
                  <span>something.</span>
                </h2>

                <p style={s.contactCopy}>
                  I'm open to meaningful collaborations, interesting
                  projects and opportunities to create impactful
                  digital experiences.
                </p>

                <a style={s.email} href="mailto:azukaekene03@gmail.com">
                  AZUKAEKENE03@GMAIL.COM ↗
                </a>
              </div>

              <form onSubmit={handleSubmit} style={s.form}>
                <label>
                  NAME
                  <input
                    name="name"
                    placeholder="Your name"
                    required
                    style={s.input}
                  />
                </label>

                <label>
                  EMAIL
                  <input
                    name="email"
                    type="email"
                    placeholder="Your email address"
                    required
                    style={s.input}
                  />
                </label>

                <label>
                  MESSAGE
                  <textarea
                    name="message"
                    rows="4"
                    placeholder="Tell me about your project..."
                    required
                    style={s.textarea}
                  />
                </label>

                <button type="submit" disabled={loading} style={s.primaryBtn}>
                  {loading ? "SENDING..." : "SEND MESSAGE"} <span>↗</span>
                </button>

                {formStatus && (
                  <p role="status" style={s.formStatus}>
                    {formStatus}
                  </p>
                )}
              </form>
            </div>

            <footer style={s.footer}>
              <div>
                <div style={s.footerLogo}>
                  AZUKA<span>.</span>
                </div>
                <p>DESIGNED AND BUILT WITH INTENTION.</p>
              </div>

              <div style={s.socials}>
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target={social.name === "Email" ? undefined : "_blank"}
                    rel={social.name === "Email" ? undefined : "noreferrer"}
                  >
                    <span>{social.name}</span>
                    <span>↗</span>
                  </a>
                ))}
              </div>

              <div style={s.copyright}>
                <span>© {new Date().getFullYear()} AZUKA EKENE</span>
                <span>MADE IN LAGOS, NIGERIA</span>
              </div>
            </footer>
          </section>
        </main>
      </div>

      <style>{`
        @keyframes reveal {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(-50%);
          }
          50% {
            transform: translateY(calc(-50% - 12px));
          }
        }

        @keyframes scan {
          from { transform: translateX(-100%); }
          to { transform: translateX(300%); }
        }

        .chrome-object {
          animation: float 8s ease-in-out infinite;
        }

        #home .hero-content {
          animation: reveal 1s ease both;
        }

        .project-visual:hover .visual-arrow {
          transform: translate(5px, -5px);
          color: #C7FF55;
        }

        .project-visual:hover .project-mark {
          transform: scale(1.04);
        }

        @media (max-width: 900px) {
          .chrome-object {
            opacity: .35;
          }
        }

        @media (max-width: 650px) {
          .chrome-object {
            width: 75% !important;
            right: -24% !important;
            top: 55% !important;
            opacity: .25;
          }

          .hero-portrait {
            width: 145px !important;
            height: 190px !important;
            right: 10px !important;
            bottom: 0 !important;
            top: auto !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .chrome-object,
          #home .hero-content {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}

const s = {
  page: {
    minHeight: "100vh",
    background: C.bg,
    color: C.white,
    padding: "12px",
  },

  frame: {
    minHeight: "calc(100vh - 24px)",
    border: `1px solid ${C.border}`,
    position: "relative",
    overflow: "hidden",
    background: C.bg,
  },

  navbar: {
    position: "sticky",
    top: 0,
    height: "76px",
    padding: "0 6%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "rgba(11,13,16,.92)",
    backdropFilter: "blur(18px)",
    borderBottom: `1px solid ${C.border}`,
    zIndex: 20,
  },

  logo: {
    fontSize: "1.35rem",
    fontWeight: 800,
    letterSpacing: "-1.5px",
    color: C.white,
    background: "transparent",
    border: 0,
  },

  nav: {
    display: "flex",
    alignItems: "center",
    gap: "clamp(12px, 3vw, 38px)",
  },

  navItem: {
    background: "transparent",
    border: 0,
    textTransform: "uppercase",
    fontFamily: "Space Mono",
    fontSize: ".65rem",
    letterSpacing: "1px",
    transition: "color .2s ease",
  },

  navCta: {
    fontFamily: "Space Mono",
    fontSize: ".65rem",
    letterSpacing: "1px",
    color: C.white,
    display: "flex",
    gap: "10px",
  },

  hero: {
    minHeight: "calc(100vh - 88px)",
    position: "relative",
    display: "flex",
    alignItems: "center",
    padding: "90px 8%",
    overflow: "hidden",
    borderBottom: `1px solid ${C.border}`,
  },

  heroGrid: {
    position: "absolute",
    inset: 0,
    backgroundImage:
      "linear-gradient(rgba(255,255,255,.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.025) 1px, transparent 1px)",
    backgroundSize: "70px 70px",
    maskImage: "linear-gradient(to right, black, transparent 85%)",
    pointerEvents: "none",
  },

  heroContent: {
    width: "65%",
    maxWidth: "760px",
    position: "relative",
    zIndex: 3,
  },

  status: {
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    border: `1px solid ${C.border}`,
    borderRadius: "30px",
    padding: "9px 14px",
    fontFamily: "Space Mono",
    fontSize: ".58rem",
    letterSpacing: "1px",
    color: C.muted,
    marginBottom: "40px",
  },

  statusDot: {
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    background: C.lime,
    boxShadow: `0 0 12px ${C.lime}`,
  },

  mono: {
    fontFamily: "Space Mono",
    fontSize: ".65rem",
    letterSpacing: "1.8px",
    color: C.muted,
  },

  heroTitle: {
    fontSize: "clamp(4rem, 8.8vw, 8rem)",
    fontWeight: 800,
    lineHeight: ".95",
    letterSpacing: "-.075em",
    marginTop: "22px",
    position: "relative",
  },

  heroDescription: {
    fontSize: ".94rem",
    lineHeight: 1.9,
    color: C.muted,
    maxWidth: "440px",
    marginTop: "28px",
  },

  heroActions: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "25px",
    marginTop: "35px",
  },

  primaryBtn: {
    display: "inline-flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "20px",
    background: C.lime,
    color: C.bg,
    border: `1px solid ${C.lime}`,
    padding: "15px 20px",
    fontFamily: "Space Mono",
    fontSize: ".68rem",
    fontWeight: 700,
    letterSpacing: ".5px",
    transition: "all .25s ease",
  },

  secondaryBtn: {
    display: "inline-flex",
    gap: "15px",
    alignItems: "center",
    color: C.white,
    background: "transparent",
    border: 0,
    fontFamily: "Space Mono",
    fontSize: ".65rem",
  },

  heroBottom: {
    display: "flex",
    gap: "30px",
    flexWrap: "wrap",
    marginTop: "85px",
    fontFamily: "Space Mono",
    fontSize: ".55rem",
    letterSpacing: "1px",
    color: C.muted,
  },

  chromeObject: {
    position: "absolute",
    width: "45%",
    maxWidth: "580px",
    height: "85%",
    right: "1%",
    top: "50%",
    transform: "translateY(-50%)",
    zIndex: 1,
    pointerEvents: "none",
  },

  heroVertical: {
    position: "absolute",
    right: "2%",
    top: "50%",
    writingMode: "vertical-rl",
    fontFamily: "Space Mono",
    fontSize: ".5rem",
    letterSpacing: "2px",
    color: C.muted,
  },

  heroPortrait: {
    position: "absolute",
    right: "7%",
    bottom: 0,
    height: "55%",
    width: "240px",
    zIndex: 2,
    pointerEvents: "none",
  },

  work: {
    padding: "110px 8%",
    borderBottom: `1px solid ${C.border}`,
  },

  sectionTag: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    fontFamily: "Space Mono",
    fontSize: ".65rem",
    letterSpacing: "1.5px",
    color: C.muted,
  },

  tagLine: {
    height: "1px",
    flex: 1,
    background: C.border,
  },

  sectionIntro: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "end",
    gap: "35px",
    marginTop: "65px",
    marginBottom: "65px",
  },

  heading: {
    fontSize: "clamp(3.5rem, 7vw, 6.5rem)",
    fontWeight: 800,
    lineHeight: ".95",
    letterSpacing: "-.07em",
  },

  introCopy: {
    maxWidth: "350px",
    fontSize: ".9rem",
    lineHeight: 1.9,
    color: C.muted,
  },

  projects: {
    borderTop: `1px solid ${C.border}`,
  },

  project: {
    display: "grid",
    gridTemplateColumns: "40px minmax(160px, .8fr) minmax(280px, 1.4fr)",
    gap: "clamp(15px, 3vw, 45px)",
    padding: "40px 0",
    borderBottom: `1px solid ${C.border}`,
    alignItems: "center",
  },

  projectNumber: {
    fontFamily: "Space Mono",
    color: C.muted,
    fontSize: ".7rem",
    alignSelf: "start",
    paddingTop: "8px",
  },

  projectVisual: {
    position: "relative",
    minHeight: "190px",
    background: `linear-gradient(145deg, ${C.panelLight}, ${C.panel})`,
    border: `1px solid ${C.border}`,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "22px",
    overflow: "hidden",
  },

  projectMark: {
    fontSize: "4rem",
    fontWeight: 800,
    letterSpacing: "-5px",
    color: C.silver,
    transition: "transform .4s ease",
  },

  projectVisualLabel: {
    fontFamily: "Space Mono",
    fontSize: ".58rem",
    letterSpacing: "1px",
    color: C.muted,
  },

  visualArrow: {
    position: "absolute",
    top: "18px",
    right: "20px",
    fontSize: "1.5rem",
    color: C.white,
    transition: "all .3s ease",
  },

  projectInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  projectTop: {
    display: "flex",
    justifyContent: "space-between",
    gap: "15px",
    alignItems: "end",
    flexWrap: "wrap",
  },

  projectRole: {
    color: C.muted,
    fontSize: ".65rem",
  },

  projectActions: {
    display: "flex",
    gap: "22px",
    flexWrap: "wrap",
    fontFamily: "Space Mono",
    fontSize: ".6rem",
    color: C.lime,
  },

  stack: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
  },

  about: {
    padding: "110px 8%",
    background: "#0E1115",
    borderBottom: `1px solid ${C.border}`,
  },

  aboutGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "clamp(35px, 8vw, 110px)",
    marginTop: "65px",
  },

  aboutStatement: {
    fontSize: "1.1rem",
    lineHeight: 1.8,
    maxWidth: "450px",
    color: C.silver,
    marginTop: "35px",
  },

  aboutText: {
    fontSize: ".9rem",
    lineHeight: 1.95,
    color: C.muted,
  },

  skills: {
    marginTop: "40px",
  },

  skillGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "20px",
  },

  contact: {
    padding: "110px 8% 35px",
  },

  contactGrid: {
    display: "grid",
    gridTemplateColumns: "1fr .85fr",
    gap: "clamp(35px, 8vw, 100px)",
    marginTop: "65px",
  },

  contactTitle: {
    fontSize: "clamp(3.5rem, 7vw, 6.5rem)",
    fontWeight: 800,
    lineHeight: ".95",
    letterSpacing: "-.07em",
    marginTop: "25px",
  },

  contactCopy: {
    maxWidth: "400px",
    fontSize: ".9rem",
    lineHeight: 1.9,
    color: C.muted,
    marginTop: "30px",
  },

  email: {
    display: "inline-block",
    fontFamily: "Space Mono",
    fontSize: ".72rem",
    color: C.lime,
    marginTop: "35px",
    borderBottom: `1px solid ${C.lime}`,
    paddingBottom: "10px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "28px",
  },

  input: {
    width: "100%",
    background: "transparent",
    border: 0,
    borderBottom: `1px solid ${C.border}`,
    color: C.white,
    padding: "15px 0",
    outline: "none",
    marginTop: "10px",
  },

  textarea: {
    width: "100%",
    background: "transparent",
    border: 0,
    borderBottom: `1px solid ${C.border}`,
    color: C.white,
    padding: "15px 0",
    resize: "vertical",
    outline: "none",
    marginTop: "10px",
  },

  formStatus: {
    fontSize: ".8rem",
    color: C.lime,
    lineHeight: 1.6,
  },

  footer: {
    display: "grid",
    gridTemplateColumns: "1fr 1.5fr",
    gap: "30px",
    borderTop: `1px solid ${C.border}`,
    paddingTop: "35px",
    marginTop: "100px",
  },

  footerLogo: {
    fontSize: "1.5rem",
    fontWeight: 800,
    letterSpacing: "-1.5px",
  },

  socials: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "0 30px",
  },

  copyright: {
    gridColumn: "1 / -1",
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "15px",
    marginTop: "45px",
    borderTop: `1px solid ${C.border}`,
    paddingTop: "20px",
    color: C.muted,
    fontFamily: "Space Mono",
    fontSize: ".55rem",
    letterSpacing: "1px",
  },
};

export default App;
