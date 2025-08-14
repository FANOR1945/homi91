import React from 'react';

const Footer = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    padding: '20px 0',
    borderTop: '1px solid #f0f0f0',
    color: '#666',
    fontSize: '0.9rem'
  }}>
    <div>
      © {new Date().getFullYear()} Clínica Gran Potosí - Sistema de Gestión Médica Regional
    </div>
    <div style={{ display: 'flex' }}>
      <span style={{ margin: '0 15px' }}>Potosí, Bolivia</span>
    </div>
  </div>
);

export default Footer;