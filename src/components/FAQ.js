import React, { useState } from 'react';
import { ArrowLeft, Search, HelpCircle, ChevronDown, BookOpen } from 'lucide-react';


const FAQ = ({ setCurrentPage }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  const faqData = [
    {
      id: 1,
      category: 'General',
      q: 'What is Quick Finder?',
      a: 'Quick Finder is a curated product recommendation platform. We continuously monitor Amazon for high-quality items with genuine price drops and present them in a clean, clutter-free grid so you can shop smarter without search clutter.'
    },
    {
      id: 2,
      category: 'Deals & Pricing',
      q: 'How often are the deals updated?',
      a: 'Our deals list is updated continuously throughout the day as prices drop on Amazon. If a deal expires or goes out of stock, our smart system removes it to ensure you only see active savings.'
    },
    {
      id: 3,
      category: 'General',
      q: 'Are the product ratings authentic?',
      a: 'Absolutely. We only list products with solid customer satisfaction ratings (typically 4.3+ stars). We filter out items with suspicious rating distributions, artificial review pumps, or low review volume to protect your purchases.'
    },
    {
      id: 4,
      category: 'Affiliate & Support',
      q: 'How does Quick Finder make money?',
      a: 'We participate in the Amazon Services LLC Associates Program. If you click a deal on our site and buy it, we may earn a small referral commission at absolutely zero additional cost to you. This enables us to maintain a fast, advertisement-free web experience.'
    },
    {
      id: 5,
      category: 'Affiliate & Support',
      q: 'Do I make the purchase on your website directly?',
      a: 'No, all purchases are finalized securely on Amazon.com. Quick Finder operates as a discovery portal—when you find a product you like, clicking "View on Amazon" opens the official listing page to complete your order safely.'
    },
    {
      id: 6,
      category: 'Deals & Pricing',
      q: 'Why are some discounts not as large as they seem on Amazon?',
      a: 'Many online sellers inflate their initial listing prices to make discounts appear larger. We cross-examine price histories and show you honest savings based on the actual, recent selling price of the item so you do not get misled.'
    }
  ];

  const handleToggle = (id) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  const categories = ['All', 'General', 'Deals & Pricing', 'Affiliate & Support'];

  const filteredFaqs = faqData.filter(faq => {
    const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
    const matchesSearch = faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="faq-container">
      {/* Back Button */}
      <div className="faq-back-wrapper">
        <button className="btn-back" onClick={() => setCurrentPage('home')}>
          <ArrowLeft size={18} />
          <span>Back to Deals</span>
        </button>
      </div>

      {/* Hero Header */}
      <section className="faq-hero">
        <span className="hero-badge">Help Center</span>
        <h1 className="faq-title">
          Frequently Asked <span className="text-gradient">Questions</span>
        </h1>
        <p className="faq-lead">
          Find answers to common questions about how we scan deals, verify rating satisfaction, and manage affiliate pricing.
        </p>
      </section>

      {/* Search & Category Filter Section */}
      <section className="faq-filter-area glass-card">
        <div className="faq-search-input-wrapper">
          <Search size={20} className="faq-search-icon" />
          <input 
            type="text" 
            placeholder="Search questions or keywords..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="faq-categories">
          {categories.map(cat => (
            <button
              key={cat}
              className={`faq-category-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => {
                setActiveCategory(cat);
                setExpandedId(null); // Reset accordions on category switch
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Accordion Questions List */}
      <section className="faq-list-section">
        {filteredFaqs.length > 0 ? (
          <div className="accordion-list">
            {filteredFaqs.map(faq => {
              const isOpen = expandedId === faq.id;
              return (
                <div 
                  key={faq.id} 
                  className={`accordion-item ${isOpen ? 'open' : ''}`}
                >
                  <button 
                    className="accordion-header"
                    onClick={() => handleToggle(faq.id)}
                    aria-expanded={isOpen}
                  >
                    <div className="question-left">
                      <HelpCircle size={20} className="question-icon" />
                      <span className="question-text">{faq.q}</span>
                    </div>
                    <span className="question-badge">{faq.category}</span>
                    <ChevronDown size={18} className="chevron-icon" />
                  </button>
                  <div className="accordion-body-wrapper">
                    <div className="accordion-body">
                      <p>{faq.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="faq-empty-state glass-card">
            <BookOpen size={48} className="empty-icon" />
            <h3>No results found</h3>
            <p>We couldn't find any questions matching "{searchQuery}". Try typing another search term or switching categories.</p>
          </div>
        )}
      </section>

      {/* CTA Footer */}
      <section className="faq-cta">
        <div className="cta-container">
          <h2 className="cta-title">Still have questions?</h2>
          <p className="cta-desc">We are always happy to help. Reach out to our customer support team anytime.</p>
          <button className="btn-primary" onClick={() => alert('Support form is under construction!')}>
            Contact Support Team
          </button>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
