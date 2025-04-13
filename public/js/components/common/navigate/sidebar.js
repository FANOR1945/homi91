import { store } from '../../../store/index.js';
import { applySidebarStyles } from '../../../styles/components/common/sidebarStyles.js';
import { addLinksToElement } from './dropdwnNavigate/addLinksToElement.js';

export function setupSidebar(routes) {
  const side = document.getElementById('side');
  const menuIcon = document.getElementById('menu-icon');
  const content = document.getElementById('content');
  const navbar = document.getElementById('navbar');
  const footer = document.getElementById('footer');

  const isMobile = window.innerWidth <= 768;

  // 👉 Suscribirse a cambios en el store para reaccionar dinámicamente
  store.subscribe(() => {
    const drawerState = store.getState().drawer;
    const isSidebarOpen = drawerState?.isOpen;

    side.style.transform = isSidebarOpen ? 'translateX(0)' : 'translateX(100%)';

    applySidebarStyles(side, content, navbar, footer, isSidebarOpen);
  });

  // 📌 Clic en el botón hamburguesa
  menuIcon.addEventListener('click', () => {
    store.dispatch({ type: 'TOGGLE_SIDEBAR' });
  });

  // 🧩 Genera los enlaces del sidebar
  addLinksToElement(
    routes,
    side,

    'sidebar-link'
  );

  // 🪄 Estilos iniciales (puede que esté cerrado por defecto)
  const initialOpen = store.getState().drawer?.isOpen;
  side.style.transform = initialOpen ? 'translateX(0)' : 'translateX(100%)';
}
