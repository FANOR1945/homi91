import { renderTable } from './renders/components/renderTable.js';
import { renderCards } from './renders/components/renderCards.js';
import { store } from './store/index.js';

export function initApp(apiEndpoint) {
  console.log('API Endpoint recibido:', apiEndpoint);

  let isTableView = true; // Estado de la vista

  async function loadItemsFromAPI() {
    try {
      const url = `/api/getAll-${apiEndpoint}`;
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Error al cargar los ítems: ${response.statusText}`);
      }

      const result = await response.json();
      console.log('fetch', result);
      if (!result.success) {
        throw new Error('No se pudo cargar los ítems');
      }

      if (!result.success || !result.data || result.data.length === 0) {
        console.error('No se pudieron cargar los ítems');
      } else {
        store.dispatch({
          type: 'SET_ITEMS',
          payload: result.data,
        });
      }
      // console.log(store.getState().items);
    } catch (error) {
      console.error('Error al cargar los ítems:', error);
    }
  }

  function render() {
    const items = store.getState().items;
    // console.log(items); // Verifica que los datos están presentes en el store.
    const container = document.getElementById('content');

    container.innerHTML = ''; // Limpiar antes de renderizar

    if (isTableView) {
      renderTable(items, container);
    } else {
      renderCards(items, container);
    }
  }

  // Botón para cambiar entre vista de tabla y tarjetas
  const switchButton = document.createElement('button');
  switchButton.textContent = 'Cambiar a Vista de Tarjetas';
  switchButton.id = 'switch-view';

  Object.assign(switchButton.style, {
    backgroundColor: '#3f51b5',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    cursor: 'pointer',
    zIndex: '1500',
    position: 'fixed',
    bottom: '550px',
    right: '20px',
  });

  document.body.appendChild(switchButton);

  switchButton.addEventListener('click', () => {
    isTableView = !isTableView;
    switchButton.textContent = isTableView
      ? 'Cambiar a Vista de Tarjetas'
      : 'Cambiar a Vista de Tabla';

    render();
  });

  loadItemsFromAPI(); // Cargar los ítems cuando se inicie la app
  store.subscribe(render);
}
