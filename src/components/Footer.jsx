import React from "react";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import "../styles/footer.css";
import { FaLinkedin, FaEnvelope, FaFilePdf } from "react-icons/fa";
import { SITE } from "../data/site";

gsap.registerPlugin(ScrollToPlugin);

const LINKS = [
  ["hero", "Home"],
  ["about", "About"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["contact", "Contact"],
];

const Footer = () => {
  const scrollToSection = (sectionId, event) => {
    event.preventDefault();
    const target = document.getElementById(sectionId);
    if (!target) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(window, {
      duration: reduce ? 0 : 1.2,
      scrollTo: { y: target, offsetY: 80 },
      ease: "power2.inOut",
    });
  };

  return (
    <footer id="contact" className="footer">
      <div className="footer-content">
        <div className="footer-info">
          <h3>{SITE.name}</h3>
          <p>
            {SITE.role} · React, Next.js, TypeScript · {SITE.location}
          </p>
        </div>

        <div className="footer-links">
          <h4>Links</h4>
          <ul>
            {LINKS.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={(e) => scrollToSection(id, e)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <div className="social-icons">
            <a href={`mailto:${SITE.email}`} title="Email me" aria-label="Email me">
              <FaEnvelope className="social-icon" aria-hidden="true" />
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn profile"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <FaLinkedin className="social-icon" aria-hidden="true" />
            </a>
            <a href={SITE.cv} download title="Download CV" aria-label="Download CV (PDF)">
              <FaFilePdf className="social-icon" aria-hidden="true" />
            </a>
          </div>
          <p className="footer-email">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} {SITE.name}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
