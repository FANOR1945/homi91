import { setupEventListeners } from './utils/eventHandlers.js';
import { loadItemsFromAPI } from './api/itemsApi.js';
import { store } from './store/index.js';

import { setApiEndpoint } from './actions/dispatchActions.js';
import { renderItems } from './renders/renderItems.js';

import { renderTreeViewer } from './redux/treeViewer.js';

// Función de inicialización
let unsubscribe;

export function initApp(apiEndpoint) {
  loadItemsFromAPI(apiEndpoint);
  renderTreeViewer(store.getState());

  // Si ya hay una suscripción previa, cancelala
  if (unsubscribe) unsubscribe();

  // Suscribirse una sola vez
  unsubscribe = store.subscribe(() => {
    document.querySelector('.tree-viewer')?.remove(); // Borrar la vista anterior
    renderTreeViewer(store.getState()); // Render de nuevo

    renderItems(true); // o validá cambios aquí si querés
  });
}
