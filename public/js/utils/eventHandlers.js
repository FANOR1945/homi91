import {
  updateItem,
  deleteItem,
  deleteSubItem,
} from '../actions/dispatchActions.js';
import {
  deleteItemFromAPI,
  deleteItemsFromAPI,
  deleteSubItemFromAPI,
  loadItemsFromAPI,
} from '../api/itemsApi.js';
import { showConfirmationModal } from './modalHelpers.js';
import { toggleModal } from '../components/custom/modal/index.js';

import { store } from '../store/index.js';

import { closePanel } from '../components/common/panel.js';
import { updateSelectedCount } from './checkboks.js';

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
async function confirmAndDelete(apiEndpoint, _id, typeEndpoint) {
  const success = await deleteItemFromAPI(apiEndpoint, _id, typeEndpoint);
  if (success) {
    deleteItem(_id);
    loadItemsFromAPI(apiEndpoint, typeEndpoint); // 🔄 Cargar lista actualizada
  }
}

export function handleDelete(apiEndpoint, _id, typeEndpoint) {
  showConfirmationModal(
    'Eliminar',
    '¿Seguro que quieres eliminar este ítem?',
    () => {
      confirmAndDelete(apiEndpoint, _id, typeEndpoint);
    },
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
          // Eliminar visualmente del DOM
          selectedItems.forEach((item) => {
            const row = document.querySelector(`[data-id="${item._id}"]`);
            if (row) row.remove();
          });
          updateSelectedCount();
          toggleModal(false);
          closePanel();
        }
      } catch (error) {
        console.error('❌ Error al eliminar ítems:', error);
      }
    },
    'small'
  );
}
// 🛠️ Función para eliminar un subítem (ej. eliminar un permiso dentro de un rol)
export async function handleDeleteSubItem(
  apiEndpoint,
  itemId,
  subItemId,
  subItemField,
  typeEndpoint
) {
  // Mostrar un modal de confirmación antes de eliminar
  showConfirmationModal(
    'Eliminar Subítem',
    '¿Seguro que quieres eliminar este subítem?',
    async () => {
      try {
        // Llamamos a la API para eliminar el subítem
        const success = await deleteSubItemFromAPI(
          apiEndpoint,
          itemId,
          subItemField,
          subItemId
        );

        if (success) {
          // Eliminar visualmente el subítem en la UI (por ejemplo, eliminando el permiso de un rol)
          deleteSubItem(itemId, subItemField, subItemId);

          // Recargar los ítems de la API para mantener los datos sincronizados
          loadItemsFromAPI(apiEndpoint, typeEndpoint);

          // Opcionalmente, podrías cerrar el modal o realizar alguna acción adicional
          toggleModal(false);
        }
      } catch (error) {
        console.error('❌ Error al eliminar el subítem:', error);
      }
    },
    'small'
  );
}
