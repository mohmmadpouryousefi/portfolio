import React from "react";
import "../styles/about.css";
import { FaCode, FaServer, FaUniversalAccess, FaRobot } from "react-icons/fa";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { SITE } from "../data/site";

const EXPERTISE = [
  {
    icon: FaCode,
    title: "Frontend Development",
    text: "Responsive, tested UIs with React, Next.js (App Router) and TypeScript, styled with Tailwind CSS, Material UI and shadcn/ui.",
  },
  {
    icon: FaServer,
    title: "Backend & Data",
    text: "Node.js and Express services with REST, GraphQL and WebSockets, backed by PostgreSQL, MongoDB or MySQL, secured with OAuth2/JWT.",
  },
  {
    icon: FaUniversalAccess,
    title: "Quality & Accessibility",
    text: "Jest, React Testing Library and Cypress for tests; semantic HTML, ARIA, keyboard navigation and Core Web Vitals for the fundamentals.",
  },
  {
    icon: FaRobot,
    title: "AI-assisted Workflow",
    text: "I use Claude Code and Cursor daily to explore problems, scaffold and refactor, with Docker and GitHub Actions for repeatable delivery.",
  },
];

const About = () => {
  useScrollAnimation();

  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="about-content">
        <h1 id="about-title" className="animate fade-down">
          About Me
        </h1>

        <div className="bio-section animate fade-in">
          <div className="bio-text">
            <h2 className="animate fade-in delay-200">
              Full-Stack Developer, frontend first
            </h2>
            <div className="intro-text-container">
              <p className="intro-text animate fade-in delay-400">
                I'm a full-stack developer with 5+ years of professional
                experience, strongest on the frontend with React, Next.js and
                TypeScript. I've built real-time fintech dashboards, an
                e-commerce platform serving 1M+ monthly users, and the Node.js
                and PostgreSQL services behind them. Based in {SITE.location},
                where I'm completing an M.Sc. in Computer Science at the
                University of Vienna.
              </p>
            </div>
          </div>
        </div>

        <div className="expertise-section">
          <h3 className="animate fade-in">My Expertise</h3>
          <div className="expertise-grid">
            {EXPERTISE.map(({ icon: Icon, title, text }, i) => (
              <div
                key={title}
                className={`expertise-card animate slide-up delay-${(i + 1) * 100}`}
              >
                <Icon className="expertise-icon animated-icon" aria-hidden="true" />
                <h4>{title}</h4>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="work-approach animate fade-in delay-100">
          <h3>My Approach</h3>
          <p>
            I like owning a feature end to end, from the interface through the
            API to the database, with pull-request review and automated checks
            on every change.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
