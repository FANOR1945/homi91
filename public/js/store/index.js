// store.js
import {
  getItemsForPath,
  initialState,
  rootReducer,
  setItemsForPath,
} from './reducer.js';
export function createStore(reducer) {
  const savedPath = localStorage.getItem('currentPath') || '/';
  const itemsForPath = getItemsForPath(savedPath);

  let state = {
    currentPath: savedPath,
    items: itemsForPath, // Asegúrate de que `itemsForPath` contiene datos válidos
  };

  const listeners = [];

  function getState() {
    return state;
  }

  function dispatch(action) {
    state = reducer(state, action);
    setItemsForPath(state.currentPath, state.items); // Actualiza los items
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
