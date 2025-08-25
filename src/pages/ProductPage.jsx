// src/pages/ProductPage.jsx

import React, { useContext } from 'react';
import { useParams } from 'react-router-dom'; // Import useParams
import products from '../assets/products';
import { CartContext } from '../contexts/CartContext';

const ProductPage = () => {
  // 1. Get the productId from the URL
  const { productId } = useParams();

  // 2. Find the product with the matching ID
  // The ID from the URL is a string, so you must convert it to a number.
  const product = products.find((p) => p.id === parseInt(productId));

  // Access the addToCart function from the context
  const { addToCart } = useContext(CartContext);

  // Handle case where product is not found
  if (!product) {
    return <h2>Product not found!</h2>;
  }

  const handleAddToCart = () => {
    addToCart(product);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="container product-detail">
      <img src={product.image} alt={product.name} />
      <div className="product-info">
        <h1>{product.name}</h1>
        <p className="price">${product.price.toFixed(2)}</p>
        <p>{product.description}</p>
        <button className="add-to-cart-btn" onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductPage;