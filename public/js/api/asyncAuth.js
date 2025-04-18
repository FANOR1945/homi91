import { loginFailure, loginSuccess } from '../actions/authActions.js';
import { logoutDispatch } from '../actions/dispatchActions.js';
import { store } from '../store/index.js';

import { loadRoutes, loadContent } from '../utils/configUtils.js';
import { renderNavbar } from '../components/common/navigate/index.js';
import { renderSidebar } from '../components/common/navigate/sidebar.js';
import { apiFetch } from './apiFetch.js';

/**
 * 🔁 Función común para renderizar la UI según rutas filtradas y ruta inicial
 */
export async function renderAuthorizedUI(
  filteredRoutes,
  sidebarRoutes,
  fallbackPath = '/dashboard'
) {
  const filterArrayRoutes = [filteredRoutes, sidebarRoutes];
  // Actualizar rutas en el store
  store.dispatch({ type: 'SET_ROUTES', payload: filterArrayRoutes });

  // Renderizar Navbar y Sidebar
  renderNavbar(filteredRoutes);
  renderSidebar(sidebarRoutes);

  // Encontrar y guardar la ruta inicial
  const initialRoute =
    filteredRoutes.find((r) => r.path === fallbackPath) || filteredRoutes[0];
  store.dispatch({ type: 'SET_CURRENT_PATH', payload: initialRoute.path });
  localStorage.setItem('currentPath', initialRoute.path);

  // Cargar contenido de la ruta inicial
  await loadContent(initialRoute);
}

/**
 * ✅ Autenticación de usuario
 */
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

      // Guardar en localStorage y Store
      localStorage.setItem('userRoles', JSON.stringify(userRoles));
      localStorage.setItem(
        'isAuthenticated',
        JSON.stringify(data.isAuthenticated)
      );
      store.dispatch(loginSuccess(data.user, data.isAuthenticated, userRoles));

      // // Cargar y filtrar rutas
      const allRoutes = await loadRoutes();
      const allowedPaths = ['/configuration', '/users'];

      const filteredRoutes = allRoutes.filter(
        (route) => route.private === true && allowedPaths.includes(route.path)
      );
      // Filtrar rutas para el Sidebar (excluir las rutas '/configuration' y '/users')
      const sidebarRoutes = allRoutes.filter(
        (route) => !['/configuration', '/users'].includes(route.path)
      );
      // Renderizar UI con rutas filtradas
      await renderAuthorizedUI(filteredRoutes, sidebarRoutes);
      const initialRoute =
        allRoutes.find((r) => r.path === '/dashboard') || filteredRoutes[0];
      store.dispatch({ type: 'SET_CURRENT_PATH', payload: initialRoute.path });
      localStorage.setItem('currentPath', initialRoute.path);

      // Cargar contenido de la ruta inicial
      await loadContent(initialRoute);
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

/**
 * ❌ Logout del sistema
 */
export async function logoutFromAPI() {
  try {
    const response = await apiFetch('/api/logout', 'POST');

    if (response?.success) {
      logoutDispatch();

      // Limpiar localStorage
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('userRoles');
      localStorage.removeItem('items');

      // Cargar solo rutas públicas (sin roles)
      const allRoutes = await loadRoutes();
      const publicRoutes = allRoutes.filter((route) => !route.roles);

      // Renderizar UI pública
      await renderAuthorizedUI(publicRoutes, publicRoutes, '/login');

      return true;
    } else {
      throw new Error(response?.error || 'No se pudo salir de la sesión.');
    }
  } catch (error) {
    console.error('Error al cerrar sesión:', error);
    return false;
  }
}
