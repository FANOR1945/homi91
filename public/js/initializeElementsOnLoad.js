import { setupContent } from './components/common/content.js';
import { setupFooter } from './components/common/footer.js';
import { adjustStyles, adjustContent, fetchRoutes } from './utils/ajust.js';
import { setupWebSocket } from './config/webSocket.js';
import { initSessionManagement } from './utils/sessionUtils.js';

// Inicializa posiciones y colores almacenados en los elementos al cargar la página
export function initializeElementsOnLoad() {
  setupWebSocket();
  fetchRoutes();
  // setupNavbar();
  setupContent();
  setupFooter();
  adjustStyles();
  adjustContent();

  initSessionManagement();
}

window.addEventListener('resize', () => {
  adjustStyles();

  adjustContent();
});

// Llamar a initi
// alizeElementsOnLoad cuando la página haya cargado
document.addEventListener('DOMContentLoaded', initializeElementsOnLoad);
