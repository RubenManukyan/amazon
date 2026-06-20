import React, { useState } from 'react';
import { ArrowLeft, Mail, MessageSquare, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';

// EmailJS Configuration
const EMAILJS_SERVICE_ID = 'service_d6rcgyz';
const EMAILJS_TEMPLATE_ID = 'template_rq2le0l';
const EMAILJS_PUBLIC_KEY = 'ddVa5THwz7EKULCr3';


const Contact = ({ setCurrentPage }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear errors as user types
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) {
      tempErrors.name = 'Please enter your name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = 'Please enter your email.';
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.message.trim()) {
      tempErrors.message = 'Please type a message.';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters long.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Send email using EmailJS
    window.emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        to_email: 'rubenmanukyan2012@gmail.com'
      },
      EMAILJS_PUBLIC_KEY
    ).then(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }).catch((error) => {
      setIsSubmitting(false);
      alert('Failed to send message. Please try again or email us directly.');
      console.error('EmailJS error:', error);
    });
  };


  return (
    <div className="contact-container">
      {/* Back Button */}
      <div className="contact-back-wrapper">
        <button className="btn-back" onClick={() => setCurrentPage('home')}>
          <ArrowLeft size={18} />
          <span>Back to Deals</span>
        </button>
      </div>

      {/* Header */}
      <section className="contact-hero">
        <span className="hero-badge">Get In Touch</span>
        <h1 className="contact-title">
          Contact Our <span className="text-gradient">Team</span>
        </h1>
        <p className="contact-lead">
          Have a question about a product, want to report a broken deal link, or just want to say hi? Send us a message and we'll reply shortly.
        </p>
      </section>

      {/* Main Grid */}
      <div className="contact-grid">
        {/* Contact Info Column */}
        <section className="contact-info">
          <div className="glass-card info-card">
            <div className="info-item">
              <div className="info-icon-wrapper">
                <Mail size={22} />
              </div>
              <div className="info-text">
                <h4>Email Us</h4>
                <p><a href="mailto:support@quickfinder.store" className="info-link">support@quickfinder.store</a></p>
                <span className="info-sub">Average response: &lt; 24 hours</span>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon-wrapper">
                <MessageSquare size={22} />
              </div>
              <div className="info-text">
                <h4>Have FAQs?</h4>
                <p>
                  {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
                  <a
                    href="#"
                    onClick={(e) => { e.preventDefault(); setCurrentPage('faq'); }}
                    className="info-link text-gradient font-bold"
                  >
                    Visit Help Center &rarr;
                  </a>
                </p>
                <span className="info-sub">Most questions are already answered there!</span>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon-wrapper">
                <MapPin size={22} />
              </div>
              <div className="info-text">
                <h4>Headquarters</h4>
                <p>Seattle, Washington, USA</p>
                <span className="info-sub">Curating deals from the Pacific Northwest</span>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form Column */}
        <section className="contact-form-section">
          {!isSuccess ? (
            <div className="glass-card contact-form-card">
              <h3 className="form-card-title">Send a Message</h3>

              <form onSubmit={handleSubmit} noValidate>
                {/* Name */}
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`form-input ${errors.name ? 'error' : ''}`}
                    placeholder="Your Name"
                    disabled={isSubmitting}
                  />
                  {errors.name && (
                    <span className="error-message">
                      <AlertCircle size={14} className="err-icon" />
                      {errors.name}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`form-input ${errors.email ? 'error' : ''}`}
                    placeholder="you@example.com"
                    disabled={isSubmitting}
                  />
                  {errors.email && (
                    <span className="error-message">
                      <AlertCircle size={14} className="err-icon" />
                      {errors.email}
                    </span>
                  )}
                </div>

                {/* Subject */}
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="form-input form-select"
                    disabled={isSubmitting}
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Deal Report">Report an Expired / Broken Deal</option>
                    <option value="Partnership">Business Partnership</option>
                    <option value="Feedback">Feedback / Suggestions</option>
                  </select>
                </div>

                {/* Message */}
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`form-textarea ${errors.message ? 'error' : ''}`}
                    placeholder="Type your message here..."
                    disabled={isSubmitting}
                  ></textarea>
                  {errors.message && (
                    <span className="error-message">
                      <AlertCircle size={14} className="err-icon" />
                      {errors.message}
                    </span>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className={`btn-primary btn-submit ${isSubmitting ? 'submitting' : ''}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner"></span>
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          ) : (
            <div className="glass-card success-card">
              <div className="success-icon-wrapper">
                <CheckCircle2 size={56} className="success-icon" />
              </div>
              <h3 className="success-title">Message Sent! 🎉</h3>
              <p className="success-desc">
                Your message has been delivered to our team. We'll get back to you at <strong>{formData.email}</strong> as soon as possible — usually within 24 hours.
              </p>
              <button
                className="btn-primary"
                onClick={() => {
                  setFormData({
                    name: '',
                    email: '',
                    subject: 'General Inquiry',
                    message: ''
                  });
                  setIsSuccess(false);
                  setCurrentPage('home');
                }}
              >
                Back to browsing deals
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Contact;
