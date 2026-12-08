import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="app-header">
      <div className="logo-container">
        <h2>🐰 Bunny Village</h2>
      </div>
      <nav className="nav-links">
        <Link to="/" className="nav-btn">Home</Link>
        <Link to="/catalog" className="nav-btn">Catalog</Link>
        <span className="nav-btn" onClick={() => alert('Cart page coming in lab 10')} style={{cursor: 'pointer'}}>Cart</span>
      </nav>
    </header>
  );
}

export default Header;