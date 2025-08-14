import React from 'react';

const Header = ({ title, subtitle }) => (
  <div style={{ marginBottom: '30px' }}>
    <h1 style={{ margin: '0 0 10px', fontSize: '1.8rem' }}>{title}</h1>
    <p style={{ margin: '0', color: '#666' }}>{subtitle}</p>
  </div>
);

export default Header;