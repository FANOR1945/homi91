import { setupNavbar } from './components/common/navigate/index.js';
import { setupSidebar } from './components/common/navigate/sidebar.js';
import { loadRoutes } from './utils/configUtils.js';
import { store } from './store/index.js';
import { loadItemsFromAPI } from './api/itemsApi.js';
import { renderItems } from './renders/renderItems.js';

let unsubscribe;
let lastTypeEndpoint = null; // 👈 Control para evitar bucle

export async function init() {
  const contentContainer = document.getElementById('content');
  const navbar = document.getElementById('navbar');

  if (!navbar || !contentContainer) {
    console.error('❌ No se encontró navbar o content en el DOM');
    return;
  }

  try {
    const routes = await loadRoutes();

    if (!routes.length) {
      console.error('❌ No hay rutas disponibles');
      return;
    }

    // Inicializar navegación
    setupNavbar(routes);
    setupSidebar(routes);

    // Limpiamos suscripción anterior si existe
    if (unsubscribe) unsubscribe();

    // 🧠 Nos suscribimos al store solo si hay cambios reales en typeEndpoint
    unsubscribe = store.subscribe(async () => {
      const { typeEndpoint } = store.getState().pageData;

      if (!typeEndpoint || typeEndpoint === lastTypeEndpoint) return;

      lastTypeEndpoint = typeEndpoint; // ✅ Actualizamos el último endpoint
      const endpoint =
        typeEndpoint.charAt(0).toUpperCase() + typeEndpoint.slice(1);
      console.log('📥 [init] Nuevo typeEndpoint detectado:', endpoint);

      await loadItemsFromAPI(endpoint);
      renderItems(true);
    });
  } catch (err) {
    console.error('❌ Error en init():', err);
  }
}
