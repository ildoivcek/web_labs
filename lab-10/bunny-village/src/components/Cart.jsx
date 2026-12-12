import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import PrimaryButton from './PrimaryButton';
import {
  incrementQuantity,
  decrementQuantity,
  setQuantity,
  removeFromCart,
} from '../redux/actions';
import './Cart.css';

function Cart() {
  const cartItems = useSelector((state) => state.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleInputChange = (cartItemId, value) => {
    const parsed = parseInt(value, 10);
    if (!isNaN(parsed) && parsed >= 1) {
      dispatch(setQuantity(cartItemId, parsed));
    }
  };

  return (
    <div className="cart-page-container">
      <Header />
      <main className="cart-main">
        <h2 className="cart-title">Shopping Cart</h2>

        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty.</p>
            <PrimaryButton variant="primary" onClick={() => navigate('/catalog')}>
              Go to Catalog
            </PrimaryButton>
          </div>
        ) : (
          <>
            <div className="cart-list">
              {cartItems.map((item) => (
                <div key={item.cartItemId} className="cart-item-card">
                  <div className="cart-item-left">
                    <div className="cart-item-emoji">{item.image}</div>
                    <div className="cart-item-details">
                      <h3>{item.name}</h3>
                      <p className="cart-item-type">
                        Category: {item.type} • Size: <strong>{item.variant}</strong>
                      </p>
                    </div>
                  </div>

                  <div className="cart-item-controls">
                    <button
                      className="qty-btn"
                      onClick={() => dispatch(decrementQuantity(item.cartItemId))}
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min="1"
                      className="qty-input"
                      value={item.quantity}
                      onChange={(e) => handleInputChange(item.cartItemId, e.target.value)}
                    />
                    <button
                      className="qty-btn"
                      onClick={() => dispatch(incrementQuantity(item.cartItemId))}
                    >
                      +
                    </button>
                  </div>

                  <div className="cart-item-right">
                    <p className="cart-item-price">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      className="remove-btn"
                      onClick={() => dispatch(removeFromCart(item.cartItemId))}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <p className="cart-total">
                Total amount: <strong>${totalAmount.toFixed(2)}</strong>
              </p>
            </div>

            <div className="cart-footer-actions">
              <PrimaryButton variant="secondary" onClick={() => navigate('/catalog')}>
                Back to Catalog
              </PrimaryButton>
              <PrimaryButton
                variant="primary"
                onClick={() => alert(`Order total: $${totalAmount.toFixed(2)}`)}
              >
                Continue
              </PrimaryButton>
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default Cart;