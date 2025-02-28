// Función para eliminar una cookie
// Función para eliminar una cookie correctamente
function deleteCookie(name) {
  document.cookie = `${name}=; Max-Age=0; path=/; domain=${window.location.hostname}; Secure; HttpOnly`;
}

function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
}

let token = getCookie('jwt');
console.log(token);

if (!token) {
  token = localStorage.getItem('jwt');
}
//obtener token de cookie
console.log('tokenCookie:', token); // Log del token obtenido
// Función que obtiene el tiempo restante de la sesión desde el servidor
async function getSessionTime() {
  try {
    const token = localStorage.getItem('jwt'); // Obtener token almacenado

    if (!token) {
      console.log('No hay token, sesión no válida.');
      return null;
    }

    const response = await fetch('/session-time', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`, // Enviar el token en el header
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      console.log('Error al obtener el tiempo de sesión:', response.status);
      return null;
    }

    const data = await response.json();
    return data.remainingSessionTime
      ? Math.floor(data.remainingSessionTime / 1000)
      : null;
  } catch (error) {
    console.error('Error al obtener el tiempo de sesión:', error);
    return null;
  }
}

// Función para manejar la expiración de la sesión
function handleSessionExpiration(remainingSeconds) {
  let remainingMinutes = Math.floor(remainingSeconds / 60);
  let remainingSecs = remainingSeconds % 60;

  // Mostrar el tiempo restante en la página
  updateSessionTimeDisplay(remainingMinutes, remainingSecs);

  const countdownInterval = setInterval(() => {
    if (remainingSeconds > 0) {
      remainingSeconds--;
      remainingMinutes = Math.floor(remainingSeconds / 60);
      remainingSecs = remainingSeconds % 60;

      // Actualizar el tiempo en pantalla
      updateSessionTimeDisplay(remainingMinutes, remainingSecs);
    } else {
      // La sesión ha expirado, eliminar tokens y redirigir
      sessionExpired();
      clearInterval(countdownInterval);
    }
  }, 1000);
}

// Función para actualizar la visualización del tiempo de sesión en HTML
function updateSessionTimeDisplay(minutes, seconds) {
  const sessionTimeElement = document.getElementById('sessionTime');
  if (sessionTimeElement) {
    sessionTimeElement.textContent = `Tiempo restante de la sesión: ${minutes} minutos y ${seconds} segundos`;
  }
}

// Función para manejar la expiración de la sesión
// Función para manejar la expiración de la sesión
function sessionExpired() {
  console.log('La sesión ha expirado.');

  // Eliminar el token de localStorage si existe
  if (localStorage.getItem('jwt')) {
    localStorage.removeItem('jwt');
    console.log('Token eliminado de localStorage');
  }

  // Obtener todas las cookies
  const cookies = document.cookie.split('; ');

  // Buscar la cookie 'jwt' y eliminarla
  cookies.forEach((cookie) => {
    if (cookie.startsWith('jwt=')) {
      deleteCookie('jwt'); // Llamar a la función para eliminar la cookie
      console.log('Token eliminado de cookies');
    }
  });

  // Redirigir al login
  window.location.href = '/login';
}

// Función para inicializar la gestión de sesión
export async function initSessionManagement() {
  const remainingSessionTime = await getSessionTime();
  if (remainingSessionTime) {
    handleSessionExpiration(remainingSessionTime);
  } else {
    console.log('No hay sesión activa.');
  }
}

// Ejecutar la inicialización al cargar la página
