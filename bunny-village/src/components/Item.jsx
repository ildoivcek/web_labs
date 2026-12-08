import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import PrimaryButton from './PrimaryButton';
import './Item.css';

function Item() {
  const { id } = useParams();
  const navigate = useNavigate();

  const itemsList = [
    { id: '1', name: 'Fluffy Hay Feeder', type: 'Accessory', price: 15.99, image: '🌿', description: 'A wonderful wooden hay feeder to keep your bunny’s dining area clean.' },
    { id: '2', name: 'Organic Meadow Grass', type: 'Food', price: 9.99, image: '🌾', description: '100% natural and sun-dried meadow grass, packed with fiber.' },
    { id: '3', name: 'Ceramic Carrot Bowl', type: 'Accessory', price: 12.50, image: '🥕', description: 'Heavy-duty ceramic bowl designed so your bunny cannot flip it over.' },
    { id: '4', name: 'Willow Tunnel Toy', type: 'Toy', price: 18.00, image: '🪵', description: 'Safe for chewing and hiding, natural willow tunnel.' },
    { id: '5', name: 'Dandelion Leaf Crunch', type: 'Food', price: 7.50, image: '🌼', description: 'A delicious and healthy herbal snack that rabbits adore.' },
    { id: '6', name: 'Soft Fleece Mat', type: 'Accessory', price: 22.99, image: '🛏️', description: 'Comfortable washable mat to protect your bunny’s paws.' }
  ];

  const product = itemsList.find(i => i.id === id) || itemsList[0];

  return (
    <div className="item-page-container">
      <Header />
      <main className="item-main">
        <PrimaryButton variant="secondary" onClick={() => navigate('/catalog')}>
          ← Back to Catalog
        </PrimaryButton>
        
        <div className="item-detail-card">
          <div className="item-large-emoji">{product.image}</div>
          <div className="item-info">
            <h2>{product.name}</h2>
            <p className="item-category">Category: <b>{product.type}</b></p>
            <p className="item-desc">{product.description}</p>
            <p className="item-detail-price">${product.price.toFixed(2)}</p>
            <PrimaryButton variant="primary" onClick={() => alert(`Added ${product.name} to cart!`)}>
              Add to Cart
            </PrimaryButton>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Item;