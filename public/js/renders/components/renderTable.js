import { toggleModal } from '../../components/custom/modal/index.js';

export function renderTable(items, container, allowedKeys) {
  if (!Array.isArray(items) || items.length === 0) {
    console.warn('No hay ítems para mostrar en la tabla.');
    container.innerHTML = '<p>No hay datos disponibles.</p>';
    return;
  }

  // Claves a excluir tanto en el nivel superior como en los subobjetos
  const excludedKeys = ['__v', '__proto__', '_id']; // Las claves a excluir

  const tableContainer = document.createElement('div');
  tableContainer.classList.add('table-container');

  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');

  const thNumero = document.createElement('th');
  thNumero.textContent = 'N°';
  headerRow.appendChild(thNumero);

  // Filtrar las claves permitidas a mostrar para los objetos principales
  const headers = Object.keys(items[0]).filter(
    (key) => !excludedKeys.includes(key)
  ); // No filtramos por allowedKeys aquí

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

  items.forEach((item, index) => {
    const row = document.createElement('tr');

    const tdNumero = document.createElement('td');
    tdNumero.textContent = index + 1;
    row.appendChild(tdNumero);

    headers.forEach((header) => {
      const td = document.createElement('td');

      // Si el campo es un array, mostrar la longitud del array como un enlace
      if (Array.isArray(item[header])) {
        const link = document.createElement('a');
        link.href = '#';
        link.textContent = item[header].length;
        link.addEventListener('click', () => {
          // Al hacer clic, abrir el modal con los detalles de los subobjetos
          const content = item[header]
            .map((subItem, idx) => {
              // Filtrar las claves para los subobjetos (por ejemplo, 'name')
              const filteredSubItem = Object.keys(subItem)
                .filter(
                  (key) =>
                    !excludedKeys.includes(key) && allowedKeys.includes(key)
                )
                .reduce((obj, key) => {
                  obj[key] = subItem[key];
                  return obj;
                }, {});

              return `<p><strong>${header.slice(0, -1)} ${
                idx + 1
              }</strong>: ${JSON.stringify(filteredSubItem)}</p>`;
            })
            .join('');
          toggleModal(true, content);
        });
        td.appendChild(link); // Agregar el enlace al contador
      } else if (typeof item[header] === 'object' && item[header] !== null) {
        // Si el campo es un objeto, contar las claves y mostrarlo como enlace
        const link = document.createElement('a');
        link.href = '#';
        link.textContent = Object.keys(item[header]).length;
        link.addEventListener('click', () => {
          // Filtrar las claves del objeto (por ejemplo, 'name')
          const content = Object.keys(item[header])
            .filter(
              (key) => !excludedKeys.includes(key) && allowedKeys.includes(key)
            )
            .map((key) => {
              return `<p><strong>${key}</strong>: ${JSON.stringify(
                item[header][key]
              )}</p>`;
            })
            .join('');
          toggleModal(true, content);
        });
        td.appendChild(link); // Agregar el enlace al contador
      } else {
        td.textContent = item[header] || ''; // Para otros casos, mostrar el valor directo
      }

      row.appendChild(td);
    });

    const tdAcciones = document.createElement('td');
    tdAcciones.innerHTML = `
      <button class="activate-btn" data-id="${item._id}">⚡</button>
      <button class="deactivate-btn" data-id="${item._id}">⛔</button>
      <button class="update-btn" data-id="${item._id}">✏️</button>
      <button class="delete-btn" data-id="${item._id}">🗑️</button>
    `;
    row.appendChild(tdAcciones);

    tbody.appendChild(row);
  });

  table.appendChild(thead);
  table.appendChild(tbody);
  tableContainer.appendChild(table);
  container.appendChild(tableContainer);
}
