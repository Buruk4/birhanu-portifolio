import { useEffect, useState } from "react";
import "./MyWork.css";
import { gallery, projects } from "../../assets/mywork_data";
import siteData from "../../assets/site_data";
import Reveal from "../Reveal/Reveal";
import {
  ArrowRight,
  ArrowUpRight,
  Close,
  ExternalLink,
  Github,
} from "../Icons/Icons";

const askLink = (project) =>
  `mailto:${siteData.email}?subject=${encodeURIComponent(
    `Project enquiry: ${project.name}`
  )}`;

const phoneShots = gallery.filter((item) => item.device === "mobile");
const desktopShots = gallery.filter((item) => item.device === "desktop");
const allShots = [...phoneShots, ...desktopShots];

const MyWork = () => {
  const [lightboxId, setLightboxId] = useState(null);
  const lightbox = allShots.find((item) => item.id === lightboxId) || null;
  const isLightboxOpen = Boolean(lightbox);

  const closeLightbox = () => setLightboxId(null);

  const stepLightbox = (delta) =>
    setLightboxId((current) => {
      const currentIndex = allShots.findIndex((item) => item.id === current);
      const nextIndex =
        (currentIndex + delta + allShots.length) % allShots.length;
      return allShots[nextIndex].id;
    });

  useEffect(() => {
    if (!isLightboxOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setLightboxId(null);
      } else if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        const delta = event.key === "ArrowRight" ? 1 : -1;
        setLightboxId((current) => {
          const currentIndex = allShots.findIndex((item) => item.id === current);
          return allShots[
            (currentIndex + delta + allShots.length) % allShots.length
          ].id;
        });
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isLightboxOpen]);

  const renderGalleryItem = (item, index) => (
    <Reveal
      as="button"
      type="button"
      key={item.id}
      className={`gallery-item gallery-item--${item.device}`}
      style={{ "--accent-a": item.accent, "--accent-b": item.accent2 }}
      onClick={() => setLightboxId(item.id)}
      delay={(index % 5) * 70}
      aria-label={`Enlarge ${item.project} screenshot: ${item.title}`}
    >
      <span className="gallery-stage">
        {item.device === "mobile" ? (
          <span className="gallery-phone">
            <span className="gallery-phone-screen">
              <img src={item.img} alt="" loading="lazy" decoding="async" />
            </span>
          </span>
        ) : (
          <span className="gallery-browser">
            <span className="gallery-browser-bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <em>{item.title}</em>
            </span>
            <img src={item.img} alt="" loading="lazy" decoding="async" />
          </span>
        )}
      </span>
      <span className="gallery-meta">
        <span className="gallery-meta-text">
          <small>{item.project}</small>
          <span>{item.title}</span>
        </span>
        <span className="gallery-zoom" aria-hidden="true">
          <ArrowUpRight />
        </span>
      </span>
    </Reveal>
  );

  const lightboxAlt = lightbox
    ? `${lightbox.project} screenshot: ${lightbox.title}`
    : "";

  return (
    <section id="work" className="section mywork">
      <div className="container">
        <Reveal className="section-head center">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            Portfolio
          </span>
          <h2 className="section-title">
            Recent <span className="gradient-text">projects</span>
          </h2>
          <p className="section-sub">
            A few of the products I&apos;ve been designing and building lately.
            Each one started as a real problem worth solving.
          </p>
        </Reveal>

        <div className="projects-grid">
          {projects.map((project, index) => {
            const hasLinks = Boolean(project.live || project.github);
            const primaryHref = project.live || askLink(project);
            const coverType = project.coverType || "monogram";

            return (
              <Reveal
                as="article"
                key={project.id}
                className="project-card"
                delay={(index % 2) * 110}
                style={{
                  "--accent-a": project.accent,
                  "--accent-b": project.accent2,
                }}
              >
                <div className={`project-cover project-cover--${coverType}`}>
                  <span className="project-cover-badge">
                    {project.category}
                  </span>
                  <span className="project-cover-year">{project.year}</span>

                  {coverType === "phones" ? (
                    <div className="cover-phones" aria-hidden="true">
                      {project.coverImages.map((src, shotIndex) => (
                        <div
                          key={src}
                          className={`cover-phone ${
                            shotIndex === 0
                              ? "cover-phone--front"
                              : "cover-phone--back"
                          }`}
                        >
                          <div className="cover-phone-screen">
                            <img src={src} alt="" loading="lazy" decoding="async" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {coverType === "browser" ? (
                    <div className="cover-browser" aria-hidden="true">
                      <div className="cover-browser-bar">
                        <span className="cover-browser-dots">
                          <i />
                          <i />
                          <i />
                        </span>
                        <span className="cover-browser-url">
                          {project.name} · {project.tagline}
                        </span>
                      </div>
                      <div className="cover-browser-view">
                        <img
                          src={project.coverImages[0]}
                          alt=""
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </div>
                  ) : null}

                  {coverType === "monogram" ? (
                    <>
                      <div className="cover-stack" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </div>
                      <div className="cover-brand">
                        <span className="cover-mark">{project.monogram}</span>
                        <strong className="cover-name">{project.name}</strong>
                      </div>
                    </>
                  ) : null}
                </div>

                <div className="project-body">
                  <div className="project-head">
                    <div>
                      <h3>{project.name}</h3>
                      <p className="project-tagline">{project.tagline}</p>
                    </div>
                    <a
                      className="project-arrow"
                      href={primaryHref}
                      target={project.live ? "_blank" : undefined}
                      rel={project.live ? "noreferrer" : undefined}
                      aria-label={
                        project.live
                          ? `Open the ${project.name} live demo`
                          : `Ask about ${project.name}`
                      }
                    >
                      <ArrowUpRight />
                    </a>
                  </div>

                  <p className="project-desc">{project.description}</p>

                  <ul className="project-tech" aria-label="Technologies used">
                    {project.tech.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="project-links">
                    {project.live ? (
                      <a
                        className="project-link"
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <ExternalLink />
                        Live demo
                      </a>
                    ) : null}
                    {project.github ? (
                      <a
                        className="project-link"
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Github />
                        Source code
                      </a>
                    ) : null}
                    {!hasLinks ? (
                      <p className="project-note">
                        Links coming soon — happy to walk you through it.
                      </p>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="gallery-head">
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Inside the apps
            </span>
            <h3 className="gallery-title">Screens from the workshop</h3>
          </div>
          <p>Tap any screen to view it up close.</p>
        </Reveal>

        <div className="gallery-group">
          <div className="gallery-phones">
            {phoneShots.map(renderGalleryItem)}
          </div>
          <div className="gallery-desktops">
            {desktopShots.map(renderGalleryItem)}
          </div>
        </div>
      </div>

      {lightbox ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxAlt}
          onClick={closeLightbox}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close image"
            autoFocus
          >
            <Close />
          </button>

          <button
            type="button"
            className="lightbox-nav lightbox-nav--prev"
            onClick={(event) => {
              event.stopPropagation();
              stepLightbox(-1);
            }}
            aria-label="Previous screenshot"
          >
            <ArrowRight />
          </button>
          <button
            type="button"
            className="lightbox-nav lightbox-nav--next"
            onClick={(event) => {
              event.stopPropagation();
              stepLightbox(1);
            }}
            aria-label="Next screenshot"
          >
            <ArrowRight />
          </button>

          <figure
            key={lightbox.id}
            className={`lightbox-figure lightbox-figure--${lightbox.device}`}
            style={{
              "--accent-a": lightbox.accent,
              "--accent-b": lightbox.accent2,
            }}
            onClick={(event) => event.stopPropagation()}
          >
            {lightbox.device === "mobile" ? (
              <div className="lightbox-phone">
                <div className="lightbox-phone-screen">
                  <img src={lightbox.img} alt={lightboxAlt} />
                </div>
              </div>
            ) : (
              <div className="lightbox-browser">
                <div className="lightbox-browser-bar" aria-hidden="true">
                  <span className="lightbox-browser-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <em>
                    {lightbox.project} — {lightbox.title}
                  </em>
                </div>
                <img src={lightbox.img} alt={lightboxAlt} />
              </div>
            )}

            <figcaption>
              <strong>{lightbox.project}</strong>
              <span>{lightbox.title}</span>
              <small>
                {allShots.findIndex((item) => item.id === lightbox.id) + 1} /{" "}
                {allShots.length}
              </small>
            </figcaption>
          </figure>
        </div>
      ) : null}
    </section>
  );
};

export default MyWork;
