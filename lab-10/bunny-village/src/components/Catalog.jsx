import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import PrimaryButton from './PrimaryButton';
import Select from './Select';
import Loader from './Loader';
import { getItems } from '../api/itemsApi';
import './Catalog.css';

function Catalog() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const filterOptions = [
    { label: 'All Types', value: '' },
    { label: 'Accessory', value: 'Accessory' },
    { label: 'Food', value: 'Food' },
    { label: 'Toy', value: 'Toy' }
  ];

  useEffect(() => {
    const fetchItems = async () => {
      setLoading(true);
      try {
        const data = await getItems(filterType);
        setItems(data);
      } catch (error) {
        console.error('Error fetching items:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [filterType]);

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="catalog-container">
      <Header />
      <main className="catalog-main">
        <div className="catalog-header">
          <h2>Bunny Village Catalog</h2>

          <div className="catalog-controls">
            <input
              type="text"
              placeholder="Search items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="catalog-search"
            />
            <Select
              options={filterOptions}
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              placeholder="Filter by type"
            />
          </div>
        </div>

        {loading ? (
          <Loader />
        ) : (
          <div className="items-grid">
            {filteredItems.map((item) => (
              <div key={item.id} className="item-card">
                <div className="item-emoji">{item.image}</div>
                <h3>{item.name}</h3>
                <p className="item-type">Category: {item.type}</p>
                <p className="item-price">${item.price.toFixed(2)}</p>
                <div className="item-actions">
                  <PrimaryButton variant="primary" onClick={() => navigate(`/catalog/${item.id}`)}>
                    View More
                  </PrimaryButton>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default Catalog;