import { deleteCookie } from '../actions/dispatchActions.js';

// authReducer.js
export const initialAuthState = {
  items: [], // Estado vacío de ítems inicial
  isAuthenticated: localStorage.getItem('isAuthenticated') === 'true',
  currentPath: localStorage.getItem('currentPath') || window.location.pathname,
  userRoles: JSON.parse(localStorage.getItem('userRoles')) || [],
};

export function authReducer(state = initialAuthState, action) {
  switch (action.type) {
    case 'LOGOUT':
      return { ...state, items: [], loading: false };
    default:
      return state;
  }
}
