import "./Service.css";
import Services_Data from "../../assets/services_data";
import Reveal from "../Reveal/Reveal";
import {
  ArrowUpRight,
  Code,
  Database,
  Layers,
  Palette,
  Rocket,
  Server,
} from "../Icons/Icons";

const ICONS = {
  code: Code,
  layers: Layers,
  server: Server,
  database: Database,
  palette: Palette,
  rocket: Rocket,
};

const Service = () => {
  return (
    <section id="services" className="section services">
      <div className="container">
        <Reveal className="section-head center">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            Services
          </span>
          <h2 className="section-title">
            What I can <span className="gradient-text">help you build</span>
          </h2>
          <p className="section-sub">
            From the first commit to launch day — I cover the full stack so you
            can stay focused on the product.
          </p>
        </Reveal>

        <div className="services-grid">
          {Services_Data.map((service, index) => {
            const Icon = ICONS[service.icon] ?? Code;
            return (
              <Reveal
                as="article"
                className="service-card"
                key={service.s_no}
                delay={(index % 3) * 90}
              >
                <span className="service-number">{service.s_no}</span>
                <span className="service-icon">
                  <Icon />
                </span>
                <h3>{service.s_name}</h3>
                <p>{service.s_desc}</p>
                <a
                  className="service-link"
                  href="#contact"
                  aria-label={`Ask about ${service.s_name}`}
                >
                  Discuss this
                  <ArrowUpRight />
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Service;
