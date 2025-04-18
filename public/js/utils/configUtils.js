import { apiFetch } from '../api/apiFetch.js';
import { hideSpinner, showSpinner } from '../components/common/spinner.js';
import { store } from '../store/index.js';
import { executeScripts } from './storageUtils.js';

export async function loadRoutes() {
  try {
    const data = await apiFetch('/api/routes');
    console.log(data.routes);
    return data.routes || [];
  } catch (err) {
    console.error('❌ Error al cargar rutas:', err);
    return [];
  }
}

export async function loadContent(route, addToHistory = true) {
  showSpinner();

  const MIN_SPINNER_TIME = 1000;
  const startTime = Date.now();
  const contentContainer = document.getElementById('content');

  // 🔁 Actualiza store y localStorage
  store.dispatch({
    type: 'SET_CURRENT_PATH',
    payload: route.path,
  });
  localStorage.setItem('currentPath', route.path);
  try {
    // Obtener el HTML como texto
    const response = await fetch(route.path);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const text = await response.text();

    // Crear un contenedor temporal para parsear el HTML
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = text;
    // 📄 Extraer y reemplazar el contenido
    const newContent = tempDiv.querySelector('#content');
    if (newContent) {
      contentContainer.innerHTML = newContent.innerHTML;
    } else {
      throw new Error('❌ No se encontró #content en el HTML cargado.');
    }

    // 📝 Cambiar el título
    const titleTag = tempDiv.querySelector('title');
    document.title = titleTag ? titleTag.innerText : route.title;

    // 🚀 Ejecutar scripts del contenido nuevo
    executeScripts(tempDiv);

    // 🧭 Agregar a historial si se indica
    if (addToHistory) {
      history.pushState({ url: route.path }, '', route.path);
    }
  } catch (error) {
    contentContainer.innerHTML = `<p>Error al cargar el contenido de ${route.title}</p>`;
    console.error('Error al cargar contenido:', error);
  } finally {
    // ⏱️ Espera mínima para el spinner
    const elapsedTime = Date.now() - startTime;
    const remainingTime = Math.max(0, MIN_SPINNER_TIME - elapsedTime);
    setTimeout(() => {
      hideSpinner();
    }, remainingTime);
  }
}

async function fetchHtml(path) {
  const response = await fetch(path);
  return response.text();
}
