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
