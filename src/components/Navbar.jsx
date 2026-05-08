import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, target) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="navbar-inner container">
        {/* Logo */}
        <a href="#home" className="navbar-logo" onClick={(e) => handleNavClick(e, '#home')}>
          <span className="logo-icon">◆</span>
          <span className="logo-text">Digital<strong>Agency</strong></span>
        </a>

        {/* Desktop Links */}
        <ul className="navbar-links">
          {[['#home','Home'],['#services','Services'],['#about','About'],['#contact','Contact']].map(([href, label]) => (
            <li key={href}>
              <a href={href} onClick={(e) => handleNavClick(e, href)}>{label}</a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="btn-primary navbar-cta"
          onClick={(e) => handleNavClick(e, '#contact')}
        >
          Get Started
        </a>

        {/* Hamburger */}
        <button
          className={`hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <ul>
          {[['#home','Home'],['#services','Services'],['#about','About'],['#contact','Contact']].map(([href, label]) => (
            <li key={href}>
              <a href={href} onClick={(e) => handleNavClick(e, href)}>{label}</a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="btn-primary mobile-cta"
          onClick={(e) => handleNavClick(e, '#contact')}
        >
          Get Started
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
