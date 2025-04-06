import {
  activateItem,
  deactivateItem,
  updateItem,
  deleteItem,
  deleteItemsBulk,
} from '../actions/dispatchActions.js';
import {
  deleteItemFromAPI,
  deleteItemsFromAPI,
  loadItemsFromAPI,
} from '../api/itemsApi.js';
import { showConfirmationModal } from './modalHelpers.js';
import { toggleModal } from '../components/custom/modal/index.js';
import { updateSelectedCount } from './checkboks.js';
import { store } from '../store/index.js';

// 🛠️ Función para actualizar un ítem
export function handleUpdate(_id) {
  showConfirmationModal('Editar', 'Editar nombre:', () => {
    const newName = document.getElementById('new-name').value;
    if (newName) {
      updateItem(_id, { name: newName });
      toggleModal(false);
    }
  }),
    '';
}

// 🛠️ Función para eliminar un ítem
async function confirmAndDelete(apiEndpoint, _id) {
  const success = await deleteItemFromAPI(apiEndpoint, _id);
  if (success) {
    deleteItem(_id);
    await Promise.all([
      loadItemsFromAPI(apiEndpoint), // 🔄 Cargar lista
      toggleModal(false), // 🔴 Cerrar modal
    ]);
  }
}

export function handleDelete(apiEndpoint, _id) {
  showConfirmationModal(
    'Eliminar',
    '¿Seguro que quieres eliminar este ítem?',
    () => confirmAndDelete(apiEndpoint, _id),
    'small'
  );
}
export async function handleBulkDelete(selectedItems) {
  const { apiEndpoint } = store.getState().pageData;
  console.log(apiEndpoint);
  const idsToDelete = selectedItems.map((item) => item._id);
  console.log('🗑️ IDs a eliminar:', idsToDelete);

  if (idsToDelete.length === 0) {
    console.warn('⚠️ No hay ítems seleccionados para eliminar.');
    return;
  }

  showConfirmationModal(
    'Eliminar múltiples ítems',
    '¿Seguro que quieres eliminar estos ítems?',
    async () => {
      try {
        const success = await deleteItemsFromAPI(apiEndpoint, idsToDelete);

        if (success) {
          deleteItemsBulk({ ids: idsToDelete });

          // Eliminar visualmente del DOM
          selectedItems.forEach((item) => {
            const row = document.querySelector(`[data-id="${item._id}"]`);
            if (row) row.remove();
          });

          updateSelectedCount();

          toggleModal(false);
        }
      } catch (error) {
        console.error('❌ Error al eliminar ítems:', error);
      }
    },
    'small'
  );
}

// 📌 Configurar eventos para los botones
export function setupEventListeners(apiEndpoint) {
  const contentElement = document.getElementById('data-container');

  contentElement.replaceWith(contentElement.cloneNode(true));

  document
    .getElementById('data-container')
    .addEventListener('click', async (event) => {
      const itemElement = event.target.closest('[data-id]');
      if (!itemElement) return;

      const _id = itemElement.getAttribute('data-id');

      if (event.target.classList.contains('activate-btn')) {
        activateItem(_id);
      } else if (event.target.classList.contains('deactivate-btn')) {
        deactivateItem(_id);
      } else if (event.target.classList.contains('update-btn')) {
        handleUpdate(_id);
      } else if (event.target.classList.contains('delete-btn')) {
        handleDelete(apiEndpoint, _id);
      }
    });
}
