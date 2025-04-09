import {
  createModal,
  toggleModal,
} from '../../components/custom/modal/index.js';
import { filterKeys } from '../../utils/filter.js';
import {
  toggleRowSelection,
  setupSelectAllHandler,
} from '../../utils/checkboks.js'; // Importamos las funciones
import { handleDelete, handleUpdate } from '../../utils/eventHandlers.js';
import { store } from '../../store/index.js';
import { checkIfItemExists } from '../../api/itemsApi.js';

export function renderTable(
  items,
  container,
  allowedKeys = [],
  isSelecting = false
) {
  console.log('itemsComponentRender', items);
  const table = generateTableFromData(items, true, allowedKeys, isSelecting);
  container.appendChild(table);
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

  thead.appendChild(headerRow);
  const tbody = document.createElement('tbody');

  data.forEach((item, index) => {
    const row = document.createElement('tr');
    row.classList.add('selectable-row');
    row.setAttribute('data-id', item._id);

    if (isSelecting) {
      const tdCheckbox = document.createElement('td');
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.classList.add('row-checkbox');
      checkbox.addEventListener('click', (event) => {
        event.stopPropagation(); // Detener la propagación del clic para que no abra el modal de la fila
        toggleRowSelection(row);
      });
      tdCheckbox.appendChild(checkbox);
      row.appendChild(tdCheckbox);
    }

    const tdNumero = document.createElement('td');
    tdNumero.textContent = index + 1;
    row.appendChild(tdNumero);

    headers.forEach((header) => {
      const td = document.createElement('td');

      if (Array.isArray(item[header])) {
        // Estilo elevado en el contador de array
        const link = document.createElement('a');
        link.href = '#';
        link.textContent = `${item[header].length}`;
        link.style.textDecoration = 'none';
        link.style.color = 'yellow'; // Color amarillo
        link.style.padding = '4px 8px'; // Espaciado para hacerlo más grande
        link.style.borderRadius = '5px'; // Bordes redondeados
        link.style.backgroundColor = 'rgba(255, 255, 0, 0.2)'; // Fondo suave
        link.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.2)'; // Sombra para elevar
        link.addEventListener('click', (event) => {
          event.stopPropagation(); // Detener la propagación del clic para que no abra el modal de la fila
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
        link.addEventListener('click', (event) => {
          event.stopPropagation(); // Detener la propagación del clic para que no abra el modal de la fila
          const subTable = generateTableFromData(
            [filterKeys(item[header], excludedKeys, allowedKeys)],
            false,
            allowedKeys,
            isSelecting
          );
          createModal(`Detalles de ${header}`, [subTable], '', 'fullscreen');
        });
        td.appendChild(link);
      } else {
        td.textContent = item[header] || '';
      }
      row.appendChild(td);
    });

    // Cuando no se está haciendo clic en un checkbox o en un enlace, abre el modal de detalles
    row.addEventListener('click', (event) => {
      if (!event.target.closest('input[type="checkbox"], a')) {
        const rowDetails = generateRowDetails(item);
        createModal('Detalles de la fila', rowDetails, '', 'fullscreen');
      }
    });
    tbody.appendChild(row);
  });

  table.appendChild(thead);
  table.appendChild(tbody);
  tableContainer.appendChild(table);
  return tableContainer;
}

// Función para generar detalles de la fila seleccionada (incluyendo los botones de acción)
function generateRowDetails(item) {
  const detailsContainer = document.createElement('div');
  const { apiEndpoint } = store.getState().pageData;
  // Agregar los detalles de la fila}

  console.log('items id', item);
  for (const key in item) {
    if (item.hasOwnProperty(key)) {
      const detail = document.createElement('p');
      detail.textContent = `${key.charAt(0).toUpperCase() + key.slice(1)}: ${
        item[key]
      }`;
      detailsContainer.appendChild(detail);
    }
  }

  // Generar los botones de acción dentro del modal de detalles
  const actionsContainer = document.createElement('div');
  actionsContainer.classList.add('actions-container');

  // Crear el botón "Activar"
  const activateBtn = document.createElement('button');
  activateBtn.classList.add('activate-btn');
  activateBtn.textContent = '⚡';

  // Crear el botón "Desactivar"
  const deactivateBtn = document.createElement('button');
  deactivateBtn.classList.add('deactivate-btn');
  deactivateBtn.textContent = '⛔';

  // Crear el botón "Actualizar"
  const updateBtn = document.createElement('button');
  updateBtn.classList.add('update-btn');
  updateBtn.textContent = '✏️';

  // Crear el botón "Eliminar"
  const deleteBtn = document.createElement('button');
  deleteBtn.classList.add('delete-btn');
  deleteBtn.textContent = '🗑️';

  // Asignar eventos de clic a los botones
  activateBtn.addEventListener('click', () => {
    console.log('Activar ID:', item._id); // Llamar a la función de activar
    activateItem(item._id); // Llamar a la función correspondiente para activar el ítem
  });

  deactivateBtn.addEventListener('click', () => {
    console.log('Desactivar ID:', item._id); // Llamar a la función de desactivar
    deactivateItem(item._id); // Llamar a la función correspondiente para desactivar el ítem
  });

  updateBtn.addEventListener('click', () => {
    console.log('Actualizar ID:', item._id); // Llamar a la función de actualizar
    handleUpdate(item._id); // Llamar a la función correspondiente para actualizar el ítem
  });

  deleteBtn.addEventListener('click', async () => {
    console.log('Eliminar ID:', item);

    // Comprobar si el item existe en la base de datos antes de eliminarlo
    const itemExists = await checkIfItemExists(apiEndpoint, item);
    console.log(item._id);

    if (itemExists) {
      handleDelete(apiEndpoint, item._id); // Llamar a la función de eliminación si existe
    } else {
      console.log(
        'El ítem ya no existe en la base de datos o ha sido eliminado'
      );
      toggleModal(false); // Cerrar el modal si el ítem no existe
      // Aquí puedes mostrar un mensaje al usuario indicando que el ítem no se puede eliminar
      alert('El ítem ya ha sido eliminado o no existe.');
    }
  });

  // Agregar los botones al contenedor de acciones
  actionsContainer.appendChild(activateBtn);
  actionsContainer.appendChild(deactivateBtn);
  actionsContainer.appendChild(updateBtn);
  actionsContainer.appendChild(deleteBtn);

  // Agregar el contenedor de acciones al contenedor de detalles
  detailsContainer.appendChild(actionsContainer);

  // Generar las acciones y añadirlas al final de los detalles
  return detailsContainer;
}
