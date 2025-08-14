import React from 'react';
import NavigationItem from '../components/common/navigation/Navigationitem';
import NavigationContainer from '../components/common/navigation/NavigationContainer';

const RenderRoutes = ({
  routes,
  level = 0,
  openMenus,
  toggleMenu,
  activePath,
  setActivePath,
  type,
  collapsed, // RECIBIMOS collapsed
}) => {
  return routes.map((route) => {
    const hasChildren = route.children && route.children.length > 0;
    const isOpen = openMenus[route.path];
    const isActive = activePath === route.path;

    return (
      <NavigationContainer
        key={route.path}
        level={level}
        type={type}
      >
        <NavigationItem
          route={route}
          isActive={isActive}
          hasChildren={hasChildren}
          isOpen={isOpen}
          toggle={() => toggleMenu(route.path)}
          setActive={setActivePath}
          type={type}
          collapsed={collapsed} // PASAMOS collapsed
        />
        {hasChildren && isOpen && (
          <RenderRoutes
            routes={route.children}
            level={level + 1}
            openMenus={openMenus}
            toggleMenu={toggleMenu}
            activePath={activePath}
            setActivePath={setActivePath}
            type={type}
            collapsed={collapsed} // PASAMOS collapsed RECURSIVO
          />
        )}
      </NavigationContainer>
    );
  });
};

export default RenderRoutes;
