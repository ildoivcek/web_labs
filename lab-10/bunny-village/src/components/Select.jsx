import React from 'react';
import './Select.css';

function Select({ options, value, onChange, placeholder = 'Select option' }) {
  return (
    <div className="custom-select-wrapper">
      <select className="custom-select" value={value} onChange={onChange}>
        <option value="" disabled>{placeholder}</option>
        {options.map((opt, index) => (
          <option key={index} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Select;