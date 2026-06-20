import React from 'react';
import { Mail } from 'lucide-react';

const TikTok = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
  </svg>
);

const Instagram = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
);

const Footer = ({ setCurrentPage }) => {
  const handleLinkClick = (e) => {
    e.preventDefault();
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setCurrentPage('home');
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    setCurrentPage('home');
  };

  const handleAboutClick = (e) => {
    e.preventDefault();
    setCurrentPage('about');
  };

  const handleFAQClick = (e) => {
    e.preventDefault();
    setCurrentPage('faq');
  };

  const handleContactClick = (e) => {
    e.preventDefault();
    setCurrentPage('contact');
  };

  const handleSearchClick = (e) => {
    e.preventDefault();
    setCurrentPage('home');
    setTimeout(() => {
      document.querySelector('.search-bar input')?.focus();
    }, 50);
  };

  const handleCategoriesClick = (e) => {
    e.preventDefault();
    setCurrentPage('home');
    setTimeout(() => {
      document.querySelector('.product-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleSubscribe = () => {
    alert('Thank you for subscribing to our newsletter!');
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-col brand-col">
          <a href="/" className="logo" onClick={handleLogoClick}>
            <span className="logo-accent">Quick</span> Finder
          </a>
          <p className="footer-desc">
            Your smart assistant for finding the best products. We scan and curate the top deals so you get the best value without the hassle.
          </p>
          <div className="social-links">
            <a href="https://www.tiktok.com/@quickfinder4" target="_blank" rel="noopener noreferrer" className="social-icon"><TikTok size={20} /></a>
            <a href="#" onClick={handleLinkClick} className="social-icon"><Instagram size={20} /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><a href="#" onClick={handleHomeClick}>Home</a></li>
            <li><a href="#" onClick={handleSearchClick}>Search Deals</a></li>
            <li><a href="#" onClick={handleCategoriesClick}>Categories</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Customer Service</h4>
          <ul className="footer-links">
            <li><a href="#" onClick={handleContactClick}>Contact Us</a></li>
            <li><a href="#" onClick={handleAboutClick}>About Us</a></li>
            <li><a href="#" onClick={handleFAQClick}>FAQ</a></li>
          </ul>
        </div>



        <div className="footer-col">
          <h4 className="footer-heading">Get Deal Alerts</h4>
          <p className="footer-desc">Sign up to get notified on sales for your favorite items.</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email" />
            <button className="btn-primary btn-small" onClick={handleSubscribe}><Mail size={16} /></button>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Quick Finder. All rights reserved.</p>
        <p className="affiliate-disclosure">
          *As an Amazon Associate we earn from qualifying purchases.
        </p>
      </div>
    </footer>
  );
};


export default Footer;
