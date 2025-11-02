import React from 'react';
import { FaLinkedinIn, FaGithub, FaPlay, FaMouse, FaArrowDown } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import './Hero.css';

const Hero = () => {
  const handleContactClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section">
      <div className="hero-content">
        {/* Social Links - Left Side (Green Box Position) */}
        <div className="hero-social-links">
          <a href="https://www.linkedin.com/in/satyamtank-ai" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></a>
          <a href="https://github.com/SatyamTank07" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
          <a href="https://leetcode.com/u/satyam_tank/" target="_blank" rel="noopener noreferrer"><SiLeetcode /></a>
        </div>

        {/* Main Info - Center */}
        <div className="hero-main-info">
          <h1>Hi, I'm Satyam Tank</h1>
          <p className="hero-emojis">💻 🧠 ❤️</p>
          <p className="hero-description">22 | Data Science | Ai/ML Engineering | Artificial Intelligence</p>
          <p className="hero-additional-description">
            Passionate about leveraging data and AI to build innovative software solutions.
            Always eager to learn and contribute to impactful projects.
          </p>
          <button className="contact-button" onClick={handleContactClick}>Contact <FaPlay /></button>
        </div>

        
        <div className="hero-image-container">
          <div className="hero-image-circle"></div>
          <img src="/image-removebg-preview.png" alt="Satyam Tank" className="hero-image" />
        </div>
      </div>

      <div className="scroll-down-indicator">
        <FaMouse /> <span>Scroll down</span> <FaArrowDown />
      </div>
    </section>
  );
};

export default Hero;
