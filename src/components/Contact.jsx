import React, { useState, useEffect, useRef } from 'react';
import './Contact.css';

const initialState = { name: '', email: '', message: '' };
const initialErrors = { name: '', email: '', message: '' };

const Contact = () => {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState(initialErrors);
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [submitting, setSubmitting] = useState(false);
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

  const validate = (name, value) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required.';
        if (value.trim().length < 3) return 'Name must be at least 3 characters.';
        return '';
      case 'email':
        if (!value.trim()) return 'Email is required.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address.';
        return '';
      case 'message':
        if (!value.trim()) return 'Message is required.';
        if (value.trim().length < 10) return 'Message must be at least 10 characters.';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, message: true };
    setTouched(allTouched);

    const newErrors = {
      name: validate('name', form.name),
      email: validate('email', form.email),
      message: validate('message', form.message),
    };
    setErrors(newErrors);

    if (Object.values(newErrors).some((err) => err)) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      alert('Message sent successfully! We\'ll get back to you soon.');
      setForm(initialState);
      setErrors(initialErrors);
      setTouched({ name: false, email: false, message: false });
    }, 800);
  };

  const getFieldClass = (name) => {
    if (!touched[name]) return 'form-group';
    return `form-group ${errors[name] ? 'has-error' : 'has-success'}`;
  };

  return (
    <section id="contact" className="section contact" ref={sectionRef}>
      <div className="container">
        <div className="contact-inner">
          {/* Left Info */}
          <div className="contact-info reveal">
            <span className="section-label">Get In Touch</span>
            <h2 className="section-title">Let's Work Together</h2>
            <p className="section-desc">
              Ready to grow your business online? Send us a message and our team will get back to you within 24 hours.
            </p>

            <div className="contact-details">
              {[
                { icon: '📧', label: 'Email', value: 'hello@digitalagency.com' },
                { icon: '📞', label: 'Phone', value: '+1 (555) 000-1234' },
                { icon: '📍', label: 'Location', value: 'New York, NY' },
              ].map((item) => (
                <div key={item.label} className="contact-detail-item">
                  <div className="detail-icon">{item.icon}</div>
                  <div>
                    <div className="detail-label">{item.label}</div>
                    <div className="detail-value">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap reveal reveal-delay-2">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>

              <div className={getFieldClass('name')}>
                <label htmlFor="name">Full Name</label>
                <div className="input-wrap">
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="John Smith"
                    autoComplete="name"
                  />
                  {touched.name && !errors.name && (
                    <span className="field-icon success-icon">✓</span>
                  )}
                </div>
                {touched.name && errors.name && (
                  <p className="error-msg" role="alert">{errors.name}</p>
                )}
              </div>

              <div className={getFieldClass('email')}>
                <label htmlFor="email">Email Address</label>
                <div className="input-wrap">
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="john@example.com"
                    autoComplete="email"
                  />
                  {touched.email && !errors.email && (
                    <span className="field-icon success-icon">✓</span>
                  )}
                </div>
                {touched.email && errors.email && (
                  <p className="error-msg" role="alert">{errors.email}</p>
                )}
              </div>

              <div className={getFieldClass('message')}>
                <label htmlFor="message">Message</label>
                <div className="input-wrap">
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Tell us about your project..."
                    rows={5}
                  />
                </div>
                {touched.message && errors.message && (
                  <p className="error-msg" role="alert">{errors.message}</p>
                )}
                <div className="char-count">
                  {form.message.length} / 10 min chars
                </div>
              </div>

              <button
                type="submit"
                className={`btn-primary submit-btn${submitting ? ' loading' : ''}`}
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <span className="spinner"></span>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M2 8h12M10 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
