import React from 'react';
import { Search } from 'lucide-react';

const Header = ({ searchQuery, setSearchQuery }) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <a href="/" className="logo">
            <span className="logo-accent">Amazon</span> Heaven
          </a>
        </div>
        
        <div className="search-bar">
          <input 
            type="text" 
            placeholder="Search for products, brands and more..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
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
