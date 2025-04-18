// import { setupNavbar } from './components/common/navigate/index.js';
// import { setupSidebar } from './components/common/navigate/sidebar.js';
// import { loadRoutes } from './utils/configUtils.js';
// import { store } from './store/index.js';
// import { renderItems } from './renders/renderItems.js';
// import { handleRouteChange } from './components/common/navigate/utils/handleRouteChange.js';
// import { renderTreeViewer } from './redux/treeViewer.js';
// import { setupFooter } from './components/common/footer.js';
// let unsubscribe;

// export async function init() {
//   try {
//     const routes = await loadRoutes();

//     if (!routes || routes.length === 0) {
//       console.error('❌ No se encontraron rutas.');
//       return;
//     }

//     //
//     setupNavbar(routes);
//     setupSidebar(routes);

//     const currentPath = window.location.pathname;
//     const currentRoute =
//       routes.find((r) => r.path === currentPath) || routes[0];

//     store.dispatch({ type: 'SET_CURRENT_PATH', payload: currentRoute.path });
//     localStorage.setItem('currentPath', currentRoute.path);

//     await handleRouteChange(currentRoute);
//     renderTreeViewer(store.getState());
//     renderItems(true);

//     if (unsubscribe) unsubscribe();

//     unsubscribe = store.subscribe(() => {
//       const state = store.getState();
//       document.querySelector('.tree-viewer')?.remove();
//       renderTreeViewer(state);
//       renderItems(true);
//     });
//   } catch (err) {
//     console.error('❌ Error en init():', err);
//   }
// }

// import { renderNavbar } from './components/common/navigate/index.js';
import { renderSidebar } from './components/common/navigate/sidebar.js';
import { loadContent, loadRoutes } from './utils/configUtils.js';
import { store } from './store/index.js';

import { renderItems } from './renders/renderItems.js';
import { handleRouteChange } from './components/common/navigate/utils/handleRouteChange.js';
import { renderTreeViewer } from './redux/treeViewer.js';
import { setupFooter } from './components/common/footer.js';
import { filterRoutesByRoles } from './utils/filter.js';

let unsubscribe;

export async function init() {
  try {
    const routes = await loadRoutes();

    if (!routes || routes.length === 0) {
      console.error('❌ No se encontraron rutas.');
      return;
    }
  
    store.dispatch({ type: 'SET_ROUTES', payload: routes });
    //

    renderSidebar(routes);
    setupFooter();

    const currentPath = window.location.pathname;

    // Buscar esa ruta en las definidas
    const route = routes.find((r) => r.path === currentPath) || routes[0];

    store.dispatch({ type: 'SET_CURRENT_PATH', payload: route.path });
    localStorage.setItem('currentPath', route.path);
    await handleRouteChange(route);
    renderTreeViewer(store.getState());

    // await loadContent(route, false);
    if (unsubscribe) unsubscribe();

    unsubscribe = store.subscribe(() => {
      const state = store.getState();
      document.querySelector('.tree-viewer')?.remove();
      renderTreeViewer(state);
      renderItems(true);
    });
  } catch (err) {
    console.error('❌ Error en init():', err);
  }
}
