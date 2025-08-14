import { useMemo } from 'react';

export default function useButtonStyles(customStyles = {}, isHovered = false) {
  return useMemo(() => {
    const base = {
      padding: '10px 20px',
      backgroundColor: '#007BFF',
      color: '#FFFFFF',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: 'bold',
      transition: 'background-color 0.3s ease',
    };

    const hover = {
      backgroundColor: '#0056b3',
    };

    return {
      ...base,
      ...customStyles,
      ...(isHovered ? hover : {}),
    };
  }, [customStyles, isHovered]);
}
