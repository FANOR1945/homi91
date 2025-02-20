import { getState, setState } from './state.js';

import { apiFetch } from '../api/apiFetch.js';

export async function loadItems() {
  try {
    const result = await apiFetch('/api/items');
    const items = Array.isArray(result) ? result : result.data;

    if (!Array.isArray(items)) {
      throw new Error('Los datos recibidos no son un array válido');
    }

    setState('items', items);
    return items;
  } catch (error) {
    console.error('❌ Error al cargar usuarios:', error);
  }
}

export function getitems() {
  return getState('items');
}
