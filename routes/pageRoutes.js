const express = require('express');
const { isAuthenticated } = require('../middlewares/auth');
const fs = require('fs');

const router = express.Router();

// Cargar rutas desde routes.json
let routesData = { routes: [] };
try {
  routesData = JSON.parse(fs.readFileSync('routes.json', 'utf-8'));
} catch (error) {
  console.error('⚠️ Error al cargar routes.json:', error.message);
}

const handleRoute = (req, res, route) => {
  const currentPath = req.path;

  // Verificar si la ruta es privada y si el usuario tiene un rol que coincida
  if (route.private) {
    if (!req.session.user) {
      return res.redirect('/login');
    }

    // Verificar si el usuario tiene al menos uno de los roles necesarios
    if (
      route.roleAlias &&
      !route.roleAlias.some((roleAlias) =>
        req.session.user.roles.includes(roleAlias)
      )
    ) {
      return res.status(403).send('Acceso denegado'); // 403 Forbidden
    }
  }

  // Si la solicitud es para JSON
  if (req.headers.accept?.includes('application/json')) {
    return res.json({
      title: route.title,
      path: route.path,
      routes: routesData.routes.filter((r) => !r.private || req.session.user),
    });
  }

  // Si la solicitud es HTML, se renderiza la vista
  return res.render(route.view, {
    title: route.title,
    routes: routesData.routes.filter((r) => !r.private || req.session.user),
    currentPath,
  });
};

// Configurar rutas dinámicas
routesData.routes.forEach((route) => {
  if (route.private) {
    router.get(route.path, isAuthenticated, (req, res) =>
      handleRoute(req, res, route)
    );
  } else {
    router.get(route.path, (req, res) => handleRoute(req, res, route));
  }
});

module.exports = router;
