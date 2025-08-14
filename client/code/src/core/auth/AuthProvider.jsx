import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Base URL desde variables de entorno (Vite)
  const BASE_URL = import.meta.env.VITE_AGENT_SERVER;

  const fetchSession = async () => {
    try {
      const res = await fetch(`${BASE_URL}/session`, { credentials: 'include' });
      if (!res.ok) throw new Error('No autenticado');
      const data = await res.json();
      setUser(data.user);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSession();
  }, []);

  const login = async (username, password) => {
    const res = await fetch(`${BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ username, password }),
    });
    if (res.ok) {
      await fetchSession();
      return true;
    }
    return false;
  };

  const logout = async () => {
    await fetch(`${BASE_URL}/logout`, { method: 'POST', credentials: 'include' });
    setUser(null);
  };

  const role = user?.roles?.length > 0 ? user.roles[0] : 'invitado';

  return (
    <AuthContext.Provider value={{ user, role, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
