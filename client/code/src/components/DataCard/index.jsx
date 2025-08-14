import React from 'react';
import PropTypes from 'prop-types';

export default function DataCard({ title, children, style }) {
  return (
    <div style={{ 
      ...style, 
      padding: '20px', 
      borderRadius: '8px', 
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      backgroundColor: '#fff'
    }}>
      {title && <h3 style={{ marginTop: 0, marginBottom: '15px' }}>{title}</h3>}
      {children}
    </div>
  );
}

DataCard.propTypes = {
  title: PropTypes.string,
  children: PropTypes.node.isRequired,
  style: PropTypes.object
};