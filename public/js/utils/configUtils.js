// public/js/main.js
import { hideSpinner, showSpinner } from '../components/common/spinner.js';
import { executeScripts } from './storageUtils.js';

export function populateNavbar(routes, navbar) {
  routes.forEach((route) => {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = route.path;
    link.textContent = route.title;
    link.onclick = (e) => {
      e.preventDefault();
      loadContent(route); // Llama a loadContent cuando se hace clic
    };
    li.appendChild(link);
    navbar.appendChild(li);
  });
}

export async function loadRoutes() {
  const response = await fetch('/api/routes');
  const data = await response.json();
  return data.routes || [];
}

export async function loadContent(route) {
  showSpinner(); // Mostrar el spinner antes de empezar

  const MIN_SPINNER_TIME = 1000; // Tiempo mínimo de visualización: 1 segundo
  const startTime = Date.now(); // Guarda el tiempo actual

  const contentContainer = document.getElementById('content');

  try {
    const html = await fetchHtml(route); // ← importante: usar route.path aquí
    contentContainer.innerHTML = html;
    executeScripts(contentContainer);
  } catch (error) {
    contentContainer.innerHTML = `<p>Error al cargar el contenido de ${route.title}</p>`;
    console.error('Error al cargar contenido:', error);
  } finally {
    // Calcular cuánto tiempo pasó desde que empezó
    const elapsedTime = Date.now() - startTime;
    const remainingTime = Math.max(0, MIN_SPINNER_TIME - elapsedTime);

    // Asegurarse que el spinner se vea al menos MIN_SPINNER_TIME
    setTimeout(() => {
      hideSpinner();
    }, remainingTime);
  }
}

async function fetchHtml(path) {
  const response = await fetch(path);
  return response.text();
}
