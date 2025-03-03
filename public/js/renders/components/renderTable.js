export function renderTable(items, container) {
  if (!Array.isArray(items) || items.length === 0) {
    console.warn('No hay ítems para mostrar en la tabla.');
    container.innerHTML = '<p>No hay datos disponibles.</p>'; // Muestra un mensaje en lugar de error
    return;
  }

  // Definir las claves que deseas excluir de la tabla
  const excludedKeys = ['__v', '__proto__', '_id']; // Puedes agregar más claves a esta lista

  const tableContainer = document.createElement('div'); // Contenedor para la tabla
  tableContainer.classList.add('table-container');

  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');

  // Agregar la columna de "N°" (numeración)
  const thNumero = document.createElement('th');
  thNumero.textContent = 'N°';
  headerRow.appendChild(thNumero);

  // Obtener las claves del primer objeto de "items", excluyendo las claves no deseadas
  const headers = Object.keys(items[0]).filter(
    (key) => !excludedKeys.includes(key)
  );

  // Agregar los encabezados de las columnas
  headers.forEach((header) => {
    const th = document.createElement('th');
    th.textContent = header.charAt(0).toUpperCase() + header.slice(1); // Capitaliza la primera letra
    headerRow.appendChild(th);
  });

  // Agregar la columna de "Acciones"
  const thAcciones = document.createElement('th');
  thAcciones.textContent = 'Acciones';
  headerRow.appendChild(thAcciones);

  thead.appendChild(headerRow);

  const tbody = document.createElement('tbody');

  // Crear las filas de la tabla con los datos filtrados
  items.forEach((item, index) => {
    const row = document.createElement('tr');

    // Agregar la celda de numeración (índice + 1 para que empiece desde 1)
    const tdNumero = document.createElement('td');
    tdNumero.textContent = index + 1;
    row.appendChild(tdNumero);

    // Agregar las celdas de cada fila dependiendo de las claves filtradas
    headers.forEach((header) => {
      const td = document.createElement('td');
      td.textContent = item[header] || ''; // Si no existe el valor, se coloca un string vacío
      row.appendChild(td);
    });

    // Agregar la columna de acciones con los botones para cada fila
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
  tableContainer.appendChild(table); // Agregar la tabla al contenedor
  container.appendChild(tableContainer); // Agregar el contenedor al container principal
}
