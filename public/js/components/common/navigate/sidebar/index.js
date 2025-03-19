
import { applySidebarStyles } from '../../../../styles/components/common/sidebarStyles.js';

import { addLinksToSidebar } from '../utils/links.js'; // ✅ Importamos la función separada

export function setupSidebar(routes) {
  const side = document.getElementById('side');
  const menuIcon = document.getElementById('menu-icon');
  const content = document.getElementById('content');
  const navbar = document.getElementById('navbar');
  const footer = document.getElementById('footer');
  let isMobile = window.innerWidth <= 768;

  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  if (isMobile) {
    side.style.position = 'fixed';
    side.style.top = '0';
    side.style.left = '0';
    side.style.height = '100vh';
    side.style.zIndex = '1000';
    side.style.transform = 'translateX(-270px)';
  }

  let isSidebarOpen = !isMobile && isAuthenticated;

  function openSidebar() {
    side.style.transform = 'translateX(0)';
    if (!isMobile) content.style.marginLeft = '270px';
    isSidebarOpen = true;
  }

  function closeSidebar() {
    side.style.transform = 'translateX(-270px)';
    if (!isMobile) content.style.marginLeft = '0';
    isSidebarOpen = false;
  }

  function toggleSidebar() {
    if (isMobile && !isAuthenticated) return;
    isSidebarOpen ? closeSidebar() : openSidebar();
  }

  menuIcon.addEventListener('click', toggleSidebar);

  window.addEventListener('resize', () => {
    isMobile = window.innerWidth <= 768;

    if (isMobile) {
      side.style.position = 'fixed';
      side.style.transform = 'translateX(-270px)';
      content.style.marginLeft = '0';
    } else {
      side.style.position = 'absolute';
      if (isAuthenticated) openSidebar();
    }
  });

  applySidebarStyles(side, content, navbar, footer, isSidebarOpen, isMobile);
  addLinksToSidebar(routes, side); // ✅ Ahora usamos la función separada
}
