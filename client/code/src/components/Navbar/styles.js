import { useMemo } from 'react';

export default function useNavbarStyles(collapsed) {
  return useMemo(() => ({
    navbar: {
      height: '60px',
    
      padding: '0 1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'fixed',
      top: 0,
      left: collapsed ? '80px' : '240px',
      right: 0,
      zIndex: 900,
      transition: 'left 0.3s',
    },
    leftSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      fontWeight: 'bold',
      fontSize: '18px',
      color: '#ffffffff',
    },
    rightSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
    },
    iconBtn: {
      background: 'white',
      border: 'none',
      borderRadius:'20px0',
      cursor: 'pointer',
      padding: '4px',
    },
  }), [collapsed]);
}
