import { setupEventListeners } from './utils/eventHandlers.js';
import { loadItemsFromAPI } from './api/itemsApi.js';
import { store } from './store/index.js';
import { renderTable } from './renders/components/renderTable.js';
import { renderCards } from './renders/components/renderCards.js';

// Función modular de renderizado
function render(isTableView) {
  const items = store.getState().items;
  const container = document.getElementById('data-container');

  if (!container || !items?.length) {
    console.warn('⚠️ No hay ítems para mostrar.');
    return;
  }

  container.innerHTML = '';

  isTableView ? renderTable(items, container) : renderCards(items, container);
}

// Función de inicialización
export function initApp(apiEndpoint) {
  console.log('API Endpoint:', apiEndpoint);

  let isTableView = true;
  const switchButton = document.createElement('button');
  switchButton.textContent = 'Cambiar a Vista de Tarjetas';
  switchButton.id = 'switch-view';

  Object.assign(switchButton.style, {
    backgroundColor: '#3f51b5',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    cursor: 'pointer',
    zIndex: '1500',
    position: 'fixed',
    top: '10px',
    right: '20px',
  });

  document.body.appendChild(switchButton);

  switchButton.addEventListener('click', () => {
    isTableView = !isTableView;
    switchButton.textContent = isTableView
      ? 'Cambiar a Vista de Tarjetas'
      : 'Cambiar a Vista de Tabla';

    render(isTableView);
  });

  setupEventListeners(apiEndpoint);
  loadItemsFromAPI(apiEndpoint);

  store.subscribe(() => render(isTableView));
}
