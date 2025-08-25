import React from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../contexts/CartContext';

const Header = () => {
    const {cartCount} = React.useContext(CartContext);
  return (
    <header className="header">
      <nav>
        <Link to="/" className="logo">Senhan Store</Link>
        <div className="nav-links">
          <Link to="/">Products</Link>
          <Link to="/cart">
            Cart {cartCount > 0 && <span className='cart-counter'>{cartCount}</span>}
            </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;