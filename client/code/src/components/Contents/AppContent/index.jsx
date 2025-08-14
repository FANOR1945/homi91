import React from 'react';
import { Outlet } from 'react-router-dom';

const AppContent=({ layoutOpacity })=> {
  return (
    <main style={{ 
      padding: '1.5rem', 
      marginTop: '60px',
      opacity: layoutOpacity,
      transition: 'opacity 0.5s ease-in-out'
    }}>
      <Outlet />
    </main>
  );
}

export default AppContent