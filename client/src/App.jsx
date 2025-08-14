import React from 'react';
import useRoutes from './hooks/useRoutes';

import LayoutFederal from './layouts/LayoutFederal';


function App() {
  const { routes, activePath, setActivePath, error } = useRoutes();
  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'Arial, sans-serif' }}>
      {/* Sidebar */}
      {error ? (
        <div style={{ padding: 10, color: 'red' }}>Error: {error}</div>
      ) : (
        <LayoutFederal
          routes={routes}
          activePath={activePath}
          setActivePath={setActivePath}

        />
      )}


    </div>
  );
}

export default App;
