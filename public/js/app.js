import { renderTable } from './renders/components/renderTable.js';
import { renderCards } from './renders/components/renderCards.js';
import { store } from './store/index.js';

// Crear el contenedor dinámicamente
function createContainer() {
  const container = document.createElement('div');
  container.id = 'items-container'; // Cambiar el id a 'items-container'
  document.body.appendChild(container);
}

createContainer();

// Control para cambiar entre vista de tabla y tarjeta
const switchButton = document.createElement('button');
switchButton.textContent = 'Cambiar a Vista de Tarjetas';
switchButton.id = 'switch-view';
//styles
switchButton.style.marginTop = '20px';
switchButton.style.backgroundColor = '#3f51b5';
switchButton.style.color = 'white';
switchButton.style.border = 'none';
switchButton.style.padding = '10px 20px';
switchButton.style.cursor = 'pointer';
//fixed
switchButton.style.zIndex = '1500';
switchButton.style.position = 'fixed';
switchButton.style.bottom = '20px';
switchButton.style.right = '20px';
document.body.appendChild(switchButton);

let isTableView = true; // Estado inicial: vista de tabla

// Función para actualizar la interfaz
function render() {
  const state = store.getState();
  const items = state.items; // Obtener solo los items del estado

  // Limpiar el contenedor antes de volver a renderizar
  const container = document.getElementById('items-container');
  container.innerHTML = '';

  if (isTableView) {
    renderTable(items); // Pasar solo los items
  } else {
    renderCards(items); // Pasar solo los items
  }
}

// Cambiar entre la vista de tabla y tarjeta
switchButton.addEventListener('click', () => {
  isTableView = !isTableView;
  switchButton.textContent = isTableView
    ? 'Cambiar a Vista de Tarjetas'
    : 'Cambiar a Vista de Tabla';
  render(); // Actualizar vista
});
// Función para eliminar un usuario desde la API
async function deleteUserFromAPI(userId) {
  try {
    const response = await fetch(`/api/user/${userId}/delete`, {
      method: 'DELETE', // Método DELETE
    });

    // Verificar si la respuesta es OK (200-299)
    if (!response.ok) {
      throw new Error(`Error al eliminar usuario: ${response.statusText}`);
    }

    // Intentar obtener la respuesta como JSON
    const result = await response.json();

    if (result.success) {
      console.log(`Usuario con ID ${userId} eliminado correctamente.`);
    } else {
      throw new Error('No se pudo eliminar el usuario.');
    }
  } catch (error) {
    // Verificar si la respuesta es HTML (página de error)
    if (error.message.includes('<!DOCTYPE html>')) {
      console.error(
        'La respuesta del servidor no es JSON, parece ser una página de error HTML.'
      );
    } else {
      console.error('Error al eliminar el usuario:', error);
    }
  }
}
// Delegación de eventos: asignación de eventos a los botones dentro de #items-container
document
  .getElementById('items-container')
  .addEventListener('click', (event) => {
    const userId = event.target.closest('[data-id]').getAttribute('data-id');
    if (!userId) return;

    const _id = userId;

    if (event.target.classList.contains('activate-btn')) {
      store.dispatch({
        type: 'ACTIVATE',
        payload: { _id },
      });
    } else if (event.target.classList.contains('deactivate-btn')) {
      store.dispatch({
        type: 'DEACTIVATE',
        payload: { _id },
      });
    } else if (event.target.classList.contains('update-btn')) {
      const newName = prompt('Nuevo nombre:');
      if (newName) {
        store.dispatch({
          type: 'UPDATE',
          payload: { _id, updates: { name: newName } },
        });
      }
    } else if (event.target.classList.contains('delete-btn')) {
      // Llamar a la función de eliminación desde la API
      deleteUserFromAPI(_id)
        .then(() => {
          // Si la eliminación fue exitosa, despachar una acción para eliminar el usuario localmente
          store.dispatch({
            type: 'DELETE',
            payload: { _id },
          });

          // Recargar los usuarios desde la API después de eliminar uno
          loadUsersFromAPI();
        })
        .catch((error) => {
          console.error('No se pudo eliminar el usuario localmente:', error);
        });
    }
  });

// Suscribir la función render para actualizar el estado cuando sea necesario
store.subscribe(render);

// Función para agregar un nuevo elemento
document.getElementById('add-item').addEventListener('click', () => {
  const newItem = { id: Date.now(), name: 'Nuevo Elemento', active: true };
  store.dispatch({
    type: 'CREATE',
    payload: newItem,
  });
});
// Cargar los usuarios desde la API
async function loadUsersFromAPI() {
  try {
    const response = await fetch('/api/users'); // URL de la API
    const result = await response.json(); // Asumimos que la respuesta es un objeto con la propiedad `data` que contiene el array de usuarios

    if (!result.success) {
      throw new Error('No se pudo cargar los usuarios');
    }

    const users = result.data; // Accedemos a la propiedad `data` que contiene el array de usuarios
    console.log('Usuarios cargados:', users);

    // Si el estado de los items está vacío, cargamos los usuarios
    const currentState = store.getState();
    if (currentState.items.length === 0) {
      users.forEach((user) => {
        store.dispatch({
          type: 'CREATE',
          payload: user,
        });
      });
    }
  } catch (error) {
    console.error('Error al cargar los usuarios:', error);
  }
}

// Llamar a la función de carga de usuarios desde la API
loadUsersFromAPI();

// Llamada inicial para renderizar la vista actual
render();
