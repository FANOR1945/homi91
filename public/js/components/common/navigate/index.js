import { loadContent } from '../../../utils/configUtils.js';
import { toggleSidebar } from './utils/index.js';
import {createDynamicTreeMenu}from '../../dynamic/treeMenu.js'
import { store } from '../../../store/index.js';
let lastRenderedRoutes = [];

export function subscribeNavbar(store) {
  let unsubscribe;

  const render = () => {
    const { routes } = store.getState().router;

    // Evitar render si las rutas no cambiaron
    if (JSON.stringify(routes) === JSON.stringify(lastRenderedRoutes)) return;

    lastRenderedRoutes = routes;
    renderNavbar(routes);
  };

  unsubscribe = store.subscribe(render);
  render(); // render inicial

  return unsubscribe; // por si necesitas desmontar luego
}



export function renderNavbar(routes) {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  navbar.innerHTML = '';

  const leftContainer = document.createElement('div');
  leftContainer.className = 'navbar-left';

  const menuBtn = document.createElement('button');
  menuBtn.className = 'menu-toggle';
  menuBtn.innerHTML = '&#9776;';
  menuBtn.addEventListener('click', toggleSidebar);
  leftContainer.appendChild(menuBtn);

  const currentRoute =
    store.getState().router?.currentRoute || localStorage.getItem('currentRoute');

  const menuTree = createDynamicTreeMenu(routes, {
    keyField: 'path',
    labelField: 'title',
    childrenField: 'subroutes',
    currentValue: currentRoute,
    baseClass: 'navbar',
  
    onItemAction: (route) => {
      loadContent(route);
      if (window.innerWidth <= 768) toggleSidebar();
    }
  });

  navbar.appendChild(leftContainer);
  navbar.appendChild(menuTree);
}
