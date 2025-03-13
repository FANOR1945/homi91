import { setupNavbar } from '../components/common/navigate/navbar.js';
export function adjustStyles() {
  const navbar = document.getElementById('navbar');
  const menu = document.getElementById('menu');
  const menuIcon = document.getElementById('menu-icon');
  const links = menu.getElementsByTagName('a');
  const content = document.getElementById('content');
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
    menu.style.left = '0'; // Alineado al lado izquierdo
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
      menu.style.display = isMobile ? 'none' : 'flex';
      content.style.marginLeft = menu.style.display === 'none' ? '0' : '250px';
    } else {
      menu.style.position = 'static';
      menu.style.width = 'auto';
      menu.style.height = 'auto';
      menu.style.display = 'flex';

      menu.style.flexDirection = 'row';
      menu.style.backgroundColor = 'transparent';
      menu.style.boxShadow = 'none';
      content.style.marginLeft = '0'; // Sin margen cuando no está el menú
    }
  }

  // Aplicar los cambios en el menú
  toggleMenuVisibility();

  // Manejar la apertura y cierre del sidebar
  menuIcon.addEventListener('click', function () {
    if (isMobile) {
      // Cambiar la posición del menú (deslizarlo)
      menu.style.left = menu.style.left === '-250px' ? '0' : '-250px';
      content.style.marginLeft = menu.style.left === '-250px' ? '250px' : '0'; // Ajustar el margen del contenido
    } else {
      // En escritorio, simplemente ocultamos el menú
      menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
      content.style.marginLeft = menu.style.display === 'none' ? '0' : '250px'; // Ajustar el contenido cuando el menú se cierra
    }
  });

  // Cerrar el menú si el usuario hace clic fuera de él
  document.addEventListener('click', function (event) {
    if (isMobile && !menu.contains(event.target) && event.target !== menuIcon) {
      menu.style.display = 'none';
      content.style.marginLeft = '0';
    }
  });
}

export function adjustContentHeight() {
  const navbar = document.getElementById('navbar');
  const footer = document.getElementById('footer');
  const content = document.getElementById('content');

  if (navbar && footer && content) {
    const navbarHeight = navbar.offsetHeight;
    const footerHeight = footer.offsetHeight;
    const availableHeight = window.innerHeight - (navbarHeight + footerHeight);

    content.style.height = `${availableHeight}px`;
    content.style.overflow = 'auto';
  }
}

export function adjustDynamicHeight(contentId, elementsToSubtract) {
  const content = document.getElementById(contentId);
  if (!content) return;

  let totalHeightToSubtract = 0;

  elementsToSubtract.forEach((id) => {
    const element = document.getElementById(id);
    if (element) {
      totalHeightToSubtract += element.offsetHeight;
    }
  });

  const availableHeight = window.innerHeight - totalHeightToSubtract;
  content.style.height = `${availableHeight}px`;
  content.style.overflow = 'auto';
}

export async function fetchRoutes() {
  try {
    const response = await fetch('/api/routes');
    const data = await response.json();
    console.log('data', data);

    // Pasar las rutas a loadRoutes
    setupNavbar(data.routes);
  } catch (error) {
    console.error('❌ Error al cargar rutas desde la API:', error);
  }
}
