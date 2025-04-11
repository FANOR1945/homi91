import { createHeader } from '../components/common/header.js';
import { store } from '../store/index.js';
import { itemsViewButtons } from '../utils/buttonsConfig.js';
import { renderTable } from './components/renderTable.js';
import { renderCards } from './components/renderCards.js';
import { createButtonGroup } from '../components/common/buttonGroup.js';
import { createDropdown } from '../components/common/dropdown.js';
export function renderItems(isTableView, isSelecting = false) {
  const { items } = store.getState().pageData;
  const container = document.getElementById('data-container');
  if (!container) return;

  container.innerHTML = ''; // limpiar contenedor

  const buttonGroup = createButtonGroup(
    itemsViewButtons(isTableView, isSelecting)
  );

  const icon = document.createElement('span');
  icon.textContent = '⚙️';

  const header = createHeader({
    titleText: '📋 Lista de Ítems',
    rightContent: buttonGroup,
    iconRight: icon,
  });

  container.appendChild(header);

  // Verificamos si hay ítems, pero primero mostramos un mensaje con retraso
  setTimeout(() => {
    if (!items?.length) {
      const emptyMessage = document.createElement('p');
      emptyMessage.textContent = '⚠️ No hay ítems para mostrar.';
      emptyMessage.style.textAlign = 'center';
      container.appendChild(emptyMessage);
    }
  }, 5000); // 1000 ms de retraso (1 segundo)

  // Renderizar tabla o tarjetas
  isTableView
    ? renderTable(items, container, [], isSelecting)
    : renderCards(items, container);
}

export function renderDropdownMenu(routes) {
  const container = document.getElementById('container');

  if (!container) {
    console.log('❌ No se encontró el contenedor');
    return;
  }

  console.log('✅ Contenedor encontrado');

  const title = document.createElement('h2');
  title.textContent = '📂 Menú Desplegable';
  title.style.color = 'white';

  const menuWrapper = document.createElement('div');
  menuWrapper.style.color = 'white';
  menuWrapper.style.padding = '10px';
  menuWrapper.style.border = '1px solid #444';

  // Usamos las rutas obtenidas de la API para crear el dropdown
  const dropdown = createDropdown(routes, 'title', 'subroutes');
  menuWrapper.appendChild(dropdown);

  container.appendChild(title);
  container.appendChild(menuWrapper);
}
