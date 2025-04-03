import { applySidebarStyles } from '../../../styles/components/common/sidebarStyles.js';
import { addLinksToElement } from './dropdwnNavigate/addLinksToElement.js';

// Importar las funciones de sidebarActions
import {
  closeElement,
  openElement,
  setupResize,
  toggleElement,
} from './utils/index.js';

export function setupSidebar(routes) {
  const side = document.getElementById('side');
  const menuIcon = document.getElementById('menu-icon');
  const content = document.getElementById('content');
  const navbar = document.getElementById('navbar');
  const footer = document.getElementById('footer');
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  let isMobile = window.innerWidth <= 768;
  let isSidebarOpen = !isMobile; // En escritorio abierto, en móvil cerrado.

  function setIsSidebarOpen(status) {
    isSidebarOpen = status;
  }

  // 📌 Manejar clic en el botón de menú
  menuIcon.addEventListener('click', () => {
    console.log('Clic en el icono del menú');
    toggleElement(side, content, isMobile, isSidebarOpen, setIsSidebarOpen);
  });

  // Verificar si está autenticado, solo aplicar la lógica del resize si es verdadero
  if (isAuthenticated) {
    setupResize(side, content, isMobile, setIsSidebarOpen);
  } else {
    console.log('Usuario no autenticado, no se aplica el resize.');
  }

  // 📌 Aplicar estilos iniciales y agregar enlaces
  addLinksToElement(routes, side, isMobile, setIsSidebarOpen, 'sidebar-link');

  applySidebarStyles(
    side,
    content,
    navbar,
    footer,
    isSidebarOpen,
    isMobile,
    isAuthenticated
  );

  // 🔴 NUEVO: CERRAR SIDEBAR SI SE HACE CLIC EN UN ENLACE EN MÓVIL
  document.querySelectorAll('.sidebar-link').forEach((link) => {
    link.addEventListener('click', () => {
      console.log('Clic en un enlace del sidebar');
      if (!isMobile) {
        closeElement(side, content, isMobile, setIsSidebarOpen);
      } else {
        openElement(side, content, isMobile, setIsSidebarOpen);
      }
    });
  });
}
