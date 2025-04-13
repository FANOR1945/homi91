import { createHeader } from '../components/common/header.js';
import { store } from '../store/index.js';
import { itemsViewButtons } from '../utils/buttonsConfig.js';
import { renderTable } from './components/renderTable.js';
import { renderCards } from './components/renderCards.js';
import { createButtonGroup } from '../components/common/buttonGroup.js';
import { createDropdown } from '../components/common/dropdown.js';
export function renderItems(isTableView, isSelecting = false) {
  const { items } = store.getState().pageData;
  console.log('items desde render', items);

  const container = document.getElementById('data-container');
  container.innerHTML = '';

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

  // ✅ Aquí validamos: si no hay ítems, mostramos el mensaje y salimos
  if (!items || items.length === 0) {
    const emptyMessage = document.createElement('p');
    emptyMessage.textContent = '⚠️ No hay ítems para mostrar.';
    emptyMessage.style.textAlign = 'center';
    emptyMessage.style.marginTop = '20px';
    container.appendChild(emptyMessage);
    return; // ⛔ Salimos para no llamar a renderTable ni renderCards
  }

  // ✅ Si hay datos, renderizamos normalmente
  isTableView
    ? renderTable(items, container, [], isSelecting)
    : renderCards(items, container);
}
