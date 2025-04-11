import { createModal } from '../../components/custom/modal/index.js';
import { filterKeys } from '../../utils/filter.js';
import {
  toggleRowSelection,
  setupSelectAllHandler,
} from '../../utils/checkboks.js'; // Importamos las funciones
import { handleDelete, handleUpdate } from '../../utils/eventHandlers.js';
import { store } from '../../store/index.js';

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
  isMainTable = true, // Cambié a true para el primer nivel de la tabla, false para subtablas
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
  // Solo agregamos la columna de acciones si estamos en una subtabla
  if (!isMainTable) {
    const thActions = document.createElement('th');
    thActions.textContent = 'Acciones';
    headerRow.appendChild(thActions);
  }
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
            false, // Pasamos false para indicar que es una subtabla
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
            false, // Aquí también pasamos false para las subtablas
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
    if (!isMainTable) {
      const tdActions = document.createElement('td');
      const editBtn = document.createElement('button');
      editBtn.textContent = '✏️'; // Ícono de editar
      editBtn.classList.add('edit-btn');
      editBtn.addEventListener('click', (event) => {
        event.stopPropagation(); // Evitar que se abra el modal al hacer clic
        handleEdit(item); // Función para manejar la edición
      });

      const deleteBtn = document.createElement('button');
      deleteBtn.textContent = '❌'; // Ícono de eliminar
      deleteBtn.classList.add('delete-btn');
      deleteBtn.addEventListener('click', (event) => {
        event.stopPropagation(); // Evitar que se abra el modal al hacer clic
        handleRemoveRow(item, row); // Función para manejar la eliminación
      });

      tdActions.appendChild(editBtn);
      tdActions.appendChild(deleteBtn);
      row.appendChild(tdActions);
    }

    // Cuando no se está haciendo clic en un checkbox o en un enlace, abre el modal de detalles
    row.addEventListener('click', (event) => {
      if (!event.target.closest('input[type="checkbox"], a')) {
        const rowDetails = generateRowDetails(item, isMainTable); // Pasar el parámetro isMainTable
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
function handleEdit(item) {
  const { items } = store.getState().pageData;

  // Obtener permisos únicos de todos los items
  const permisosUnicos = [
    ...new Map(
      items.flatMap((i) => i.permisos || []).map((p) => [p._id, p])
    ).values(),
  ];

  // Crear la tabla
  const table = document.createElement('table');
  table.style.width = '100%';

  // Crear la cabecera de la tabla
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');

  ['#', 'Nombre', 'Descripción', 'Seleccionar'].forEach((text) => {
    const th = document.createElement('th');
    th.textContent = text;
    headerRow.appendChild(th);
  });

  thead.appendChild(headerRow);
  table.appendChild(thead);

  // Crear el cuerpo de la tabla
  const tbody = document.createElement('tbody');

  permisosUnicos.forEach((permiso, index) => {
    const row = document.createElement('tr');

    // Verificar si el permiso ya está asignado al item comparando sus _id
    const yaAsignado = item.permisos?.some((p) => p._id === permiso._id);

    // Columna de índice
    const tdIndex = document.createElement('td');
    tdIndex.textContent = index + 1;
    row.appendChild(tdIndex);

    // Columna de nombre
    const tdNombre = document.createElement('td');
    tdNombre.textContent = permiso.nombre || 'Sin nombre';
    if (yaAsignado) tdNombre.style.textDecoration = 'line-through'; // Tachado si ya está asignado
    row.appendChild(tdNombre);

    // Columna de descripción
    const tdDescripcion = document.createElement('td');
    tdDescripcion.textContent = permiso.descripcion || '-';
    if (yaAsignado) tdDescripcion.style.textDecoration = 'line-through'; // Tachado si ya está asignado
    row.appendChild(tdDescripcion);

    // Columna de checkbox
    const tdCheckbox = document.createElement('td');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = yaAsignado; // Marcar como seleccionado si ya está asignado

    // Evento para actualizar los permisos cuando se cambia el estado del checkbox
    checkbox.addEventListener('change', (event) => {
      if (event.target.checked) {
        // Si el checkbox se marca, agregar el permiso al item
        item.permisos = [...item.permisos, permiso];
      } else {
        // Si se desmarca, eliminar el permiso del item
        item.permisos = item.permisos.filter((p) => p._id !== permiso._id);
      }
    });

    tdCheckbox.appendChild(checkbox);
    row.appendChild(tdCheckbox);

    tbody.appendChild(row);
  });

  table.appendChild(tbody);

  // Crear y mostrar el modal con la tabla de permisos
  createModal(
    `Editar permisos de ${item.nombre || 'Elemento'}`,
    table, // El contenido del modal es la tabla
    '',
    'fullscreen'
  );
}

// Función de eliminación
function handleRemoveRow(item, row) {
  // Aquí puedes manejar la eliminación de la fila. Por ejemplo:
  console.log('Eliminando fila con ID:', item._id);

  // Lógica de eliminación (ejemplo en frontend)
  row.remove(); // Elimina la fila de la tabla

  // Si necesitas realizar una petición al backend para eliminar el item, puedes hacerlo aquí
  // Ejemplo (suponiendo que tienes una función API para hacer esto):
  // deleteItemFromBackend(item._id);
}
// Función para generar detalles de la fila seleccionada (incluyendo los botones de acción)
function generateRowDetails(item, isMainTable) {
  const detailsContainer = document.createElement('div');
  const { apiEndpoint } = store.getState().pageData;

  // Agregar los detalles de la fila
  for (const key in item) {
    if (item.hasOwnProperty(key)) {
      const detail = document.createElement('p');
      detail.textContent = `${key.charAt(0).toUpperCase() + key.slice(1)}: ${
        item[key]
      }`;
      detailsContainer.appendChild(detail);
    }
  }

  // Solo agregar los botones si estamos en el primer nivel de la tabla (isMainTable === true)
  if (isMainTable) {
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
      handleDelete(apiEndpoint, item._id); // Llamar a la función de eliminación si existe
    });

    // Agregar los botones al contenedor de acciones
    actionsContainer.appendChild(activateBtn);
    actionsContainer.appendChild(deactivateBtn);
    actionsContainer.appendChild(updateBtn);
    actionsContainer.appendChild(deleteBtn);

    // Agregar el contenedor de acciones al contenedor de detalles
    detailsContainer.appendChild(actionsContainer);
  }

  // Retornar los detalles (incluyendo o no los botones según el nivel)
  return detailsContainer;
}
