import React, { useEffect, useRef } from 'react';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (el) {
      setTimeout(() => el.classList.add('loaded'), 100);
    }
  }, []);

  const scrollToContact = (e) => {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero" ref={heroRef}>
      {/* Background decorations */}
      <div className="hero-blob hero-blob-1" aria-hidden="true"></div>
      <div className="hero-blob hero-blob-2" aria-hidden="true"></div>

      <div className="container hero-inner">
        {/* Text Side */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot"></span>
            Digital Marketing Agency
          </div>

          <h1 className="hero-title">
            Grow Your<br />
            <span className="hero-title-accent">Business</span><br />
            Online
          </h1>

          <p className="hero-desc">
            We help you reach more customers through digital marketing.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn-primary hero-btn" onClick={scrollToContact}>
              Get Started
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#services" className="hero-link" onClick={(e) => { e.preventDefault(); document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' }); }}>
              Our Services ↓
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <strong>200+</strong>
              <span>Clients</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <strong>5yr</strong>
              <span>Experience</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <strong>98%</strong>
              <span>Satisfaction</span>
            </div>
          </div>
        </div>

        {/* Image Side */}
        <div className="hero-visual">
          <div className="hero-image-wrap">
            <div className="hero-img-placeholder">
              <div className="hero-img-inner">
                <div className="floating-card card-1">
                  <span>📈</span> +42% Growth
                </div>
                <div className="floating-card card-2">
                  <span>🎯</span> Targeted Reach
                </div>
                <div className="hero-circle">
                  <span className="hero-circle-icon">◆</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
