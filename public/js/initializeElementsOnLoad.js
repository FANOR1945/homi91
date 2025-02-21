import { setupNavbar } from './components/navbar.js';
import { setupWebSocket } from './config/webSocket.js';
import { setupContent } from './components/common/content.js';
// Inicializa posiciones y colores almacenados en los elementos al cargar la página
export function initializeElementsOnLoad() {
  // setupContent();
  setupNavbar();
  setupWebSocket();
}

// Llamar a initializeElementsOnLoad cuando la página haya cargado
document.addEventListener('DOMContentLoaded', initializeElementsOnLoad);
