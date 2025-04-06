// // store.js

// import { initialState } from '../reducers/initialState.js';
// import { createStore } from './createStore.js';

// export const store = createStore(rootReducer, initialState);

// store.js
// import { getItemsForPath, setItemsForPath } from '../actions/index.js';
// import rootReducer from '../reducers/index.js';
// import { initialState } from '../reducers/initialState.js';
// store.js

import rootReducer from '../reducers/index.js';
import { getItemsForPath, setItemsForPath } from '../actions/index.js';

export function createStore(reducer) {
  let state = {};

  const listeners = [];

  function getState() {
    return state;
  }

  function dispatch(action) {
    state = reducer(state, action);
    setItemsForPath(state); // Actualiza los items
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

export const store = createStore(rootReducer);
