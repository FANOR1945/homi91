import { createHeader } from '../components/common/header.js';
import { store } from '../store/index.js';
import { itemsViewButtons } from '../utils/buttonsConfig.js';
import { renderTable } from './components/renderTable.js';
import { renderCards } from './components/renderCards.js';
import { createButtonGroup } from '../components/common/buttonGroup.js';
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

  // ✅ Solo aquí validamos si hay ítems
  if (!items?.length) {
    const emptyMessage = document.createElement('p');
    emptyMessage.textContent = '⚠️ No hay ítems para mostrar.';
    emptyMessage.style.textAlign = 'center';
    container.appendChild(emptyMessage);
    return;
  }

  // Renderizar tabla o tarjetas
  isTableView
    ? renderTable(items, container, [], isSelecting)
    : renderCards(items, container);
}
