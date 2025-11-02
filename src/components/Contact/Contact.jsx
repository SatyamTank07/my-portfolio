import React from 'react';
import './Contact.css';
import { MdEmail, MdCall } from 'react-icons/md';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2>Contact</h2>
        <div className="title-divider"></div>
        {/* <p>Get in touch with me</p> */}

        <div className="contact-info">
          <div className="contact-item">
            <MdEmail className="contact-icon" />
            <div className="contact-details">
              <h3>satyamtank03@gmail.com</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
