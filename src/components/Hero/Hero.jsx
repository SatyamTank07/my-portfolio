import React from 'react';
import { FaLinkedinIn, FaGithub, FaDownload, FaPhone, FaEnvelope } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <p className="hero-greeting">Hello, I'm</p>
        <h1 className="hero-name">Satyam Tank</h1>
        <p className="hero-title">Data Scientist &amp; AI/ML Engineer</p>

        <p className="hero-bio">
          I build production agentic systems that automate logistics and finance
          workflows end-to-end — from automating journal entries and extracting
          shipping quotes from chaotic email threads, to reconciling bank
          statements and classifying dangerous goods compliance documents.
          Across the stack with Python, FastAPI, LangChain, LangGraph,
          Gemini, and DeepSeek — shipping human-in-the-loop AI products from
          prototype to production.
        </p>

        {/* Contact row */}
        <div className="hero-contact">
          <a href="tel:+919328167202" className="contact-link">
            <FaPhone /> +91 93281 67202
          </a>
          <a href="mailto:its.satyamtank@gmail.com" className="contact-link">
            <FaEnvelope /> its.satyamtank@gmail.com
          </a>
        </div>

        {/* Actions */}
        <div className="hero-actions">
          <a
            href="/Satyam_Tank_Resume.pdf"
            download
            className="download-button"
          >
            <FaDownload /> Download Resume
          </a>

          <div className="hero-social-links">
            <a
              href="https://www.linkedin.com/in/satyamtank-ai"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://github.com/SatyamTank07"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://leetcode.com/u/satyam_tank/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
            >
              <SiLeetcode />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
