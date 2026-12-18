import "./Footer.css";
import logo from "../../assets/logo-pic.jpg";
import siteData from "../../assets/site_data";
import Reveal from "../Reveal/Reveal";
import { ArrowUpRight, Github, Linkedin, Mail, Twitter } from "../Icons/Icons";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <Reveal className="footer-cta">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Got an idea?
            </span>
            <h2>
              Let&apos;s turn it into a{" "}
              <span className="gradient-text">real product.</span>
            </h2>
          </div>
          <a className="btn btn-primary" href="#contact">
            Start a conversation
            <ArrowUpRight />
          </a>
        </Reveal>

        <div className="footer-grid">
          <div className="footer-brand">
            <a className="footer-logo" href="#home" aria-label="Back to top">
              <span className="footer-logo-mark">
                <img src={logo} alt="" />
              </span>
              <span className="footer-logo-name">
                Birhanu<span>.</span>
              </span>
            </a>
            <p>
              Full-stack developer from Ethiopia with 3+ years of experience,
              building fast and reliable web and mobile products from the
              database to the last pixel.
            </p>
            <div className="footer-socials">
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
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Get in touch</h4>
            <ul>
              <li>
                <a href={`mailto:${siteData.email}`}>{siteData.email}</a>
              </li>
              <li>
                <a href={`tel:${siteData.phoneHref}`}>{siteData.phone}</a>
              </li>
              <li>
                <span>{siteData.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} {siteData.name}. All rights
            reserved.
          </p>
          <p>Built with React &amp; Vite</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
