import { renderTable } from './renders/components/renderTable.js';
import { renderCards } from './renders/components/renderCards.js';
import { store } from './store/index.js';

// Control para cambiar entre vista de tabla y tarjeta
const switchButton = document.createElement('button');
switchButton.textContent = 'Cambiar a Vista de Tarjetas';
switchButton.id = 'switch-view';
document.body.appendChild(switchButton);

let isTableView = true; // Estado inicial: vista de tabla

// Función para actualizar la interfaz
export function render() {
  const state = store.getState();
  const items = state.items; // Obtener solo los items del estado

  const container = document.getElementById('items-container');
  container.innerHTML = ''; // Limpiar el contenedor

  if (isTableView) {
    renderTable(items); // Mostrar los ítems en vista de tabla
  } else {
    renderCards(items); // Mostrar los ítems en vista de tarjetas
  }
}

// Cambiar entre la vista de tabla y tarjeta
switchButton.addEventListener('click', () => {
  isTableView = !isTableView;
  switchButton.textContent = isTableView
    ? 'Cambiar a Vista de Tarjetas'
    : 'Cambiar a Vista de Tabla';
  render(); // Actualizar vista
});

// Función para eliminar un usuario desde la API
async function deleteItemFromAPI(itemId) {
  try {
    const response = await fetch(
      `/api/${window.apiEndpoint}/${itemId}/delete`,
      {
        method: 'DELETE', // Método DELETE
      }
    );

    if (!response.ok) {
      throw new Error(`Error al eliminar usuario: ${response.statusText}`);
    }

    const result = await response.json();

    if (result.success) {
      console.log(`Usuario con ID ${itemId} eliminado correctamente.`);
    } else {
      throw new Error('No se pudo eliminar el usuario.');
    }
  } catch (error) {
    console.error('Error al eliminar el usuario:', error);
  }
}
//loadContent
export async function loadContent(routePath) {
  store.dispatch({
    type: 'SET_CURRENT_PATH',
    payload: routePath,
  });
  await loadItemsFromAPI();
  render(); // Actualizar la interfaz
}
export async function loadItemsFromAPI(currentPath) {
  console.log('currentPath:', currentPath);
  try {
    const endpoint = window.apiEndpoint; // Obtener el endpoint desde window
    const url = `/api/getAll-${endpoint}`; // Usamos solo el apiEndpoint para formar la URL

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Error al cargar los ítems: ${response.statusText}`);
    }

    const result = await response.json();

    if (!result.success) {
      throw new Error('No se pudo cargar los ítems');
    }

    const items = result.data;
    console.log('Items cargados:', items);

    // Actualizar el estado de los ítems si es necesario
    const currentState = store.getState();
    if (currentState.items.length === 0) {
      items.forEach((item) => {
        store.dispatch({
          type: 'CREATE',
          payload: item,
        });
      });
    }

    store.dispatch({
      type: 'SET_ITEMS',
      payload: items, // Actualizamos los items en el store
    });
  } catch (error) {
    console.error('Error al cargar los ítems:', error);
  }
}

// Llamar a la función de carga de usuarios desde la API
loadItemsFromAPI();

// Suscribir la función render para actualizar el estado cuando sea necesario
store.subscribe(render);

// Llamada inicial para renderizar la vista actual
render();
