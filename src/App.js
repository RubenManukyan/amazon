import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <div className="app-container">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <main className="main-content">
        <Hero />
        <ProductGrid 
          searchQuery={searchQuery} 
          activeCategory={activeCategory} 
          setActiveCategory={setActiveCategory} 
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
