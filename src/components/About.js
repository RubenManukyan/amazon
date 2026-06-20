import React from 'react';
import { ArrowLeft, Target, Sparkles, CheckCircle2, ShieldCheck, ShoppingCart } from 'lucide-react';

const About = ({ setCurrentPage }) => {
  return (
    <div className="about-container">
      {/* Back Button */}
      <div className="about-back-wrapper">
        <button className="btn-back" onClick={() => setCurrentPage('home')}>
          <ArrowLeft size={18} />
          <span>Back to Deals</span>
        </button>
      </div>

      {/* Hero Section */}
      <section className="about-hero">
        <span className="hero-badge">Who We Are</span>
        <h1 className="about-title">
          Smart Shopping, <span className="text-gradient">Simplified</span>
        </h1>
        <p className="about-lead">
          Quick Finder is your dedicated shopping assistant. We monitor, scan, and handpick only the top-rated, genuine deals on Amazon so you can save time and money.
        </p>
      </section>

      {/* Our Mission / Vision cards */}
      <section className="about-section grid-2">
        <div className="glass-card premium-card">
          <div className="card-icon-wrapper">
            <Target size={28} className="accent-icon" />
          </div>
          <h3 className="card-title-lg">Our Mission</h3>
          <p className="card-desc">
            To eliminate the endless scrolling and analysis paralysis that comes with modern online shopping. We cut through the noise to highlight products that deliver exceptional value and satisfaction.
          </p>
        </div>

        <div className="glass-card premium-card">
          <div className="card-icon-wrapper">
            <Sparkles size={28} className="accent-icon" />
          </div>
          <h3 className="card-title-lg">Our Vision</h3>
          <p className="card-desc">
            To build the most trusted and user-friendly destination for curated shopping alerts and deals. We want shopping online to feel like walking into a boutique where every product is selected just for you.
          </p>
        </div>
      </section>

      {/* How it Works / Core Values */}
      <section className="about-section">
        <h2 className="section-title text-center">How We Curate</h2>
        <p className="section-subtitle text-center">
          Our three-step process guarantees you only see high-quality recommendations.
        </p>

        <div className="process-grid">
          <div className="process-step">
            <div className="step-number">01</div>
            <h4>Automated Scanning</h4>
            <p>We monitor thousands of Amazon products continuously, tracking price movements, rating fluctuations, and genuine discounts.</p>
          </div>

          <div className="process-step">
            <div className="step-number">02</div>
            <h4>Strict Filtering</h4>
            <p>We reject items with fake discount percentages, poor review history, or inflated baseline pricing. Only products with 4.3+ stars make the cut.</p>
          </div>

          <div className="process-step">
            <div className="step-number">03</div>
            <h4>Clean Presentation</h4>
            <p>No pop-ups, no spam, and no confusing clutter. Just direct access to the products you want at their best prices.</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us checklist */}
      <section className="about-section glass-card-bg">
        <div className="why-choose-grid">
          <div className="why-choose-left">
            <h2 className="why-title">Why Trust <span className="text-gradient">Quick Finder</span>?</h2>
            <p className="why-desc">
              Unlike generic discount aggregators that list every product to earn commissions, we place your satisfaction first. If a product isn't highly rated by real customers, we simply don't list it.
            </p>
          </div>
          <div className="why-choose-right">
            <ul className="why-list">
              <li>
                <CheckCircle2 className="list-check-icon" size={20} />
                <div>
                  <strong>Real Value Deals Only:</strong> We verify all price histories to ensure the savings are genuine, not synthetic markdowns.
                </div>
              </li>
              <li>
                <ShieldCheck className="list-check-icon" size={20} />
                <div>
                  <strong>Authentic Reviews:</strong> We parse product review distributions to identify and exclude products with suspicious review patterns.
                </div>
              </li>
              <li>
                <ShoppingCart className="list-check-icon" size={20} />
                <div>
                  <strong>Seamless Redirection:</strong> Click any deal to checkout directly on Amazon safely and securely.
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="about-cta">
        <div className="cta-container">
          <h2 className="cta-title">Ready to find your next favorite deal?</h2>
          <p className="cta-desc">Join thousands of smart shoppers using Quick Finder every single day.</p>
          <button className="btn-primary" onClick={() => setCurrentPage('home')}>
            Browse Premium Deals
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;
