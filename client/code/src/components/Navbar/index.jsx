// src/components/Navbar/index.js
import React, { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, Bell, Settings, User } from 'lucide-react';
import useNavbarStyles from './styles';
import findPathHierarchy from '../../utils/findPathHierarchy'; // Importar la utilidad

export default function Navbar({ collapsed, toggleSidebar, menuItems }) {
  const styles = useNavbarStyles(collapsed);
  const location = useLocation();
  
  // Obtener jerarquía de rutas
  const pathHierarchy = useMemo(() => {
    return findPathHierarchy(menuItems, location.pathname);
  }, [location.pathname, menuItems]);

  return (
    <div style={styles.navbar}>
      <div style={styles.leftSection}>

          <Menu size={24} color="white" onClick={toggleSidebar}/>
 
        
        {/* Mostrar jerarquía de rutas */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {pathHierarchy.map((item, index) => (
            <React.Fragment key={item.path}>
              <span style={styles.navTitle}>
                {item.label}
              </span>
              {index < pathHierarchy.length - 1 && (
                <span style={{ color: '#e0e3e8ff' }}>/</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div style={styles.rightSection}>
        <Bell size={20} />
        <Settings size={20} />
        <User size={22} />
      </div>
    </div>
  );
}