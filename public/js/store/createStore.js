import { getItemsForPath, setItemsForPath } from '../actions/index.js';

export function createStore(reducer) {
  const savedPath = localStorage.getItem('currentPath') || '/';
  const itemsForPath = getItemsForPath(savedPath);

  let state = {
    items: itemsForPath, // Asegúrate de que `itemsForPath` contiene datos válidos
  };

  const listeners = [];

  function getState() {
    return state;
  }

  function dispatch(action) {
    state = reducer(state, action);
    setItemsForPath(state.items); // Actualiza los items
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
