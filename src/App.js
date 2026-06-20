import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import About from './components/About';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState('home'); // 'home', 'about', 'faq', or 'contact'

  // Helper to change pages and ensure scroll to top
  const navigateTo = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="app-container">
      <Header 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        currentPage={currentPage}
        setCurrentPage={navigateTo}
      />
      <main className="main-content">
        {currentPage === 'home' && (
          <>
            <Hero />
            <ProductGrid 
              searchQuery={searchQuery} 
              activeCategory={activeCategory} 
              setActiveCategory={setActiveCategory} 
            />
          </>
        )}
        {currentPage === 'about' && <About setCurrentPage={navigateTo} />}
        {currentPage === 'faq' && <FAQ setCurrentPage={navigateTo} />}
        {currentPage === 'contact' && <Contact setCurrentPage={navigateTo} />}
      </main>
      <Footer setCurrentPage={navigateTo} />
    </div>
  );
}



export default App;

