import {
  activateItem,
  deactivateItem,
  deleteItem,
  setCurrentPath,
  updateItem,
} from '../actions/index.js';

// reducer.js
export const initialItemsState = {
  currentPath: '', // Cargar desde `localStorage` o ruta actual
  typeEndpoint: '',
  apiSubItem: '',
  items: [],
  loading: false, // Estado de carga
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

    case 'SET_TYPE_ENDPOINT':
      return { ...state, typeEndpoint: action.payload }; // Actualizar el estado de `loading`
    case 'SET_API_SUBITEM':
      return { ...state, apiSubItem: action.payload }; // Actualizar el estado de `loading`
    case 'DELETE_SUBITEM': {
      const { itemId, subItemId, subItemField } = action.payload;
      // Aquí actualizas los datos en el store para eliminar el subítem
      const updatedItems = state.items.map((item) => {
        if (item._id === itemId) {
          // Aquí actualizas el campo específico
          item[subItemField] = item[subItemField].filter(
            (subItem) => subItem._id !== subItemId
          );
        }
        return item;
      });

      return { ...state, items: updatedItems };
    }

    // Acción de logout
    case 'LOGOUT':
      return { ...state, items: [], currentPath: '/login', loading: false };

    default:
      return state;
  }
};
export default itemsReducer;
