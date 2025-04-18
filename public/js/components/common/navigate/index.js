import { loadContent } from '../../../utils/configUtils.js';
import { toggleSidebar } from './utils/index.js';
import { store } from '../../../store/index.js';

export function renderNavbar(routes) {
  const navbar = document.getElementById('navbar');
  navbar.innerHTML = '';

  const leftContainer = document.createElement('div');
  leftContainer.className = 'navbar-left';

  // Detectar ancho actual
  const isMobile = window.innerWidth <= 768;

  if (isMobile) {
    // 📱 Mobile: Mostrar botón hamburguesa
    const menuBtn = document.createElement('button');
    menuBtn.className = 'menu-toggle';
    menuBtn.innerHTML = '&#9776;';
    menuBtn.addEventListener('click', toggleSidebar);
    leftContainer.appendChild(menuBtn);
  } else {
    // 💻 Escritorio: Mostrar logo/nombre del usuario o rol
    const user = store.getState().auth.user;
    const logo = document.createElement('div');
    logo.className = 'navbar-logo';
    logo.textContent = user?.name || 'Mi App';
    leftContainer.appendChild(logo);
  }

  const ul = document.createElement('ul');
  ul.className = 'navbar-list';

  routes.forEach((route) => {
    const li = document.createElement('li');
    li.className = 'navbar-item';

    const a = document.createElement('a');
    a.href = route.path;
    a.textContent = route.title;
    a.className = 'navbar-link';

    a.addEventListener('click', (e) => {
      e.preventDefault();
      loadContent(route);
      if (window.innerWidth <= 768) toggleSidebar();
    });

    li.appendChild(a);
    ul.appendChild(li);
  });

  navbar.appendChild(leftContainer);
  navbar.appendChild(ul);
}
