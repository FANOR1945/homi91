import React from 'react';
import './Card.css';

export default function Card({ title, onClick, children }) {
  return (
    <div className="card" onClick={onClick}>
      <h3>{title}</h3>
      {children}
    </div>
  );
}
