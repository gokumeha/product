import React from 'react';
import products from '../assets/products';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  return (
    <div className="container">
      <h1>Our Products</h1>
      <div className="product-list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;