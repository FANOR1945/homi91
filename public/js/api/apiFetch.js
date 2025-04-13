export async function apiFetch(url, method = 'GET', data = null) {
  try {
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // 🔥 ¡Esto es clave!
    };

    if (data) {
      options.body = JSON.stringify(data);
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }

    const contentType = response.headers.get('Content-Type');

    if (contentType && contentType.includes('application/json')) {
      return await response.json();
    } else if (contentType && contentType.includes('text/html')) {
      return await response.text();
    } else {
      return await response.text();
    }
  } catch (error) {
    console.error('❌ Error en fetchService:', error);
    throw error;
  }
}
