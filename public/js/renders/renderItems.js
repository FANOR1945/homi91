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
  container.innerHTML = '';

  const buttonGroup = createButtonGroup(
    itemsViewButtons(isTableView, isSelecting)
  );

  // 🔥 Podrías agregar hasta un badge o un icono de filtro dinámico
  const icon = document.createElement('span');
  icon.textContent = '⚙️';

  const header = createHeader({
    titleText: '📋 Lista de Ítems',
    rightContent: buttonGroup,
    iconRight: icon,
  });

  container.appendChild(header);

  if (!items?.length) {
    const emptyMessage = document.createElement('p');
    emptyMessage.textContent = '⚠️ No hay ítems para mostrar.';
    emptyMessage.style.textAlign = 'center';
    container.appendChild(emptyMessage);
    return;
  }

  isTableView
    ? renderTable(items, container, [], isSelecting)
    : renderCards(items, container);
}
