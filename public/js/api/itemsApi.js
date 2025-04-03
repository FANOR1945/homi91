import { store } from '../store/index.js';
import { apiFetch } from './apiFetch.js';

export async function deleteItemFromAPI(apiEndpoint, itemId) {
  try {
    const response = await apiFetch(
      `/api/${apiEndpoint}/${itemId}/delete`,
      'DELETE'
    );

    if (response?.success) {
      console.log(`Ítem ${itemId} eliminado.`);
      return true;
    } else {
      throw new Error('No se pudo eliminar el ítem.');
    }
  } catch (error) {
    console.error('Error al eliminar:', error);
    return false;
  }
}

export async function loadItemsFromAPI(apiEndpoint) {
  try {
    const url = `/api/getAll-${apiEndpoint}`;
    const result = await apiFetch(url);

    console.log('fetch', result);

    if (!result.success || !result.data) {
      console.error('No se pudieron cargar los ítems');
      return;
    }

   

    // ✅ Solo actualiza el store si hay datos
    store.dispatch({
      type: 'SET_ITEMS',
      payload: result.data,
    });
  } catch (error) {
    console.error('Error al cargar los ítems:', error);
  }
}

export async function deleteItemsFromAPI(apiEndpoint, itemIds) {
  console.log('itemsIds', itemIds);
  try {
    const response = await apiFetch(
      `/api/${apiEndpoint}/delete-bulk`,
      'POST',
      { ids:itemIds } // Pasar el array de IDs en el cuerpo de la solicitud
    );
    console.log('response',response)

    if (response?.success) {
      console.log(`Ítems ${itemIds.join(', ')} eliminados.`);
      return true;
    } else {
      throw new Error('No se pudieron eliminar los ítems.');
    }
  } catch (error) {
    console.error('Error al eliminar los ítems:', error);
    return false;
  }
}
