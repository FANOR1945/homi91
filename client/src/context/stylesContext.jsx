import React, { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'dashboard-styles';
const EXPIRATION_MS = 60 * 60 * 1000; // 1 hora

const defaultStyles = {
  background: '#01062fff',
  color: '#ffffffff',
  borderRadius: '12px',
  padding: 0,
  margin: 0,
  boxShadow: '0 4px 12px rgba(250, 250, 250, 0.1)',
};

const StyleContext = createContext();

export const useStyleContext = () => useContext(StyleContext);

export function StyleProvider({ children }) {
  const [styles, setStyles] = useState(defaultStyles);

  // Cargar estilos si existen
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const { data, timestamp } = JSON.parse(saved);
      if (Date.now() - timestamp < EXPIRATION_MS) {
        setStyles(data);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  const updateStyles = (newStyles) => {
    setStyles(newStyles);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        data: newStyles,
        timestamp: Date.now(),
      })
    );
  };

  return (
    <StyleContext.Provider value={{ styles, updateStyles }}>
      {children}
    </StyleContext.Provider>
  );
}
