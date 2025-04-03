// Función para actualizar el contador de filas seleccionadas
export function updateSelectedCount() {
  const selectedRows = document.querySelectorAll('.selectable-row.selected');
  const selectedCount = selectedRows.length;
  selectedCountContainer.textContent = ` ${selectedCount}`;

  // Imprimir el número de filas seleccionadas en la consola
  console.log(`Filas seleccionadas: ${selectedCount}`);
}

// Alternar la selección de filas
export function toggleRowSelection(row) {
  row.classList.toggle('selected'); // Alterna la clase 'selected'
  const checkbox = row.querySelector('.row-checkbox');
  if (checkbox) {
    checkbox.checked = row.classList.contains('selected');
  }
  updateSelectedCount(); // Actualizamos el contador en el panel
}

// Maneja el evento del checkbox "Seleccionar todo"
export function setupSelectAllHandler() {
  document.addEventListener('change', (event) => {
    if (event.target.id === 'selectAllCheckbox') {
      const checkboxes = document.querySelectorAll('.row-checkbox');
      checkboxes.forEach((checkbox) => {
        checkbox.checked = event.target.checked;
        const row = checkbox.closest('tr');
        row.classList.toggle('selected', event.target.checked);
      });

      updateSelectedCount(); // Actualizamos el contador

      // 🔴 Si no hay filas seleccionadas, limpiamos el localStorage
      const selectedRows = document.querySelectorAll(
        '.selectable-row.selected'
      );
      if (selectedRows.length === 0) {
        console.warn(
          'No hay filas seleccionadas. Eliminando del localStorage.'
        );
        localStorage.removeItem('selectedItems'); // Borra el almacenamiento
      } else {
        // ✅ Guarda las filas seleccionadas en localStorage
        const selectedIds = [...selectedRows].map((row) => row.dataset.id);
        localStorage.setItem('selectedItems', JSON.stringify(selectedIds));
      }
    }
  });
}
