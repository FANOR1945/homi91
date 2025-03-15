import {
  activateItem,
  deactivateItem,
  updateItem,
  deleteItem,
} from '../store/actions.js';
import { deleteItemFromAPI, loadItemsFromAPI } from '../api/itemsApi.js';
import { showConfirmationModal } from './modalHelpers.js';
import { toggleModal } from '../components/custom/modal/index.js';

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
    await loadItemsFromAPI(apiEndpoint);
  }
  toggleModal(false);
}

export function handleDelete(apiEndpoint, _id) {
  showConfirmationModal(
    'Eliminar',
    '¿Seguro que quieres eliminar este ítem?',
    () => confirmAndDelete(apiEndpoint, _id),
    'small'
  );
}

// 📌 Configurar eventos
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
