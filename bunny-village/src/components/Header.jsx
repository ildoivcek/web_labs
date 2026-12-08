import React from 'react';

const Header = () => {
  return (
    <header className="app-header">
      <div className="logo">
        <b>Bunny Village</b>
      </div>
      <nav className="nav-links">
        <button className="nav-btn">Home</button>
        <button className="nav-btn">Catalog</button>
        <button className="nav-btn">Cart</button>
      </nav>
    </header>
  );
};

export default Header;