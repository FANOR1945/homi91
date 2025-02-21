//store.js

export function createItem(state, payload) {
  return [...state, payload];
}

// Acción de Actualizar un elemento (por ejemplo, editar usuario)
export function updateItem(state, payload) {
  return state.map((item) =>
    item.id === payload.id ? { ...item, ...payload.updates } : item
  );
}

// Acción de Eliminar un elemento
export function deleteItem(state, payload) {
  return state.filter((item) => item.id !== payload.id);
}

// Acción de Obtener todos los elementos
export function getAllItems(state) {
  return state;
}

// Acción de Obtener un elemento por ID
export function getItemById(state, payload) {
  return state.find((item) => item.id === payload.id);
}

// Acción de Activar un elemento
export function activateItem(state, payload) {
  return state.map((item) =>
    item.id === payload.id ? { ...item, active: true } : item
  );
}

// Acción de Desactivar un elemento
export function deactivateItem(state, payload) {
  return state.map((item) =>
    item.id === payload.id ? { ...item, active: false } : item
  );
}
// Función para obtener los ítems basados en el currentPath de localStorage
export function getItemsForPath(path) {
  const items = JSON.parse(localStorage.getItem('items')) || {};
  return items[path] || []; // Si no hay datos para esa ruta, devuelve un array vacío
}

// Función para guardar los ítems para un path en localStorage
function setItemsForPath(path, items) {
  const currentItems = JSON.parse(localStorage.getItem('items')) || {};
  currentItems[path] = items; // Asocia los ítems a la ruta
  localStorage.setItem('items', JSON.stringify(currentItems));
}

// Función para actualizar solo el `currentPath` y los ítems
export function setCurrentPath(state, path) {
  // Obtiene los ítems para la ruta
  const itemsForPath = getItemsForPath(path);

  // Actualiza el estado con el nuevo `currentPath` y los ítems correspondientes
  const newState = { ...state, currentPath: path, items: itemsForPath };

  // Guardamos la ruta en localStorage
  localStorage.setItem('currentPath', path);

  // También guardamos los ítems asociados a la ruta
  setItemsForPath(path, itemsForPath);

  // Actualiza la URL en el navegador sin recargar la página
  window.history.pushState({}, '', path);

  return newState;
}

// Reducer para manejar las acciones
export function rootReducer(state, action) {
  switch (action.type) {
    case 'CREATE':
      return { ...state, items: createItem(state.items, action.payload) };
    case 'UPDATE':
      return { ...state, items: updateItem(state.items, action.payload) };
    case 'DELETE':
      return { ...state, items: deleteItem(state.items, action.payload) };
    case 'GET_ALL':
      return state;
    case 'ACTIVATE':
      return { ...state, items: activateItem(state.items, action.payload) };
    case 'DEACTIVATE':
      return { ...state, items: deactivateItem(state.items, action.payload) };
    case 'SET_CURRENT_PATH':
      return setCurrentPath(state, action.payload); // Actualiza `currentPath` y carga los ítems dinámicamente
    case 'SET_ITEMS':
      return { ...state, items: action.payload };
    default:
      return state;
  }
}

// Estado inicial con `items` y `currentPath` desde `localStorage`
export const initialState = {
  items: [], // Estado vacío de ítems inicial
  currentPath: localStorage.getItem('currentPath') || window.location.pathname, // Cargar desde `localStorage` o ruta actual
};

// Crear el store
export function createStore(reducer, initialState) {
  // Recuperar `currentPath` desde `localStorage`
  const savedPath =
    localStorage.getItem('currentPath') || window.location.pathname;

  // Inicializar el estado con los ítems para la ruta guardada
  const itemsForPath = getItemsForPath(savedPath);

  let state = {
    items: itemsForPath,
    currentPath: savedPath,
  };

  const listeners = [];

  function getState() {
    return state;
  }

  function dispatch(action) {
    state = reducer(state, action);
    // Guardar el estado de los ítems y currentPath
    localStorage.setItem('currentPath', state.currentPath);
    setItemsForPath(state.currentPath, state.items); // Guardamos los ítems para la ruta correspondiente
    listeners.forEach((listener) => listener());
  }

  function subscribe(listener) {
    listeners.push(listener);
  }

  return {
    getState,
    dispatch,
    subscribe,
  };
}

export const store = createStore(rootReducer, initialState);
