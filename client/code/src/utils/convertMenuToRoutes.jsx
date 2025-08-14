import React from "react";
import { componentsMap } from "./componentsMap";

export function convertMenuToRoutes(menuItems, userRole) {
  console.log('userRole',userRole)
  const flatRoutes = [];

  function traverse(items) {
    items.forEach(item => {
      // Filtrar rutas privadas por rol si aplica
      if (item.private && item.roleAlias && !item.roleAlias.includes(userRole)) {
        return; // No tiene permiso, no agregar
      }

      // Si hay componente para la ruta
      if (componentsMap[item.path]) {
        const Component = componentsMap[item.path];
        flatRoutes.push({
          path: item.path.replace(/^\//, ''),
          element: <Component />
        });
      }

      if (item.children) traverse(item.children);
    });
  }

  traverse(menuItems);
  return flatRoutes;
}
