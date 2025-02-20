import { createStore, rootReducer, initialState } from './store/index.js';
import { renderTable } from './renders/components/renderTable.js'; // Importa la función desde renderTable.js

// Crear el store funcional
const store = createStore(rootReducer, initialState);

// Crear el contenedor dinámicamente en JavaScript
function createContainer() {
  const container = document.createElement('div');
  container.id = 'users-container';
  document.body.appendChild(container); // Agregarlo al body o cualquier contenedor existente en tu HTML
}

// Llamamos a la función para crear el contenedor al cargar el script
createContainer();

// Función para actualizar la interfaz de usuario
function render() {
  const state = store.getState();

  // Llamar a renderTable para generar la tabla
  renderTable(state);
}

// Delegación de eventos: asignar eventos a los botones dentro de #users-container
document
  .getElementById('users-container')
  .addEventListener('click', (event) => {
    const userId = event.target.getAttribute('data-id');
    if (!userId) return; // Si el evento no es de un botón, salir

    const id = parseInt(userId);

    if (event.target.classList.contains('activate-btn')) {
      store.dispatch({
        type: 'ACTIVATE',
        payload: { id },
      });
    } else if (event.target.classList.contains('deactivate-btn')) {
      store.dispatch({
        type: 'DEACTIVATE',
        payload: { id },
      });
    } else if (event.target.classList.contains('update-btn')) {
      const newName = prompt('Nuevo nombre:');
      if (newName) {
        store.dispatch({
          type: 'UPDATE',
          payload: { id, updates: { name: newName } },
        });
      }
    } else if (event.target.classList.contains('delete-btn')) {
      store.dispatch({
        type: 'DELETE',
        payload: { id },
      });
    }
  });

// Suscribir la función render para que se actualice cuando el estado cambie
store.subscribe(render);

// Función para agregar un nuevo usuario con ID único
document.getElementById('add-user').addEventListener('click', () => {
  const newUser = { id: Date.now(), name: 'Nuevo Usuario', active: true };
  store.dispatch({
    type: 'CREATE',
    payload: newUser,
  });
});

// Cargar los usuarios mock al iniciar solo si el store está vacío
function loadMockUsers() {
  const currentState = store.getState();
  if (currentState.length === 0) {
    const mockUsers = [
      { id: Date.now() + 1, name: 'Juan Pérez', active: true },
      { id: Date.now() + 2, name: 'María García', active: false },
      { id: Date.now() + 3, name: 'Carlos Rodríguez', active: true },
    ];

    mockUsers.forEach((user) => {
      store.dispatch({
        type: 'CREATE',
        payload: user,
      });
    });
  }
}

// Cargar los usuarios mock al iniciar
loadMockUsers();

// Renderizar la interfaz por primera vez
render();
