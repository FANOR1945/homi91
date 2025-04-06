import { setupEventListeners } from './utils/eventHandlers.js';
import { loadItemsFromAPI } from './api/itemsApi.js';
import { store } from './store/index.js';
import { renderTable } from './renders/components/renderTable.js';
import { renderCards } from './renders/components/renderCards.js';
import { openPanel, createPanel } from './components/common/panel.js';
import { setApiEndpoint } from './actions/dispatchActions.js';

// Función modular de renderizado con header y Panel Lateral
export function renderItems(isTableView, isSelecting = false) {
  const { items } = store.getState().pageData; // 🔥 accede al array real

  const container = document.getElementById('data-container');

  if (!container) return;

  // Limpiar contenido antes de renderizar
  container.innerHTML = '';

  // Crear header con botones
  const header = document.createElement('div');
  header.id = 'view-switcher';
  header.style.display = 'flex';
  header.style.justifyContent = 'space-between';
  header.style.alignItems = 'center';
  header.style.padding = '15px';
  header.style.borderBottom = '2px solid #ddd';
  header.style.backgroundColor = '#f8f8f8';

  const title = document.createElement('h2');
  title.textContent = '📋 Lista de Ítems';
  title.style.margin = '0';

  const buttonContainer = document.createElement('div');
  buttonContainer.style.display = 'flex';
  buttonContainer.style.gap = '10px';

  const tableButton = document.createElement('button');
  tableButton.textContent = 'Vista Lista';
  tableButton.style.padding = '10px';
  tableButton.style.cursor = 'pointer';
  tableButton.style.backgroundColor = isTableView ? '#3f51b5' : '#ddd';
  tableButton.style.color = 'white';
  tableButton.style.border = 'none';

  const gridButton = document.createElement('button');
  gridButton.textContent = 'Vista Cuadrícula';
  gridButton.style.padding = '10px';
  gridButton.style.cursor = 'pointer';
  gridButton.style.backgroundColor = !isTableView ? '#3f51b5' : '#ddd';
  gridButton.style.color = 'white';
  gridButton.style.border = 'none';

  // Crear el botón "Seleccionar todo"
  const selectAllButton = document.createElement('button');
  selectAllButton.textContent = 'Seleccionar datos';
  selectAllButton.style.padding = '10px';
  selectAllButton.style.cursor = 'pointer';
  selectAllButton.style.backgroundColor = '#4CAF50'; // Color verde para resaltar
  selectAllButton.style.color = 'white';
  selectAllButton.style.border = 'none';

  // Evento para activar el modo de selección y abrir el panel
  selectAllButton.addEventListener('click', () => {
    renderItems(true, true); // Pasar 'true' para activar el modo de selección
    openPanel();
  });

  // Eventos para cambiar la vista
  tableButton.addEventListener('click', () => {
    renderItems(true); // Renderizar en vista tabla
  });

  gridButton.addEventListener('click', () => {
    renderItems(false); // Renderizar en vista cuadrícula
  });

  // Agregar botones al contenedor
  buttonContainer.appendChild(tableButton);
  buttonContainer.appendChild(gridButton);
  buttonContainer.appendChild(selectAllButton); // Agregar el botón "Seleccionar todo"

  // Agregar título y botones al header
  header.appendChild(title);
  header.appendChild(buttonContainer);

  // Agregar header antes de renderizar los ítems
  container.appendChild(header);

  // Renderizar contenido
  if (!items?.length) {
    const emptyMessage = document.createElement('p');
    emptyMessage.textContent = '⚠️ No hay ítems para mostrar.';
    emptyMessage.style.textAlign = 'center';
    container.appendChild(emptyMessage);
    return;
  }

  isTableView
    ? renderTable(items, container, [], isSelecting)
    : renderCards(items, container);
}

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
