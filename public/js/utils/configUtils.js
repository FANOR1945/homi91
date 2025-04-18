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
  const contentContainer = document.getElementById('content');
  // Ocultar el contenido y deshabilitar interacciones
  contentContainer.style.opacity = '0';
  contentContainer.style.pointerEvents = 'none';
  // Mostrar el spinner

  store.dispatch({ type: 'SHOW_SPINNER' });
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
    // Ocultar el spinner después de un segundo
    setTimeout(() => {
      contentContainer.style.transition = 'opacity 0.5s ease';
      store.dispatch({ type: 'HIDE_SPINNER' });
    }, 1000);

    // Mostrar el contenido después de 1.5 segundos
    setTimeout(() => {
      contentContainer.style.opacity = '1';
      contentContainer.style.pointerEvents = 'auto';
    }, 1500);
  }
}
async function fetchHtml(path) {
  const response = await fetch(path);
  return response.text();
}
