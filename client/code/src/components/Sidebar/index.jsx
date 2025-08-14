import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Cross ,Columns3Cog} from 'lucide-react';
import SidebarItem from './SidebarItem';
import useSidebarStyles from './styles';
import Icon from '../Icon';

export default function Sidebar({ collapsed, onMouseEnter, onMouseLeave, menuItems }) {
  const styles = useSidebarStyles(collapsed);
  const location = useLocation();
  const navigate = useNavigate();
  
  // Estado para controlar qué ítem padre está expandido
  const [expandedParent, setExpandedParent] = useState(null);
  // Estado para controlar qué subhijos están expandidos por nivel
  const [expandedChildren, setExpandedChildren] = useState({});

  // Función para manejar la expansión de ítems padres
  const handleParentExpand = (itemPath) => {
    setExpandedParent(expandedParent === itemPath ? null : itemPath);
  };

  // Función para manejar la expansión de subhijos
  const handleChildExpand = (level, childPath) => {
    setExpandedChildren(prev => ({
      ...prev,
      [level]: prev[level] === childPath ? null : childPath
    }));
  };

  // Efecto para expandir automáticamente el padre cuando un hijo está activo
  useEffect(() => {
    const findActiveParent = () => {
      for (const item of menuItems) {
        const isActive = (item) => {
          if (item.path === location.pathname) return true;
          if (item.children) {
            return item.children.some(child => isActive(child));
          }
          return false;
        };

        if (isActive(item)) {
          setExpandedParent(item.path);
          return;
        }
      }
    };

    findActiveParent();
  }, [location.pathname, menuItems]);

  return (
    <aside 
      style={styles.sidebar} 
      onMouseEnter={onMouseEnter} 
      onMouseLeave={onMouseLeave}
    >
      <div style={styles.header}>
        <Columns3Cog size={28} color="#d4d5d6" />
        {!collapsed && <span style={styles.title}>SIDEBAR FEDERAL</span>}
      </div>

      <nav style={styles.nav}>
        {menuItems.map(item => (
          <SidebarItem
            key={item.path}
            item={item}
            collapsed={collapsed}
            activePath={location.pathname}
            navigate={navigate}
            styles={styles}
            level={0}
            expandedParent={expandedParent}
            onParentExpand={handleParentExpand}
            expandedChildren={expandedChildren}
            onChildExpand={handleChildExpand}
          />
        ))}
      </nav>

      <div style={styles.userInfo}>
        <div style={styles.avatar}>
          <Icon name="user" />
        </div>
        {!collapsed && <span style={styles.username}>Fanor</span>}
      </div>
    </aside>
  );
}