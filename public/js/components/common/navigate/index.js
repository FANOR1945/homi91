import { addLinksToElement } from './dropdwnNavigate/addLinksToElement.js';

export function setupNavbar(routes) {
  const menu = document.getElementById('menu');
  const navbar = document.getElementById('navbar');
  const content = document.getElementById('content');
  const footer = document.getElementById('footer');
  const menuIcon = document.getElementById('menu-icon');
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  if (!menu || !navbar || !footer || !content || !menuIcon) {
    console.error('❌ Error: No se encontró un elemento necesario.');
    return;
  }

  function updateMenuVisibility() {
    const isMobile = window.innerWidth <= 768;
    menu.style.display = !isAuthenticated && isMobile ? 'none' : 'flex';

    // Ocultar o mostrar menuIcon dependiendo de la autenticación y el tamaño de pantalla
    if (isMobile) {
      menuIcon.style.display = 'block';
    } else {
      menuIcon.style.display = isAuthenticated ? 'block' : 'none';
    }
  }

  // Configurar estilos de navbar
  navbar.style.display = 'flex';
  navbar.style.alignItems = 'center';
  navbar.style.justifyContent = 'space-between';
  navbar.style.boxShadow = '0px 4px 6px rgba(0, 0, 0, 0.1)';
  navbar.style.backdropFilter = 'blur(5px)'; // Desenfoque (efecto de agua)
  navbar.style.transition = 'background-color 0.3s ease'; // Transición para el cambio de color de fondo
  navbar.style.position = 'sticky';
  navbar.style.top = '0';
  navbar.style.width = '100%';
  navbar.style.backgroundColor = '#130242';

  navbar.style.zIndex = '1000';
  // navbar.style.border = '1px solid white';

  // Ajustar visibilidad del menú en función del tamaño de pantalla
  updateMenuVisibility();
  window.addEventListener('resize', updateMenuVisibility);

  // 🔹 Agregar enlaces al menú
  const linksContainer = document.createElement('div');
  linksContainer.style.display = 'flex';
  linksContainer.style.flexDirection = 'row';
  linksContainer.style.border = '2px solid white';
  linksContainer.style.padding = '10px';
  linksContainer.style.backgroundColor = '#1A1A2E';
  linksContainer.style.borderRadius = '8px';
  linksContainer.style.marginRight = '15px';

  menu.appendChild(linksContainer);
  const allowedPaths = ['/configuration']; // Aquí puedes añadir más rutas luego
  const filteredRoutes = isAuthenticated
    ? routes.filter((route) => allowedPaths.includes(route.path)) // Filtra solo rutas permitidas
    : routes; // Si no está autenticado, usa todas las rutas

  addLinksToElement(filteredRoutes, linksContainer, false, 'navbar-link');

  console.log('✅ Navbar y menú configurados correctamente.');
}
