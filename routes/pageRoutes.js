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

// Función para manejar respuestas en JSON o HTML
const handleRoute = (req, res, route) => {
  const currentPath = req.path;

  if (route.private && !req.session.user) {
    return res.redirect('/login');
  }

  if (req.headers.accept?.includes('application/json')) {
    return res.json({
      title: route.title,
      path: route.path,
      routes: routesData.routes.filter((r) => !r.private || req.session.user),
    });
  }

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
