import React from "react";
import "../styles/skills.css";
import { SKILL_GROUPS } from "../data/site";

const Skills = () => (
  <section id="skills" className="skills" aria-labelledby="skills-title">
    <div className="skills-content">
      <h1 id="skills-title">Technical Skills</h1>
      <div className="skills-grid">
        {SKILL_GROUPS.map((group) => (
          <div key={group.title} className="skills-category-card">
            <h3>{group.title}</h3>
            <ul className="skills-badges">
              {group.items.map((item) => (
                <li key={item} className="skill-badge">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
