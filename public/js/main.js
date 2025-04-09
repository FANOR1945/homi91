import './initializeElementsOnLoad.js';
import './components/common/createTable.js';
// import { store } from './store/index.js';
// import { setCurrentPath } from './actions/dispatchActions.js';

// 🔹 Obtener `currentPath` desde `window.location.pathname` y sincronizar con localStorage
// const savedPath = window.location.pathname;
// localStorage.setItem('currentPath', savedPath); // Asegurar que se guarde en localStorage

// // 🔹 Establecer `currentPath` en el store global
// setCurrentPath(savedPath);

// // 🔹 Escuchar cambios en la navegación (botón atrás/adelante del navegador)
// window.addEventListener('popstate', () => {
//   const newPath = window.location.pathname;
//   setCurrentPath(newPath);
//   localStorage.setItem('currentPath', newPath); // Sincronizar con localStorage
// });

// 🔹 Función para cambiar de página dinámicamente sin recargar
