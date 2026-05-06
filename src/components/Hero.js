import React, { useState, useEffect } from 'react';

const heroImages = [
  {
    url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: 'Neon Gaming Setup',
    title: 'Pro Gaming Setup',
    label: 'Best Value'
  },
  {
    url: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: 'PS5 DualSense Controller',
    title: 'DualSense Wireless',
    label: 'Top Pick'
  },
  {
    url: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: 'Virtual Reality Headset',
    title: 'Next-Gen VR',
    label: 'Trending Pick'
  },
  {
    url: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: '4K Action Drone',
    title: 'Action Drone',
    label: 'Must Have'
  },
  {
    url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: 'RGB Mechanical Keyboard',
    title: 'RGB Mechanical Keyboard',
    label: 'Hot Deal'
  },
  {
    url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: 'Premium Smartwatch',
    title: 'Premium Smartwatch',
    label: 'Editor\'s Choice'
  },
  {
    url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: 'Ultra-thin Laptop',
    title: 'Ultra-thin Laptop',
    label: 'Best Seller'
  }
];

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const current = heroImages[currentIndex];

  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-badge">Smart Product Finder</span>
        <h1 className="hero-title">Find the Best <br /><span className="text-gradient">Amazon Products</span></h1>
        <p className="hero-desc">Search for whatever you need, and we'll instantly bring up the best deals and top-rated picks directly from Amazon.</p>
        <button className="btn-primary" onClick={() => document.querySelector('.search-bar input')?.focus()}>Start Searching</button>
      </div>
      <div className="hero-image-container">
        {heroImages.map((img, index) => (
          <img
            key={img.url}
            src={img.url}
            alt={img.alt}
            className="hero-image"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: index === currentIndex ? 1 : 0,
              transition: 'opacity 3s ease-in-out',
              zIndex: index === currentIndex ? 1 : 0
            }}
          />
        ))}
        <div className="glass-card floating-card-1" style={{ zIndex: 10 }}>
          <span className="card-title">{current.title}</span>
          <span className="card-price">{current.label}</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
