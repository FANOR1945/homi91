import { createModal } from '../../components/custom/modal/index.js';
import { filterKeys } from '../../utils/filter.js';
import {
  toggleRowSelection,
  setupSelectAllHandler,
} from '../../utils/checkboks.js'; // Importamos las funciones

export function renderTable(
  items,
  container,
  allowedKeys = [],
  isSelecting = false
) {
  console.log('itemsComponentRender', items);
  if (!Array.isArray(items) || items.length === 0) {
    console.warn('No hay ítems para mostrar en la tabla.');
    container.innerHTML = '<p>Aún no hay datos disponibles.</p>';
    return;
  }

  const table = generateTableFromData(items, true, allowedKeys, isSelecting);
  container.appendChild(table);

  // Configurar el evento para "Seleccionar todo"
  setupSelectAllHandler();
}

function generateTableFromData(
  data,
  isMainTable = false,
  allowedKeys = [],
  isSelecting = false
) {
  if (!Array.isArray(data) || data.length === 0) {
    const noDataMessage = document.createElement('p');
    noDataMessage.textContent = 'Aún no hay datos disponibles.';
    return noDataMessage;
  }

  const excludedKeys = ['__v', '_id', 'createdAt', 'updatedAt'];
  const tableContainer = document.createElement('div');
  tableContainer.classList.add('table-container');

  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');

  if (isSelecting) {
    const thCheckbox = document.createElement('th');
    thCheckbox.innerHTML = '<input type="checkbox" id="selectAllCheckbox" />';
    headerRow.appendChild(thCheckbox);
  }

  const thNumero = document.createElement('th');
  thNumero.textContent = 'N°';
  headerRow.appendChild(thNumero);

  const headers = Object.keys(data[0]).filter(
    (key) =>
      !excludedKeys.includes(key) &&
      (allowedKeys.length === 0 || allowedKeys.includes(key))
  );

  headers.forEach((header) => {
    const th = document.createElement('th');
    th.textContent = header.charAt(0).toUpperCase() + header.slice(1);
    headerRow.appendChild(th);
  });

  const thAcciones = document.createElement('th');
  thAcciones.textContent = 'Acciones';
  headerRow.appendChild(thAcciones);

  thead.appendChild(headerRow);
  const tbody = document.createElement('tbody');

  data.forEach((item, index) => {
    const row = document.createElement('tr');
    row.classList.add('selectable-row');
    row.setAttribute('data-id', item._id); // Agregar ID a cada fila para facilitar el acceso

    if (isSelecting) {
      const tdCheckbox = document.createElement('td');
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.classList.add('row-checkbox');
      tdCheckbox.appendChild(checkbox);
      row.appendChild(tdCheckbox);
    }

    const tdNumero = document.createElement('td');
    tdNumero.textContent = index + 1;
    row.appendChild(tdNumero);

    headers.forEach((header) => {
      const td = document.createElement('td');

      if (Array.isArray(item[header])) {
        const link = document.createElement('a');
        link.href = '#';
        link.textContent = `${item[header].length}`;
        link.style.textDecoration = 'none';
        link.style.color = 'white';
        link.addEventListener('click', () => {
          const content = generateTableFromData(
            item[header],
            false,
            allowedKeys,
            isSelecting
          );
          createModal(`Detalles de ${header}`, content, '', 'fullscreen');
        });
        td.appendChild(link);
      } else if (typeof item[header] === 'object' && item[header] !== null) {
        const link = document.createElement('a');
        link.href = '#';
        link.textContent = `Ver detalles`;
        link.addEventListener('click', () => {
          const subTable = generateTableFromData(
            [filterKeys(item[header], excludedKeys, allowedKeys)],
            false,
            allowedKeys,
            isSelecting
          );
          const actions = generateActions(item[header]._id);
          createModal(
            `Detalles de ${header}`,
            [subTable, actions],
            '',
            'fullscreen'
          );
        });
        td.appendChild(link);
      } else {
        td.textContent = item[header] || '';
      }
      row.appendChild(td);
    });

    const tdAcciones = document.createElement('td');
    tdAcciones.appendChild(generateActions(item._id)); // Agregar acciones
    row.appendChild(tdAcciones);

    row.addEventListener('click', () => toggleRowSelection(row)); // Usamos la función externa para selección de filas

    tbody.appendChild(row);
  });

  table.appendChild(thead);
  table.appendChild(tbody);
  tableContainer.appendChild(table);
  return tableContainer;
}

// Generar acciones con botones
function generateActions(id) {
  if (!id) return document.createTextNode('');

  const actionsContainer = document.createElement('div');
  actionsContainer.innerHTML = `
    <button class="activate-btn" data-id="${id}">⚡</button>
    <button class="deactivate-btn" data-id="${id}">⛔</button>
    <button class="update-btn" data-id="${id}">✏️</button>
    <button class="delete-btn" data-id="${id}">🗑️</button>
  `;

  return actionsContainer;
}
