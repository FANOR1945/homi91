import React from 'react';

export default function ActionButton({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: '#1976d2',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        padding: '6px 12px',
        cursor: 'pointer',
        marginTop: '10px',
      }}
    >
      {label}
    </button>
  );
}
