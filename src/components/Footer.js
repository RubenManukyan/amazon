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

const Footer = () => {
  const handleLinkClick = (e) => {
    e.preventDefault();
  };

  const handleSubscribe = () => {
    alert('Thank you for subscribing to our newsletter!');
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-col brand-col">
          <a href="/" className="logo">
            <span className="logo-accent">Amazon</span> Heaven
          </a>
          <p className="footer-desc">
            Your smart assistant for finding the best Amazon products. We scan and curate the top deals so you get the best value without the hassle.
          </p>
          <div className="social-links">
            <a href="#" onClick={handleLinkClick} className="social-icon"><TikTok size={20} /></a>
            <a href="#" onClick={handleLinkClick} className="social-icon"><Instagram size={20} /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><a href="#" onClick={handleLinkClick}>Home</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); document.querySelector('.search-bar input')?.focus(); }}>Search Deals</a></li>
            <li><a href="#" onClick={handleLinkClick}>Categories</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Customer Service</h4>
          <ul className="footer-links">
            <li><a href="#" onClick={handleLinkClick}>Contact Us</a></li>
            <li><a href="#" onClick={handleLinkClick}>About Us</a></li>
            <li><a href="#" onClick={handleLinkClick}>FAQ</a></li>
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
        <p>&copy; {new Date().getFullYear()} Amazon Heaven. All rights reserved.</p>
        <p className="affiliate-disclosure">
          *As an Amazon Associate we earn from qualifying purchases.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
