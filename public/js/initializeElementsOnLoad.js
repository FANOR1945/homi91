import { setupContent } from './components/common/content.js';
import { setupFooter } from './components/common/footer.js';
import { adjustContent, fetchRoutes } from './utils/ajust.js';
import { setupWebSocket } from './config/webSocket.js';
import { initSessionManagement } from './utils/sessionUtils.js';
import { createFloatingPhone } from './redux/FloatingPhone.js';

// Inicializa posiciones y colores almacenados en los elementos al cargar la página
export function initializeElementsOnLoad() {
  createFloatingPhone(
    'https://7000-fanor19481956-nunjucks-vqchlzxtlim.ws-us118.gitpod.io'
  );
  setupWebSocket();
  fetchRoutes();
  // setupNavbar();
  setupContent();
  setupFooter();

  adjustContent();

  initSessionManagement();
}

window.addEventListener('resize', () => {
  adjustContent();
});

// Llamar a initi
// alizeElementsOnLoad cuando la página haya cargado
document.addEventListener('DOMContentLoaded', initializeElementsOnLoad);
