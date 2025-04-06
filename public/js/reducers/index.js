import { combineReducers } from './combineReducer.js'; // Importamos el combineReducers personalizado
import itemsReducer from './itemReducer.js'; // Importamos el itemsReducer

// Crear el rootReducer combinando el itemsReducer
const rootReducer = combineReducers({
  pageData: itemsReducer, // Aquí puedes agregar otros reducers como 'auth', 'user', etc.
});

export default rootReducer;
