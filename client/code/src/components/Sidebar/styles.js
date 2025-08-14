import { useMemo } from 'react';

export default function useSidebarStyles(collapsed) {
  return useMemo(() => ({
    sidebar: {
      position: 'fixed',
      top: 0,
      left: 0,
      height: '100vh',
      width: collapsed ? '80px' : '240px',
      minWidth: '80px',             // Asegura área para hover y eventos

      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      transition: 'width 0.3s ease',
      overflow: 'hidden',
      zIndex: 100,
      cursor: 'pointer',            // Facilita detectar hover
    },
    nav: {
      flexGrow: 1,
      padding: '10px',
    },
    navItem: {
      display: 'flex',
      alignItems: 'center',
      padding: '12px 20px',
      cursor: 'pointer',
      whiteSpace: 'nowrap',
      color: '#374151',
      borderRadius:'10px',
      transition: 'background-color 0.2s',
      position: 'relative',
      userSelect: 'none',
    },
    navItemActive: {
      backgroundColor: '#ffffffff',
      color: '#374151',
      fontWeight: 'bold',
    },

    userInfo: {
      borderTop: '1px solid #374151',
      padding: '12px 20px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    avatar: {
      width: '32px',
      height: '32px',
      borderRadius: '50%',
      backgroundColor: '#9ca3af',
    },
    username: {
      display: collapsed ? 'none' : 'inline',
      fontWeight: '500',
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      padding: '1rem',
      gap: '0.5rem',
      height: '60px',
      borderBottom: '1px solid #e0e0e0',
      color: '#d4d5d6',
      userSelect: 'none',
    },
    title: {
      fontWeight: 'bold',
      fontSize: '1rem',
      color: '#ffffff',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
    },
  }), [collapsed]);
}
