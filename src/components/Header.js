import React from 'react';
import { Search } from 'lucide-react';

const Header = ({ searchQuery, setSearchQuery, currentPage, setCurrentPage }) => {
  const handleLogoClick = (e) => {
    e.preventDefault();
    setCurrentPage('home');
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    if (currentPage !== 'home') {
      setCurrentPage('home');
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <a href="/" className="logo" onClick={handleLogoClick}>
            <span className="logo-accent">Quick</span> Finder
          </a>
        </div>
        
        <div className="search-bar">
          <input 
            type="text" 
            placeholder="Search for products, brands and more..." 
            value={searchQuery}
            onChange={handleSearchChange}
          />
          <button className="search-btn">
            <Search size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

