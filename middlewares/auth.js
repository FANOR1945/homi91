// auth.js
const isAuthenticated = (req, res, next) => {
  // Verificar si el usuario está autenticado (por ejemplo, usando sesiones o JWT)
  const isLoggedIn = req.session?.user || req.headers['authorization']; // Ejemplo básico

  if (isLoggedIn) {
    return next(); // Permitir acceso
  }

  // Si no está autenticado, redirigir o denegar acceso
  if (req.headers.accept?.includes('application/json')) {
    return res.status(401).json({ error: 'No autorizado' });
  }
  res.status(401).redirect('/login'); // Redirigir a la página de login
};

module.exports = { isAuthenticated };
