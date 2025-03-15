import { store } from '../../../store/index.js';
import { loadPageContent } from '../../../utils/storageUtils.js';
import { createIcon } from '../icon.js';

export function createSideNav(routes) {
  const sideNav = document.createElement('div');
  sideNav.id = 'sideNav';
  sideNav.style.position = 'fixed';
  sideNav.style.top = '0';
  sideNav.style.left = '0';
  sideNav.style.width = '20px'; // Ancho inicial de 20px
  sideNav.style.backgroundColor = '#130242';
  sideNav.style.transition = 'width 0.3s ease'; // Animación para expandir el sidebar
  sideNav.style.zIndex = '1000';
  sideNav.style.display = 'none'; // El sidebar está oculto por defecto

  // Contenedor para los iconos
  const iconContainer = document.createElement('div');
  iconContainer.style.display = 'flex';
  iconContainer.style.flexDirection = 'column';
  iconContainer.style.alignItems = 'center';
  iconContainer.style.justifyContent = 'space-between';
  iconContainer.style.height = '100%';

  // Añadir iconos del sidebar
  routes.forEach((route) => {
    const icon = createIcon(route.icon, 30);
    icon.style.marginTop = '10px';
    icon.style.cursor = 'pointer';
    icon.addEventListener('click', () => {
      store.dispatch({ type: 'SET_CURRENT_PATH', payload: route.path });
      loadPageContent(route.path);
    });
    iconContainer.appendChild(icon);
  });

  sideNav.appendChild(iconContainer);

  // Insertar el sidebar en el body
  document.body.appendChild(sideNav);

  return sideNav;
}
