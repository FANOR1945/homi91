// src/utils/findPathHierarchy.js
export default function findPathHierarchy(menuItems, currentPath) {
  const findPath = (items, path, parents = []) => {
    for (const item of items) {
      if (item.path === path) {
        return [...parents, item];
      }
      
      if (item.children) {
        const found = findPath(item.children, path, [...parents, item]);
        if (found) return found;
      }
    }
    return null;
  };

  return findPath(menuItems, currentPath) || [];
}