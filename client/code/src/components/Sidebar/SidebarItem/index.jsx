import React, { useState, useEffect } from 'react';
import Icon from '../../Icon';

function SidebarItem({ 
  item, 
  collapsed, 
  activePath, 
  navigate, 
  styles, 
  level = 0,
  expandedParent,
  onParentExpand,
  expandedChildren,
  onChildExpand
}) {
  const [hover, setHover] = useState(false);

  // Determinar si el ítem está activo
  const isActive = (item) => {
    if (item.path === activePath) return true;
    if (item.children) {
      return item.children.some(child => isActive(child));
    }
    return false;
  };

  const active = isActive(item);

  // Determinar si está expandido
  const isExpanded = level === 0 
    ? expandedParent === item.path
    : expandedChildren[level] === item.path;

  // Efecto para expandir automáticamente cuando un hijo está activo
  useEffect(() => {
    if (item.children && item.children.some(child => isActive(child))) {
      if (level === 0) {
        onParentExpand(item.path);
      } else {
        onChildExpand(level, item.path);
      }
    }
  }, [activePath, item]);

  // Estilos hover
  const hoverBackground = level === 0 ? '#2d3748' : '#f9fafb'; 
  const hoverTextColor = level > 0 && hover ? '#111827' : undefined;

  return (
    <>
      <div
        style={{
          ...styles.navItem,
          ...(active ? styles.navItemActive : {}),
          cursor: 'pointer',
          userSelect: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: collapsed ? 0 : 12,
          backgroundColor: hover ? hoverBackground : 'transparent',
          color: hoverTextColor,
          transition: 'background-color 0.2s ease, color 0.2s ease',
          padding: collapsed ? '10px' : `10px 15px 10px ${15 + level * 20}px`,
        }}
        onClick={() => {
          if (item.path) {
            navigate(item.path);
          }
        }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {active && <div style={styles.activeBar} />}
        <span style={styles.icon}>
          <Icon name={item.icon} />
        </span>
        
        {!collapsed && (
          <div style={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <span style={styles.navText}>{item.label}</span>
            
            {item.children && (
              <span 
                style={{ 
                  marginLeft: 'auto', 
                  cursor: 'pointer',
                  padding: 5,
                  borderRadius: 4,
                  '&:hover': {
                    backgroundColor: 'rgba(0,0,0,0.1)'
                  }
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (level === 0) {
                    onParentExpand(item.path);
                  } else {
                    onChildExpand(level, item.path);
                  }
                }}
              >
                {isExpanded ? '▼' : '▶'}
              </span>
            )}
          </div>
        )}
      </div>

      {item.children && isExpanded && !collapsed && (
        <div>
          {item.children.map(child => (
            <SidebarItem
              key={child.path}
              item={child}
              collapsed={collapsed}
              activePath={activePath}
              navigate={navigate}
              styles={styles}
              level={level + 1}
              expandedParent={expandedParent}
              onParentExpand={onParentExpand}
              expandedChildren={expandedChildren}
              onChildExpand={onChildExpand}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default SidebarItem;