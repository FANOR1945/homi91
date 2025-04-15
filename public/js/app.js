import { loadItemsFromAPI } from './api/itemsApi.js';
import { store } from './store/index.js';
import { renderItems } from './renders/renderItems.js';
import { renderTreeViewer } from './redux/treeViewer.js';

let unsubscribe;

export async function initApp() {
  const { typeEndpoint } = store.getState().pageData;

  const endpoint = typeEndpoint.charAt(0).toUpperCase() + typeEndpoint.slice(1);

  await loadItemsFromAPI(endpoint); // ✅ Ya no le pasás desde el template njk
  renderItems(true);
  renderTreeViewer(store.getState());

  if (unsubscribe) unsubscribe();

  unsubscribe = store.subscribe(() => {
    const state = store.getState();

    document.querySelector('.tree-viewer')?.remove();
    renderTreeViewer(state);
    renderItems(true);
  });
}
