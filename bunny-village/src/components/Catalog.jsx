import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import PrimaryButton from './PrimaryButton';
import Select from './Select';
import './Catalog.css';

function Catalog() {
  const [items] = useState([
    { id: 1, name: 'Fluffy Hay Feeder', type: 'Accessory', price: 15.99, image: '🌿' },
    { id: 2, name: 'Organic Meadow Grass', type: 'Food', price: 9.99, image: '🌾' },
    { id: 3, name: 'Ceramic Carrot Bowl', type: 'Accessory', price: 12.50, image: '🥕' },
    { id: 4, name: 'Willow Tunnel Toy', type: 'Toy', price: 18.00, image: '🪵' },
    { id: 5, name: 'Dandelion Leaf Crunch', type: 'Food', price: 7.50, image: '🌼' },
    { id: 6, name: 'Soft Fleece Mat', type: 'Accessory', price: 22.99, image: '🛏️' }
  ]);

  const [filterType, setFilterType] = useState('');

  const filterOptions = [
    { label: 'All Types', value: '' },
    { label: 'Accessory', value: 'Accessory' },
    { label: 'Food', value: 'Food' },
    { label: 'Toy', value: 'Toy' }
  ];

  return (
    <div className="catalog-container">
      <Header />
      <main className="catalog-main">
        <div className="catalog-header">
          <h2>Bunny Village Catalog</h2>
          <Select 
            options={filterOptions} 
            value={filterType} 
            onChange={(e) => setFilterType(e.target.value)} 
            placeholder="Filter by type"
          />
        </div>

        <div className="items-grid">
          {items.map((item) => (
            <div key={item.id} className="item-card">
              <div className="item-emoji">{item.image}</div>
              <h3>{item.name}</h3>
              <p className="item-type">Category: {item.type}</p>
              <p className="item-price">${item.price.toFixed(2)}</p>
              <div className="item-actions">
                <PrimaryButton variant="primary" onClick={() => alert(`View more for ${item.name}`)}>
                  View More
                </PrimaryButton>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Catalog;