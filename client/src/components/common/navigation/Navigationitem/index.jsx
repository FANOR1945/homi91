import React from 'react';
import Icon from '../../../Icon';

const NavigationItem = ({
  route,
  isActive,
  hasChildren,
  isOpen,
  toggle,
  setActive,
  type,
  collapsed, // RECIBIMOS collapsed
}) => {
  const itemStyle =
    type === 'sidebar'
      ? {
          padding: '8px 12px',
          cursor: 'default',
          backgroundColor: isActive ? '#2980b9' : '#34495e',
          color: 'white',
          borderRadius: 4,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          userSelect: 'none',
          fontWeight: isActive ? 'bold' : 'normal',
        }
      : {
          padding: '8px 12px',
          cursor: 'default',
          backgroundColor: isActive ? '#2980b9' : 'transparent',
          color: isActive ? 'white' : '#333',
          borderRadius: 4,
          userSelect: 'none',
          fontWeight: isActive ? 'bold' : 'normal',
          whiteSpace: 'nowrap',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        };

  return (
    <div style={itemStyle}>
      {/* Icono visible siempre en sidebar */}
      {type === 'sidebar' && route.icon && (
        <Icon
          name={route.icon}
          size={20}
          color={isActive ? 'white' : 'lightgray'}
          style={{ marginRight: collapsed ? 0 : 10, flexShrink: 0 }}
        />
      )}

      {/* Texto solo si NO está comprimido */}
      {!collapsed && (
        <span
          onClick={() => {
            if (!hasChildren) setActive(route.path);
          }}
          style={{ flexGrow: 1, cursor: hasChildren ? 'default' : 'pointer' }}
        >
          {route.label}
        </span>
      )}

      {/* Toggle hijos solo si hay hijos Y NO está comprimido */}
      {hasChildren && !collapsed && (
        <span
          onClick={(e) => {
            e.stopPropagation();
            toggle();
          }}
          style={{ fontSize: 12, marginLeft: 5, cursor: 'pointer' }}
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          role='button'
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              toggle();
            }
          }}
        >
          {isOpen ? (type === 'sidebar' ? '▼' : '▲') : '▶'}
        </span>
      )}
    </div>
  );
};

export default NavigationItem;
