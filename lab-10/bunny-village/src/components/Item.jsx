import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Header from './Header';
import Footer from './Footer';
import PrimaryButton from './PrimaryButton';
import Select from './Select';
import Loader from './Loader';
import { getItemById } from '../api/itemsApi';
import { addToCart } from '../redux/actions';
import './Item.css';

function Item() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);

  // Нові стани: варіативність і кількість
  const [variant, setVariant] = useState('Medium');
  const [quantity, setQuantity] = useState(1);

  const variantOptions = [
    { label: 'Small', value: 'Small' },
    { label: 'Medium', value: 'Medium' },
    { label: 'Large', value: 'Large' },
  ];

  useEffect(() => {
    const fetchItem = async () => {
      setLoading(true);
      try {
        const data = await getItemById(id);
        setItem(data);
      } catch (error) {
        console.error('Error fetching item:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id]);

  const handleQuantityChange = (e) => {
    const val = parseInt(e.target.value, 10);
    setQuantity(isNaN(val) || val < 1 ? 1 : val);
  };

  const handleAddToCart = () => {
    dispatch(addToCart({ ...item, variant, quantity }));
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="item-page-container">
      <Header />
      <main className="item-main">
        <PrimaryButton variant="secondary" onClick={() => navigate('/catalog')}>
          ← Back to Catalog
        </PrimaryButton>

        {loading ? (
          <Loader />
        ) : item ? (
          <div className="item-detail-card">
            <div className="item-large-emoji">{item.image}</div>
            <div className="item-info">
              <h2>{item.name}</h2>
              <p className="item-category">Category: {item.type}</p>
              <p className="item-desc">
                High-quality {item.type.toLowerCase()} for your bunny from Bunny Village.
              </p>

              <div className="item-options" style={{ display: 'flex', gap: '12px', margin: '16px 0', alignItems: 'center' }}>
                <Select
                  options={variantOptions}
                  value={variant}
                  onChange={(e) => setVariant(e.target.value)}
                  placeholder="Select size"
                />
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={handleQuantityChange}
                  style={{ width: '70px', padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
                />
              </div>

              <p className="item-detail-price">${item.price.toFixed(2)}</p>
              <PrimaryButton variant="primary" onClick={handleAddToCart}>
                {added ? 'Added! ✓' : 'Add to Cart'}
              </PrimaryButton>
            </div>
          </div>
        ) : (
          <p style={{ marginTop: '20px' }}>Item not found.</p>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default Item;