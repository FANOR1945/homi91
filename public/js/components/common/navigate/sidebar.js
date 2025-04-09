import { setSidebarOpen } from '../../../reducers/sidebarReducer.js';
import { store } from '../../../store/index.js';
import { applySidebarStyles } from '../../../styles/components/common/sidebarStyles.js';
import { addLinksToElement } from './dropdwnNavigate/addLinksToElement.js';

// Importar las funciones de sidebarActions
import { setupResize, toggleElement } from './utils/index.js';

export function setupSidebar(routes) {
  const side = document.getElementById('side');
  const menuIcon = document.getElementById('menu-icon');
  const content = document.getElementById('content');
  const navbar = document.getElementById('navbar');
  const footer = document.getElementById('footer');
  const state = store.getState().sidebar || {};
  const isMobile = window.innerWidth <= 768;
  const isAuthenticated = state.isAuthenticated;
  let isSidebarOpen = state.isSidebarOpen;
  console.log('isSidebarOpen', isSidebarOpen);

  function setIsSidebarOpen(status) {
    isSidebarOpen = status;
  }
  function updateSidebarState(status) {
    // store.dispatch(setSidebarOpen(status));
    isSidebarOpen = status;
  }
  // 📌 Manejar clic en el botón de menú
  menuIcon.addEventListener('click', () => {
    console.log('Clic en el icono del menú');
    toggleElement(side, content, isMobile, isSidebarOpen, updateSidebarState);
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
}
