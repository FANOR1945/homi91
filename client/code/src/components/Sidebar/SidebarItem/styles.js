import { useMemo } from 'react';

export default function useSidebarStyles(collapsed) {
  return useMemo(() => ({
  
   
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
  activeBar: {
      position: 'absolute',
      left: 0,
      top: 0,
      height: '100%',
      width: 4,
    
    },
    icon: {
      minWidth: 24,
      display: 'flex',
      justifyContent: 'center',
    },
    navText: {
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      flex: 1,
    },
   
   
  }), [collapsed]);
}
