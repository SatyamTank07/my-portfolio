// Projects.jsx
import React, { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight, FaArrowRight } from 'react-icons/fa';
import { projects } from './projectsData';
import './Projects.css';
import '../Section.css';

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextProject = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const prevProject = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + projects.length) % projects.length);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const goToProject = (index) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 300);
  };

  // Auto-slide functionality (optional - remove if not wanted)
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAnimating) {
        nextProject();
      }
    }, 6000); // Change slide every 6 seconds

    return () => clearInterval(interval);
  }, [isAnimating]);

  const currentProject = projects[currentIndex];

  return (
    <section id="projects" className="section">
      <div className="background-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">Projects</h2>
          <div className="title-divider"></div>
          {/* <p className="skills-description">Innovative solutions crafted with cutting-edge technologies</p> */}
        </div>
        
        <div className="projects-carousel-container">
        <button 
          className="carousel-arrow left-arrow"
          onClick={prevProject}
          disabled={isAnimating}
        >
          <FaChevronLeft />
        </button>
        
        <div className={`project-card ${isAnimating ? 'animating' : ''}`}>
          <div className="project-image-container">
            <img 
              src={currentProject.image} 
              alt={currentProject.title} 
              className="project-image" 
            />
            <div className="project-tags">
              {currentProject.tags.map((tag, index) => (
                <span key={index} className="project-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          
          <div className="project-details">
            <h3 className="project-card-title">{currentProject.title}</h3>
            <p className="project-description">
              {currentProject.description}
            </p>
            <button className="view-button" onClick={() => window.open(currentProject.link, '_blank')}>
              View Project <FaArrowRight className="arrow-icon" />
            </button>
          </div>
        </div>
        
        <button 
          className="carousel-arrow right-arrow"
          onClick={nextProject}
          disabled={isAnimating}
        >
          <FaChevronRight />
        </button>
      </div>
      
      <div className="carousel-pagination">
        {projects.map((_, index) => (
          <span
            key={index}
            className={`pagination-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => goToProject(index)}
          ></span>
        ))}
      </div>
      
      </div>
    </section>
  );
};

export default Projects;
