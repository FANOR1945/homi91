import {
  activateItem,
  deactivateItem,
  deleteItem,
  setCurrentPath,
  updateItem,
} from '../actions/index.js';

// reducer.js
export const initialItemsState = {
  currentPath: localStorage.getItem('currentPath') || window.location.pathname,
  apiEndpoint: '',
  typeEndpoint: '',
  apiSubItem: '',
  items: [],
  loading: false, // Estado de carga
  isOperationInProgress: false,
};
// Acción para manejar el logout
const itemsReducer = (state = initialItemsState, action) => {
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
      return setCurrentPath(state, action.payload); // Cambiar el `currentPath` y manejar el `loading`
    case 'SET_ITEMS':
      return { ...state, items: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload }; // Actualizar el estado de `loading`
    case 'SET_API_ENDPOINT':
      return { ...state, apiEndpoint: action.payload }; // Actualizar el estado de `loading`
    case 'SET_TYPE_ENDPOINT':
      return { ...state, typeEndpoint: action.payload }; // Actualizar el estado de `loading`
    case 'SET_API_SUBITEM':
      return { ...state, apiSubItem: action.payload }; // Actualizar el estado de `loading`
    case 'SET_OPERATION_IN_PROGRESS':
      return {
        ...state,
        isOperationInProgress: action.payload,
      };
    // Acción de logout
    case 'LOGOUT':
      return { ...state, items: [], currentPath: '/login', loading: false };

    default:
      return state;
  }
};
export default itemsReducer;
