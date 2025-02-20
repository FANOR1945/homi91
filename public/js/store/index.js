// Reducer: Funciones que manejan las acciones
// Acción de Crear un nuevo elemento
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

// Reducer para manejar las acciones: El switch se basa en las acciones enviadas al store
export function rootReducer(state, action) {
  switch (action.type) {
    case 'CREATE':
      return createItem(state, action.payload);
    case 'UPDATE':
      return updateItem(state, action.payload);
    case 'DELETE':
      return deleteItem(state, action.payload);
    case 'GET_ALL':
      return getAllItems(state);
    case 'GET_BY_ID':
      return getItemById(state, action.payload);
    case 'ACTIVATE':
      return activateItem(state, action.payload);
    case 'DEACTIVATE':
      return deactivateItem(state, action.payload);
    default:
      return state;
  }
}

// Estado inicial vacío o los valores predeterminados para el store
export const initialState = []; // Este es el estado inicial para el store (puedes modificarlo según tu necesidad)

// Función para crear el store
export function createStore(reducer, initialState) {
  // Recuperar el estado desde LocalStorage si existe
  const savedState = localStorage.getItem('state');
  let state = savedState ? JSON.parse(savedState) : initialState; // Si hay estado guardado, lo usamos

  const listeners = [];

  function getState() {
    return state;
  }

  function dispatch(action) {
    state = reducer(state, action);
    // Guardar el nuevo estado en LocalStorage cada vez que cambia
    localStorage.setItem('state', JSON.stringify(state));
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
