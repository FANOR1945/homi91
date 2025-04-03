import { store } from './index.js';

export function activateItem(_id) {
  store.dispatch({ type: 'ACTIVATE', payload: { _id } });
}

export function deactivateItem(_id) {
  store.dispatch({ type: 'DEACTIVATE', payload: { _id } });
}

export function updateItem(_id, updates) {
  store.dispatch({ type: 'UPDATE', payload: { _id, updates } });
}

export function deleteItem(_id) {
  store.dispatch({ type: 'DELETE', payload: { _id } });
}
export function deleteItemsBulk(ids) {
  store.dispatch({ type: 'DELETE_BULK', payload: { ids } });
}
// actions.js

export function logout() {
  return { type: 'LOGOUT' };
}
export function deleteCookie(name) {
  document.cookie = name + '=; Max-Age=0; path=/'; // Elimina la cookie
}
