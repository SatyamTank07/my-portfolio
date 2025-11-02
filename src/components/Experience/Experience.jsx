import React, { useState } from 'react';
import { FaCalendarAlt, FaGraduationCap, FaBriefcase } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const [activeTab, setActiveTab] = useState('professional');

  const academicExperience = [
    {
      title: 'Master of Computer Applications (MCA)',
      institution: 'Rollwala Computer Center,Gujrat University',
      date: '2023 - 2025',
    },
    {
      title: 'Bachelor of Computer Applications (BCA)',
      institution: 'Sutex Bank College of Computer Applications & Science, VNSGU',
      date: '2020 - 2023',
    },
    {
      title: 'Class XII',
      institution: 'Akshar Jyoti High School, India',
      date: '2020',
    }
  ];

  const professionalExperience = [
    {
      title: ' Ai/Ml Engineer Intern',
      institution: 'House of Shipping',
      date: 'Jun 2021 - Present',
    },
    {
      title: 'Ai/Ml developer Intern',
      institution: 'Riveredge Analytics Pvt. Ltd.',
      date: 'Jan 2025 - Apr 2025',
    },
  ];

  const renderTimeline = (experience) => (
    <div className="timeline">
      {experience.map((item, index) => (
        <div className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`} key={index}>
          <div className="timeline-content">
            <h3>{item.title}</h3>
            <p>{item.institution}</p>
            <span>
              <FaCalendarAlt /> 
              {item.date}
            </span>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <section id="experience" className="experience-section">
      <div className="section-header">
        <h2 className="section-title">Experience</h2>
        <div className="title-divider"></div>
      </div>
      {/* <p>My journey in the academic & professional front</p> */}
      
      <div className="experience-toggle">
        <button
          className={`toggle-button ${activeTab === 'academic' ? 'active' : ''}`}
          onClick={() => setActiveTab('academic')}
        >
          <FaGraduationCap /> 
          Academic
        </button>
        <button
          className={`toggle-button ${activeTab === 'professional' ? 'active' : ''}`}
          onClick={() => setActiveTab('professional')}
        >
          <FaBriefcase /> 
          Professional
        </button>
      </div>

      <div className="experience-content">
        {activeTab === 'academic' ? renderTimeline(academicExperience) : renderTimeline(professionalExperience)}
      </div>
    </section>
  );
};

export default Experience;
