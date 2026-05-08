import React, { useEffect, useRef } from 'react';
import './Services.css';

const services = [
  {
    icon: '📱',
    title: 'Social Media Marketing',
    desc: 'High quality service to grow your business through targeted social campaigns that build brand awareness and drive engagement.',
    tag: 'Most Popular',
  },
  {
    icon: '🔍',
    title: 'SEO Optimization',
    desc: 'High quality service to grow your business by ranking higher on search engines and attracting organic traffic that converts.',
    tag: null,
  },
  {
    icon: '✍️',
    title: 'Content Creation',
    desc: 'High quality service to grow your business with compelling content that resonates with your audience and drives results.',
    tag: null,
  },
];

const Services = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const reveals = sectionRef.current?.querySelectorAll('.reveal');
    reveals?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="section services" ref={sectionRef}>
      <div className="container">
        <div className="services-header reveal">
          <span className="section-label">What We Offer</span>
          <h2 className="section-title">Our Core Services</h2>
          <p className="section-desc">
            We combine strategy, creativity, and technology to help your business thrive in the digital landscape.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, i) => (
            <div
              key={i}
              className={`service-card reveal reveal-delay-${i + 1}`}
            >
              {service.tag && (
                <div className="card-tag">{service.tag}</div>
              )}
              <div className="card-icon-wrap">
                <span className="card-icon">{service.icon}</span>
              </div>
              <h3 className="card-title">{service.title}</h3>
              <p className="card-desc">{service.desc}</p>
              <div className="card-footer">
                <a href="#contact" className="card-link" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
                  Learn More
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
