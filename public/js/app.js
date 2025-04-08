import { setupEventListeners } from './utils/eventHandlers.js';
import { loadItemsFromAPI } from './api/itemsApi.js';
import { store } from './store/index.js';

import { setApiEndpoint } from './actions/dispatchActions.js';
import { renderItems } from './renders/renderItems.js';


// Función de inicialización
export function initApp(apiEndpoint) {
  console.log('API Endpoint:', apiEndpoint);
  setApiEndpoint(apiEndpoint);
  setupEventListeners(apiEndpoint);
  loadItemsFromAPI(apiEndpoint);

  // Render inicial en vista tabla
  renderItems(true);

  // Suscribirse a cambios en el store
  store.subscribe(() => renderItems(true));
}
