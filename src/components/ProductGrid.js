import React from 'react';
import ProductCard from './ProductCard';
import { products } from '../data/products';

const ProductGrid = ({ searchQuery, activeCategory, setActiveCategory }) => {
  const categories = ['All', 'Electronics', 'Wearables', 'Accessories'];

  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="products" className="product-section">
      <div className="section-header">
        <h2 className="section-title">Trending Now</h2>
        <div className="section-filters">
          {categories.map(category => (
            <button 
              key={category}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      
      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-secondary)' }}>
            No products found matching your criteria.
          </p>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;
