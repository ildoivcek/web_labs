import React from 'react';
import './PrimaryButton.css';

function PrimaryButton({ children, onClick, type = 'button', variant = 'primary' }) {
  return (
    <button type={type} className={`primary-btn ${variant}`} onClick={onClick}>
      {children}
    </button>
  );
}

export default PrimaryButton;