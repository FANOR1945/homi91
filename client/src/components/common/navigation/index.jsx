import React, { useState } from 'react';
import RenderRoutes from '../../../renders/renderRoutes';

const Navigation = ({
  routes,
  activePath,
  setActivePath,
  type = 'sidebar',
  collapsed,
  onMouseEnter,
  onMouseLeave,
  toggleSidebar,
}) => {
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (path) => {
    setOpenMenus((prev) => ({ ...prev, [path]: !prev[path] }));
  };

  const sidebarWidth = collapsed ? 80 : 280;

  if (type === 'sidebar') {
    return (
      <nav
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        style={{
          width: sidebarWidth,
          backgroundColor: '#2c3e50',
          paddingTop: '20px',
          overflowY: 'auto',
          height: '100vh',
          boxSizing: 'border-box',
          transition: 'width 0.3s ease',
        }}
      >
        <h2
          style={{
            color: 'white',
            textAlign: 'center',
            marginBottom: 20,
            opacity: collapsed ? 0 : 1,
            transition: 'opacity 0.3s ease',
            pointerEvents: collapsed ? 'none' : 'auto',
            userSelect: 'none',
          }}
        >
          Menú
        </h2>

        <RenderRoutes
          routes={routes}
          openMenus={openMenus}
          toggleMenu={toggleMenu}
          activePath={activePath}
          setActivePath={setActivePath}
          type={type}
          collapsed={collapsed} // PASAMOS collapsed
        />
      </nav>
    );
  }

  return (
    <nav
      style={{
        backgroundColor: '#f8f8f8',
        padding: '10px 20px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        whiteSpace: 'nowrap',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <button
        onClick={toggleSidebar}
        style={{
          padding: '5px 10px',
          cursor: 'pointer',
          borderRadius: 4,
          border: 'none',
          backgroundColor: collapsed ? '#2980b9' : '#34495e',
          color: 'white',
          fontWeight: 'bold',
          userSelect: 'none',
        }}
        aria-label={collapsed ? 'Abrir menú lateral' : 'Cerrar menú lateral'}
      >
        {collapsed ? '☰' : '×'}
      </button>

      <RenderRoutes
        routes={routes}
        openMenus={openMenus}
        toggleMenu={toggleMenu}
        activePath={activePath}
        setActivePath={setActivePath}
        type={type}
      />
    </nav>
  );
};

export default Navigation;
