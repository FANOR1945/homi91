import { loadItemsFromAPI } from './api/itemsApi.js';
import { store } from './store/index.js';

import { renderItems } from './renders/renderItems.js';

import { renderTreeViewer } from './redux/treeViewer.js';

// Función de inicialización
let unsubscribe;
export function initApp(apiEndpoint, typeEndpoint) {
  const api = apiEndpoint.toLowerCase();
  const type = typeEndpoint.charAt(0).toUpperCase() + typeEndpoint.slice(1);

  console.log('typeEndpoint', type);
  // setupEventListeners(apiEndpoint, typeEndpoint);
  loadItemsFromAPI(api, type);
  renderTreeViewer(store.getState());

  if (unsubscribe) unsubscribe();

  unsubscribe = store.subscribe(() => {
    document.querySelector('.tree-viewer')?.remove();
    renderTreeViewer(store.getState());
    renderItems(true);
  });
}
