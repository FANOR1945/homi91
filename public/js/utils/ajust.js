import { setupNavbar } from '../components/common/navigate/index.js';
import { setupSidebar } from '../components/common/navigate/sidebar.js';
export function adjustStyles() {
  const navbar = document.getElementById('navbar');
  const menu = document.getElementById('menu');
  const menuIcon = document.getElementById('menu-icon');
  const footer = document.getElementById('footer');

  if (!navbar || !menu || !menuIcon || !footer) {
    console.error('❌ Error: Elementos no encontrados en adjustStyles.');
    return;
  }

  const links = menu.getElementsByTagName('a');
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const isMobile = window.innerWidth <= 768;

  navbar.style.padding = isMobile || isAuthenticated ? '15px' : '25px 15px';
  menuIcon.style.display = isMobile || isAuthenticated ? 'block' : 'none';

  for (let link of links) {
    link.style.margin = '10px';
  }

  function applySidebarStyles() {
    menu.style.position = 'fixed';
    menu.style.top = `${navbar.offsetHeight}px`;
    menu.style.right = '0';
    menu.style.width = '250px';
    menu.style.height = `calc(100vh - ${
      navbar.offsetHeight + footer.offsetHeight
    }px)`;
    menu.style.backgroundColor = '#130242';
    menu.style.zIndex = '1000';
    menu.style.flexDirection = 'column';
    menu.style.padding = '20px';
    menu.style.boxShadow = '2px 0 5px rgba(0, 0, 0, 0.5)';
  }

  function toggleMenuVisibility() {
    if (isAuthenticated || isMobile) {
      applySidebarStyles();
    } else {
      menu.style.position = 'static';
      menu.style.width = 'auto';
      menu.style.height = 'auto';
      menu.style.display = 'flex';
      menu.style.flexDirection = 'row';
      menu.style.backgroundColor = 'transparent';
      menu.style.boxShadow = 'none';
    }
  }

  toggleMenuVisibility();
}
export function adjustContent() {
  const navbar = document.getElementById('navbar');
  const footer = document.getElementById('footer');
  const content = document.getElementById('content');
  const menu = document.getElementById('menu');

  if (!navbar || !footer || !content || !menu) {
    console.warn('❌ Uno o más elementos no fueron encontrados.');
    return;
  }

  const navbarHeight =
    navbar.style.display === 'none' ? 0 : navbar.offsetHeight;
  const footerHeight = footer.offsetHeight;

  const availableHeight = window.innerHeight - (navbarHeight + footerHeight);

  content.style.height = `${availableHeight}px`;
  content.style.overflow = 'auto';
}
export function adjustModalContent() {
  const modal = document.getElementById('custom-modal');
  const modalHeader = document.getElementById('.modal-header');
  const modalFooter = document.getElementById('.modal-footer');
  const modalBody = document.getElementById('.modal-body');

  if (!modal || !modalHeader || !modalFooter || !modalBody) {
    console.warn('❌ Uno o más elementos no fueron encontrados en el modal.');
    return;
  }

  // Calcula la altura disponible para el contenido dentro del modal
  const modalHeaderHeight = modalHeader.offsetHeight;
  const modalFooterHeight = modalFooter.offsetHeight;

  // La altura disponible será el total de la altura de la ventana menos la altura del header y del footer
  const availableHeight =
    window.innerHeight - modalHeaderHeight - modalFooterHeight;

  // Ajusta la altura del modalBody para que ocupe el espacio restante
  modalBody.style.height = `${availableHeight}px`;
  modalBody.style.overflow = 'auto'; // Esto permite que el contenido se desplace si es necesario

  // Si el contenido es más grande que el área disponible, se agregará una barra de desplazamiento
}

export async function fetchRoutes() {
  try {
    const response = await fetch('/api/routes');
    const data = await response.json();
    console.log('data', data);

    // Pasar las rutas a loadRoutes
    setupNavbar(data.routes);
    setupSidebar(data.routes);
  } catch (error) {
    console.error('❌ Error al cargar rutas desde la API:', error);
  }
}
