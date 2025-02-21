export function renderTable(state) {
  // Selecciona el contenedor donde se agregará la tabla
  const container = document.getElementById('items-container');

  // Limpiar el contenedor antes de agregar la tabla nuevamente
  container.innerHTML = '';

  // Crear la tabla
  const table = document.createElement('table');

  // Crear los encabezados de la tabla
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  const headers = ['#', 'ID', 'Nombre', 'Estado', 'Acciones']; // Nueva columna de numeración

  // Agregar cada encabezado al row
  headers.forEach((header) => {
    const th = document.createElement('th');
    th.textContent = header;
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);

  // Crear el cuerpo de la tabla
  const tbody = document.createElement('tbody');
  tbody.id = 'usuarios-list';

  // Agregar las filas de usuarios
  state.forEach((item, index) => {
    // Aquí `index` es el índice del elemento en el array
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${index + 1}</td> <!-- Numeración dinámica -->
      <td>${item._id}</td> <!-- Usamos _id en lugar de id -->
      <td>${item.nombre}</td> <!-- Usamos nombre en lugar de name -->
    
      <td>${
        item.active ? 'Activo' : 'Desactivado'
      }</td> <!-- Usamos active, ajusta si el nombre es diferente -->
      <td>
<button class="activate-btn" data-id="${item._id}">⚡</button>
<button class="deactivate-btn" data-id="${item._id}">⛔</button>
<button class="update-btn" data-id="${item._id}">✏️</button>
<button class="delete-btn" data-id="${item._id}">🗑️</button>

      </td>
    `;
    tbody.appendChild(row);
  });

  // Añadir la tabla al contenedor
  table.appendChild(thead);
  table.appendChild(tbody);
  container.appendChild(table);
}
