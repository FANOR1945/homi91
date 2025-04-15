import { fetchRoutes } from './utils/ajust.js';
import { initializeElementsOnLoad } from './initializeElementsOnLoad.js';
import { setupSidebar } from './components/common/navigate/sidebar.js';
import { setupNavbar } from './components/common/navigate/index.js';
import { setupWebSocket } from './config/webSocket.js';
import { store } from './store/index.js';
import { initApp } from './app.js';

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const data = await fetchRoutes();
    if (data) {
      setupSidebar(data);
      setupNavbar(data);
    }
    setupWebSocket();
    initializeElementsOnLoad();
  } catch (error) {
    console.error('❌ Error en la carga inicial:', error);
  }

  // Inicializar ruta actual
  const savedPath = window.location.pathname;
  store.dispatch({ type: 'SET_CURRENT_PATH', payload: savedPath });
  localStorage.setItem('currentPath', savedPath);

  // Escuchar cambios del navegador
  window.addEventListener('popstate', () => {
    const newPath = window.location.pathname;
    store.dispatch({ type: 'SET_CURRENT_PATH', payload: newPath });
    localStorage.setItem('currentPath', newPath);
  });
});
