import { loginFailure, loginSuccess } from '../actions/authActions.js';
import { store } from '../store/index.js';

import { loadContent, loadRoutes } from '../utils/configUtils.js'; // o donde esté tu función de cargar rutas
import { renderNavbar } from '../components/common/navigate/index.js';
import { renderSidebar } from '../components/common/navigate/sidebar.js';
import { apiFetch } from './apiFetch.js';
import { logoutDispatch } from '../actions/dispatchActions.js';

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

      // Guardar en localStorage
      localStorage.setItem('userRoles', JSON.stringify(userRoles));
      localStorage.setItem(
        'isAuthenticated',
        JSON.stringify(data.isAuthenticated)
      );

      // Guardar en el store
      store.dispatch(loginSuccess(data.user, data.isAuthenticated, userRoles));

      // Cargar todas las rutas del sistema
      const allRoutes = await loadRoutes();

      // Filtrar las rutas permitidas por rol
      // const filteredRoutes = allRoutes.filter(
      //   (route) =>
      //     !route.roles || route.roles.some((role) => userRoles.includes(role))
      // );
      const filteredRoutes = allRoutes.filter((route) => {
        return (
          !route.roles || route.roles.some((role) => userRoles.includes(role))
        );
      });
      // Guardar rutas filtradas en el store
      // store.dispatch({ type: 'SET_ROUTES', payload: filteredRoutes });

      // Renderizar nuevamente Sidebar y Navbar con rutas autorizadas
      renderNavbar(filteredRoutes);
      renderSidebar(filteredRoutes);
      const initialRoute =
        filteredRoutes.find((r) => r.path === '/dashboard') ||
        filteredRoutes[0];
      store.dispatch({ type: 'SET_CURRENT_PATH', payload: initialRoute.path });
      localStorage.setItem('currentPath', initialRoute.path);
      console.log('initialRoute', initialRoute);
      // Redirigir al dashboard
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

export async function logoutFromAPI() {
  try {
    console.log('Saliendo de la sesión...');

    const response = await apiFetch('/api/logout', 'POST');
    console.log('Respuesta API logout:', response);

    if (response?.success) {
      logoutDispatch();

      // Carga la página de login sin recargar todo el sitio
      await loadContent({ path: '/login', title: 'Login' });

      // Limpiar el estado relacionado con la sesión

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
