import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Header.css';

function Header() {
  const cartItems = useSelector((state) => state.items);
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="app-header">
      <div className="logo-container">
        <h2>🐰 Bunny Village</h2>
      </div>
      <nav className="nav-links">
        <Link to="/" className="nav-btn">Home</Link>
        <Link to="/catalog" className="nav-btn">Catalog</Link>
        <Link to="/cart" className="nav-btn">
          Cart {totalCount > 0 && `(${totalCount})`}
        </Link>
      </nav>
    </header>
  );
}

export default Header;