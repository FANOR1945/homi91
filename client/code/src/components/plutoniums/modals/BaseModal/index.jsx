// BaseModal.jsx
import React from 'react';

const SIZES = {
  sm: '400px',
  md: '600px',
  lg: '800px',
  full: '100vw',
};

export default function BaseModal({
  open,
  onClose,
  title,
  content,
  size = 'md',
  actions,
  children,
}) {
  if (!open) return null;

  const handleBackgroundClick = (e) => {
    if (e.target === e.currentTarget) onClose?.();
  };

  return (
    <div
      onClick={handleBackgroundClick}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 9999,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: SIZES[size],
          backgroundColor: 'white',
          padding: 20,
          borderRadius: 10,
          color: 'blue',
          boxShadow: '0 0 20px rgba(0,0,0,0.3)',
        }}
      >
        {/* Header */}
        {title && (
          <div style={{ marginBottom: 10, fontWeight: 'bold', fontSize: 18 }}>
            {title}
          </div>
        )}

        {/* Content */}
        <div style={{ marginBottom: 20 }}>
          {content || children}
        </div>

        {/* Footer */}
        {actions && (
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
