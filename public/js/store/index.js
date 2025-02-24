// store.js
import {
  getItemsForPath,
  initialState,
  rootReducer,
  setItemsForPath,
} from './reducer.js';

// Crear el store
export function createStore(reducer) {
  const savedPath = localStorage.getItem('currentPath') || '/'; // Ruta predeterminada si no hay nada guardado
  const itemsForPath = getItemsForPath(savedPath); // Obtener los items de la ruta guardada

  let state = {
    currentPath: savedPath, // Agregar `currentPath` al estado global
    items: itemsForPath,
  };

  const listeners = [];

  function getState() {
    return state;
  }

  function dispatch(action) {
    state = reducer(state, action);

    // Guardar en localStorage si cambia la ruta
    if (action.type === 'SET_CURRENT_PATH') {
      localStorage.setItem('currentPath', action.payload);
      state.currentPath = action.payload;
    }

    setItemsForPath(state.currentPath, state.items); // Guardar los items en función de la ruta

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
