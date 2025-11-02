import React, { useState, useEffect } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import './Skills.css';
import '../Section.css';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('dataScience');
  const [animatedSkills, setAnimatedSkills] = useState({});
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const handleCategoryClick = (category) => {
    setActiveCategory(activeCategory === category ? null : category);
  };

  // Animate skill bars when category becomes active
  useEffect(() => {
    if (activeCategory) {
      setTimeout(() => {
        setAnimatedSkills(prev => ({
          ...prev,
          [activeCategory]: true
        }));
      }, 300);
    } else {
      setAnimatedSkills({});
    }
  }, [activeCategory]);

  const skillsData = {
    dataScience: [
      { name: 'Natural Language Processing', level: 95 },
      { name: 'Computer Vision', level: 95 },
      { name: 'Generative AI', level: 95 },
      { name: 'Frameworks & Libraries', level: 90 },
      { name: 'Data Analytics & Visualization', level: 85 },
    ],
    frontEnd: [
      { name: 'HTML/CSS', level: 90 },
      { name: 'JavaScript (ES6+)', level: 65 },
      { name: 'React.js', level: 60 },
      { name: 'Responsive Design', level: 60 }
    ],
    backEnd: [
      { name: 'Python FastAPI', level: 90 },
      { name: 'REST APIs', level: 90 },
      { name: 'Microservices', level: 90 },
      { name: 'PostgreSQL Databases', level: 85 },
      { name: 'Weaviate Vector Databases', level: 80 },
    ],
    programming: [
      { name: 'Python', level: 95 },
      { name: 'SQL', level: 85 },
      { name: 'C++', level: 70 },
    ],
    misc: [
      { name: 'Git & Version Control', level: 90 },
      { name: 'Docker', level: 80 },
      { name: 'AWS', level: 75 },
      { name: 'Azure', level: 70 },
      { name: 'Google Cloud', level: 75 },
    ]
  };

  const categoryConfig = {
    dataScience: {
      icon: '🧠',
      title: 'Data Science & AI'
    },
    frontEnd: {
      icon: '⚡',
      title: 'Front End'
    },
    backEnd: {
      icon: '⚙️',
      title: 'Back End'
    },
    programming: {
      icon: '💻',
      title: 'Programming'
    },
    misc: {
      icon: '🚀',
      title: 'DevOps & Cloud'
    }
  };

  return (
    <section id="skills" className="section">
      {/* Animated background elements */}
      <div className="background-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      <div className="section-container">
        {/* Header */}
        <div className="section-header">
          <h2 className="section-title">Skills & Expertise</h2>
          <div className="title-divider"></div>
          {/* <p className="skills-description">
            Cutting-edge technologies and frameworks that power modern digital experiences
          </p> */}
        </div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {Object.entries(skillsData).map(([category, skills]) => {
            const config = categoryConfig[category];
            const isActive = activeCategory === category;
            
            return (
              <div key={category} className="skill-category">
                <div 
                  className={`category-card ${isActive ? 'active' : ''}`}
                  onClick={() => handleCategoryClick(category)}
                >
                  {/* Header */}
                  <div className="category-header">
                    <div className="category-info">
                      <div className="category-icon">{config.icon}</div>
                      <div className="category-text">
                        <h3 className="category-title">{config.title}</h3>
                        {/* <span className="category-experience">{config.experience}</span> */}
                      </div>
                    </div>
                    <div className={`toggle-arrow ${isActive ? 'active' : ''}`}>
                      <FaChevronDown />
                    </div>
                  </div>

                  {/* Skills Content */}
                  <div className={`category-content ${isActive ? 'active' : ''}`}>
                    <div className="skills-list">
                      {skills.map((skill, index) => (
                        <div 
                          key={index}
                          className="skill-item"
                          onMouseEnter={() => setHoveredSkill(`${category}-${index}`)}
                          onMouseLeave={() => setHoveredSkill(null)}
                        >
                          <div className="skill-info">
                            <span className="skill-name">{skill.name}</span>
                            <span className={`skill-percentage ${hoveredSkill === `${category}-${index}` ? 'hovered' : ''}`}>
                              {skill.level}%
                            </span>
                          </div>
                          <div className="skill-bar">
                            <div 
                              className={`skill-progress ${hoveredSkill === `${category}-${index}` ? 'hovered' : ''}`}
                              style={{ 
                                width: animatedSkills[category] ? `${skill.level}%` : '0%',
                                transitionDelay: `${index * 100}ms`
                              }}
                            >
                              <div className="shimmer-effect"></div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Skills;
