// Importa las funciones necesarias
import { renderTable } from './renders/components/renderTable.js';
import { renderCards } from './renders/components/renderCards.js';
import { store } from './store/index.js';
import { apiFetch } from './api/apiFetch.js';
import { toggleModal } from './components/common/modal.js';

// Función para eliminar un ítem desde la API
async function deleteItemFromAPI(apiEndpoint, itemId) {
  try {
    const response = await apiFetch(
      `/api/${apiEndpoint}/${itemId}/delete`,
      'DELETE'
    );

    if (response && response.success) {
      console.log(`Ítem con ID ${itemId} eliminado correctamente.`);
      return true;
    } else {
      throw new Error('No se pudo eliminar el ítem.');
    }
  } catch (error) {
    console.error('Error al eliminar el ítem:', error);
    return false;
  }
}

// Función para cargar ítems desde la API
export async function loadItemsFromAPI(apiEndpoint) {
  try {
    const url = `/api/getAll-${apiEndpoint}`;
    const result = await apiFetch(url);

    console.log('fetch', result);

    if (!result.success || !result.data || result.data.length === 0) {
      console.error('No se pudieron cargar los ítems');
    } else {
      store.dispatch({
        type: 'SET_ITEMS',
        payload: result.data,
      });
    }
  } catch (error) {
    console.error('Error al cargar los ítems:', error);
  }
}
// Función para manejar la apertura y cierre del modal

// Modificar `setupEventListeners` para usar el modal
function setupEventListeners(apiEndpoint) {
  const contentElement = document.getElementById('content');

  contentElement.replaceWith(contentElement.cloneNode(true));

  document
    .getElementById('content')
    .addEventListener('click', async (event) => {
      const itemElement = event.target.closest('[data-id]');
      if (!itemElement) return;

      const _id = itemElement.getAttribute('data-id');

      if (event.target.classList.contains('activate-btn')) {
        store.dispatch({ type: 'ACTIVATE', payload: { _id } });
      } else if (event.target.classList.contains('deactivate-btn')) {
        store.dispatch({ type: 'DEACTIVATE', payload: { _id } });
      } else if (event.target.classList.contains('update-btn')) {
        toggleModal(
          true,
          `
          <p>Editar nombre:</p>
          <input type="text" id="new-name" placeholder="Nuevo nombre">
          <button id="confirm-update">Actualizar</button>
        `
        );

        document
          .getElementById('confirm-update')
          .addEventListener('click', () => {
            const newName = document.getElementById('new-name').value;
            if (newName) {
              store.dispatch({
                type: 'UPDATE',
                payload: { _id, updates: { name: newName } },
              });
              toggleModal(false);
            }
          });
      } else if (event.target.classList.contains('delete-btn')) {
        toggleModal(
          true,
          `
          <p>¿Seguro que quieres eliminar este ítem?</p>
          <button id="confirm-delete">Sí, eliminar</button>
          <button id="cancel-delete">Cancelar</button>
        `
        );

        document
          .getElementById('confirm-delete')
          .addEventListener('click', async () => {
            const success = await deleteItemFromAPI(apiEndpoint, _id);
            if (success) {
              store.dispatch({ type: 'DELETE', payload: { _id } });
              await loadItemsFromAPI(apiEndpoint);
            }
            toggleModal(false);
          });

        document
          .getElementById('cancel-delete')
          .addEventListener('click', () => toggleModal(false));
      }
    });
}

// Función modular de renderizado
function render(isTableView) {
  const state = store.getState();
  const items = state.items; // Obtener solo los items del estado
  console.log('itemasinitApp', items);
  const container = document.getElementById('content');
  const allowedKeys = ['name', 'email']; // Las claves que queremos mostrar para los subobjetos
  container.innerHTML = ''; // Limpiar antes de renderizar

  // if (!items || items.length === 0) {
  //   console.error('No hay ítems para mostrar.');
  //   return;
  // }

  if (isTableView) {
    renderTable(items, container, allowedKeys);
  } else {
    renderCards(items, container);
  }
}

// Función principal de inicialización
export function initApp(apiEndpoint) {
  console.log('API Endpoint recibido:', apiEndpoint);

  let isTableView = true;

  // Botón para cambiar entre vista de tabla y tarjetas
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

    render(isTableView); // Usar la función render modular
  });

  setupEventListeners(apiEndpoint);
  loadItemsFromAPI(apiEndpoint);

  // Suscribirse para renderizar cuando el estado cambie
  store.subscribe(() => {
    render(isTableView);
  });
}
