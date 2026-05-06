import React from 'react';
import { Star, ExternalLink } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <img src={product.image} alt={product.title} className="product-image" />
      </div>
      
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-title">{product.title}</h3>
        
        <div className="product-rating">
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={16} 
                className={i < Math.floor(product.rating) ? "star-filled" : "star-empty"} 
              />
            ))}
          </div>
          <span className="reviews-count">({product.reviews.toLocaleString()})</span>
        </div>
        
        <div className="product-price-row">
          <div className="price-container">
            <span className="current-price">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="original-price">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
        </div>

        <a 
          href={product.affiliateLink} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn-amazon"
        >
          View on Amazon <ExternalLink size={16} className="ml-2" />
        </a>
      </div>
    </div>
  );
};

export default ProductCard;
