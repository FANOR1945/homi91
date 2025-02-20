export function renderTable(state) {
  // Selecciona el contenedor donde se agregará la tabla
  const container = document.getElementById('users-container');

  // Limpiar el contenedor antes de agregar la tabla nuevamente
  container.innerHTML = '';

  // Crear la tabla
  const table = document.createElement('table');

  // Crear los encabezados de la tabla
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  const headers = ['ID', 'Nombre', 'Estado', 'Acciones'];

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
  state.forEach((item) => {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${item.id}</td>
        <td>${item.name}</td>
        <td>${item.active ? 'Activo' : 'Desactivado'}</td>
        <td>
          <button class="activate-btn" data-id="${item.id}">Activar</button>
          <button class="deactivate-btn" data-id="${
            item.id
          }">Desactivar</button>
          <button class="update-btn" data-id="${item.id}">Actualizar</button>
          <button class="delete-btn" data-id="${item.id}">Eliminar</button>
        </td>
      `;
    tbody.appendChild(row);
  });

  // Añadir la tabla al contenedor
  table.appendChild(thead);
  table.appendChild(tbody);
  container.appendChild(table);
}
