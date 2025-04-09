import { setupEventListeners } from './utils/eventHandlers.js';
import { loadItemsFromAPI } from './api/itemsApi.js';
import { store } from './store/index.js';

import { setApiEndpoint } from './actions/dispatchActions.js';
import { renderItems } from './renders/renderItems.js';

// Función de inicialización
let unsubscribe;

export function initApp(apiEndpoint) {
  // setApiEndpoint(apiEndpoint);

  loadItemsFromAPI(apiEndpoint);

  // renderItems(true); // Render inicial

  // Si ya hay una suscripción previa, cancelala
  if (unsubscribe) unsubscribe();

  // Suscribirse una sola vez
  unsubscribe = store.subscribe(() => {
    // setApiEndpoint(apiEndpoint);

    renderItems(true); // o validá cambios aquí si querés
  });
}
