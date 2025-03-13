import { setupContent } from './components/common/content.js';
import { setupFooter } from './components/common/footer.js';
import {
  adjustStyles,
  adjustContentHeight,
  adjustDynamicHeight,
  
  fetchRoutes,
} from './utils/ajust.js';
import { setupWebSocket } from './config/webSocket.js';
import { initSessionManagement } from './utils/sessionUtils.js';
import { setupNavbar } from './components/common/navigate/navbar.js';

// Inicializa posiciones y colores almacenados en los elementos al cargar la página
export function initializeElementsOnLoad() {
  setupWebSocket();
  fetchRoutes();
  // setupNavbar();
  setupContent();
  setupFooter();
  adjustStyles();
  adjustContentHeight();
  initSessionManagement();
}

window.addEventListener('resize', () => {
  adjustStyles();
  adjustContentHeight();

});

// Llamar a initi
// alizeElementsOnLoad cuando la página haya cargado
document.addEventListener('DOMContentLoaded', initializeElementsOnLoad);
