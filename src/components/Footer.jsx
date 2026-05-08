import React from 'react';
import './Footer.css';

const Footer = () => {
  const scrollTo = (e, target) => {
    e.preventDefault();
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-inner">
        {/* Brand */}
        <div className="footer-brand">
          <a href="#home" className="footer-logo" onClick={(e) => scrollTo(e, '#home')}>
            <span className="logo-icon">◆</span>
            <span className="logo-text">Digital<strong>Agency</strong></span>
          </a>
          <p className="footer-tagline">
            Helping businesses grow in the digital world through smart strategies and creative solutions.
          </p>
        </div>

        {/* Links */}
        <div className="footer-links-group">
          <h4>Navigation</h4>
          <ul>
            {[['#home','Home'],['#services','Services'],['#about','About'],['#contact','Contact']].map(([href, label]) => (
              <li key={href}>
                <a href={href} onClick={(e) => scrollTo(e, href)}>{label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-links-group">
          <h4>Services</h4>
          <ul>
            <li><a href="#services" onClick={(e) => scrollTo(e, '#services')}>Social Media Marketing</a></li>
            <li><a href="#services" onClick={(e) => scrollTo(e, '#services')}>SEO Optimization</a></li>
            <li><a href="#services" onClick={(e) => scrollTo(e, '#services')}>Content Creation</a></li>
          </ul>
        </div>

        <div className="footer-links-group">
          <h4>Contact</h4>
          <ul>
            <li><span>hello@digitalagency.com</span></li>
            <li><span>+1 (555) 000-1234</span></li>
            <li><span>New York, NY</span></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2026 Digital Agency. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#home" onClick={(e) => scrollTo(e, '#home')}>Privacy Policy</a>
            <a href="#home" onClick={(e) => scrollTo(e, '#home')}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
