import React from "react";
import "../styles/experience.css";
import { EXPERIENCE } from "../data/site";

const Experience = () => (
  <section id="experience" className="experience" aria-labelledby="experience-title">
    <div className="experience-content">
      <h1 id="experience-title">Experience</h1>
      <ol className="experience-list">
        {EXPERIENCE.map((job) => (
          <li key={job.role} className="experience-item">
            <div className="experience-head">
              <h3>{job.role}</h3>
              <span className="experience-meta">
                {job.place} · {job.period}
              </span>
            </div>
            <ul>
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className="experience-edu">
        <strong>Education:</strong> M.Sc. Computer Science, University of Vienna
        (2024 – present) · Bachelor's degree, Marlik Institute of Higher
        Education, Iran
      </p>
    </div>
  </section>
);

export default Experience;
