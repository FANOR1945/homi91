import './initializeElementsOnLoad.js';
import './config/webSocket.js';
import './components/common/content.js';
// import './components/navbar.js';
import './components/common/createTable.js';
import { store } from './store/index.js';

// 🔹 Obtener `currentPath` desde `window.location.pathname` y sincronizar con localStorage
const savedPath = window.location.pathname;
localStorage.setItem('currentPath', savedPath); // Asegurar que se guarde en localStorage

// 🔹 Establecer `currentPath` en el store global
store.dispatch({ type: 'SET_CURRENT_PATH', payload: savedPath });

// 🔹 Escuchar cambios en la navegación (botón atrás/adelante del navegador)
window.addEventListener('popstate', () => {
  const newPath = window.location.pathname;
  store.dispatch({ type: 'SET_CURRENT_PATH', payload: newPath });
  localStorage.setItem('currentPath', newPath); // Sincronizar con localStorage
});

// 🔹 Si necesitas sincronizar la UI con `currentPath`
store.subscribe(() => {
  const { currentPath } = store.getState();
  console.log(`Ruta actual en la app: ${currentPath}`);

  // 🔹 Asegurar que `localStorage` se actualice cada vez que cambie `currentPath`
  localStorage.setItem('currentPath', currentPath);
});

// 🔹 Función para cambiar de página dinámicamente sin recargar
export function navigateTo(path) {
  store.dispatch({ type: 'SET_CURRENT_PATH', payload: path });
  localStorage.setItem('currentPath', path); // Guardar en localStorage
  window.history.pushState({}, '', path);
}
