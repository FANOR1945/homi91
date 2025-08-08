import React, { useState, useEffect } from 'react';
import MenuItem from '../MenuItem';

export default function SidebarMenu() {
  const [routes, setRoutes] = useState([]);
  const [error, setError] = useState(null);
  const [activePath, setActivePath] = useState('');

  useEffect(() => {
    fetch('https://4000-fanor26-nodejsnunjucks-f6hfbuujq5j.ws-us120.gitpod.io/api/routes', {
      credentials: 'include',
    })
      .then(res => {
        if (!res.ok) throw new Error(`Error ${res.status}`);
        return res.json();
      })
      .then(data => {
        setRoutes(data.routes);
        if (data.routes.length > 0) setActivePath(data.routes[0].path);
      })
      .catch(err => {
        setError(err.message);
        console.error('Error al obtener rutas:', err);
      });
  }, []);

  return (
    <nav
      style={{
        width: 280,
        backgroundColor: '#2c3e50',
        paddingTop: 20,
        height: '100vh',
        overflowY: 'auto',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <h2 style={{ color: 'white', textAlign: 'center', marginBottom: 20 }}>Menú</h2>
      {error && <div style={{ padding: 10, color: 'red' }}>Error: {error}</div>}
      {routes.map(route => (
        <MenuItem
          key={route.path}
          route={route}
          activePath={activePath}
          setActivePath={setActivePath}
        />
      ))}
    </nav>
  );
}
