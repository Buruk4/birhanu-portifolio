import "./Hero.css";
import birhanuPhoto from "../../assets/birhanu.jpg";
import siteData from "../../assets/site_data";
import Reveal from "../Reveal/Reveal";
import {
  ArrowDown,
  ArrowUpRight,
  Code,
  Github,
  Linkedin,
  Mail,
  Twitter,
} from "../Icons/Icons";

const TECH = [
  "React",
  "Node.js",
  "TypeScript",
  "MongoDB",
  "Next.js",
  "Tailwind CSS",
  "PostgreSQL",
  "Express",
];

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />

      <div className="container hero-inner">
        <Reveal className="hero-copy">
          <span className="hero-badge">
            <span className="status-dot" />
            Available for new projects
          </span>

          <h1 className="hero-title">
            I&apos;m <span className="gradient-text">{siteData.name}</span> — a
            full-stack developer building products that feel effortless.
          </h1>

          <p className="hero-lead">
            Computer science student and full-stack developer based in Ethiopia.
            I turn ideas into fast, accessible web and mobile experiences — from
            the database all the way to the last pixel.
          </p>

          <div className="hero-action">
            <a className="btn btn-primary" href="#contact">
              Let&apos;s work together
              <ArrowUpRight />
            </a>
            <a className="btn btn-ghost" href="#work">
              Explore my work
              <ArrowDown />
            </a>
          </div>

          <div className="hero-meta">
            <div className="hero-stat">
              <strong>3+</strong>
              <span>Years building</span>
            </div>
            <span className="hero-divider" aria-hidden="true" />
            <div className="hero-stat">
              <strong>10+</strong>
              <span>Projects shipped</span>
            </div>
            <span className="hero-divider" aria-hidden="true" />
            <div className="hero-stat">
              <strong>4</strong>
              <span>Recent products</span>
            </div>
          </div>

          <div className="hero-socials">
            <a
              href={siteData.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
            >
              <Github />
            </a>
            <a
              href={siteData.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
            >
              <Linkedin />
            </a>
            <a
              href={siteData.socials.twitter}
              target="_blank"
              rel="noreferrer"
              aria-label="X (Twitter) profile"
            >
              <Twitter />
            </a>
            <a href={`mailto:${siteData.email}`} aria-label="Send an email">
              <Mail />
            </a>
          </div>
        </Reveal>

        <Reveal className="hero-visual" delay={160}>
          <div className="hero-portrait">
            <div className="portrait-ring" aria-hidden="true" />
            <img src={birhanuPhoto} alt={`Portrait of ${siteData.name}`} />
          </div>

          <div className="floating-card card-stack">
            <span className="floating-label">Currently building</span>
            <strong>StockForge</strong>
            <span className="floating-sub">Inventory platform</span>
          </div>

          <div className="floating-card card-role">
            <span className="floating-icon">
              <Code />
            </span>
            <div>
              <strong>Full-stack</strong>
              <span>Frontend + backend</span>
            </div>
          </div>

          <span className="floating-pill pill-one">React</span>
          <span className="floating-pill pill-two">Node.js</span>
        </Reveal>
      </div>

      <div className="tech-marquee" aria-hidden="true">
        <div className="tech-track">
          {[...TECH, ...TECH].map((tech, index) => (
            <span className="tech-item" key={`${tech}-${index}`}>
              <span className="tech-dot" />
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
