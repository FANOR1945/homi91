import { loadItemsFromAPI } from './api/itemsApi.js';
import { store } from './store/index.js';

import { renderItems } from './renders/renderItems.js';

import { renderTreeViewer } from './redux/treeViewer.js';
import { setApiSubItem, setTypeEndpoint } from './actions/dispatchActions.js';

// Función de inicialización
let unsubscribe;
export async function initApp(typeEndpoint, apiSubItem) {
  setTypeEndpoint(typeEndpoint);
  setApiSubItem(apiSubItem);

  const type = typeEndpoint.charAt(0).toUpperCase() + typeEndpoint.slice(1);

  console.log('typeEndpoint', type);

  try {
    await loadItemsFromAPI(type); // ✅ Espera la carga
    renderItems(true); // 🎨 Renderiza con los datos
  } catch (error) {
    console.error('Error al cargar los datos:', error);
  }

  renderTreeViewer(store.getState());

  if (unsubscribe) unsubscribe();

  unsubscribe = store.subscribe(() => {
    document.querySelector('.tree-viewer')?.remove();
    renderTreeViewer(store.getState());
  });
}
