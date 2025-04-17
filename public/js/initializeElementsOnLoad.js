import { setupContent } from './components/common/content.js';
import { setupFooter } from './components/common/footer.js';
import { adjustContent } from './utils/ajust.js';
import { createFloatingPhone } from './redux/FloatingPhone.js';
import { renderClockWidget } from './components/widgets/clockWidget.js';
import { setupWebSocket } from './config/webSocket.js';
import { initSessionManagement } from './utils/sessionUtils.js';
import { createSidebarToggleButton } from './components/common/navigate/sideNav.js';
import { init } from './init.js';
export function initializeElementsOnLoad() {
  init();
  setupWebSocket();
  initSessionManagement();
  renderClockWidget();
  createFloatingPhone('https://tu-url');

  setupContent();
  setupFooter();
  createSidebarToggleButton();
  adjustContent();
}

window.addEventListener('resize', () => {
  adjustContent();
});
document.addEventListener('DOMContentLoaded', initializeElementsOnLoad);
