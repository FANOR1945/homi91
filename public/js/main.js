import './initializeElementsOnLoad.js';
import './components/common/createTable.js';
import { store } from './store/index.js';
import { setCurrentPath } from './actions/dispatchActions.js';

// 🔹 Obtener `currentPath` desde `window.location.pathname` y sincronizar con localStorage
const savedPath = window.location.pathname;
localStorage.setItem('currentPath', savedPath); // Asegurar que se guarde en localStorage

// 🔹 Establecer `currentPath` en el store global
setCurrentPath(savedPath);

// 🔹 Escuchar cambios en la navegación (botón atrás/adelante del navegador)
window.addEventListener('popstate', () => {
  const newPath = window.location.pathname;
  setCurrentPath(newPath);
  localStorage.setItem('currentPath', newPath); // Sincronizar con localStorage
});

// 🔹 Si necesitas sincronizar la UI con `currentPath`
store.subscribe(() => {
  const { currentPath } = store.getState().pageData;

  console.log(`Ruta actual en la app: ${currentPath}`);
  localStorage.setItem('currentPath', currentPath);
});

// 🔹 Función para cambiar de página dinámicamente sin recargar
export function navigateTo(path) {
  if (typeof path === 'string') {
    store.dispatch({ type: 'SET_CURRENT_PATH', payload: path });
    localStorage.setItem('currentPath', path); // Guardar en localStorage
    window.history.pushState({}, '', path);
  } else {
    console.error('La ruta proporcionada no es válida:', path);
  }
}
