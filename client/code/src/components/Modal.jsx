import React from 'react';
import './Modal.css';

export default function Modal({ title, onClose, children, size = 'medium' }) {
  // Definimos clases CSS según el tamaño
  const sizeClass = {
    small: 'modal-small',
    medium: 'modal-medium',
    large: 'modal-large',
    fullscreen: 'modal-fullscreen',
  }[size] || 'modal-medium';

  return (
    <div className="modal-overlay">
      <div className={`modal-content ${sizeClass}`}>
        <h2>{title}</h2>
        <button onClick={onClose} className="modal-close">X</button>
        <div>{children}</div>
      </div>
    </div>
  );
}
