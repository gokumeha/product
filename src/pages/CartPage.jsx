// src/pages/CartPage.jsx
import React, { useContext } from 'react';
import CartItem from '../components/CartItem';
import { CartContext } from '../contexts/CartContext'; // Import the context

const CartPage = () => {
  // Access cart state and functions from the context
  const { cart, removeFromCart, updateQuantity, cartTotal } = useContext(CartContext);

  return (
    <div className="container">
      <h1>Shopping Cart</h1>
      <div className="cart-list">
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cart.map((item) => (
            <CartItem 
              key={item.id}
              item={item}
              onRemove={removeFromCart} // Pass functions from context
              onUpdateQuantity={updateQuantity} // Pass functions from context
            />
          ))
        )}
      </div>
      <div className="cart-total">
        <h2>Total: ${cartTotal.toFixed(2)}</h2>
      </div>
    </div>
  );
};

export default CartPage;