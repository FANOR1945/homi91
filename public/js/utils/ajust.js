import { setupNavbar } from '../components/common/navigate/index.js';
import { setupSidebar } from '../components/common/navigate/sidebar.js';
export function adjustStyles() {
  const navbar = document.getElementById('navbar');
  const menu = document.getElementById('menu');
  const menuIcon = document.getElementById('menu-icon');
  const links = menu.getElementsByTagName('a');
  const footer = document.getElementById('footer');
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  const isMobile = window.innerWidth <= 768;

  // Ajustar padding del navbar
  navbar.style.padding = isMobile || isAuthenticated ? '15px' : '25px 15px';

  // Mostrar u ocultar el icono del menú
  menuIcon.style.display = isMobile || isAuthenticated ? 'block' : 'none';

  // Ajustar márgenes de los enlaces
  for (let link of links) {
    link.style.margin = '10px';
  }

  // Aplicar estilos al sidebar (menú)
  function applySidebarStyles() {
    menu.style.position = 'fixed'; // Fijar el menú en su lugar
    menu.style.top = `${navbar.offsetHeight}px`; // Comienza debajo del navbar
    menu.style.right = '0'; // Alineado al lado derecho
    menu.style.width = '250px'; // Ancho fijo para el sidebar
    menu.style.height = `calc(100vh - ${
      navbar.offsetHeight + footer.offsetHeight
    }px)`; // Altura ajustada
    menu.style.backgroundColor = '#130242';
    menu.style.zIndex = '1000';
    menu.style.flexDirection = 'column';
    menu.style.padding = '20px';
    menu.style.boxShadow = '2px 0 5px rgba(0, 0, 0, 0.5)';
  }

  // Mostrar el menú en sidebar si es móvil o si está autenticado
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

  // Aplicar los cambios en el menú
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
