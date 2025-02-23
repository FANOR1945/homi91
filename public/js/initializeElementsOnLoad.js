import { setupNavbar } from './components/common/navbar.js';
import { setupContent } from './components/common/content.js';
import { setupFooter } from './components/common/footer.js';
import {
  adjustStyles,
  adjustContentHeight,
  adjustDynamicHeight,
} from './utils/ajust.js';
// Inicializa posiciones y colores almacenados en los elementos al cargar la página
export function initializeElementsOnLoad() {
  setupNavbar();
  setupContent();
  setupFooter();
  adjustStyles();
  adjustContentHeight();
}

window.addEventListener('resize', () => {
  adjustStyles();
  adjustDynamicHeight('content', ['navbar', 'footer']);
});

// Llamar a initi
// alizeElementsOnLoad cuando la página haya cargado
document.addEventListener('DOMContentLoaded', initializeElementsOnLoad);
