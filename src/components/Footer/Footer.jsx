import React from 'react';
import './Footer.css';
import { 
  FaGithub, 
  FaLinkedin, 
  FaArrowUp,
  FaMedium,
  FaCode,
  FaEnvelope,
  FaUser
} from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ 
      top: 0, 
      behavior: 'smooth' 
    });
  };

  return (
    <footer className="footer" id="footer">
      <div className="footer-container">
        <div className="footer-main">
          {/* Brand Section */}
          <div className="footer-brand">
            <h2>Satyam Tank</h2>
          </div>

          {/* Quick Links */}
          <div className="footer-nav">
            <ul>
              <li>
                <a href="#blog">
                  <FaMedium className="nav-icon" />
                  Blog
                </a>
              </li>
              <li>
                <a href="#projects">
                  <FaCode className="nav-icon" />
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact">
                  <FaEnvelope className="nav-icon" />
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Actions */}
          <div className="footer-actions">
          <div className="footer-social">
              <a 
                href="https://github.com/SatyamTank07" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link"
                aria-label="GitHub Profile"
              >
                <FaGithub className="social-icon" />
              </a>
              <a 
                href="https://www.linkedin.com/in/satyamtank-ai" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin className="social-icon" />
              </a>
              <a 
                href="https://leetcode.com/u/satyam_tank/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link"
                aria-label="LeetCode Profile"
              >
                <SiLeetcode className="social-icon" />
              </a>
            </div>

            <div className="footer-scroll-to-top">
              <button 
                onClick={scrollToTop}
                className="scroll-button"
                aria-label="Scroll to top"
              >
                <FaArrowUp className="arrow-up" />
              </button>
              {/* <span className="scroll-text">Back to Top</span> */}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
