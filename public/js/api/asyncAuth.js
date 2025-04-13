import { loginFailure, loginSuccess } from '../actions/authActions.js';
import { logoutDispatch } from '../actions/dispatchActions.js';
import { store } from '../store/index.js';
import { fetchRoutes } from '../utils/ajust.js';
import { loadPageContent } from '../utils/storageUtils.js';

export const asyncAuth = async (values) => {
  try {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });

    const data = await response.json();

    if (response.ok) {
      const userRoles = data.user.roles || [];

      localStorage.setItem('userRoles', JSON.stringify(userRoles));
      localStorage.setItem('isAuthenticated', data.isAuthenticated);

      store.dispatch(loginSuccess(data.user));

      // 🔄 Verifica si tiene roles válidos
      if (userRoles.length > 0) {
        await loadPageContent('/dashboard', true); // Redirige a dashboard
      } else {
        await loadPageContent('/login', true); // Redirige de nuevo a login
        store.dispatch(loginFailure('No tienes roles asignados.'));
        return { success: false, error: 'No tienes roles asignados' };
      }

      return { success: true };
    } else {
      store.dispatch(loginFailure(data.error));
      return { success: false, error: data.error };
    }
  } catch (error) {
    console.error('Error de conexión:', error);
    store.dispatch(loginFailure('Error de conexión'));
    return { success: false, error: 'Error de conexión' };
  }
};

export async function logoutFromAPI() {
  try {
    console.log('Saliendo de la sesión...');

    const response = await apiFetch('/api/logout', 'POST');
    console.log('Respuesta API logout:', response);

    if (response?.success) {
      logoutDispatch();

      // Carga la página de login sin recargar todo el sitio
      await loadPageContent('/login', true);

      // Limpiar el estado relacionado con la sesión
      l;
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('userRoles');
      localStorage.removeItem('items');
    } else {
      throw new Error(response?.error || 'No se pudo salir de la sesión.');
    }
  } catch (error) {
    console.error('Error al cerrar sesión:', error);
    return false;
  }
}
