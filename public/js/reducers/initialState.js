// initialState.js

import { initialItemsState } from './itemReducer.js';
import { initialStatesidebar } from './sidebarReducer.js';

// Estado inicial global
export const initialState = {
  items: initialItemsState, // Estado de los ítems

  sidebar: initialStatesidebar,
};
