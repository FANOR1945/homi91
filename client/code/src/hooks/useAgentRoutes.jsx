import { useState, useEffect } from 'react';
import { defaultRoutes } from '../config/agentRoutes';

export default function useAgentRoutes() {
  const [routes, setRoutes] = useState([]);
  const [fromBackend, setFromBackend] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRoutes = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_AGENT_SERVER}/routes`, {
          method: 'GET',
          headers: {
            'x-kgb-secret': import.meta.env.VITE_KGB_SECRET,
            'Content-Type': 'application/json',
          },
          credentials: 'include',  // para enviar cookies/sesión
        });

        if (!res.ok) throw new Error(`Error ${res.status}`);

        const data = await res.json();

        if (data.routes && Array.isArray(data.routes)) {
          setRoutes(data.routes);
          setFromBackend(true);
        } else if (Array.isArray(data)) {
          setRoutes(data);
          setFromBackend(true);
        } else {
          setRoutes(defaultRoutes);
        }
      } catch (err) {
        console.error('Error al obtener rutas:', err);
        setRoutes(defaultRoutes);
        setError(err.message || 'Error desconocido');
      } finally {
        setLoading(false);
      }
    };

    setTimeout(fetchRoutes, 3000);
  }, []);

  return { routes, fromBackend, loading, error };
}
