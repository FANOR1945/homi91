export function renderCards(state) {
  const container = document.getElementById('items-container');
  container.innerHTML = ''; // Limpiar antes de agregar nuevo contenido

  const cardContainer = document.createElement('div');
  cardContainer.classList.add('card-container');

  state.forEach((item) => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
        <div class="card-content">
          <h3>${item.name}</h3>
          <p>ID: ${item.id}</p>
          <p>Estado: ${item.active ? 'Activo' : 'Desactivado'}</p>
          <div class="card-actions">
            <button class="activate-btn" data-id="${item.id}">Activar</button>
            <button class="deactivate-btn" data-id="${
              item.id
            }">Desactivar</button>
            <button class="update-btn" data-id="${item.id}">Actualizar</button>
            <button class="delete-btn" data-id="${item.id}">Eliminar</button>
          </div>
        </div>
      `;
    cardContainer.appendChild(card);
  });

  container.appendChild(cardContainer);
}
