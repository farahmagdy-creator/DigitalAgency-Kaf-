import React, { useEffect, useRef } from 'react';
import './About.css';

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );

    const reveals = sectionRef.current?.querySelectorAll('.reveal');
    reveals?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section about" ref={sectionRef}>
      <div className="container about-inner">
        {/* Image Side */}
        <div className="about-visual reveal">
          <div className="about-img-wrap">
            <div className="about-img-bg">
              <div className="about-img-content">
                <div className="about-big-icon">🚀</div>
                <p className="about-img-caption">Driving Digital Growth</p>
              </div>
            </div>
            {/* Decorative card */}
            <div className="about-badge-card">
              <div className="badge-icon">🏆</div>
              <div>
                <div className="badge-title">Award Winning</div>
                <div className="badge-sub">Agency 2024</div>
              </div>
            </div>
            {/* Decorative dots */}
            <div className="about-dots" aria-hidden="true">
              {Array.from({ length: 25 }).map((_, i) => (
                <span key={i} className="dot"></span>
              ))}
            </div>
          </div>
        </div>

        {/* Text Side */}
        <div className="about-content">
          <div className="reveal">
            <span className="section-label">About Us</span>
            <h2 className="section-title">Who We Are</h2>
          </div>

          <p className="about-text reveal reveal-delay-1">
            We are a digital marketing agency helping businesses grow online. 
          </p>

          <p className="about-text reveal reveal-delay-2">
            Our team focuses on delivering real results through modern strategies.
          </p>

          <div className="about-features reveal reveal-delay-2">
            {[
              { icon: '✓', text: 'Tailored marketing strategies' },
              { icon: '✓', text: 'Transparent reporting & analytics' },
              { icon: '✓', text: 'Dedicated account management' },
              { icon: '✓', text: 'Proven track record of results' },
            ].map((feat, i) => (
              <div key={i} className="feature-item">
                <span className="feature-check">{feat.icon}</span>
                <span>{feat.text}</span>
              </div>
            ))}
          </div>

          <div className="reveal reveal-delay-3">
            <a
              href="#contact"
              className="btn-primary"
              onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            >
              Work With Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
