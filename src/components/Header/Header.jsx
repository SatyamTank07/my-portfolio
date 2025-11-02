import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <nav className="header-navbar">
        <div className="header-navbar-logo">Satyam Tank</div>
        <ul className="header-navbar-links">
          <li><a href="#top">Home</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#blog">Blog</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
          {/* <li><span className="dark-mode-toggle">🌙</span></li> */}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
