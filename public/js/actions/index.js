// actions.js
export function getAllItems() {
  return { type: 'GET_ALL' };
}
// 2. Funciones de las acciones

// a. Función para crear un ítem
export function createItem(state, payload) {
  const updatedItems = [...state, payload];
  // Guardar los items para la ruta actual en localStorage
  setItemsForPath(state.currentPath, updatedItems);
  return updatedItems;
}

// b. Función para actualizar un ítem
export function updateItem(state, payload) {
  const updatedItems = state.map((item) =>
    item.id === payload.id ? { ...item, ...payload.updates } : item
  );
  // Guardar los items para la ruta actual en localStorage
  setItemsForPath(state.currentPath, updatedItems);
  return updatedItems;
}

// c. Función para eliminar un ítem
export function deleteItem(state, payload) {
  const updatedItems = state.filter((item) => item._id !== payload._id); // Usar _id en lugar de id
  setItemsForPath(state.currentPath, updatedItems);
  return updatedItems;
}

// Función para eliminar múltiples ítems
export function deleteItemsBulk(state, payload) {
  const updatedItems = state.filter((item) => !payload.ids.includes(item._id));
  setItemsForPath(state.currentPath, updatedItems);

  return updatedItems;
}

// d. Función para activar un ítem
export function activateItem(state, payload) {
  const updatedItems = state.map((item) =>
    item.id === payload.id ? { ...item, active: true } : item
  );
  // Guardar los items para la ruta actual en localStorage
  setItemsForPath(state.currentPath, updatedItems);
  return updatedItems;
}

// e. Función para desactivar un ítem
export function deactivateItem(state, payload) {
  const updatedItems = state.map((item) =>
    item.id === payload.id ? { ...item, active: false } : item
  );
  // Guardar los items para la ruta actual en localStorage
  setItemsForPath(state.currentPath, updatedItems);
  return updatedItems;
}

// f. Función para obtener los ítems basados en `currentPath`
export function getItemsForPath(path) {
  const items = JSON.parse(localStorage.getItem('items')) || {};
  return items[path] || []; // Si no hay datos para esa ruta, devuelve un array vacío
}
export function setItemsForPath(state) {
  console.log('temsForPath', state.pageData);
  const currentItems = JSON.parse(localStorage.getItem('items')) || {};

  // Limpiar la clave de la ruta anterior si existe
  if (state.pageData) {
    // Borramos los ítems de las rutas anteriores
    Object.keys(currentItems).forEach((key) => {
      if (key !== state.pageData.currentPath) {
        delete currentItems[key]; // Eliminamos las claves de rutas anteriores
      }
    });

    currentItems[state.pageData.currentPath] = state.pageData.items; // Guardar los ítems de la ruta actual
  }

  localStorage.setItem('items', JSON.stringify(currentItems)); // Guarda los ítems actualizados
}

// h. Función para actualizar solo el `currentPath`
export function setCurrentPath(state, path) {
  if (state.currentPath === path) {
    return state; // No actualizamos nada si la ruta es la misma
  }

  // Activar el estado de carga antes de cambiar la ruta
  const newState = { ...state, loading: true };

  // Cargar los ítems para la nueva ruta después de activar el estado de carga
  const itemsForPath = getItemsForPath(path);

  // Una vez cargados los ítems, actualizar el estado con los datos y desactivar el estado de carga
  const updatedState = {
    ...newState,
    currentPath: path,
    items: itemsForPath,
    loading: false, // Desactivar el estado de carga
  };

  // Guardamos el nuevo `currentPath` en localStorage
  localStorage.setItem('currentPath', path);

  // Guardamos los ítems de la nueva ruta en localStorage
  setItemsForPath(path, itemsForPath);

  // Actualiza la URL en el navegador sin recargar la página
  window.history.pushState({}, '', path);

  return updatedState;
}
