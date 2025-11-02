import React from 'react';
import './Blog.css';

const Blog = () => {
  return (
    <section id="blog" className="blog-section">
      <div className="blog-container">
        <div className="section-header">
          <h2 className="section-title">Blog</h2>
          <div className="title-divider"></div>
        </div>
        {/* <p className="blog-subtitle">My latest thoughts and insights</p> */}

        <div className="blog-entry">
          <h3 className="entry-title">Understanding the Power of AI in Healthcare</h3>
          <p className="entry-meta">Published on September 27, 2025 by Satyam Tank</p>
          <p className="entry-summary">
            Artificial intelligence is rapidly transforming the healthcare industry, offering innovative solutions
            from diagnostics to personalized treatment plans. This post explores the current applications and future
            potential of AI in improving patient outcomes and operational efficiency.
          </p>
          <a href="#" className="read-more">Read More</a>
        </div>

        <div className="blog-entry">
          <h3 className="entry-title">The Future of Web Development: A Look Ahead</h3>
          <p className="entry-meta">Published on August 15, 2025 by Satyam Tank</p>
          <p className="entry-summary">
            The web development landscape is constantly evolving. From new frameworks to serverless architectures,
            this article delves into the emerging trends that will shape how we build for the web in the coming years.
          </p>
          <a href="#" className="read-more">Read More</a>
        </div>

      </div>
    </section>
  );
};

export default Blog;
