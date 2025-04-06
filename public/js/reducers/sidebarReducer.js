// estado inicial
export const initialSidebarState = {
  isAuthenticated: localStorage.getItem('isAuthenticated') === 'true',
  isSidebarOpen: true,
  currentPath: '/',
  items: [],
};

// tipos de acción
export const actionTypes = {
  SET_AUTH: 'SET_AUTH',
  TOGGLE_SIDEBAR: 'TOGGLE_SIDEBAR',
  SET_SIDEBAR_OPEN: 'SET_SIDEBAR_OPEN',
  SET_PATH: 'SET_PATH',
  SET_ITEMS: 'SET_ITEMS',
};

// creadores de acción
export const setAuth = (auth) => ({
  type: actionTypes.SET_AUTH,
  payload: auth,
});
export const toggleSidebar = () => ({ type: actionTypes.TOGGLE_SIDEBAR });
export const setSidebarOpen = (value) => ({
  type: actionTypes.SET_SIDEBAR_OPEN,
  payload: value,
});
export const setPath = (path) => ({
  type: actionTypes.SET_PATH,
  payload: path,
});
export const setItems = (items) => ({
  type: actionTypes.SET_ITEMS,
  payload: items,
});
// reducer
export function sidebarReducer(state = initialSidebarState, action) {
  switch (action.type) {
    case actionTypes.SET_AUTH:
      localStorage.setItem('isAuthenticated', action.payload);
      return { ...state, isAuthenticated: action.payload };

    case actionTypes.TOGGLE_SIDEBAR:
      // Se alterna el estado del sidebar
      return { ...state, isSidebarOpen: !state.isSidebarOpen };

    case actionTypes.SET_SIDEBAR_OPEN:
      return { ...state, isSidebarOpen: action.payload };

    default:
      return state;
  }
}
