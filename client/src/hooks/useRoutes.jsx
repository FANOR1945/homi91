// src/hooks/useAgentRoutes.js
import { useState, useEffect } from 'react';


export default function useRoutes() {
const [routes, setRoutes] = useState([]);
  const [error, setError] = useState(null);
  const [activePath, setActivePath] = useState('');

  // Cargar rutas desde la API
  useEffect(() => {
    fetch('https://6000-fanor1945-homi91-fkilef20nhp.ws-us121.gitpod.io/api/routes', {
      credentials: 'include'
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
  
  return { routes, activePath,setActivePath, error };
}