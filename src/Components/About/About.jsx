import "./About.css";
import myPicture from "../../assets/birhanu.jpg";
import siteData from "../../assets/site_data";
import Reveal from "../Reveal/Reveal";
import { Briefcase, MapPin, Sparkles } from "../Icons/Icons";

const SKILLS = [
  { name: "HTML & CSS", level: 92 },
  { name: "JavaScript", level: 90 },
  { name: "React", level: 88 },
  { name: "Node.js & Express", level: 84 },
  { name: "MongoDB & SQL", level: 80 },
  { name: "TypeScript", level: 78 },
];

const TOOLS = [
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "Tailwind CSS",
  "TypeScript",
  "Git & GitHub",
  "REST APIs",
  "Firebase",
  "Figma",
];

const STATS = [
  { value: "3+", label: "Years of experience" },
  { value: "10+", label: "Projects completed" },
  { value: "10+", label: "Happy clients" },
];

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            About me
          </span>
          <h2 className="section-title">
            Developer by craft,{" "}
            <span className="gradient-text">problem-solver</span> by nature.
          </h2>
          <p className="section-sub">
            I care about the whole product — clean interfaces, reliable APIs, and
            the small details that make software a joy to use.
          </p>
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-media">
            <div className="about-media-frame">
              <img src={myPicture} alt={`${siteData.name}, full-stack developer`} />
            </div>
            <div className="about-badge about-badge-location">
              <span className="about-badge-icon">
                <MapPin />
              </span>
              <div>
                <strong>Based in Ethiopia</strong>
                <span>{siteData.location}</span>
              </div>
            </div>
            <div className="about-badge about-badge-status">
              <span className="about-badge-icon">
                <Briefcase />
              </span>
              <div>
                <strong>Open to work</strong>
                <span>Freelance &amp; full-time</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="about-content" delay={120}>
            <div className="about-para">
              <p>
                I&apos;m a dedicated full-stack developer with a strong foundation
                in both front-end and back-end technologies, built through a mix of
                academic learning and hands-on projects.
              </p>
              <p>
                My passion lies in building digital solutions that make a
                difference and bring ideas to life — from intuitive interfaces to
                the systems running behind them.
              </p>
            </div>

            <div className="about-tags">
              <span className="about-tags-title">
                <Sparkles />
                Tools I work with
              </span>
              <ul className="tag-cloud">
                {TOOLS.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>

            <div className="about-skills">
              {SKILLS.map((skill, index) => (
                <div className="skill" key={skill.name}>
                  <div className="skill-top">
                    <span>{skill.name}</span>
                    <span className="skill-pct">{skill.level}%</span>
                  </div>
                  <div className="skill-track">
                    <span
                      className="skill-fill"
                      style={{
                        "--level": `${skill.level}%`,
                        transitionDelay: `${index * 90}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal as="div" className="about-stats" delay={140}>
          {STATS.map((stat) => (
            <div className="stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
};

export default About;
