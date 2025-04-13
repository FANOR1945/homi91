import { fetchRoutes } from './utils/ajust.js';
import { initializeElementsOnLoad } from './initializeElementsOnLoad.js';
import { setupSidebar } from './components/common/navigate/sidebar.js';
import { setupNavbar } from './components/common/navigate/index.js'; // Asegúrate que existe
import {
  createSidebarToggleButton,
  createSideNav,
} from './components/common/navigate/sideNav.js';
import { setupWebSocket } from './config/webSocket.js';

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const data = await fetchRoutes(); // 🔁 Solo una vez
    if (data) {
      setupSidebar(data); // 🧠 Configura sidebar con rutas
      setupNavbar(data); // 🌐 También se lo mandamos al navbar
      createSideNav(data);
    }
    setupWebSocket();
    initializeElementsOnLoad(); // 🔧 Cosas generales (reloj, phone, etc.)
  } catch (error) {
    console.error('❌ Error en la carga inicial:', error);
  }
});
