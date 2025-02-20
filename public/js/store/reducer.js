import { getState, setState } from './state.js';

// Función reducer genérica
export function reducer(key, action, payload = null) {
  switch (action) {
    case 'SET':
      setState(key, payload);
      break;

    case 'ADD':
      const currentData = getState(key) || [];
      setState(key, [...currentData, payload]);
      break;

    case 'REMOVE':
      setState(
        key,
        getState(key).filter((item) => item.id !== payload)
      );
      break;

    default:
      console.warn(`⚠️ Acción desconocida: ${action}`);
  }
}
