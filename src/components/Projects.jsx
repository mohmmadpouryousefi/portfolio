import React, { useEffect, useRef, useState } from "react";
import "../styles/projects.css";
import LazyVideo from "./LazyVideo";
import { PROJECTS } from "../data/site";

const Projects = () => {
  const [selected, setSelected] = useState(null);
  const closeRef = useRef(null);
  const openerRef = useRef(null);

  const open = (project, e) => {
    openerRef.current = e.currentTarget;
    setSelected(project);
  };
  const close = () => {
    setSelected(null);
    if (openerRef.current) openerRef.current.focus();
  };

  useEffect(() => {
    if (!selected) return undefined;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <section id="projects" className="projects" aria-labelledby="projects-title">
      <div className="projects-content">
        <div className="projects-header">
          <h1 id="projects-title" className="projects-title">
            Projects
          </h1>
          <p className="projects-subtitle">
            Things I've built, with live demos where available
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-image-container">
                {project.video ? (
                  <LazyVideo
                    src={project.video.src}
                    poster={project.video.poster}
                    className="project-video-preview"
                  />
                ) : project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className="project-image"
                    loading="lazy"
                  />
                ) : (
                  <div className="project-placeholder" aria-hidden="true">
                    {project.title.slice(0, 2)}
                  </div>
                )}
              </div>

              <div className="project-content">
                <div className="project-category">{project.category}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-features">
                  <h4>Key features</h4>
                  <ul>
                    {project.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>

                <ul className="project-tech" aria-label="Technologies">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="tech-tag">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="project-links">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link live-link"
                    >
                      Live Demo
                      <span className="sr-only"> of {project.title} (opens in a new tab)</span>
                    </a>
                  )}
                  {project.video && (
                    <button
                      type="button"
                      className="project-link video-link"
                      onClick={(e) => open(project, e)}
                    >
                      Video Demo
                      <span className="sr-only"> of {project.title}</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {selected && (
          <div className="video-modal-overlay" onClick={close}>
            <div
              className="video-modal"
              role="dialog"
              aria-modal="true"
              aria-label={`${selected.title} video demo`}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                ref={closeRef}
                className="close-modal-btn"
                onClick={close}
                aria-label="Close video"
              >
                ✕
              </button>
              <div className="video-container">
                <video
                  src={selected.video.src}
                  poster={selected.video.poster}
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="video-player"
                  style={{ width: "100%", height: "100%" }}
                />
              </div>
            </div>
          </div>
        )}

        <div className="projects-footer">
          <div className="contact-cta">
            <p>Have a project in mind?</p>
            <a href="#contact" className="cta-button">
              Let's Work Together
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
