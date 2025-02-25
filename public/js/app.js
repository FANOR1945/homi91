import { renderTable } from './renders/components/renderTable.js';
import { renderCards } from './renders/components/renderCards.js';
import { store } from './store/index.js';

async function deleteItemFromAPI(apiEndpoint, itemId) {
  try {
    const response = await fetch(`/api/${apiEndpoint}/${itemId}/delete`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error(`Error al eliminar el ítem: ${response.statusText}`);
    }

    const result = await response.json();

    if (result.success) {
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

async function loadItemsFromAPI(apiEndpoint) {
  try {
    const url = `/api/getAll-${apiEndpoint}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Error al cargar los ítems: ${response.statusText}`);
    }

    const result = await response.json();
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

// Delegación de eventos en el contenedor de ítems
// Delegación de eventos en el contenedor de ítems
function setupEventListeners(apiEndpoint) {
  const contentElement = document.getElementById('content');

  // Removemos cualquier event listener anterior para evitar duplicados
  contentElement.replaceWith(contentElement.cloneNode(true));

  document
    .getElementById('content')
    .addEventListener('click', async (event) => {
      const itemElement = event.target.closest('[data-id]');
      if (!itemElement) return;

      const _id = itemElement.getAttribute('data-id');

      if (event.target.classList.contains('activate-btn')) {
        store.dispatch({
          type: 'ACTIVATE',
          payload: { _id },
        });
      } else if (event.target.classList.contains('deactivate-btn')) {
        store.dispatch({
          type: 'DEACTIVATE',
          payload: { _id },
        });
      } else if (event.target.classList.contains('update-btn')) {
        const newName = prompt('Nuevo nombre:');
        if (newName) {
          store.dispatch({
            type: 'UPDATE',
            payload: { _id, updates: { name: newName } },
          });
        }
      } else if (event.target.classList.contains('delete-btn')) {
        // Deshabilitamos el botón para evitar múltiples confirmaciones
        event.target.disabled = true;

        const confirmDelete = confirm(
          '¿Seguro que quieres eliminar este ítem?'
        );

        if (confirmDelete) {
          const success = await deleteItemFromAPI(apiEndpoint, _id);

          if (success) {
            store.dispatch({
              type: 'DELETE',
              payload: { _id },
            });

            await loadItemsFromAPI(apiEndpoint); // Recargar datos actualizados
          }
        }

        // Habilitamos el botón nuevamente después de la acción
        event.target.disabled = false;
      }
    });
}

export function initApp(apiEndpoint) {
  console.log('API Endpoint recibido:', apiEndpoint);

  let isTableView = true;

  function render() {
    const items = store.getState().items;
    const container = document.getElementById('content');

    container.innerHTML = ''; // Limpiar antes de renderizar

    if (isTableView) {
      renderTable(items, container);
    } else {
      renderCards(items, container);
    }
  }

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
    bottom: '550px',
    right: '20px',
  });

  document.body.appendChild(switchButton);

  switchButton.addEventListener('click', () => {
    isTableView = !isTableView;
    switchButton.textContent = isTableView
      ? 'Cambiar a Vista de Tarjetas'
      : 'Cambiar a Vista de Tabla';

    render();
  });

  setupEventListeners(apiEndpoint);
  loadItemsFromAPI(apiEndpoint);
  store.subscribe(render);
}
