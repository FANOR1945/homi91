const express = require('express');
const fs = require('fs');

const router = express.Router();

// Cargar rutas desde routes.json
let routesData = { routes: [] };
try {
  routesData = JSON.parse(fs.readFileSync('routes.json', 'utf-8'));
} catch (error) {
  console.error('⚠️ Error al cargar routes.json:', error.message);
}

// Nueva API para devolver las rutas en JSON
router.get('/routes', (req, res) => {
  const filteredRoutes = routesData.routes.filter(
    (route) => (req.session.user ? route.private : !route.private) // Filtrar según sesión
  );

  res.json({ routes: filteredRoutes });
});

module.exports = router;
